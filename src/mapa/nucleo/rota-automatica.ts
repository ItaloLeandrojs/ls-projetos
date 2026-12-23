// Rota da cidade até a obra só com a coordenada: estradas e estradinhas da própria base, sem o Google.
import type { Buscar } from './base.ts';
import { Fila, projetar } from './grafo.ts';
import type { Base, Estradinha, Janela, Lugar, Pt } from './tipos.ts';
import { paraUtm } from './utm.ts';

export interface Partida { nome: string; ponto: Pt; km: number } // km em linha reta até a obra
export interface RotaAchada { caminho: Pt[]; metros: number }

export const LONGE_DA_ESTRADA = 2000; // m: obra (ou ponto de passagem) mais longe que isso de qualquer estrada não tem rota
export const RETA_AVISA = 200; // m: da estrada até a obra, acima disto a tela avisa que o fim é linha reta
export const FOLGA_ROTA = 8000; // m: estradinhas carregadas em volta da obra, da cidade e das passagens
export const ERRO_LONGE = 'Não achei estrada perto deste ponto. Confira a coordenada';
export const ERRO_SEM_ROTA = 'Não achei caminho por estrada até a obra. Troque a cidade ou use o KMZ';

const EMENDA = 25; // m: ponta de estrada a até isso de outra estrada se liga a ela (a base arredonda e simplifica)
const CELULA = 200; // m: lado da grade que acha os segmentos perto de um ponto
// metro de estrada pior conta mais: o caminho prefere a rodovia
const PESO = { rodovia: 1, vicinal: 1.15, estradinha: 1.5, trilha: 2 } as const;
const REPETIR = 1.6; // na busca de outra opção, o trecho já usado conta isto a mais
const OPCOES = 3;
const OPCAO_MAX = 1.6; // opção com mais que isto do comprimento da primeira não serve
const OPCAO_IGUAL = 0.85; // opção com mais que isto do traçado colado em outra é a mesma
const COLADO = 100; // m: lado da grade que diz se um traçado está colado em outro (pista dupla, alça)
const TENTATIVAS = 7;

const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const comprimento = (l: Pt[]) => l.reduce((s, p, i) => (i ? s + dist(p, l[i - 1]) : 0), 0);

type Anel = [number, number][];
export type Contorno = Anel[][];
type Geometria = { type: 'Polygon'; coordinates: Anel[] } | { type: 'MultiPolygon'; coordinates: Anel[][] };

/** O contorno do Ceará (estados.json, lon/lat) em UTM. */
export async function carregarCeara(buscar: Buscar): Promise<Contorno> {
  const j = (await buscar('estados.json')) as { features: { properties: { sigla: string }; geometry: Geometria }[] };
  const { geometry: g } = j.features.find((f) => f.properties.sigla === 'CE')!;
  return (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).map((pol) => pol.map((anel) => anel.map(([lon, lat]) => paraUtm(lon, lat))));
}

export function noContorno([x, y]: Pt, c: Contorno): boolean {
  return c.some((pol) => {
    let dentro = false;
    for (const anel of pol) {
      for (let i = 0, j = anel.length - 1; i < anel.length; j = i++) {
        const [a, b] = [anel[i], anel[j]];
        if ((a[1] > y) !== (b[1] > y) && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) dentro = !dentro;
      }
    }
    return dentro;
  });
}

/** As sedes do Ceará mais perto da obra, em linha reta. */
export function partidasPerto(lugares: Lugar[], ceara: Contorno, obra: Pt, quantas = 6): Partida[] {
  return lugares
    .filter((l) => l.tipo === 'sede' && noContorno(l.ponto, ceara))
    .map((l) => ({ nome: l.nome, ponto: l.ponto, km: dist(l.ponto, obra) / 1000 }))
    .sort((a, b) => a.km - b.km)
    .slice(0, quantas);
}

export function janelaDaRota(pts: Pt[], folga = FOLGA_ROTA): Janela {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  return { x0: Math.min(...xs) - folga, y0: Math.min(...ys) - folga, x1: Math.max(...xs) + folga, y1: Math.max(...ys) + folga };
}

interface Trecho { a: number; b: number; m: number; peso: number } // ligação entre dois nós
export interface Malha { pos: Pt[]; trechos: Trecho[]; viz: number[][]; segs: number[]; grade: Map<string, number[]> }

const naGrade = (v: number) => Math.floor(v / CELULA);

