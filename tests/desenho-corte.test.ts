// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { numBr, type OcupacaoSop, type PosteSop } from '../src/nucleo/sop.ts';
import { corteDaTravessia, type EntradaTravessia } from '../src/nucleo/sop-travessia.ts';
import type { Poste, Pt } from '../src/nucleo/tipos.ts';
import { caboTravessia } from '../src/regras/cabos-travessia.ts';
import { desenharCorte, FONTE_UNIDADES, LARGURA_MINIMA_PX } from '../src/tela/desenho-corte.ts';

// Montagem inventada: rodovia reta sobre o eixo x, pista 6, postes a 6 e 2 m dos bordos.
const eixo: Pt[] = [[-100, 0], [100, 0]];
const poste = (id: string, ponto: Pt): Poste => ({ id, ponto, numero: null, novo: true, coordEscrita: null, etiqueta: null });
const posteSop = (id: string, nome: string, ponto: Pt, lado: PosteSop['lado'], distBordo: number): PosteSop => ({
  poste: poste(id, ponto), nome, situacao: 'A IMPLANTAR', lado, distBordo, estado: 'A IMPLANTAR', fora: false, distLimite: 0,
});
const ocupacao = (): OcupacaoSop => ({
  rodovia: 'CE-000', lado: 'esquerdo', kmIni: 1, kmFim: 1, tipo: 'travessia', tensao: 'BT', metros: 14, area: 0, largura: 20, fonteLargura: 'malha',
  angulo: 90, eixo, limites: [[], []], larguras: [20, 20], vaos: [], avisos: [], trecho: { kmIni: 0, kmFim: 2, situacao: 'PAV', pavimento: 'CBUQ' },
  medida: 'malha SOP', pista: null,
});
const corteDe = (amarracao: Record<string, number>) => corteDaTravessia({
  o: ocupacao(), postes: [posteSop('a', 'P1', [0, 9], 'esquerdo', 6), posteSop('b', 'P2', [0, -5], 'direito', 2)],
  plataforma: 6, pavimentada: true, cabo: caboTravessia('AM035T'), amarracao,
} satisfies EntradaTravessia)!;
const bom = () => corteDe({ P1: 9.85, P2: 9.85 });
const baixo = () => corteDe({ P1: 7, P2: 7 });
const textos = (s: SVGSVGElement, seletor = 'text') => [...s.querySelectorAll(seletor)].map((t) => t.textContent ?? '');

