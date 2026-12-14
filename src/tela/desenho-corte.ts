// Desenho do corte da travessia na tela (D4-4): vista de frente, refeita a cada mudança dos campos. Só tela: não vai para nenhum arquivo.
// Mesma geometria horizontal do corte AA de src/nucleo/sop-travessia-desenho.ts (A1, B1, LP, B2, A2, eixo em 0) e vertical ampliada
// com RAZAO_V = 5/3 como lá; o cabo vem de alturaDoCabo em 41 pontos. O cálculo é do núcleo: aqui só se desenha o que o corte já tem.
import { alturaDoCabo } from '../nucleo/catenaria.ts';
import { numBr } from '../nucleo/sop.ts';
import type { CorteTravessia } from '../nucleo/sop-travessia.ts';

const NS = 'http://www.w3.org/2000/svg';
const RAZAO_V = 5 / 3;
const PONTOS_CABO = 40; // 41 pontos
// viewBox fixo e estreito: a coluna da Travessia a 683 px de tela tem uns 340 px (64% = 437, menos respiros), então 1 unidade ~ 1 px e a
// letra de 14 unidades sai com 13 px ou mais. O SVG ocupa 100% da largura e a altura vem da proporção.
const LARG = 360, ALT = 300;
export const LARGURA_MINIMA_PX = 340, FONTE_UNIDADES = 14;
const FOLGA_X = 4; // metros de terreno além de cada poste
const PAD = { esq: 56, dir: 56, topo: 30, base: 44 };

type Atr = Record<string, string | number>;
function no<K extends keyof SVGElementTagNameMap>(tag: K, atr: Atr = {}, ...filhos: (SVGElement | string)[]): SVGElementTagNameMap[K] {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(atr)) e.setAttribute(k, String(v));
  for (const f of filhos) e.append(f);
  return e;
}
// largura estimada do texto (0,6 em por caractere) e caixas para conferir que os rótulos não se tocam
export const ALTURA_TEXTO = FONTE_UNIDADES;
export const larguraEstimada = (t: string): number => t.length * FONTE_UNIDADES * 0.6;
interface Caixa { x0: number; x1: number; y0: number; y1: number }
const sobrepoe = (a: Caixa, b: Caixa): boolean => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
const n1 = (n: number): string => (Math.round(n * 10) / 10).toString();

