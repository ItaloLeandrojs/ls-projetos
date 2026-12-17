// Margem do rio (desenho de 17/12/2026): a borda mais próxima da rede, a largura e o lado do rio dão o polígono da água.
// A linha da fonte (COGERH ou CAD) vale como o meio do rio; quem confirma ou muda a borda é sempre o projetista.
import type { Pt, Rede } from './tipos.ts';
import { redeNova } from './rede.ts';
import { G, type Geo } from './geom.ts';
import { RAIO_PROXIMA } from '../regras/faixas.ts';

type Caixa = [number, number, number, number];

/** `lado`: 1 = o rio fica à esquerda do sentido da borda; -1 = à direita. `ajustada`: a pessoa mexeu na borda ou no lado. */
export interface MargemRio { borda: Pt[]; larguraRio: number | null; lado: 1 | -1; ajustada: boolean }

export const BORDA_CURTA = 2; // mínimo de pontos da borda
const FOLGA_CAIXA = 100; // metros além da caixa da APP (rede + 500 m): a borda vai até rede + 600 m
const TOL_SIMPLES = 2; // metros: menos bolinhas para arrastar
const TOL_PERTO = 0.01; // metros
const QUASE_IGUAL = 5; // metros: diferença de distância entre trechos que não decide qual é o rio
const OLHAR_ADIANTE = 10; // metros

const dist = (a: Pt, b: Pt): number => Math.hypot(a[0] - b[0], a[1] - b[1]);

// metros do ponto à reta do trecho mais próximo, positivos à esquerda do sentido da linha
function afastamento(linha: Pt[], p: Pt): number {
  let dMin = Infinity;
  let lado = 0;
  for (let i = 0; i + 1 < linha.length; i++) {
    const [a, b] = [linha[i], linha[i + 1]];
    const c = dist(a, b);
    if (c === 0) continue;
    const [ux, uy] = [(b[0] - a[0]) / c, (b[1] - a[1]) / c];
    const t = Math.max(0, Math.min(c, (p[0] - a[0]) * ux + (p[1] - a[1]) * uy));
    const d = dist(p, [a[0] + t * ux, a[1] + t * uy]);
    const cruz = ux * (p[1] - a[1]) - uy * (p[0] - a[0]);
    // no vértice os dois trechos empatam: vale o que vê o ponto mais de frente
    if (d < dMin - 1e-6 || (d < dMin + 1e-6 && Math.abs(cruz) > Math.abs(lado))) { dMin = Math.min(d, dMin); lado = cruz; }
  }
  return lado;
}

// a linha deslocada `d` metros (positivo à esquerda): sem os pontos que cairiam perto demais dela nas curvas fechadas
function deslocar(linha: Pt[], d: number): Pt[] {
  const p = linha.filter((q, i) => i === 0 || dist(q, linha[i - 1]) > TOL_PERTO);
  const r = Math.abs(d);
  const normais = p.slice(1).map((q, i): Pt => {
    const c = dist(p[i], q);
    return [-(q[1] - p[i][1]) / c, (q[0] - p[i][0]) / c];
  });
  const candidatos: Pt[] = [];
  const poe = (q: Pt, n: Pt, m: number) => candidatos.push([q[0] + n[0] * m, q[1] + n[1] * m]);
  p.forEach((q, i) => {
    const [a, b] = [normais[i - 1], normais[i]];
    if (!a || !b) { poe(q, a ?? b, d); return; }
    const soma: Pt = [a[0] + b[0], a[1] + b[1]];
    const meia = Math.hypot(...soma) / 2; // cosseno da metade da virada
    const porFora = (a[0] * b[1] - a[1] * b[0]) * d < 0; // a quina abre para o lado do deslocamento
    if (meia < 0.1 || (porFora && meia < 0.9)) { poe(q, a, d); poe(q, b, d); return; }
    poe(q, [soma[0] / (2 * meia), soma[1] / (2 * meia)], d / meia);
  });
  const eixo = G.linha(p);
  return candidatos.filter((q) => G.distancia(eixo, G.ponto(q)) >= r - TOL_PERTO);
}

