// Desenhos da travessia: perfil, projeção em planta e corte AA, como listas de camadas e entidades DXF (sem ezdxf, sem DIMENSION).
// Porte da forma do corte.py, do gerar.py e do det2.py de referência. A altura dos textos é sempre em "mm de papel"; em
// 'metro-1:1000' 1 mm de papel = 1 m no modelo, então os mesmos números servem nas duas unidades. A escala de cada figura é a maior
// que cabe na caixa (com margem), e a figura sai centrada nela.
import type { Pt } from './tipos.ts';
import type { Caixa } from './caso.ts';
import { alturaDoCabo } from './catenaria.ts';
import type { CamadaNova, EntidadeNova } from './dxf-acrescentar.ts';
import { kmTexto, numBr, type OcupacaoSop } from './sop.ts';
import type { CorteTravessia } from './sop-travessia.ts';

export type UnidadeTravessia = 'mm-papel' | 'metro-1:1000';

const N = {
  desenho: 'SOP_TRAV_DESENHO', cota: 'SOP_TRAV_COTA', cabo: 'SOP_TRAV_CABO', limite: 'SOP_TRAV_LIMITE',
  eixo: 'SOP_TRAV_EIXO', corda: 'SOP_TRAV_CORDA', seguranca: 'SOP_TRAV_SEGURANCA', terreno: 'SOP_TRAV_TERRENO',
} as const;

const CAMADAS: CamadaNova[] = [
  { nome: N.desenho, cor: 7 }, { nome: N.cota, cor: 7 }, { nome: N.cabo, cor: 30 }, { nome: N.limite, cor: 6, tracejada: true },
  { nome: N.eixo, cor: 1, tracejada: true }, { nome: N.corda, cor: 8, tracejada: true }, { nome: N.seguranca, cor: 5 }, { nome: N.terreno, cor: 3 },
];

const RAZAO_V = 5 / 3; // vertical ampliada em relação à horizontal (a do corte.py)
const KH_METRO = 3; // unidades por metro real no CAD geral (o corte reenviado)
const MARGEM = 3; // mm de papel, por dentro da caixa
const TRACO = 1; // traço de ponta da cota
const LARG_LETRA = 0.95; // largura de uma letra do romans.shx no ZWCAD com fator 1, em fração da altura (medida: 39 letras de 3,2 mm = 117 mm)
const FATOR = 0.75; // fator de largura de todos os textos da travessia (código 41 do TEXT, \\W do MTEXT)
const DESCIDA = 0.3; // quanto a vírgula e o Ç descem abaixo da linha de base, em fração da altura
const ENTRELINHA = 1.5; // entre linhas do mtexto, em fração da altura
const TIT = 25; // do topo do poste ao título do corte
const PONTOS_CABO = 40; // segmentos do cabo (41 pontos, como o corte.py)
const LADOS_CIRCULO = 16;
const MAX_LINHA_NOTA = 90;

type Alin = 'esquerda' | 'centro' | 'direita';

// ---------- estimativa de caixas (a mesma que o teste usa) ----------

const largTexto = (t: string, h: number, fator = FATOR): number => LARG_LETRA * fator * h * t.length;

function rodar(pts: Pt[], graus: number): Pt[] {
  const a = (graus * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return pts.map(([x, y]) => [x * c - y * s, x * s + y * c] as Pt);
}
const caixaDe = (pts: Pt[]): Caixa => [
  Math.min(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[1])),
];

/** Caixa estimada da entidade: linhas com metade da largura, texto com 0,95 · fator · altura por caractere, mtexto com 1,5 · altura por linha. */
export function limitesDaEntidade(e: EntidadeNova): Caixa {
  if (e.t === 'linha') {
    const m = (e.largura ?? 0) / 2;
    const b = caixaDe(e.pts);
    return [b[0] - m, b[1] - m, b[2] + m, b[3] + m];
  }
  const rot = e.rotacao ?? 0;
  let local: Pt[];
  if (e.t === 'texto') {
    const w = largTexto(e.texto, e.altura, e.fatorLargura ?? 1);
    const x0 = e.alinhamento === 'centro' ? -w / 2 : e.alinhamento === 'direita' ? -w : 0;
    local = [[x0, -DESCIDA * e.altura], [x0 + w, -DESCIDA * e.altura], [x0 + w, e.altura], [x0, e.altura]]; // a vírgula e o Ç descem da linha de base
  } else {
    const w = Math.max(...e.linhas.map((l) => largTexto(l, e.altura, e.fatorLargura ?? 1)));
    const h = e.linhas.length * ENTRELINHA * e.altura;
    local = [[0, 0], [w, 0], [w, -h], [0, -h]];
  }
  const b = caixaDe(rodar(local, rot));
  return [b[0] + e.ponto[0], b[1] + e.ponto[1], b[2] + e.ponto[0], b[3] + e.ponto[1]];
}

function limitesDe(es: EntidadeNova[]): Caixa {
  const b: Caixa = [Infinity, Infinity, -Infinity, -Infinity];
  for (const e of es) {
    const c = limitesDaEntidade(e);
    b[0] = Math.min(b[0], c[0]); b[1] = Math.min(b[1], c[1]); b[2] = Math.max(b[2], c[2]); b[3] = Math.max(b[3], c[3]);
  }
  return b;
}