export function desenharCorte(c: CorteTravessia): SVGSVGElement {
  const [z1, z2] = c.cotas.postes, zp = c.cotas.pista;
  const xP1 = -c.LP / 2 - c.B1, xP2 = c.LP / 2 + c.B2, proj = c.B1 + c.LP + c.B2;
  const zA = z1 + c.sup[0], zB = z2 + c.sup[1];
  const cabo = (x: number): number => alturaDoCabo(zA, zB, c.cat.flecha, (x - xP1) / proj);
  const abaixo = Math.round(c.hPista * 100) / 100 < c.exigido; // o mesmo critério do vermelho do núcleo

  // faixa vertical: do pé do poste mais baixo ao topo do poste mais alto (ou do mínimo exigido, se passar)
  const zBaixo = Math.min(z1, z2, zp) - 0.6;
  const zTopo = Math.max(z1 - c.engaste[0] + c.poste[0], z2 - c.engaste[1] + c.poste[1], zp + c.exigido + 0.5, zA, zB);
  const larguraM = proj + 2 * FOLGA_X;
  const sh = Math.min((LARG - PAD.esq - PAD.dir) / larguraM, (ALT - PAD.topo - PAD.base) / ((zTopo - zBaixo) * RAZAO_V));
  const sv = sh * RAZAO_V;
  const x0 = PAD.esq + (LARG - PAD.esq - PAD.dir - larguraM * sh) / 2 + (FOLGA_X - xP1) * sh; // x de tela do eixo (x = 0)
  const yBase = ALT - PAD.base; // linha de z = zBaixo
  const Y = (z: number): number => yBase - (z - zBaixo) * sv;
  const X = (x: number): number => x0 + x * sh;

  const svg = no('svg', {
    viewBox: `0 0 ${LARG} ${ALT}`, width: '100%', role: 'img', class: 'desenho-corte', 'font-size': FONTE_UNIDADES,
    'aria-label': `Corte da travessia: vão ${numBr(c.L)} m, cabo a ${numBr(c.hPista)} m sobre a pista, mínimo ${numBr(c.exigido)} m`,
    'data-escala-h': sh, 'data-escala-v': sv, 'data-y-pista': Y(zp), 'data-x-eixo': x0,
  });
  const texto = (x: number, y: number, t: string, cls = '', ancora = 'middle'): SVGTextElement =>
    no('text', { x: n1(x), y: n1(y), 'text-anchor': ancora, ...(cls ? { class: cls } : {}) }, t);

  // terreno: do pé de P1 ao bordo da pista, a pista, e do bordo ao pé de P2
  const xTerrIni = xP1 - FOLGA_X, xTerrFim = xP2 + FOLGA_X;
  svg.append(no('polyline', { class: 'terreno', fill: 'none', points: [[xTerrIni, z1], [xP1, z1], [-c.LP / 2, zp], [c.LP / 2, zp], [xP2, z2], [xTerrFim, z2]].map(([x, z]) => `${n1(X(x))},${n1(Y(z))}`).join(' ') }));
  svg.append(no('line', { class: 'pista', x1: n1(X(-c.LP / 2)), x2: n1(X(c.LP / 2)), y1: n1(Y(zp)), y2: n1(Y(zp)) }));
  svg.append(texto(X(0), Y(zp) + 17, `LP = ${numBr(c.LP)} m`, 'rot-pista'));

  // postes (do engaste ao topo) com o nome
  for (const [i, p, xp, zpe] of [[0, c.p1, xP1, z1], [1, c.p2, xP2, z2]] as const) {
    const topo = zpe - c.engaste[i] + c.poste[i];
    const g = no('g', { 'data-poste': i === 0 ? 'p1' : 'p2' });
    g.append(no('line', { class: 'poste', x1: n1(X(xp)), x2: n1(X(xp)), y1: n1(Y(zpe)), y2: n1(Y(topo)) }));
    g.append(texto(X(xp) + (i === 0 ? -7 : 7), Y(topo) + 4, p.nome, 'nome-poste', i === 0 ? 'end' : 'start'));
    svg.append(g);
    // cota da altura do poste, do lado de fora, e da amarração
    const xc = X(xp) + (i === 0 ? -26 : 26);
    const cota = no('g', { class: 'cota' });
    cota.append(no('line', { x1: n1(xc), x2: n1(xc), y1: n1(Y(zpe)), y2: n1(Y(zpe + c.sup[i])) }));
    cota.append(texto(xc + (i === 0 ? -4 : 4), (Y(zpe) + Y(zpe + c.sup[i])) / 2, `${numBr(c.sup[i])} m`, '', i === 0 ? 'end' : 'start'));
    svg.append(cota);
  }

  // linha do mínimo exigido, a partir do ponto mais baixo do cabo sobre a pista
  const zMin = zp + c.exigido;
  svg.append(no('line', { class: 'minimo', x1: n1(X(-c.LP / 2)), x2: n1(X(c.LP / 2)), y1: n1(Y(zMin)), y2: n1(Y(zMin)) }));

  // cabo: 41 pontos de poste a poste
  const pts: string[] = [];
  for (let i = 0; i <= PONTOS_CABO; i++) { const x = xP1 + (proj * i) / PONTOS_CABO; pts.push(`${n1(X(x))},${n1(Y(cabo(x)))}`); }
  svg.append(no('polyline', { class: 'cabo', fill: 'none', points: pts.join(' ') }));
  svg.append(no('circle', { class: 'amarra', cx: n1(X(xP1)), cy: n1(Y(zA)), r: 3 }), no('circle', { class: 'amarra', cx: n1(X(xP2)), cy: n1(Y(zB)), r: 3 }));

  // cota do H sobre a pista (no ponto mais baixo) com o mínimo; vermelha e com "Pare" quando abaixo
  const xH = X(c.xPista), yCabo = Y(zp + c.hPista);
  const cotaH = no('g', { class: abaixo ? 'cota cota-h vermelho' : 'cota cota-h' });
  cotaH.append(no('line', { x1: n1(xH), x2: n1(xH), y1: n1(Y(zp)), y2: n1(yCabo) }));
  // o H fica à esquerda da linha, rente à pista (o f fica do outro lado, abaixo do ponto baixo do cabo)
  cotaH.append(texto(xH - 6, Y(zp) - 8, `H = ${numBr(c.hPista)} m${abaixo ? ' Pare' : ''}`, '', 'end'));
  svg.append(cotaH);
  // "mínimo": logo abaixo da linha tracejada, dentro do vão da pista, em duas linhas ("mínimo" e "7,00 m") para caber de um lado da linha do H.
  // Escolhe o primeiro encaixe que não toca os postes, a linha do H nem o rótulo do H; se nenhum servir, cai para cima da linha, em uma
  // linha só, encostado na borda direita.
  const cotaMin = no('g', { class: 'cota cota-min' });
  const lin1 = 'mínimo', lin2 = `${numBr(c.exigido)} m`, tMin = `${lin1} ${lin2}`;
  const lMin = Math.max(larguraEstimada(lin1), larguraEstimada(lin2)), yMin = Y(zMin) + 15;
  const xBordoE = X(-c.LP / 2) + 4, xBordoD = X(c.LP / 2) - 4;
  const lH = larguraEstimada(`H = ${numBr(c.hPista)} m${abaixo ? ' Pare' : ''}`);
  const proibidos: Caixa[] = [
    { x0: X(xP1) - 3, x1: X(xP1) + 3, y0: 0, y1: ALT }, { x0: X(xP2) - 3, x1: X(xP2) + 3, y0: 0, y1: ALT }, { x0: xH - 3, x1: xH + 3, y0: 0, y1: ALT },
    { x0: xH - 6 - lH, x1: xH - 6, y0: Y(zp) - 8 - ALTURA_TEXTO, y1: Y(zp) - 8 + 3 },
  ];
  const candidatos: [number, 'start' | 'end'][] = xH >= X(0)
    ? [[xBordoE, 'start'], [xH - 6, 'end'], [xBordoD, 'end'], [xH + 6, 'start']]
    : [[xBordoD, 'end'], [xH + 6, 'start'], [xBordoE, 'start'], [xH - 6, 'end']];
  const escolhido = candidatos.find(([x, anc]) => {
    const caixa = { x0: anc === 'start' ? x : x - lMin, x1: anc === 'start' ? x + lMin : x, y0: yMin - ALTURA_TEXTO, y1: yMin + ALTURA_TEXTO + 3 };
    return caixa.x0 >= 0 && caixa.x1 <= LARG && !proibidos.some((o) => sobrepoe(caixa, o));
  });
  if (escolhido) {
    const [x, anc] = escolhido;
    // o espaço entre as palavras fica do lado de dentro do alinhamento, para não deslocar a linha visível
    const t = no('text', { x: n1(x), y: n1(yMin), 'text-anchor': anc },
      no('tspan', { x: n1(x), y: n1(yMin) }, anc === 'start' ? `${lin1} ` : lin1),
      no('tspan', { x: n1(x), y: n1(yMin + ALTURA_TEXTO) }, anc === 'start' ? lin2 : ` ${lin2}`));
    cotaMin.append(t);
  } else cotaMin.append(texto(LARG - 4, Y(zMin) - 5, tMin, '', 'end'));
  svg.append(cotaMin);

  // flecha, no meio do vão (medida na corda); o rótulo fica acima da corda, onde a linha do H (que termina no cabo) nunca chega
  const xm = (xP1 + xP2) / 2, zcorda = (zA + zB) / 2;
  const cotaF = no('g', { class: 'cota cota-f' });
  cotaF.append(no('line', { x1: n1(X(xm)), x2: n1(X(xm)), y1: n1(Y(zcorda)), y2: n1(Y(cabo(xm))) }));
  cotaF.append(texto(X(xm), Y(zcorda) - 6, `f = ${numBr(c.cat.flecha)} m`, '', 'middle'));
  svg.append(cotaF);

  // vão L entre os postes, embaixo
  const yL = ALT - PAD.base + 22;
  const cotaL = no('g', { class: 'cota cota-l' });
  cotaL.append(no('line', { x1: n1(X(xP1)), x2: n1(X(xP2)), y1: n1(yL), y2: n1(yL) }));
  cotaL.append(no('line', { x1: n1(X(xP1)), x2: n1(X(xP1)), y1: n1(yL - 4), y2: n1(yL + 4) }), no('line', { x1: n1(X(xP2)), x2: n1(X(xP2)), y1: n1(yL - 4), y2: n1(yL + 4) }));
  cotaL.append(texto((X(xP1) + X(xP2)) / 2, yL + 17, `L = ${numBr(c.L)} m`));
  svg.append(cotaL);
  return svg;
}
