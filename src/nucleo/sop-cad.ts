// CAD geral da SOP (fase 2, F2-2): o DXF do próprio projetista devolvido com o desenho da SOP dentro, como no CAD
// geral enviado da paralelismo: os dois limites da faixa, a cota de cada poste ao bordo da pista, as cotas do eixo ao
// limite, os textos do eixo e dos limites, as caixas de km, a OBS da área e a relação dos postes. Só acrescenta
// (acrescentarAoDxf): o resto do arquivo passa como veio. Os números são os da fase 1 (distBordo, kmTexto, metros, área).
import type { Aviso, Pt } from './tipos.ts';
import { acrescentarAoDxf, type CamadaNova, type EntidadeNova } from './dxf-acrescentar.ts';
import { bordoDoPoste, deslocada, distanciaAoEixo, kmTexto, meioDaPista, numBr, type OcupacaoSop, type PosteSop } from './sop.ts';
import { desenhosDaTravessia, limitesDaEntidade } from './sop-travessia-desenho.ts';
import type { CorteTravessia } from './sop-travessia.ts';
import { FAIXA } from '../regras/faixas.ts';
import { ALTURA_TEXTO_CAD as H, CAMADAS_CAD_SOP as CAM, DIST_MIN_PLATAFORMA, OCUPACAO_CAD, TEXTOS_CAD_SOP as T } from '../regras/sop.ts';

const TRACO = 1; // m: comprimento do traço de ponta da cota (como no rascunho de 28/11)
// m: a cota do poste ao bordo sai da borda do símbolo do poste, não do centro. O bloco de poste da Enel tem 2,50 x 1,25 m
// (meia diagonal 1,40 m): saindo do centro, o traço da ponta cortava o retângulo e ele virava o "Poste Substituído"
// da legenda (Italo, 18/12). O número da cota continua medido do centro (distBordo).
const FOLGA_POSTE = 1.5;
const FOLGA_FORA = 5; // m: do limite da faixa até as caixas, a OBS e a relação
const PASSO_FORA = 2; // m: caixa que cai em cima de outra é afastada de tanto em tanto
const LARG_LETRA = 0.9; // fração da altura: largura média de uma letra maiúscula (estimativa para o tamanho das caixas)
const ENTRELINHA = 1.7; // fração da altura
const MARGEM = 1; // m: do texto até a borda da caixa
const LONGE_POSTE = 15; // m ao longo do eixo: as cotas do eixo ao limite ficam pelo menos isso longe dos postes
const LINHA_TABELA = 2 * H; // m: altura de cada linha da relação
const FOLGA_CELULA = 0.5; // m: do texto até a linha da célula
const FOLGA_MOLDURA = 5; // m: da figura do corte AA até a moldura, de cada lado
const MARGEM_FIGURA = 3; // m: a margem que o desenho da travessia deixa por dentro da caixa que recebe (sop-travessia-desenho)
const CAIXA_MEDIDA = 1000; // m: lado da caixa grande em que o corte é desenhado só para medir a figura

type Caixa = [number, number, number, number]; // x0, y0, x1, y1

const preencher = (modelo: string, v: Record<string, string>): string => modelo.replace(/\{(\w+)\}/g, (m, k: string) => v[k] ?? m);
const larguraTexto = (t: string): number => t.length * H * LARG_LETRA;
const soma = (a: Pt, b: Pt, k = 1): Pt => [a[0] + b[0] * k, a[1] + b[1] * k];
const unit = (v: Pt): Pt => { const l = Math.hypot(v[0], v[1]); return l < 1e-12 ? [1, 0] : [v[0] / l, v[1] / l]; };
const normal = (t: Pt): Pt => [-t[1], t[0]]; // à esquerda

function comprimento(pts: Pt[]): number {
  let s = 0;
  for (let k = 0; k + 1 < pts.length; k++) s += Math.hypot(pts[k + 1][0] - pts[k][0], pts[k + 1][1] - pts[k][1]);
  return s;
}