function deslocar(e: EntidadeNova, dx: number, dy: number): EntidadeNova {
  if (e.t === 'linha') return { ...e, pts: e.pts.map(([x, y]) => [x + dx, y + dy] as Pt) };
  return { ...e, ponto: [e.ponto[0] + dx, e.ponto[1] + dy] };
}

/**
 * Chamadas de cota (segmentos soltos na camada SOP_TRAV_COTA) que passam por baixo de um texto ganham um vão em volta dele, como a
 * máscara de texto das cotas do CAD: o texto fica legível e nenhuma linha o corta.
 */
export function recortarChamadas(es: EntidadeNova[]): EntidadeNova[] {
  const caixas = es.filter((e) => e.t !== 'linha').map((e) => { const b = limitesDaEntidade(e); return [b[0] - 0.4, b[1] - 0.4, b[2] + 0.4, b[3] + 0.4] as Caixa; });
  const r: EntidadeNova[] = [];
  for (const e of es) {
    if (e.t !== 'linha' || e.camada !== N.cota || e.fechada || e.pts.length !== 2) { r.push(e); continue; }
    const [p, q] = e.pts;
    const dx = q[0] - p[0], dy = q[1] - p[1];
    const vaos: [number, number][] = [];
    for (const c of caixas) {
      let t0 = 0, t1 = 1, vazio = false;
      for (const [pp, qq] of [[-dx, p[0] - c[0]], [dx, c[2] - p[0]], [-dy, p[1] - c[1]], [dy, c[3] - p[1]]] as const) {
        if (pp === 0) { if (qq <= 0) { vazio = true; break; } continue; }
        const t = qq / pp;
        if (pp < 0) { if (t > t1) { vazio = true; break; } if (t > t0) t0 = t; } else { if (t < t0) { vazio = true; break; } if (t < t1) t1 = t; }
      }
      if (!vazio && t0 < t1) vaos.push([t0, t1]);
    }
    if (!vaos.length) { r.push(e); continue; }
    vaos.sort((a, b) => a[0] - b[0]);
    let t = 0;
    const ponto = (u: number): Pt => [p[0] + dx * u, p[1] + dy * u];
    for (const [a, b] of vaos) {
      if (a - t > 1e-9) r.push({ ...e, pts: [ponto(t), ponto(a)] });
      t = Math.max(t, b);
    }
    if (1 - t > 1e-9) r.push({ ...e, pts: [ponto(t), ponto(1)] });
  }
  return r;
}

// ---------- a "pena": acumula entidades em unidades de desenho ----------

class Pena {
  readonly e: EntidadeNova[] = [];

  linha(camada: string, pts: Pt[], opc: { fechada?: boolean; largura?: number } = {}): void {
    this.e.push({ t: 'linha', camada, pts, ...opc });
  }

  texto(camada: string, ponto: Pt, altura: number, texto: string, alinhamento: Alin = 'esquerda', rotacao?: number): void {
    this.e.push({ t: 'texto', camada, ponto, altura, texto, alinhamento, fatorLargura: FATOR, ...(rotacao ? { rotacao } : {}) });
  }

  /** Linhas empilhadas para cima: a última tem a linha de base em `yBase`, as de antes ficam acima. */
  textosAcima(camada: string, x: number, yBase: number, altura: number, linhas: string[], alinhamento: Alin): void {
    linhas.forEach((l, i) => this.texto(camada, [x, yBase + (linhas.length - 1 - i) * ENTRELINHA * altura], altura, l, alinhamento));
  }

  mtexto(camada: string, ponto: Pt, altura: number, linhas: string[]): void {
    this.e.push({ t: 'mtexto', camada, ponto, altura, linhas, fatorLargura: FATOR });
  }

  /** Círculo = polilinha fechada de 16 lados. */
  circulo(camada: string, c: Pt, r: number): void {
    const pts: Pt[] = [];
    for (let i = 0; i < LADOS_CIRCULO; i++) pts.push([c[0] + r * Math.cos((2 * Math.PI * i) / LADOS_CIRCULO), c[1] + r * Math.sin((2 * Math.PI * i) / LADOS_CIRCULO)]);
    this.linha(camada, pts, { fechada: true });
  }

  /** Cota vertical em x = xb de yA a yB, com linhas de chamada desde xMedida e o texto girado 90° do lado de fora (`lado` −1 = esquerda, +1 = direita). */
  cotaV(xMedida: number, yA: number, yB: number, xb: number, texto: string, h: number, lado: -1 | 1 = -1): void {
    if (Math.abs(xb - xMedida) > 0.05) {
      this.linha(N.cota, [[xMedida, yA], [xb, yA]]);
      this.linha(N.cota, [[xMedida, yB], [xb, yB]]);
    }
    this.linha(N.cota, [[xb, yA], [xb, yB]]);
    for (const y of [yA, yB]) this.linha(N.cota, [[xb - TRACO / 2, y], [xb + TRACO / 2, y]]);
    // girado 90° o texto cresce para a esquerda da linha de base: do lado direito a base fica a 0,5 + h da linha da cota
    if (texto) this.texto(N.cota, [lado < 0 ? xb - 0.5 : xb + 0.5 + h, (yA + yB) / 2], h, texto, 'centro', 90);
  }