// células da grade por onde passa o segmento (caixa dele: os segmentos são curtos)
function* celulas(a: Pt, b: Pt): Generator<string> {
  for (let x = naGrade(Math.min(a[0], b[0])); x <= naGrade(Math.max(a[0], b[0])); x++) {
    for (let y = naGrade(Math.min(a[1], b[1])); y <= naGrade(Math.max(a[1], b[1])); y++) yield `${x},${y}`;
  }
}

/** Rede só das estradas da janela, com as pontas soltas ligadas à estrada do lado. */
export function montarMalha(base: Base, terra: Estradinha[], j: Janela): Malha {
  const m: Malha = { pos: [], trechos: [], viz: [], segs: [], grade: new Map() };
  const nos = new Map<string, number>();
  const no = (p: Pt): number => {
    const k = `${p[0]},${p[1]}`;
    let i = nos.get(k);
    if (i === undefined) {
      i = m.pos.push(p) - 1;
      nos.set(k, i);
      m.viz.push([]);
    }
    return i;
  };
  const ligar = (a: number, b: number, peso: number): number => {
    const t = m.trechos.push({ a, b, m: dist(m.pos[a], m.pos[b]), peso }) - 1;
    m.viz[a].push(t);
    m.viz[b].push(t);
    return t;
  };
  const dentro = (p: Pt) => p[0] >= j.x0 && p[0] <= j.x1 && p[1] >= j.y0 && p[1] <= j.y1;
  const pontas: number[] = [];
  const via = (pts: Pt[], peso: number) => {
    let ultimo = -1;
    for (let k = 1; k < pts.length; k++) {
      if (!dentro(pts[k - 1]) && !dentro(pts[k])) continue;
      const [a, b] = [no(pts[k - 1]), no(pts[k])];
      if (a === b) continue;
      const t = ligar(a, b, peso);
      m.segs.push(t);
      for (const c of celulas(pts[k - 1], pts[k])) (m.grade.get(c) ?? m.grade.set(c, []).get(c)!).push(t);
      if (ultimo < 0) pontas.push(a);
      ultimo = b;
    }
    if (ultimo >= 0) pontas.push(ultimo);
  };
  for (const a of base.arestas) via(a.pts, a.classe === 'tertiary' && !a.ref ? PESO.vicinal : PESO.rodovia);
  for (const e of terra) via(e.pts, e.classe === 'track' ? PESO.trilha : PESO.estradinha);

  for (const p of new Set(pontas)) {
    for (const t of segmentosPerto(m, m.pos[p], EMENDA)) {
      const { a, b, peso } = m.trechos[t];
      if (a === p || b === p) continue;
      const q = projetar(m.pos[p], m.pos[a], m.pos[b]).q;
      if (dist(m.pos[p], q) > EMENDA) continue;
      const meio = no([Math.round(q[0] * 10) / 10, Math.round(q[1] * 10) / 10]);
      if (meio !== p) ligar(p, meio, peso);
      if (meio !== a) ligar(meio, a, peso);
      if (meio !== b) ligar(meio, b, peso);
    }
  }
  return m;
}

function segmentosPerto(m: Malha, p: Pt, raio: number): Set<number> {
  const achados = new Set<number>();
  for (const c of celulas([p[0] - raio, p[1] - raio], [p[0] + raio, p[1] + raio])) for (const t of m.grade.get(c) ?? []) achados.add(t);
  return achados;
}

// a estrada mais perto do ponto: o ponto nela e o trecho
function encostar(m: Malha, p: Pt): { q: Pt; t: number; d: number } | null {
  for (const raio of [CELULA, LONGE_DA_ESTRADA]) {
    let melhor: { q: Pt; t: number; d: number } | null = null;
    for (const t of segmentosPerto(m, p, raio)) {
      const q = projetar(p, m.pos[m.trechos[t].a], m.pos[m.trechos[t].b]).q;
      const d = dist(p, q);
      if (d <= raio && (!melhor || d < melhor.d)) melhor = { q, t, d };
    }
    if (melhor) return melhor;
  }
  return null;
}

type Encosto = NonNullable<ReturnType<typeof encostar>>;