/** Ponto da polilinha a s metros do início (s preso às pontas) e a direção dela ali. */
function noEixo(pts: Pt[], s: number): { p: Pt; t: Pt } {
  let s0 = 0;
  for (let k = 0; k + 1 < pts.length; k++) {
    const a = pts[k], b = pts[k + 1];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (l === 0) continue;
    if (s <= s0 + l || k + 2 === pts.length) {
      const f = Math.max(0, Math.min(1, (s - s0) / l));
      return { p: [a[0] + f * (b[0] - a[0]), a[1] + f * (b[1] - a[1])], t: unit([b[0] - a[0], b[1] - a[1]]) };
    }
    s0 += l;
  }
  return { p: pts[0], t: [1, 0] };
}

/** Ângulo (graus) de leitura da direção t: sempre da esquerda para a direita, de -90 a 90; e a direção de leitura. */
function legivel(t: Pt): { ang: number; dir: Pt } {
  let ang = (Math.atan2(t[1], t[0]) * 180) / Math.PI;
  if (ang > 90 + 1e-9) ang -= 180;
  else if (ang <= -90 + 1e-9) ang += 180;
  const r = (ang * Math.PI) / 180;
  return { ang: Math.abs(ang) < 1e-9 ? 0 : ang, dir: [Math.cos(r), Math.sin(r)] };
}

const SIMPLIFICA = 0.05; // m: vértice do eixo do CAD a menos disso da reta dos vizinhos sai (ruído dos pontos médios)

/** Douglas-Peucker: tira os vértices a menos de tol da linha simplificada. */
function simplificar(pts: Pt[], tol: number): Pt[] {
  if (pts.length <= 2) return pts;
  const [a, b] = [pts[0], pts[pts.length - 1]];
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  let k = -1, dm = tol;
  for (let i = 1; i + 1 < pts.length; i++) {
    const p = pts[i];
    const d = l < 1e-12 ? Math.hypot(p[0] - a[0], p[1] - a[1]) : Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / l;
    if (d > dm) { k = i; dm = d; }
  }
  if (k < 0) return [a, b];
  return [...simplificar(pts.slice(0, k + 1), tol).slice(0, -1), ...simplificar(pts.slice(k), tol)];
}

const PASSO_EIXO = 2; // m: o eixo do CAD desenhado é calculado de tanto em tanto ao longo do eixo da ocupação

/**
 * Eixo do CAD para desenhar: o meio entre os dois bordos (meioDaPista, o mesmo eixo da fase 1) na altura de cada ponto
 * do eixo da ocupação, de PASSO_EIXO em PASSO_EIXO, então vai no sentido do km e cobre o mesmo trecho. O eixo guardado
 * na fase 1 (pista.eixo) não serve para desenhar: é a lista dos pontos médios na ordem do km da malha e, quando a malha
 * não é paralela à pista desenhada, vai e volta (certo para medir distância, mas deslocado dá pico). Ponto que andaria
 * para trás (troca do segmento do bordo mais perto) fica de fora; depois sai o ruído (simplificar).
 */
function eixoDoCadDesenhado(o: OcupacaoSop): Pt[] {
  const L = comprimento(o.eixo);
  const n = Math.max(1, Math.ceil(L / PASSO_EIXO));
  const r: Pt[] = [];
  let dir = unit([o.eixo[o.eixo.length - 1][0] - o.eixo[0][0], o.eixo[o.eixo.length - 1][1] - o.eixo[0][1]]);
  for (let k = 0; k <= n; k++) {
    const m = meioDaPista(o.pista!, noEixo(o.eixo, (L * k) / n).p);
    const ult = r[r.length - 1];
    if (ult) {
      const v: Pt = [m[0] - ult[0], m[1] - ult[1]];
      if (v[0] * dir[0] + v[1] * dir[1] < PASSO_EIXO / 4) continue;
      dir = unit(v);
    }
    r.push(m);
  }
  return simplificar(r, SIMPLIFICA);
}

/**
 * Eixo e limites desenhados: sem a pista do CAD, os da ocupação (malha). Com ela, o eixo do CAD (meio dos bordos) no
 * sentido do km e no mesmo trecho do eixo da ocupação, deslocado pela largura de cada lado (larguras[0] à esquerda,
 * larguras[1] à direita), como o distLimite e os metros medem.
 */
function faixaDesenhada(o: OcupacaoSop): { eixo: Pt[]; limites: [Pt[], Pt[]] } {
  if (!o.pista || o.eixo.length < 2) return { eixo: o.eixo, limites: o.limites };
  const eixo = eixoDoCadDesenhado(o);
  if (eixo.length < 2) return { eixo: o.eixo, limites: o.limites };
  return { eixo, limites: [deslocada(eixo, o.larguras[0]), deslocada(eixo, -o.larguras[1])] };
}