  /** Cota horizontal em y de xA a xB, com linhas de chamada desde yRef; `abaixo` tira o texto de cima da linha (nível 0 = em cima). */
  cotaH(xA: number, xB: number, y: number, yRef: number, texto: string, h: number, abaixo = 0): void {
    for (const x of [xA, xB]) this.linha(N.cota, [[x, yRef], [x, y - TRACO / 2]]);
    this.linha(N.cota, [[xA, y], [xB, y]]);
    for (const x of [xA, xB]) this.linha(N.cota, [[x, y - TRACO / 2], [x, y + TRACO / 2]]);
    const yt = abaixo === 0 ? y + 0.5 : y - 1.8 - (abaixo - 1) * 1.8;
    this.texto(N.cota, [(xA + xB) / 2, yt], h, texto, 'centro');
  }

  /** Cota de ponta a ponta numa direção qualquer (a da fase 2: linha + dois traços + texto), para a flecha do perfil. */
  cotaLivre(a: Pt, b: Pt, texto: string, h: number, ondeTexto: Pt): void {
    const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1;
    const nx = -dy / n, ny = dx / n;
    this.linha(N.cota, [a, b]);
    for (const p of [a, b]) this.linha(N.cota, [[p[0] - (nx * TRACO) / 2, p[1] - (ny * TRACO) / 2], [p[0] + (nx * TRACO) / 2, p[1] + (ny * TRACO) / 2]]);
    if (texto) this.texto(N.cota, ondeTexto, h, texto, 'centro');
  }
}

/** Poste (retângulo fino) com o engaste hachurado; o pé do poste fica em (x, yPe) e o engaste vai de yPe − eng até yPe. */
function desenharPoste(p: Pena, x: number, yFundo: number, yPe: number, yTopo: number): void {
  p.linha(N.desenho, [[x - 0.6, yFundo], [x + 0.6, yFundo], [x + 0.6, yTopo], [x - 0.6, yTopo]], { fechada: true });
  for (let k = 0; yFundo + 0.4 + k * 1.6 + 1.2 <= yPe; k++) {
    const y = yFundo + 0.4 + k * 1.6;
    for (const sg of [-1, 1]) p.linha(N.desenho, [[x + sg * 0.8, y + 0.6], [x + sg * 1.9, y + (sg < 0 ? 1.2 : 0)]]);
  }
}

/** As três cotas verticais de um poste (suporte, poste acima do terreno e engaste) do lado `lado` (−1 esquerda, +1 direita). */
function cotasDoPoste(p: Pena, x: number, yPe: number, yFundo: number, ky: number, z: { sup: number; poste: number; eng: number }, lado: -1 | 1): void {
  const xb = x + lado * 3.6;
  const acima = z.poste - z.eng;
  p.cotaV(x, yPe, yPe + ky * z.sup, xb, `ALTURA DO SUPORTE = ${numBr(z.sup)} m`, 1.25, lado);
  p.cotaV(x, yPe, yPe + ky * acima, xb + lado * 4, `ALTURA DO POSTE = ${numBr(acima)} m`, 1.25, lado);
  p.cotaV(x, yFundo, yPe, xb, `${numBr(z.eng)} m`, 1.2, lado);
}

/** Quebra em linhas de até `max` caracteres, só entre palavras. */
function quebrar(texto: string, max: number): string[] {
  const r: string[] = [];
  let atual = '';
  for (const w of texto.split(' ')) {
    if (atual && (atual + ' ' + w).length > max) { r.push(atual); atual = w; } else atual = atual ? atual + ' ' + w : w;
  }
  if (atual) r.push(atual);
  return r;
}

const NOTA_SEM_COTAS = 'COTAS EM METROS, EM RELAÇÃO AO EIXO DA RODOVIA (0,00). PISTA, CRISTAS E TERRENO NATURAL NO MESMO NÍVEL (TERRENO PLANO, SEM COTAS INFORMADAS). ALTURAS DOS POSTES E DO CABO MEDIDAS A PARTIR DO TERRENO NATURAL.';
const NOTA_COM_COTAS = 'COTAS EM METROS, EM RELAÇÃO AO EIXO DA RODOVIA (0,00). COTAS DO TERRENO NO PÉ DOS POSTES E DA PISTA INFORMADAS PELO PROJETISTA. ALTURAS DOS POSTES E DO CABO MEDIDAS A PARTIR DO TERRENO NATURAL.';

function etiquetaDoCabo(c: CorteTravessia): string[] {
  return c.cabo ? [`CABO: ${c.cabo.codigo} - ${c.cabo.material}`, `${c.cabo.formacao} - ${c.cabo.tensao}`] : ['CABO: [PREENCHER]'];
}
const etiquetaDaFlecha = (c: CorteTravessia): string[] => [
  `FLECHA f = ${numBr(c.cat.flecha)} m - CONDIÇÃO MAIS DESFAVORÁVEL`, `(${c.cat.fonte.includes('°C') ? c.cat.fonte : `${c.cat.temp} °C, ${c.cat.fonte}`})`,
];