// menor custo entre dois pontos encostados na malha; `usado`: trechos que contam REPETIR a mais
function menorCaminho(m: Malha, de: Encosto, ate: Encosto, usado: Set<number>): { pts: Pt[]; trechos: number[] } | null {
  const custoDe = (t: number) => m.trechos[t].m * m.trechos[t].peso * (usado.has(t) ? REPETIR : 1);
  const ateNo = (e: Encosto, n: number) => {
    const x = m.trechos[e.t];
    return dist(e.q, m.pos[n]) * x.peso * (usado.has(e.t) ? REPETIR : 1);
  };
  const custo = new Map<number, number>();
  const veio = new Map<number, number>(); // nó → trecho por onde se chegou
  const fila = new Fila();
  const ini = m.trechos[de.t], fim = m.trechos[ate.t];
  for (const n of [ini.a, ini.b]) {
    const c = ateNo(de, n);
    if (c < (custo.get(n) ?? Infinity)) {
      custo.set(n, c);
      fila.por([c, n]);
    }
  }
  let total = de.t === ate.t ? dist(de.q, ate.q) * ini.peso * (usado.has(de.t) ? REPETIR : 1) : Infinity;
  let chegada = -1;
  while (!fila.vazia) {
    const [c, n] = fila.tirar();
    if (c >= total) break;
    if (c > custo.get(n)!) continue;
    if (n === fim.a || n === fim.b) {
      const tudo = c + ateNo(ate, n);
      if (tudo < total) [total, chegada] = [tudo, n];
    }
    for (const t of m.viz[n]) {
      const outro = m.trechos[t].a === n ? m.trechos[t].b : m.trechos[t].a;
      const novo = c + custoDe(t);
      if (novo < (custo.get(outro) ?? Infinity)) {
        custo.set(outro, novo);
        veio.set(outro, t);
        fila.por([novo, outro]);
      }
    }
  }
  if (total === Infinity) return null;
  const pts: Pt[] = [ate.q];
  const trechos: number[] = chegada < 0 ? [de.t] : []; // sem nó no meio: tudo num trecho só
  for (let n = chegada; n >= 0;) {
    pts.push(m.pos[n]);
    const t = veio.get(n);
    if (t === undefined) break;
    trechos.push(t);
    n = m.trechos[t].a === n ? m.trechos[t].b : m.trechos[t].a;
  }
  pts.push(de.q);
  return { pts: pts.reverse(), trechos };
}

// quanto do caminho `a` passa colado no `b` (0 a 1), por pontos a cada 50 m
function colado(a: Pt[], b: Pt[]): number {
  const amostra = (l: Pt[]) => l.flatMap((p, i) => {
    if (i === 0) return [p];
    const o = l[i - 1], n = Math.max(1, Math.ceil(dist(p, o) / 50));
    return Array.from({ length: n }, (_, k): Pt => [o[0] + ((p[0] - o[0]) * (k + 1)) / n, o[1] + ((p[1] - o[1]) * (k + 1)) / n]);
  });
  const c = (v: number) => Math.floor(v / COLADO);
  const perto = new Set<string>();
  for (const p of amostra(b)) for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) perto.add(`${c(p[0]) + x},${c(p[1]) + y}`);
  const pts = amostra(a);
  return pts.filter((p) => perto.has(`${c(p[0])},${c(p[1])}`)).length / pts.length;
}

const semRepetir = (l: Pt[]) => l.filter((p, i) => i === 0 || dist(p, l[i - 1]) > 0.05);

/**
 * Até 3 rotas da cidade à obra, a melhor primeiro. Com pontos de passagem sai uma só, que passa por eles na ordem.
 * `reta`: metros em linha reta da estrada mais perto até a obra (o fim do caminho).
 */
export function acharRotas(m: Malha, cidade: Pt, obra: Pt, passagens: Pt[] = []): { rotas: RotaAchada[]; reta: number } {
  const pontos = [cidade, ...passagens, obra].map((p) => {
    const e = encostar(m, p);
    if (!e) throw new Error(ERRO_LONGE);
    return e;
  });
  const reta = pontos[pontos.length - 1].d;
  const usado = new Set<number>();
  const achadas: RotaAchada[] = [];
  for (let vez = 0; vez < (passagens.length ? 1 : TENTATIVAS) && achadas.length < OPCOES; vez++) {
    const pts: Pt[] = [];
    const trechos: number[] = [];
    for (let k = 1; k < pontos.length; k++) {
      const r = menorCaminho(m, pontos[k - 1], pontos[k], usado);
      if (!r) throw new Error(ERRO_SEM_ROTA);
      pts.push(...r.pts);
      trechos.push(...r.trechos);
    }
    const caminho = semRepetir([...pts, obra]);
    const nova = { caminho, metros: comprimento(caminho) };
    for (const t of trechos) usado.add(t);
    if (vez > 0 && (nova.metros > OPCAO_MAX * achadas[0].metros || achadas.some((r) => colado(caminho, r.caminho) > OPCAO_IGUAL))) continue;
    achadas.push(nova);
  }
  return { rotas: achadas, reta };
}