describe('desenharCorte', () => {
  it('tem dois postes com os nomes de p1 e p2', () => {
    const c = bom();
    const s = desenharCorte(c);
    expect(s.querySelectorAll('[data-poste]').length).toBe(2);
    expect(s.querySelector('[data-poste="p1"] text')!.textContent).toBe(c.p1.nome);
    expect(s.querySelector('[data-poste="p2"] text')!.textContent).toBe(c.p2.nome);
  });

  it('as cotas mostram L, H sobre a pista e o mínimo com os números de numBr', () => {
    const c = bom();
    const t = textos(desenharCorte(c), '.cota text').join('|');
    expect(t).toContain(`L = ${numBr(c.L)} m`);
    expect(t).toContain(`H = ${numBr(c.hPista)} m`);
    expect(t).toContain(`mínimo ${numBr(c.exigido)} m`);
    expect(t).toContain(`f = ${numBr(c.cat.flecha)} m`);
  });

  it('o cabo é uma polyline de 41 pontos e o ponto mais baixo sobre a pista bate com hPista na escala', () => {
    const c = bom();
    const s = desenharCorte(c);
    const cabo = s.querySelector('polyline.cabo')!;
    const pts = cabo.getAttribute('points')!.trim().split(/\s+/).map((p) => p.split(',').map(Number));
    expect(pts.length).toBe(41);
    const sv = Number(s.dataset.escalaV), yPista = Number(s.dataset.yPista), x0 = Number(s.dataset.xEixo), sh = Number(s.dataset.escalaH);
    const sobrePista = pts.filter(([x]) => Math.abs((x - x0) / sh) <= c.LP / 2);
    const menor = Math.min(...sobrePista.map(([, y]) => (yPista - y) / sv));
    // 41 pontos e coordenadas em décimos de pixel: o mínimo da polyline fica a menos de 5 cm do exato
    expect(Math.abs(menor - c.hPista)).toBeLessThan(0.05);
    expect(s.getAttribute('viewBox')).toMatch(/^0 0 \d+ \d+$/);
    expect(s.getAttribute('width')).toBe('100%');
    expect(s.hasAttribute('height')).toBe(false);
  });

  it('H abaixo do mínimo: a cota do H tem a classe vermelho e a palavra Pare', () => {
    const c = baixo();
    expect(c.hPista).toBeLessThan(c.exigido);
    const s = desenharCorte(c);
    const h = s.querySelector('.cota-h')!;
    expect(h.classList.contains('vermelho')).toBe(true);
    expect(h.textContent).toContain('Pare');
    const ok = desenharCorte(bom());
    expect(ok.querySelector('.cota-h')!.classList.contains('vermelho')).toBe(false);
    expect(ok.textContent).not.toContain('Pare');
  });

  it('aria-label resume vão, H e mínimo', () => {
    const c = bom();
    const s = desenharCorte(c);
    expect(s.getAttribute('role')).toBe('img');
    expect(s.getAttribute('aria-label')).toBe(`Corte da travessia: vão ${numBr(c.L)} m, cabo a ${numBr(c.hPista)} m sobre a pista, mínimo ${numBr(c.exigido)} m`);
  });

  it('a letra em unidades do viewBox rende 13 px ou mais na coluna mais estreita', () => {
    const s = desenharCorte(bom());
    const larguraViewBox = Number(s.getAttribute('viewBox')!.split(' ')[2]);
    expect(Number(s.getAttribute('font-size'))).toBeGreaterThanOrEqual((13 * larguraViewBox) / LARGURA_MINIMA_PX);
    expect(s.querySelector('text')!.hasAttribute('font-size')).toBe(false);
  });
});

// Caixa estimada de cada texto: largura = letras x 0,6 x fonte, altura = fonte (de 0,8 acima a 0,2 abaixo da linha de base), com text-anchor.
function caixas(s: SVGSVGElement) {
  const [, , vw, vh] = s.getAttribute('viewBox')!.split(' ').map(Number);
  const f = Number(s.getAttribute('font-size'));
  const lista = [...s.querySelectorAll('text')].map((t) => {
    const w = (t.textContent ?? '').length * 0.6 * f, x = Number(t.getAttribute('x')), y = Number(t.getAttribute('y'));
    const a = t.getAttribute('text-anchor');
    const x0 = a === 'end' ? x - w : a === 'start' ? x : x - w / 2;
    return { nome: t.textContent ?? '', x0, x1: x0 + w, y0: y - 0.8 * f, y1: y + 0.2 * f };
  });
  return { vw, vh, lista };
}
describe.each([['H acima do mínimo', bom], ['H abaixo do mínimo (com Pare)', baixo]])('rótulos do corte: %s', (_n, fazer) => {
  it('todos ficam dentro do viewBox', () => {
    const { vw, vh, lista } = caixas(desenharCorte(fazer()));
    for (const b of lista) {
      expect(b.x0, b.nome).toBeGreaterThanOrEqual(0);
      expect(b.x1, b.nome).toBeLessThanOrEqual(vw);
      expect(b.y0, b.nome).toBeGreaterThanOrEqual(0);
      expect(b.y1, b.nome).toBeLessThanOrEqual(vh);
    }
  });
  it('nenhum se sobrepõe a outro', () => {
    const { lista } = caixas(desenharCorte(fazer()));
    for (let i = 0; i < lista.length; i++) for (let j = i + 1; j < lista.length; j++) {
      const a = lista[i], b = lista[j];
      const cruza = a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
      expect(cruza, `${a.nome} x ${b.nome}`).toBe(false);
    }
  });
});