// ---------- corte AA ----------

function entidadesDoCorte(c: CorteTravessia, o: OcupacaoSop, kh: number): EntidadeNova[] {
  const kv = kh * RAZAO_V;
  const X = (xm: number): number => kh * xm;
  const Y = (z: number): number => kv * z;
  const P = (xm: number, z: number): Pt => [X(xm), Y(z)];
  const p = new Pena();
  const [z1, z2] = c.cotas.postes, zp = c.cotas.pista;
  const zPe = [z1, z2];
  const xP = [-c.LP / 2 - c.B1, c.LP / 2 + c.B2];
  const proj = c.B1 + c.LP + c.B2;
  const xl = -c.FD[0], xr = c.FD[1];
  const topo = Y(Math.max(z1 + c.poste[0] - c.engaste[0], z2 + c.poste[1] - c.engaste[1]));
  const zMin = Math.min(z1 - c.engaste[0], z2 - c.engaste[1], zp);
  const yb = Y(zMin);
  const cabo = (xm: number): number => alturaDoCabo(z1 + c.sup[0], z2 + c.sup[1], c.cat.flecha, (xm - xP[0]) / proj);

  // títulos
  const yt = topo + TIT;
  const titulo = 'CORTE AA - TRAVESSIA 01 - PERPENDICULAR';
  p.texto(N.desenho, [0, yt - 1.6], 3.2, titulo, 'centro');
  const mT = largTexto(titulo, 3.2) / 2 + 2;
  p.linha(N.desenho, [[-mT, yt - 2.6], [mT, yt - 2.6]], { largura: 0.3 });
  p.texto(N.desenho, [0, yt - 5.7], 1.4, `${o.rodovia} - KM ${kmTexto(o.kmIni)} - SEM ESCALA (VERTICAL AMPLIADA ${numBr(kv / kh)} VEZ EM RELAÇÃO À HORIZONTAL)`, 'centro');

  // terreno e pista
  p.linha(N.terreno, [P(xl, z1), P(xP[0], z1), P(-c.LP / 2, zp), P(c.LP / 2, zp), P(xP[1], z2), P(xr, z2)], { largura: 0.5 });
  p.linha(N.desenho, [[X(-c.LP / 2), Y(zp) + 0.3], [X(c.LP / 2), Y(zp) + 0.3]], { largura: 0.9 });
  p.texto(N.desenho, [0, Y(zp) - 2.2], 1.2, 'PISTA DE', 'centro');
  p.texto(N.desenho, [0, Y(zp) - 4.0], 1.2, 'ROLAMENTO', 'centro');
  p.texto(N.desenho, [0, Y(zp) - 5.8], 1.2, o.rodovia, 'centro');

  // eixo e níveis
  p.linha(N.eixo, [[0, Y(zp) - 0.8], [0, Y(zp) + 5.0]]);
  const nivel = (xm: number, texto: string, alin: Alin, dx: number, ty: number): void => {
    const [x, y] = P(xm, zp);
    p.linha(N.desenho, [[x - 0.9, y + 1.6], [x + 0.9, y + 1.6], [x, y + 0.25]], { fechada: true });
    if (ty > 1.6) p.linha(N.desenho, [[x, y + 1.6], [x, y + ty]]);
    p.texto(N.desenho, [x + dx, y + ty + 0.3 + DESCIDA * 1.3], 1.3, texto, alin);
  };
  // EIXO centrado acima da linha do eixo; a crista da esquerda fica para fora da cota H dela e a da direita sobe acima do EIXO
  nivel(0, `EIXO ${numBr(zp)}`, 'centro', 0, 5.3);
  nivel(-c.LP / 2, `CRISTA ${numBr(zp)}`, 'direita', -0.5, 2.0);
  nivel(c.LP / 2, `CRISTA ${numBr(zp)}`, 'direita', -0.5, 7.7);

  // limites da faixa
  for (const [xm, s] of [[xl, 1], [xr, -1]] as const) {
    p.linha(N.limite, [[X(xm), Y(zp) - 3], [X(xm), topo + 6]]);
    // por fora da faixa (dentro dela moram as etiquetas e as cotas dos postes); girado, o texto cresce para a esquerda do ponto
    p.texto(N.limite, [X(xm) + (s > 0 ? -2.0 : 3.6), Y(zp + 5.0)], 1.6, 'LIMITE DA FAIXA DE DOMÍNIO', 'centro', 90);
  }

  // postes e engaste
  for (let i = 0; i < 2; i++) {
    const yFundo = Y(zPe[i] - c.engaste[i]);
    desenharPoste(p, X(xP[i]), yFundo, Y(zPe[i]), Y(zPe[i] - c.engaste[i] + c.poste[i]));
  }

  // altura exigida sobre a pista
  p.linha(N.seguranca, [P(-c.LP / 2, zp + c.exigido), P(c.LP / 2, zp + c.exigido)], { largura: 0.45 });
  // em duas linhas, por baixo da linha azul: entre as cotas H dos bordos só cabem ~12 caracteres
  p.texto(N.desenho, [0, Y(zp + c.exigido) - 2.1], 1.2, 'ALTURA LIVRE', 'centro');
  p.texto(N.desenho, [0, Y(zp + c.exigido) - 3.9], 1.2, `MÍNIMA ${numBr(c.exigido)} m`, 'centro');

  // corda, cabo e amarrações
  p.linha(N.corda, [P(xP[0], z1 + c.sup[0]), P(xP[1], z2 + c.sup[1])]);
  const pontosCabo: Pt[] = [];
  for (let i = 0; i <= PONTOS_CABO; i++) { const x = xP[0] + (proj * i) / PONTOS_CABO; pontosCabo.push(P(x, cabo(x))); }
  p.linha(N.cabo, pontosCabo, { largura: 0.35 });
  p.circulo(N.desenho, P(xP[0], z1 + c.sup[0]), 0.55);
  p.circulo(N.desenho, P(xP[1], z2 + c.sup[1]), 0.55);

  // etiqueta da flecha (linha de baixo, termina na vertical que sai do meio do vão) e do cabo (linha de cima, à direita)
  const yc1 = topo + 3.0, yc2 = yc1 + 5.0;
  const xm = (xP[0] + xP[1]) / 2;
  const [xf, yf] = P(xm, cabo(xm));
  const linhasFlecha = etiquetaDaFlecha(c);
  const wFlecha = Math.max(...linhasFlecha.map((l) => largTexto(l, 1.3)));
  const xIni = Math.max(xf - wFlecha, X(xl) + 2.0);
  p.linha(N.desenho, [[xf, yf + 0.2], [xf, yc1], [xf >= xIni + wFlecha / 2 ? xIni : xIni + wFlecha, yc1]]);
  p.textosAcima(N.cabo, xIni, yc1 + 0.5, 1.3, linhasFlecha, 'esquerda');
  const [xa, ya] = P(xP[1] - 2.0, cabo(xP[1] - 2.0));
  p.linha(N.desenho, [[xa, ya], [xa, yc2], [X(xr) - 1, yc2]]);
  p.textosAcima(N.cabo, X(xr) - 1.2, yc2 + 0.5, 1.4, etiquetaDoCabo(c), 'direita');

  // cotas verticais: alturas nos bordos, suporte, poste e engaste
  p.cotaV(X(-c.LP / 2) + 0.01, Y(zp), Y(zp + c.hBordo[0]), X(-c.LP / 2) + 0.01, `H = ${numBr(c.hBordo[0])} m`, 1.5);
  p.cotaV(X(c.LP / 2) + 0.01, Y(zp), Y(zp + c.hBordo[1]), X(c.LP / 2) + 0.01, `H = ${numBr(c.hBordo[1])} m`, 1.5, 1);
  for (let i = 0; i < 2; i++) {
    cotasDoPoste(p, X(xP[i]), Y(zPe[i]), Y(zPe[i] - c.engaste[i]), kv, { sup: c.sup[i], poste: c.poste[i], eng: c.engaste[i] }, i === 0 ? -1 : 1);
  }
  // ENGASTE girado, na coluna da cota ALTURA DO POSTE (que só existe acima do pé), abaixo do pé do P1
  p.texto(N.desenho, [X(xP[0]) - 8.1, Y(z1 - c.engaste[0] / 2)], 1.2, 'ENGASTE', 'centro', 90);

  // nome e coordenadas dos postes
  [c.p1, c.p2].forEach((pt, i) => {
    const lado = i === 0 ? -1 : 1;
    const alin: Alin = lado < 0 ? 'direita' : 'esquerda';
    const x = X(xP[i]) + lado * 1.0;
    const [px, py] = pt.poste.ponto;
    p.texto(N.desenho, [x, topo + 16.5], 1.4, `POSTE ${pt.nome} (${pt.estado.toUpperCase()})`, alin);
    p.texto(N.desenho, [x, topo + 16.5 - ENTRELINHA * 1.4], 1.4, `X = ${numBr(px)}   Y = ${numBr(py)}`, alin);
  });

  // cotas de baixo
  const y1 = yb - 4.5, y2 = yb - 10.0, y3 = yb - 15.5;
  const xs = [xl, xP[0], -c.LP / 2, c.LP / 2, xP[1], xr];
  const xsChamada = [...xs.map(X), X(0), X(xP[0]), X(xP[1])]; // onde passa linha de chamada de alguma das três linhas de cota
  const dims: [string, number][] = [['A1', c.A1], ['B1', c.B1], ['LP', c.LP], ['B2', c.B2], ['A2', c.A2]];
  const colocados: Caixa[][] = [[], [], []]; // caixas já ocupadas em cada nível (0 = em cima da linha, 1 e 2 = embaixo)
  dims.forEach(([n, v], i) => {
    const texto = `${n} = ${numBr(v)} m`;
    const xa = X(xs[i]), xb = X(xs[i + 1]), w = largTexto(texto, 1.3);
    const livre = (x0: number, nv: number): boolean => {
      const k: Caixa = [x0 - 0.5, 0, x0 + w + 0.5, 1];
      return !colocados[nv].some((q) => k[0] < q[2] && q[0] < k[2]) && !xsChamada.some((x) => x > x0 - 0.6 && x < x0 + w + 0.6);
    };
    // cabe na célula: em cima, centrado. Não cabe: por baixo, fora da célula (à direita, depois à esquerda) onde nenhuma chamada passe
    let nv = 0, x0 = (xa + xb) / 2 - w / 2;
    if (!(w + 1 <= Math.abs(xb - xa))) {
      const cand: [number, number][] = [];
      for (const n2 of [1, 2]) cand.push([Math.max(xa, xb) + 0.8, n2], [Math.min(xa, xb) - 0.8 - w, n2], [(xa + xb) / 2 - w / 2, n2]);
      const ach = cand.find(([x, n2]) => livre(x, n2)) ?? cand.find(([x, n2]) => !colocados[n2].some((q) => x - 0.5 < q[2] && q[0] < x + w + 0.5)) ?? cand[0];
      [x0, nv] = ach;
    }
    colocados[nv].push([x0 - 0.5, 0, x0 + w + 0.5, 1]);
    p.cotaH(xa, xb, y1, yb, texto, 1.3, nv);
    if (nv > 0) { // o texto cotaH saiu centrado: troca pelo deslocado
      const t = p.e[p.e.length - 1];
      if (t.t === 'texto') t.ponto = [x0 + w / 2, t.ponto[1]];
    }
  });
  p.cotaH(X(xP[0]), X(xP[1]), y2, yb, `L = ${numBr(c.L)} m (VÃO)`, 1.3);
  p.cotaH(X(xl), X(0), y3, yb, `FD = ${numBr(c.FD[0])} m`, 1.3);
  p.cotaH(X(0), X(xr), y3, yb, `FD = ${numBr(c.FD[1])} m`, 1.3);

  // nota das cotas (F3-6)
  const nota = quebrar(c.cotas.informadas ? NOTA_COM_COTAS : NOTA_SEM_COTAS, MAX_LINHA_NOTA);
  const wNota = Math.max(...nota.map((l) => largTexto(l, 1.25)));
  p.mtexto(N.desenho, [-wNota / 2, y3 - 3.5], 1.25, nota);
  return recortarChamadas(p.e);
}

