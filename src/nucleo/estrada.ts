// Estrada desenhada fora da camada da pista (Italo, 18/12/2026): numa travessia da CE-176 o projetista desenhou os dois
// bordos do asfalto e a linha do meio na camada LINHABT, a mesma da rede. O site tomava a linha do meio por vão novo (ângulo
// de 1° na travessia, metros a mais) e, sem pista na camada ESTRADA, media as cotas pela malha com outra largura.
// Regra aprovada por ele: em qualquer camada, três linhas paralelas, a do meio à mesma distância das outras duas, são os
// bordos e o eixo de uma pista. Nenhuma das três pode ir de poste a poste (vão de rede vai), e a meia largura fica entre
// MIN_MEIA e MAX_MEIA. A conta é por lado de linha (o pedaço entre dois vértices), como os lados da rede.
import type { DxfGeo, LinhaDxf } from './dxf.ts';
import type { Pt } from './tipos.ts';

const MIN_LADO = 10; // m: pedaço menor que isso não entra (letra, seta, símbolo)
const MIN_MEIO = 15; // m: a linha do meio tem pelo menos isso
const MIN_MEIA = 2.5; // m: meia largura mínima (pista de 5 m)
const MAX_MEIA = 10; // m: meia largura máxima (pista de 20 m); o limite da faixa (15 a 40 m do eixo) fica de fora
const ANG_PARALELA = 3; // graus
const TOL_PARALELA = 0.3; // m: as duas pontas do bordo à mesma distância da reta do meio
const TOL_SIMETRIA = 0.5; // m: |distância de um lado - distância do outro|
const MIN_JUNTO = 0.3; // fração do meio que o bordo acompanha (o bordo pode vir em pedaços, falhado nas entradas)
const TOL_POSTE = 2; // m: ponta da linha até o símbolo de poste
const PASSO = 5; // m: amostra ao longo de cada lado, para a grade
const CAMADA_FORA = /^(SOP_|COTA_FAIXA$|FAIXA_DOMINIO$)|CERCA/; // desenho do próprio site e cerca nunca são pista

/** Pedaço da linha i do DXF, entre os vértices k e k + 1. */
export interface LadoEstrada { linha: LinhaDxf; i: number; k: number; a: Pt; b: Pt }
export interface EstradaDesenhada {
  /** chave `${i}:${k}` (linha i do DXF, lado k) de todo pedaço que é bordo ou meio de pista */
  chaves: Set<string>;
  /** os bordos, cada pedaço como uma linha de dois pontos, com a camada dele */
  bordos: { camada: string; pts: Pt[] }[];
}

const semAcento = (s: string): string => s.normalize('NFD').replace(/\p{M}/gu, '').toUpperCase();
const dist = (a: Pt, b: Pt): number => Math.hypot(a[0] - b[0], a[1] - b[1]);

class Grade {
  private m = new Map<string, number[]>();
  private c: number;
  constructor(c: number) { this.c = c; }
  add(p: Pt, i: number): void {
    const k = `${Math.floor(p[0] / this.c)},${Math.floor(p[1] / this.c)}`;
    const l = this.m.get(k);
    if (l) { if (l[l.length - 1] !== i) l.push(i); } else this.m.set(k, [i]);
  }
  perto(p: Pt): number[] {
    const cx = Math.floor(p[0] / this.c), cy = Math.floor(p[1] / this.c);
    const r: number[] = [];
    for (let x = cx - 1; x <= cx + 1; x++) for (let y = cy - 1; y <= cy + 1; y++) r.push(...(this.m.get(`${x},${y}`) ?? []));
    return r;
  }
}

/**
 * Os bordos e o meio das pistas desenhadas (ver o topo). postes: pontos dos símbolos de poste. ignorar: linhas que não
 * contam (a cópia da sugestão de aterramento).
 */