describe('desenharCorte: rótulos sem sobreposição', () => {
  type Cx = { x0: number; x1: number; y0: number; y1: number };
  const caixaDe = (t: Element): Cx => {
    const x = Number(t.getAttribute('x')), y = Number(t.getAttribute('y')), anc = t.getAttribute('text-anchor');
    const linhas = [...t.querySelectorAll('tspan')];
    const textos = linhas.length ? linhas.map((l) => (l.textContent ?? '').trim()) : [t.textContent ?? ''];
    const larg = Math.max(...textos.map((l) => l.length)) * FONTE_UNIDADES * 0.6;
    const x0 = anc === 'end' ? x - larg : anc === 'middle' ? x - larg / 2 : x;
    return { x0, x1: x0 + larg, y0: y - FONTE_UNIDADES, y1: y + 3 + (textos.length - 1) * FONTE_UNIDADES };
  };
  const toca = (a: Cx, b: Cx): boolean => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
  const casos: [string, () => ReturnType<typeof corteDe>][] = [
    ['postes iguais', bom],
    ['mínimo violado', baixo],
    ['P2 mais baixo (ponto baixo à direita do meio)', () => corteDe({ P1: 9.85, P2: 7.5 })],
    ['P1 mais baixo (ponto baixo à esquerda)', () => corteDe({ P1: 7.5, P2: 9.85 })],
    ['vão curto', () => corteDaTravessia({
      o: ocupacao(), postes: [posteSop('a', 'P1', [0, 7], 'esquerdo', 3), posteSop('b', 'P2', [0, -4], 'direito', 2)],
      plataforma: 6, pavimentada: true, cabo: caboTravessia('AM035T'), amarracao: { P1: 9.85, P2: 8.5 },
    } satisfies EntradaTravessia)!],
    ['vão longo', () => corteDaTravessia({
      o: ocupacao(), postes: [posteSop('a', 'P1', [0, 22], 'esquerdo', 15), posteSop('b', 'P2', [0, -12], 'direito', 12)],
      plataforma: 6, pavimentada: true, cabo: caboTravessia('AM035T'), amarracao: { P1: 9.85, P2: 8 },
    } satisfies EntradaTravessia)!],
  ];
  for (const [nome, monta] of casos) {
    it(`mínimo e f não tocam P2, P1, a linha do H nem entre si: ${nome}`, () => {
      const c = monta();
      const s = desenharCorte(c);
      const min = [...s.querySelectorAll('.cota-min text')][0], f = [...s.querySelectorAll('.cota-f text')][0], h = [...s.querySelectorAll('.cota-h text')][0];
      const caixas = { min: caixaDe(min), f: caixaDe(f), h: caixaDe(h) };
      const xH = Number(s.querySelector('.cota-h line')!.getAttribute('x1'));
      const faixa = (x: number): Cx => ({ x0: x - 2, x1: x + 2, y0: 0, y1: 300 });
      const x0 = Number(s.dataset.xEixo), sh = Number(s.dataset.escalaH);
      const xP1 = x0 + (-c.LP / 2 - c.B1) * sh, xP2 = x0 + (c.LP / 2 + c.B2) * sh;
      // a linha do H vai da pista ao cabo: só vale até o y do cabo; o f fica acima da corda, então basta a conferência pela faixa vertical da linha
      const yH = [Number(s.querySelector('.cota-h line')!.getAttribute('y1')), Number(s.querySelector('.cota-h line')!.getAttribute('y2'))];
      const linhaH: Cx = { x0: xH - 2, x1: xH + 2, y0: Math.min(...yH), y1: Math.max(...yH) };
      for (const k of ['min', 'f'] as const) {
        expect(toca(caixas[k], faixa(xP2)), `${k} x P2`).toBe(false);
        expect(toca(caixas[k], faixa(xP1)), `${k} x P1`).toBe(false);
        expect(toca(caixas[k], linhaH), `${k} x linha do H`).toBe(false);
        expect(toca(caixas[k], caixas.h), `${k} x rótulo do H`).toBe(false);
        expect(caixas[k].x0, `${k} dentro do viewBox`).toBeGreaterThanOrEqual(0);
        expect(caixas[k].x1, `${k} dentro do viewBox`).toBeLessThanOrEqual(360);
        expect(caixas[k].y0, `${k} dentro do viewBox`).toBeGreaterThanOrEqual(0);
      }
      expect(toca(caixas.min, caixas.f), 'min x f').toBe(false);
    });
  }
});