// ---------- perfil (figura TRAVESSIA) ----------

function entidadesDoPerfil(c: CorteTravessia, kh: number): EntidadeNova[] {
  const kv = kh * RAZAO_V;
  const X = (x: number): number => kh * x;
  const Y = (z: number): number => kv * z;
  const P = (x: number, z: number): Pt => [X(x), Y(z)];
  const p = new Pena();
  const [z1, z2] = c.cotas.postes;
  const zPe = [z1, z2], xP = [0, c.L];
  const zA = z1 + c.sup[0], zB = z2 + c.sup[1];
  const cabo = (x: number): number => alturaDoCabo(zA, zB, c.cat.flecha, x / c.L);
  const zMin = Math.min(z1 - c.engaste[0], z2 - c.engaste[1]);
  const yb = Y(zMin);

  // terreno (reta entre os pés, e 3 m fora de cada poste na cota do pé)
  p.linha(N.terreno, [P(-3, z1), P(0, z1), P(c.L, z2), P(c.L + 3, z2)], { largura: 0.5 });
  for (let i = 0; i < 2; i++) desenharPoste(p, X(xP[i]), Y(zPe[i] - c.engaste[i]), Y(zPe[i]), Y(zPe[i] - c.engaste[i] + c.poste[i]));

  // cabo e linha azul de segurança
  const pts: Pt[] = [];
  for (let i = 0; i <= PONTOS_CABO; i++) { const x = (c.L * i) / PONTOS_CABO; pts.push(P(x, cabo(x))); }
  p.linha(N.cabo, pts, { largura: 0.35 });
  p.circulo(N.desenho, P(0, zA), 0.55);
  p.circulo(N.desenho, P(c.L, zB), 0.55);
  p.linha(N.seguranca, [P(0, c.azul), P(c.L, c.azul)], { largura: 0.45 });
  // em duas linhas: numa só ela é mais larga que o vão entre os postes
  const legenda = [`DISTÂNCIA DE SEGURANÇA DE ${Math.round(c.exigido)} M,`, 'CONFORME NBR 5422'];
  const meia = Math.max(...legenda.map((l) => largTexto(l, 1.3))) / 2 / kh; // metade da largura da legenda, em metros
  const zTerr = (x: number): number => z1 + ((z2 - z1) * x) / c.L; // terreno: reta entre os pés
  const yLegenda = Math.max(Y(c.azul) + 0.8, Y(Math.max(zTerr(c.L / 2 - meia), zTerr(c.L / 2 + meia))) + 1.0); // por cima da linha azul e do terreno
  p.textosAcima(N.desenho, X(c.L / 2), yLegenda, 1.3, legenda, 'centro');

  // flecha: no meio do vão, onde ela é medida na corda
  const zc = cabo(c.L / 2), zCorda = (zA + zB) / 2;
  p.cotaLivre(P(c.L / 2, zc), P(c.L / 2, zCorda), '', 1.3, P(c.L / 2, zc));
  p.linha(N.cabo, [[X(c.L / 2), Y(zc) - 0.5], [X(c.L / 2), Y(zc) - 4.5]]);
  p.texto(N.cabo, [X(c.L / 2), Y(zc) - 4.5 - 1.3], 1.3, `FLECHA f = ${numBr(c.cat.flecha)} m`, 'centro');

  // cotas: suportes, postes e engastes, e o vão
  for (let i = 0; i < 2; i++) {
    cotasDoPoste(p, X(xP[i]), Y(zPe[i]), Y(zPe[i] - c.engaste[i]), kv, { sup: c.sup[i], poste: c.poste[i], eng: c.engaste[i] }, i === 0 ? -1 : 1);
  }
  p.cotaH(X(0), X(c.L), yb - 6, yb, `L = ${numBr(c.L)} m`, 1.4);
  return recortarChamadas(p.e);
}