/** Cota: linha de a até b, um traço em cada ponta (perpendicular a ela) e o texto. semTracoEmA: sem o traço da ponta a. */
function cota(a: Pt, b: Pt, texto: string, ondeTexto: { ponto: Pt; rotacao: number }, semTracoEmA = false): EntidadeNova[] {
  const u = unit([b[0] - a[0], b[1] - a[1]]);
  const n = normal(u);
  const traco = (p: Pt): EntidadeNova => ({ t: 'linha', camada: CAM.cota.nome, pts: [soma(p, n, -TRACO / 2), soma(p, n, TRACO / 2)] });
  return [
    { t: 'linha', camada: CAM.cota.nome, pts: [a, b] }, ...(semTracoEmA ? [] : [traco(a)]), traco(b),
    { t: 'texto', camada: CAM.cota.nome, ponto: ondeTexto.ponto, altura: H, texto, rotacao: ondeTexto.rotacao, alinhamento: 'centro' },
  ];
}

const sobrepoe = (a: Caixa, b: Caixa): boolean => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];

/**
 * Caixa de w x h do lado de fora da faixa: o canto mais perto da rodovia fica em `ancora` e a caixa cresce para fora
 * (no quadrante da normal `fora`), então fica toda além do limite. Se cair em cima de outra já posta, vai mais para fora.
 */
function colocar(ancora: Pt, fora: Pt, w: number, h: number, postas: Caixa[]): Caixa {
  const sx = fora[0] >= 0 ? 1 : -1, sy = fora[1] >= 0 ? 1 : -1;
  for (let k = 0; ; k++) {
    const a = soma(ancora, fora, k * PASSO_FORA);
    const c: Caixa = [Math.min(a[0], a[0] + sx * w), Math.min(a[1], a[1] + sy * h), Math.max(a[0], a[0] + sx * w), Math.max(a[1], a[1] + sy * h)];
    if (k >= 200 || !postas.some((p) => sobrepoe(p, c))) { postas.push(c); return c; }
  }
}

const retangulo = (c: Caixa, camada: string): EntidadeNova => ({ t: 'linha', camada, pts: [[c[0], c[1]], [c[2], c[1]], [c[2], c[3]], [c[0], c[3]]], fechada: true });
const altura = (linhas: number): number => (linhas - 1) * H * ENTRELINHA + H;

/**
 * Camadas e entidades do CAD geral da SOP (ver o topo do arquivo). plataforma: a mesma passada a postesNaFaixa; sem
 * ela e sem a pista do CAD não sai cota de poste (o amarelo SOP_SEM_PLATAFORMA já avisa) e a relação sai [PREENCHER].
 * Textos com 1,5 m de altura (CAD em metros, escala 1/1000); caixas, OBS e relação do lado de fora da faixa, do lado
 * oposto ao da rede (o projetista arrasta se cair em cima de algo).
 * corte (F3-3): só na travessia; acrescenta o corte AA (desenho da Tarefa 4, em metro a 1:1000) numa moldura do lado de
 * fora da faixa, depois da OBS e da relação, com uma linha da moldura até o cruzamento. Sem ele a saída é a de sempre.
 */