const pontosDaRede = (rede: Rede): Pt[][] => [...redeNova(rede).map((v) => v.pts), ...rede.postes.filter((p) => p.novo).map((p) => [p.ponto])];
const geosDe = (pts: Pt[][]): Geo[] => pts.map((p) => (p.length === 1 ? G.ponto(p[0]) : G.linha(p)));

// para onde a linha vai ao sair da ponta, olhando uns metros adiante (o primeiro trecho pode ser um toco)
function saida(linha: Pt[], noFim: boolean): Pt {
  const l = noFim ? [...linha].reverse() : linha;
  const q = l.find((p) => dist(p, l[0]) >= OLHAR_ADIANTE) ?? l[l.length - 1];
  const c = dist(l[0], q) || 1;
  return [(q[0] - l[0][0]) / c, (q[1] - l[0][1]) / c];
}

// Onde um afluente encosta, a costura parte o rio em três: aqui os dois pedaços mais alinhados voltam a ser um rio só.
function emendarNosEncontros(linhas: Pt[][]): Pt[][] {
  const ls = [...linhas];
  for (;;) {
    const nos = new Map<string, { i: number; noFim: boolean; rumo: Pt }[]>();
    ls.forEach((l, i) => [false, true].forEach((noFim) => {
      const p = noFim ? l[l.length - 1] : l[0];
      const chave = p.map((v) => v.toFixed(2)).join();
      nos.set(chave, [...(nos.get(chave) ?? []), { i, noFim, rumo: saida(l, noFim) }]);
    }));
    let melhor: { a: { i: number; noFim: boolean }; b: { i: number; noFim: boolean }; cos: number } | null = null;
    for (const pontas of nos.values()) {
      pontas.forEach((a, k) => pontas.slice(k + 1).forEach((b) => {
        const cos = a.rumo[0] * b.rumo[0] + a.rumo[1] * b.rumo[1]; // -1: um segue reto no outro
        if (a.i !== b.i && cos < 0 && (!melhor || cos < melhor.cos)) melhor = { a, b, cos };
      }));
    }
    if (!melhor) return ls;
    const { a, b } = melhor as { a: { i: number; noFim: boolean }; b: { i: number; noFim: boolean } };
    const chega = a.noFim ? ls[a.i] : [...ls[a.i]].reverse();
    const segue = b.noFim ? [...ls[b.i]].reverse() : ls[b.i];
    ls[a.i] = [...chega, ...segue.slice(1)];
    ls.splice(b.i, 1);
  }
}

// as linhas da fonte cortadas perto da rede e emendadas
function pedacosPerto(linhas: Pt[][], caixa: Caixa): Pt[][] {
  const [x0, y0, x1, y1] = [caixa[0] - FOLGA_CAIXA, caixa[1] - FOLGA_CAIXA, caixa[2] + FOLGA_CAIXA, caixa[3] + FOLGA_CAIXA];
  const recorte = G.caixa(x0, y0, x1, y1);
  const perto = linhas.filter((l) => l.length >= 2).flatMap((l) => G.dentro(l, recorte)).filter((l) => l.length >= 2);
  if (perto.length === 0) return [];
  return emendarNosEncontros(G.linhas(G.costura(G.uniao(perto.map((l) => G.linha(l))))).filter((l) => l.length >= 2));
}

// metros de rede a até 100 m da linha: entre trechos quase à mesma distância, o rio é o que acompanha a rede
const acompanha = (linha: Pt[], ptsRede: Pt[][]): number => {
  const faixa = G.engrossa(G.linha(linha), RAIO_PROXIMA);
  return ptsRede.filter((r) => r.length >= 2).flatMap((r) => G.dentro(r, faixa))
    .reduce((s, l) => s + l.slice(1).reduce((c, p, i) => c + dist(p, l[i]), 0), 0);
};