// ---------- projeção (planta) ----------

function entidadesDaProjecao(c: CorteTravessia, o: OcupacaoSop, s: number): EntidadeNova[] {
  const X = (a: number): number => s * a;
  const Y = (v: number): number => s * v;
  const p = new Pena();
  const proj = c.B1 + c.LP + c.B2;
  const d = o.angulo === null ? 0 : Math.sqrt(Math.max(0, c.L * c.L - proj * proj));
  const W = Math.max(20, d / 2 + 15);
  const v1 = -c.LP / 2 - c.B1, v2 = c.LP / 2 + c.B2;
  const a1 = -d / 2, a2 = d / 2;
  const [z1, z2] = c.cotas.postes;

  // rodovia: eixo, bordos da pista e limites da faixa (na horizontal, o km cresce para a direita)
  p.linha(N.eixo, [[X(-W), 0], [X(W), 0]]);
  for (const v of [-c.LP / 2, c.LP / 2]) p.linha(N.desenho, [[X(-W), Y(v)], [X(W), Y(v)]]);
  for (const v of [-c.FD[0], c.FD[1]]) p.linha(N.limite, [[X(-W), Y(v)], [X(W), Y(v)]]);

  // o vão, de P1 (embaixo) a P2 (em cima, à frente no sentido do km)
  const ponto = (t: number): Pt => [X(a1 + (a2 - a1) * t), Y(v1 + (v2 - v1) * t)];
  p.linha(N.cabo, [ponto(0), ponto(1)], { largura: 0.35 });
  p.circulo(N.desenho, ponto(0), 0.7);
  p.circulo(N.desenho, ponto(1), 0.7);
  p.texto(N.desenho, [ponto(0)[0], ponto(0)[1] - 2.4], 1.2, c.p1.nome, 'centro');
  p.texto(N.desenho, [ponto(1)[0], ponto(1)[1] + 1.4], 1.2, c.p2.nome, 'centro');

  // x do cabo na altura y, e faixa livre de linhas horizontais (eixo, bordos da pista, limites) mais perto de y: os textos
  // ao lado do cabo ficam longe dele nas duas pontas da caixa e não ficam em cima de nenhuma linha horizontal
  const xCabo = (y: number): number => X(a1) + ((y - Y(v1)) / (Y(v2) - Y(v1))) * (X(a2) - X(a1));
  const regras = [-c.FD[0], -c.LP / 2, 0, c.LP / 2, c.FD[1]].map(Y);
  const aoLado = (lado: -1 | 1, yBase: number, h: number, folga: number): number =>
    lado > 0 ? Math.max(xCabo(yBase), xCabo(yBase + h)) + folga : Math.min(xCabo(yBase), xCabo(yBase + h)) - folga;
  /** Põe o texto ao lado do cabo, perto de yBase: tenta cada faixa entre linhas horizontais (a mais perto primeiro), nos dois lados, e fica com a primeira em que ele não cai em cima de outro texto. */
  const ladoDoCabo = (camada: string, yBase: number, h: number, texto: string, folga: number, ladoPreferido: -1 | 1): void => {
    const bandas = regras.slice(0, -1).map((r, i) => ({ lo: r + 0.2 + DESCIDA * h, hi: regras[i + 1] - 0.2 - h })).filter((b) => b.hi >= b.lo)
      .map((b) => Math.min(Math.max(yBase, b.lo), b.hi)).sort((a, b) => Math.abs(a - yBase) - Math.abs(b - yBase));
    for (const y of bandas.length ? bandas : [yBase]) {
      for (const lado of [ladoPreferido, ladoPreferido > 0 ? -1 : 1] as const) {
        const e: EntidadeNova = { t: 'texto', camada, ponto: [aoLado(lado, y, h, folga), y], altura: h, texto, alinhamento: lado > 0 ? 'esquerda' : 'direita', fatorLargura: FATOR };
        const b = limitesDaEntidade(e);
        if (!p.e.some((x) => { if (x.t === 'linha') return false; const k = limitesDaEntidade(x); return b[0] < k[2] + 0.3 && k[0] < b[2] + 0.3 && b[1] < k[3] + 0.3 && k[1] < b[3] + 0.3; })) { p.e.push(e); return; }
      }
    }
    p.e.push({ t: 'texto', camada, ponto: [aoLado(ladoPreferido, yBase, h, folga), yBase], altura: h, texto, alinhamento: ladoPreferido > 0 ? 'esquerda' : 'direita', fatorLargura: FATOR });
  };

  // ângulos do vão com o eixo, no cruzamento (acima do eixo, um de cada lado do cabo)
  if (o.angulo !== null) {
    const th = Math.round(o.angulo);
    p.texto(N.desenho, [aoLado(1, 1.0, 1.3, 1.0), 1.0], 1.3, `${th}°`, 'esquerda');
    p.texto(N.desenho, [aoLado(-1, 1.0, 1.3, 1.0), 1.0], 1.3, `${180 - th}°`, 'direita');
  }

  // cotas de faixa (na ponta direita, texto girado para dentro) e de pista (na ponta esquerda); o texto da pista fica deitado ao lado
  // da cota, no meio da faixa entre o eixo e o bordo de baixo (girado, cairia em cima da linha do eixo, que passa pelo meio da cota)
  const xFD = X(W) - 8, xLP = X(-W) + 8;
  p.cotaV(xFD, Y(-c.FD[0]), 0, xFD, `FD = ${numBr(c.FD[0])} m`, 1.3);
  p.cotaV(xFD, 0, Y(c.FD[1]), xFD, `FD = ${numBr(c.FD[1])} m`, 1.3);
  p.cotaV(xLP, Y(-c.LP / 2), Y(c.LP / 2), xLP, '', 1.3);
  p.texto(N.cota, [xLP + 1.5, Y(-c.LP / 4) - 0.65], 1.3, `LP = ${numBr(c.LP)} m`, 'esquerda');

  // diâmetro do cabo: à direita do cabo, no primeiro quarto do vão (entre P1 e a pista)
  if (c.cabo) {
    ladoDoCabo(N.cabo, ponto(0.25)[1] - 0.6, 1.2, `Ø ${numBr(c.cabo.diametroMm)} mm`, 1.5, 1);
  }

  // ponto mais baixo do cabo ao longo do vão: o rótulo fica à esquerda do ponto, na altura dele
  let tMin = 0, zMin = Infinity;
  for (let i = 0; i <= 400; i++) {
    const t = i / 400, z = alturaDoCabo(z1 + c.sup[0], z2 + c.sup[1], c.cat.flecha, t);
    if (z < zMin) { zMin = z; tMin = t; }
  }
  const q = ponto(tMin);
  p.circulo(N.cabo, q, 0.9);
  ladoDoCabo(N.cabo, q[1] - 0.6, 1.2, 'PONTO MAIS BAIXO', 1.8, -1);
  return recortarChamadas(p.e);
}