export function entidadesCadGeral(o: OcupacaoSop, postes: PosteSop[], plataforma: number | null, corte: CorteTravessia | null = null): { camadas: CamadaNova[]; entidades: EntidadeNova[] } {
  const camadas: CamadaNova[] = [{ ...CAM.faixa }, { ...CAM.cota }, { ...CAM.textos }];
  const es: EntidadeNova[] = [];
  const { eixo, limites } = faixaDesenhada(o);
  if (eixo.length < 2) return { camadas, entidades: es };
  const L = comprimento(eixo);

  // os dois limites
  for (const l of limites) if (l.length >= 2) es.push({ t: 'linha', camada: CAM.faixa.nome, pts: l });

  // cotas do eixo ao limite: no ponto a 1/3 do trecho, ou no mais perto dele a pelo menos LONGE_POSTE dos postes
  const sPostes = [...postes.map((p) => p.poste.ponto), ...(o.cruza ? [o.cruza] : [])].map((p) => distanciaAoEixo(eixo, p).s);
  const folga = (s: number): number => Math.min(Infinity, ...sPostes.map((x) => Math.abs(s - x)));
  const candidatos = Array.from({ length: 23 }, (_, k) => (L * (k + 1)) / 24).sort((a, b) => Math.abs(a - L / 3) - Math.abs(b - L / 3));
  const sCota = candidatos.find((s) => folga(s) >= LONGE_POSTE) ?? candidatos.reduce((m, s) => (folga(s) > folga(m) ? s : m));
  const { p: e, t } = noEixo(eixo, sCota);
  const n = normal(t);
  for (const [lado, sinal] of [[0, 1], [1, -1]] as const) {
    const fim = soma(e, n, sinal * o.larguras[lado]);
    const meio: Pt = [(e[0] + fim[0]) / 2, (e[1] + fim[1]) / 2];
    const { ang, dir } = legivel([fim[0] - e[0], fim[1] - e[1]]);
    es.push(...cota(e, fim, preencher(T.cota, { valor: numBr(o.larguras[lado]) }), { ponto: soma(meio, normal(dir), 0.4), rotacao: ang }));
  }

  // textos do eixo e dos limites, deitados no sentido do eixo, ao lado das cotas do eixo ao limite
  const rotulo = (pts: Pt[], texto: string, s: number): EntidadeNova => {
    const { p, t: tt } = noEixo(pts, s);
    const { ang, dir } = legivel(tt);
    return { t: 'texto', camada: CAM.faixa.nome, ponto: soma(p, normal(dir), 0.4), altura: H, texto, rotacao: ang, alinhamento: 'centro' };
  };
  const desvio = Math.max(larguraTexto(T.eixo), larguraTexto(T.limite)) / 2 + 3;
  // do lado das cotas mais longe dos postes
  const sRotulo = [sCota + desvio, sCota - desvio].map((s) => Math.max(0, Math.min(L, s))).reduce((m, s) => (folga(s) > folga(m) ? s : m));
  es.push(rotulo(eixo, T.eixo, sRotulo));
  for (const l of limites) if (l.length >= 2) es.push(rotulo(l, T.limite, distanciaAoEixo(l, noEixo(eixo, sRotulo).p).s));

  // cota de cada poste ao bordo do lado dele (a mesma medida do distBordo); texto deitado no sentido da rodovia
  for (const p of postes) {
    if (p.distBordo === null) continue;
    const b = bordoDoPoste(o, p.poste.ponto, plataforma);
    if (!b) continue;
    const texto = preencher(T.cota, { valor: numBr(p.distBordo) });
    const { n: nn } = distanciaAoEixo(eixo, p.poste.ponto);
    const { ang, dir } = legivel([nn[1], -nn[0]]); // direção do eixo perto do poste
    // da borda do símbolo do poste até o bordo, sem traço do lado do poste (FOLGA_POSTE); poste quase no bordo fica do centro
    const d = Math.hypot(b.pe[0] - p.poste.ponto[0], b.pe[1] - p.poste.ponto[1]);
    const inicio = d > 2 * FOLGA_POSTE ? soma(p.poste.ponto, unit([b.pe[0] - p.poste.ponto[0], b.pe[1] - p.poste.ponto[1]]), FOLGA_POSTE) : p.poste.ponto;
    const meio: Pt = [(inicio[0] + b.pe[0]) / 2, (inicio[1] + b.pe[1]) / 2];
    const ponto = soma(soma(meio, dir, -(larguraTexto(texto) / 2 + 0.6)), normal(dir), -H / 2);
    es.push(...cota(inicio, b.pe, texto, { ponto, rotacao: ang }, true));
  }

  // lado de fora: o oposto ao da rede (na travessia, ao lado que a rede ocupa mais)
  const iFora = o.lado === 'direito' ? 0 : 1;
  const limFora = limites[iFora].length >= 2 ? limites[iFora] : eixo;
  const ancoraFora = (alvo: Pt): { ancora: Pt; fora: Pt } => {
    const { n: nn } = distanciaAoEixo(eixo, alvo);
    const fora: Pt = iFora === 0 ? nn : [-nn[0], -nn[1]];
    return { ancora: soma(distanciaAoEixo(limFora, alvo).q, fora, FOLGA_FORA), fora };
  };
  const postas: Caixa[] = [];

  // caixas de km com o retângulo vermelho e a linha até o poste (ou até o cruzamento, na travessia)
  const trecho = preencher(T.trecho, { rodovia: o.rodovia, kmIni: kmTexto(o.trecho.kmIni), kmFim: kmTexto(o.trecho.kmFim) });
  const km = (k: number) => preencher(T.km, { km: kmTexto(k) });
  const pontas = postes.length ? [postes[0].poste.ponto, postes[postes.length - 1].poste.ponto] : pontasDaRede(o, eixo);
  const caixasKm: { alvo: Pt; linhas: string[] }[] = o.tipo === 'travessia'
    ? [{ alvo: o.cruza ?? meioDe(pontas), linhas: [T.travessia, trecho, km(o.kmIni)] }]
    : [{ alvo: pontas[0], linhas: [trecho, T.inicio, km(o.kmIni)] }, { alvo: pontas[1], linhas: [trecho, T.fim, km(o.kmFim)] }];
  for (const cx of caixasKm) {
    const w = Math.max(...cx.linhas.map(larguraTexto)) + 2 * MARGEM, h = altura(cx.linhas.length) + 2 * MARGEM;
    const { ancora, fora } = ancoraFora(cx.alvo);
    const c = colocar(ancora, fora, w, h, postas);
    es.push(retangulo(c, CAM.textos.nome));
    cx.linhas.forEach((l, i) => es.push({ t: 'texto', camada: CAM.textos.nome, ponto: [c[0] + MARGEM, c[3] - MARGEM - H - i * H * ENTRELINHA], altura: H, texto: l }));
    const perto: Pt = [Math.max(c[0], Math.min(c[2], cx.alvo[0])), Math.max(c[1], Math.min(c[3], cx.alvo[1]))];
    es.push({ t: 'linha', camada: CAM.textos.nome, pts: [perto, cx.alvo] });
  }

  // OBS da área e relação dos postes, num bloco só, na altura do meio da rede
  const tipo = OCUPACAO_CAD[o.tipo];
  const faixa = String(FAIXA[o.tensao]);
  const obs = preencher(T.obs, { tensao: o.tensao, faixa });
  const area = preencher(T.area, { tipo, metros: numBr(o.metros), faixa, area: numBr(o.area) });
  const linhasTab = [[...T.colunas], ...postes.map((p) => [p.nome, p.situacao, p.distBordo === null ? T.semDistancia : preencher(T.distancia, { valor: numBr(p.distBordo) })])];
  const colunas = [0, 1, 2].map((j) => Math.max(...linhasTab.map((l) => larguraTexto(l[j]))) + 2 * FOLGA_CELULA);
  const wTab = colunas.reduce((a, b) => a + b, 0);
  const minima = preencher(T.minima, { min: numBr(DIST_MIN_PLATAFORMA) });
  const W = Math.max(wTab, larguraTexto(minima));
  const nObs = Math.ceil(larguraTexto(obs) / wTab) + Math.ceil(larguraTexto(area) / wTab);
  const hObs = altura(nObs);
  const hTab = linhasTab.length * LINHA_TABELA;
  const hTotal = hObs + 2 * H + H + H + hTab + H + H;
  const alvoMeio = o.tipo === 'travessia' && o.cruza ? o.cruza : noEixo(eixo, (distanciaAoEixo(eixo, pontas[0]).s + distanciaAoEixo(eixo, pontas[1]).s) / 2).p;
  const { ancora, fora } = ancoraFora(alvoMeio);
  const [x0, , , y1] = colocar(ancora, fora, W, hTotal, postas);
  es.push({ t: 'mtexto', camada: CAM.textos.nome, ponto: [x0, y1], altura: H, linhas: [obs, area], largura: wTab });
  let y = y1 - hObs - 2 * H - H;
  es.push({ t: 'texto', camada: CAM.textos.nome, ponto: [x0, y], altura: H, texto: T.relacao });
  y -= H;
  const yTopo = y, yBase = y - hTab;
  es.push(retangulo([x0, yBase, x0 + wTab, yTopo], CAM.textos.nome));
  for (let i = 1; i < linhasTab.length; i++) es.push({ t: 'linha', camada: CAM.textos.nome, pts: [[x0, yTopo - i * LINHA_TABELA], [x0 + wTab, yTopo - i * LINHA_TABELA]] });
  let x = x0;
  colunas.forEach((cw, j) => {
    if (j > 0) es.push({ t: 'linha', camada: CAM.textos.nome, pts: [[x, yTopo], [x, yBase]] });
    linhasTab.forEach((l, i) => es.push({
      t: 'texto', camada: CAM.textos.nome, ponto: [x + FOLGA_CELULA, yTopo - (i + 1) * LINHA_TABELA + (LINHA_TABELA - H) / 2], altura: H, texto: l[j],
    }));
    x += cw;
  });
  es.push({ t: 'texto', camada: CAM.textos.nome, ponto: [x0, yBase - H - H], altura: H, texto: minima });

  if (corte && o.tipo === 'travessia') {
    // mede a figura numa caixa grande (a caixa natural é a união dos limites das entidades), a moldura é ela mais a folga
    const grande: Caixa = [-CAIXA_MEDIDA / 2, -CAIXA_MEDIDA / 2, CAIXA_MEDIDA / 2, CAIXA_MEDIDA / 2];
    const medida = desenhosDaTravessia(corte, o, { corte: grande }, 'metro-1:1000').entidades.map(limitesDaEntidade);
    const w = Math.max(...medida.map((b) => b[2])) - Math.min(...medida.map((b) => b[0]));
    const h = Math.max(...medida.map((b) => b[3])) - Math.min(...medida.map((b) => b[1]));
    const alvo = o.cruza ?? meioDe(pontas);
    const { ancora: a, fora: f } = ancoraFora(alvo);
    const c = colocar(a, f, w + 2 * FOLGA_MOLDURA, h + 2 * FOLGA_MOLDURA, postas);
    es.push(retangulo(c, CAM.textos.nome));
    const perto: Pt = [Math.max(c[0], Math.min(c[2], alvo[0])), Math.max(c[1], Math.min(c[3], alvo[1]))];
    es.push({ t: 'linha', camada: CAM.textos.nome, pts: [perto, alvo] });
    // a caixa que o desenho recebe tira MARGEM_FIGURA de cada lado: um pouco maior que a figura, para ela manter a escala cheia
    const r = FOLGA_MOLDURA - MARGEM_FIGURA - 0.5;
    const d = desenhosDaTravessia(corte, o, { corte: [c[0] + r, c[1] + r, c[2] - r, c[3] - r] }, 'metro-1:1000');
    es.push(...d.entidades);
    camadas.push(...d.camadas);
  }

  return { camadas, entidades: es };
}