export function estradaDesenhada(d: DxfGeo, postes: Pt[], ignorar: Set<LinhaDxf> = new Set()): EstradaDesenhada {
  const gradePostes = new Grade(TOL_POSTE);
  postes.forEach((p, i) => gradePostes.add(p, i));
  const noPoste = (p: Pt): boolean => gradePostes.perto(p).some((i) => dist(p, postes[i]) <= TOL_POSTE);

  const ls: LadoEstrada[] = [];
  d.linhas.forEach((linha, i) => {
    if (ignorar.has(linha) || CAMADA_FORA.test(semAcento(linha.camada))) return;
    for (let k = 0; k + 1 < linha.pts.length; k++) {
      const a = linha.pts[k], b = linha.pts[k + 1];
      if (dist(a, b) < MIN_LADO) continue;
      if (noPoste(a) && noPoste(b)) continue; // de poste a poste: vão de rede
      ls.push({ linha, i, k, a, b });
    }
  });

  const grade = new Grade(MAX_MEIA + 1);
  ls.forEach((l, j) => {
    const n = Math.max(1, Math.ceil(dist(l.a, l.b) / PASSO));
    for (let s = 0; s <= n; s++) grade.add([l.a[0] + ((l.b[0] - l.a[0]) * s) / n, l.a[1] + ((l.b[1] - l.a[1]) * s) / n], j);
  });

  const chaves = new Set<string>();
  const meios = new Set<string>();
  const bordos = new Map<string, LadoEstrada>();
  const chave = (l: LadoEstrada): string => `${l.i}:${l.k}`;
  for (const m of ls) {
    const L = dist(m.a, m.b);
    if (L < MIN_MEIO) continue;
    const u: Pt = [(m.b[0] - m.a[0]) / L, (m.b[1] - m.a[1]) / L];
    const lado = (p: Pt): number => u[0] * (p[1] - m.a[1]) - u[1] * (p[0] - m.a[0]); // > 0 à esquerda
    const ao = (p: Pt): number => u[0] * (p[0] - m.a[0]) + u[1] * (p[1] - m.a[1]); // posição ao longo do meio
    const vizinhos = new Set<number>();
    const n = Math.max(1, Math.ceil(L / PASSO));
    for (let s = 0; s <= n; s++) for (const j of grade.perto([m.a[0] + u[0] * (L * s) / n, m.a[1] + u[1] * (L * s) / n])) vizinhos.add(j);
    const esq: { l: LadoEstrada; d: number; junto: number }[] = [], dir: typeof esq = [];
    for (const j of vizinhos) {
      const t = ls[j];
      if (t === m) continue;
      const da = lado(t.a), db = lado(t.b);
      if (Math.sign(da) !== Math.sign(db) || Math.abs(da - db) > TOL_PARALELA) continue;
      const lt = dist(t.a, t.b);
      const cos = Math.abs(u[0] * (t.b[0] - t.a[0]) + u[1] * (t.b[1] - t.a[1])) / lt;
      if (cos < Math.cos((ANG_PARALELA * Math.PI) / 180)) continue;
      const dd = Math.abs(da + db) / 2;
      if (dd < MIN_MEIA - TOL_SIMETRIA || dd > MAX_MEIA + TOL_SIMETRIA) continue;
      const s0 = Math.max(0, Math.min(ao(t.a), ao(t.b))), s1 = Math.min(L, Math.max(ao(t.a), ao(t.b)));
      const junto = Math.max(0, s1 - s0);
      if (junto <= 0) continue;
      (da > 0 ? esq : dir).push({ l: t, d: dd, junto });
    }
    // o par mais simétrico, com os dois lados acompanhando o meio; todos os pedaços à mesma distância contam como bordo
    let melhor: { de: number; dd: number; folga: number } | null = null;
    for (const e of esq) for (const r of dir) {
      const folga = Math.abs(e.d - r.d);
      const meia = (e.d + r.d) / 2;
      if (folga > TOL_SIMETRIA || meia < MIN_MEIA || meia > MAX_MEIA) continue;
      if (!melhor || folga < melhor.folga) melhor = { de: e.d, dd: r.d, folga };
    }
    if (!melhor) continue;
    const pe = esq.filter((x) => Math.abs(x.d - melhor!.de) <= TOL_PARALELA), pd = dir.filter((x) => Math.abs(x.d - melhor!.dd) <= TOL_PARALELA);
    const soma = (xs: { junto: number }[]): number => xs.reduce((s, x) => s + x.junto, 0);
    if (soma(pe) < MIN_JUNTO * L || soma(pd) < MIN_JUNTO * L) continue;
    chaves.add(chave(m));
    meios.add(chave(m));
    for (const x of [...pe, ...pd]) { chaves.add(chave(x.l)); bordos.set(chave(x.l), x.l); }
  }
  // um pedaço que foi meio de uma pista não é bordo (a linha do meio, vista de um bordo, parece bordo de outra)
  return { chaves, bordos: [...bordos].filter(([k]) => !meios.has(k)).map(([, b]) => ({ camada: b.linha.camada, pts: [b.a, b.b] })) };
}