// ---------- ajuste à caixa ----------

/** Monta a figura com a maior escala (até `maximo`) que cabe na caixa menos a margem e a centra nela. */
function encaixar(caixa: Caixa, montar: (k: number) => EntidadeNova[], maximo: number): EntidadeNova[] {
  const larg = caixa[2] - caixa[0] - 2 * MARGEM, alt = caixa[3] - caixa[1] - 2 * MARGEM;
  const cabe = (k: number): boolean => { const b = limitesDe(montar(k)); return b[2] - b[0] <= larg && b[3] - b[1] <= alt; };
  let k = maximo;
  if (!cabe(k)) {
    let lo = 0.01, hi = maximo;
    for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (cabe(mid)) lo = mid; else hi = mid; }
    k = lo;
  }
  const es = montar(k);
  const b = limitesDe(es);
  const dx = (caixa[0] + caixa[2]) / 2 - (b[0] + b[2]) / 2, dy = (caixa[1] + caixa[3]) / 2 - (b[1] + b[3]) / 2;
  return es.map((e) => deslocar(e, dx, dy));
}

/**
 * Desenha a travessia em até três figuras, cada uma na sua caixa [x0, y0, x1, y1] (caixa ausente = figura não desenhada):
 * perfil (ao longo do vão real), projeção (planta) e corte AA (perpendicular à rodovia). Em 'mm-papel' a escala é a maior que cabe;
 * em 'metro-1:1000' é 3 unidades por metro (a do corte reenviado) e diminui se não couber. A vertical do perfil e do corte é
 * 5/3 da horizontal. Sempre devolve as oito camadas, usadas ou não.
 */
export function desenhosDaTravessia(
  c: CorteTravessia, o: OcupacaoSop, quadro: { perfil?: Caixa; projecao?: Caixa; corte?: Caixa }, unidade: UnidadeTravessia,
): { camadas: CamadaNova[]; entidades: EntidadeNova[] } {
  const mm = unidade === 'mm-papel';
  const kMax = mm ? 100 : KH_METRO;
  const sMax = mm ? 100 : 1;
  const entidades: EntidadeNova[] = [];
  if (quadro.perfil) entidades.push(...encaixar(quadro.perfil, (k) => entidadesDoPerfil(c, k), kMax));
  if (quadro.projecao) entidades.push(...encaixar(quadro.projecao, (k) => entidadesDaProjecao(c, o, k), sMax));
  if (quadro.corte) entidades.push(...encaixar(quadro.corte, (k) => entidadesDoCorte(c, o, k), kMax));
  return { camadas: CAMADAS.map((x) => ({ ...x })), entidades };
}