const meioDe = (ps: Pt[]): Pt => [(ps[0][0] + ps[ps.length - 1][0]) / 2, (ps[0][1] + ps[ps.length - 1][1]) / 2];

/** Sem postes: as pontas da rede da ocupação de menor e de maior posição ao longo do eixo. */
function pontasDaRede(o: OcupacaoSop, eixo: Pt[]): [Pt, Pt] {
  const pts = o.vaos.flatMap((v) => v.pts);
  if (!pts.length) { const m = noEixo(eixo, comprimento(eixo) / 2).p; return [m, m]; }
  const ss = pts.map((p) => ({ p, s: distanciaAoEixo(eixo, p).s })).sort((a, b) => a.s - b.s);
  return [ss[0].p, ss[ss.length - 1].p];
}

/**
 * CAD geral da SOP: o DXF do projetista com o desenho da SOP acrescentado (entidadesCadGeral), sem regravar o resto.
 * os: a OS da obra (vai no nome, como os outros arquivos da SOP). nome: <OS>_CAD_GERAL_<PARALELISMO|TRAVESSIA>.dxf.
 * Aviso vermelho (DXF antigo ou sem estrutura) quer dizer não gravar: bytes = o original.
 */
export function cadGeralSop(os: string, dxf: Uint8Array, o: OcupacaoSop, postes: PosteSop[], plataforma: number | null, corte: CorteTravessia | null = null): { nome: string; bytes: Uint8Array; avisos: Aviso[] } {
  const { camadas, entidades } = entidadesCadGeral(o, postes, plataforma, corte);
  const { bytes, avisos } = acrescentarAoDxf(dxf, camadas, entidades);
  return { nome: `${os}_CAD_GERAL_${OCUPACAO_CAD[o.tipo]}.dxf`, bytes, avisos };
}