// o lado da linha em que a rede está: o do ponto mais próximo; se a rede cruza o rio, o lado em que ela mais se afasta
function ladoDaRede(linha: Pt[], ptsRede: Pt[][]): 1 | -1 {
  const g = G.linha(linha);
  let dMin = Infinity;
  let perto: Pt = ptsRede[0][0];
  for (const r of geosDe(ptsRede)) {
    const d = G.distancia(r, g);
    if (d < dMin) { dMin = d; perto = G.pontoMaisPerto(r, g); }
  }
  const lado = dMin < TOL_PERTO
    ? ptsRede.flat().map((p) => afastamento(linha, p)).reduce((m, a) => (Math.abs(a) > Math.abs(m) ? a : m), 0)
    : afastamento(linha, perto);
  return lado < 0 ? -1 : 1;
}

/** O lado do rio numa borda desenhada à mão: o de lá da rede. */
export function ladoDoRio(borda: Pt[], rede: Rede): 1 | -1 {
  const ptsRede = pontosDaRede(rede);
  return ptsRede.length && borda.length >= BORDA_CURTA && ladoDaRede(borda, ptsRede) === 1 ? -1 : 1;
}

/** A fonte tem mais de um trecho de rio a até 100 m da rede: a margem sugerida é só do mais próximo. */
export function temOutrosTrechos(linhas: Pt[][], rede: Rede, caixa: Caixa): boolean {
  try {
    const geos = geosDe(pontosDaRede(rede));
    const perto = pedacosPerto(linhas, caixa).filter((l) => Math.min(...geos.map((r) => G.distancia(r, G.linha(l)))) <= RAIO_PROXIMA);
    return perto.length > 1;
  } catch {
    return false;
  }
}

/** A borda do rio mais próxima da rede, a partir das linhas da fonte. `null`: nenhuma linha perto, ou a conta não saiu. */
export function sugerirMargem(linhas: Pt[][], larguraRio: number | null, rede: Rede, caixa: Caixa): MargemRio | null {
  const ptsRede = pontosDaRede(rede);
  if (ptsRede.length === 0) return null;
  try {
    const geos = geosDe(ptsRede);
    const trechos = pedacosPerto(linhas, caixa)
      .map((l) => ({ l, d: Math.min(...geos.map((r) => G.distancia(r, G.linha(l)))) })).sort((a, b) => a.d - b.d);
    if (trechos.length === 0) return null;
    let eixo = trechos[0].l;
    const empatados = trechos.filter((t) => t.d <= trechos[0].d + QUASE_IGUAL);
    if (empatados.length > 1) {
      let maior = acompanha(eixo, ptsRede);
      for (const { l } of empatados.slice(1)) {
        const m = acompanha(l, ptsRede);
        if (m > maior * 1.2) { maior = m; eixo = l; } // as duas beiras do mesmo rio empatam: fica a mais perto
      }
    }
    const simples = G.pontos(G.simplifica(G.linha(eixo), TOL_SIMPLES));
    const rede1 = ladoDaRede(simples, ptsRede); // a borda vai para o lado da rede; o rio fica do outro
    const borda = larguraRio === null ? simples : deslocar(simples, (rede1 * larguraRio) / 2);
    if (borda.length < BORDA_CURTA) return null;
    return { borda, larguraRio, lado: rede1 === 1 ? -1 : 1, ajustada: false };
  } catch {
    return null;
  }
}

/** O rio entre as duas bordas. `null`: sem largura, ou desenho inválido (borda que se cruza, curta demais). */
export function poligonoDoRio(m: MargemRio): Pt[][][] | null {
  if (m.larguraRio === null || !(m.larguraRio > 0)) return null;
  const borda = m.borda.filter((p, i) => i === 0 || dist(p, m.borda[i - 1]) > TOL_PERTO);
  if (borda.length < BORDA_CURTA) return null;
  try {
    const linha = G.linha(borda);
    if (!G.simples(linha)) return null;
    const rio = G.engrossaLado(linha, m.lado * m.larguraRio);
    const poligonos = G.poligonos(rio);
    if (poligonos.length === 0 || !poligonos.every((an) => G.valido(G.poligono(an)))) return null;
    // a conta da APP sai da borda: pedaço da borda sem rio do lado seria metro errado em silêncio
    if (borda.some((p) => G.distancia(rio, G.ponto(p)) > TOL_PERTO)) return null;
    return poligonos;
  } catch {
    return null;
  }
}
