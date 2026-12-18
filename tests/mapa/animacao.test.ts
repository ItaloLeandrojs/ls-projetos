// @vitest-environment happy-dom
// Cartão das etapas, traço ao abrir o arquivo e a linha fina dos ajustes.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Desenho } from '../../src/mapa/nucleo/tipos';
import { animarTraco, criarCartao, ligarAnimacao, ligarFio } from '../../src/mapa/tela/animacao';
import { MARCACAO_MAPA } from '../../src/mapa/tela/marcacao';
import { desenharSvg } from '../../src/mapa/tela/previa';

let raiz: HTMLElement;
const $ = (id: string) => document.getElementById(`mapa-${id}`)!;
const marca = (id: string) => {
  const li = $('etapas').querySelector(`li[data-etapa="${id}"]`)!;
  return li.classList.contains('m-feito') ? 'feito' : li.classList.contains('m-fazendo') ? 'fazendo' : '';
};
const marcas = () => ['ler', 'estradas', 'rota', 'desenho'].map(marca);
const visivel = () => $('etapas').classList.contains('m-visivel');

// desenho de teste: quadro 200 × 80, obra em (50, 10) → no svg (50, 70)
const D: Desenho = {
  quadro: { w: 200, h: 80 },
  prims: [
    { t: 'linha', camada: 'ESTRADA', pts: [[0, 0], [100, 40]] },
    { t: 'linha', camada: 'ESTRADA', pts: [[10, 0], [100, 60]] },
    { t: 'linha', camada: 'ESTRADA_EIXO', pts: [[0, 0], [100, 40]] },
    { t: 'linha', camada: 'CARROÇAL', pts: [[20, 20], [60, 10]] },
    { t: 'linha', camada: 'ROTA', pts: [[20, 20], [50, 10]], largura: 0.22 },
    { t: 'circulo', camada: 'LOCAL_DA_OBRA', centro: [50, 10], r: 1.3 },
    { t: 'texto', camada: 'TEXTO', id: 'cidade:A', txt: 'A', centro: [40, 50], h: 1.2 },
  ],
};

interface AnimFalsa { el: Element; quadros: Keyframe[]; cancel: ReturnType<typeof vi.fn> }
let animacoes: AnimFalsa[];

function animateFalso() {
  animacoes = [];
  const animate = vi.fn(function (this: Element, quadros: Keyframe[]) {
    const a = { el: this, quadros, cancel: vi.fn(), effect: { getComputedTiming: () => ({ progress: null }) } };
    animacoes.push(a);
    return a as unknown as Animation;
  });
  Object.defineProperty(Element.prototype, 'animate', { value: animate, configurable: true, writable: true });
  // happy-dom não mede caminho: o traço só precisa de um comprimento
  Object.defineProperty(Element.prototype, 'getTotalLength', { value: () => 100, configurable: true, writable: true });
  Object.defineProperty(Element.prototype, 'getPointAtLength', { value: () => ({ x: 0, y: 0 }), configurable: true, writable: true });
}

beforeEach(() => {
  document.body.innerHTML = '<section id="tela-mapa"></section>';
  raiz = document.getElementById('tela-mapa')!;
  raiz.innerHTML = MARCACAO_MAPA;
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  delete (Element.prototype as { animate?: unknown }).animate;
  delete (Element.prototype as { getTotalLength?: unknown }).getTotalLength;
  delete (Element.prototype as { getPointAtLength?: unknown }).getPointAtLength;
});

describe('cartão das etapas', () => {
  it('o cartão marca cada etapa só quando ela é avisada', () => {
    const c = criarCartao(raiz);
    c.etapa('ler');
    expect(visivel()).toBe(true);
    expect(marcas()).toEqual(['fazendo', '', '', '']);
    vi.advanceTimersByTime(10000);
    expect(marcas()).toEqual(['fazendo', '', '', '']);
    c.etapa('estradas');
    expect(marcas()).toEqual(['feito', 'fazendo', '', '']);
    c.etapa('desenho');
    expect(marcas()).toEqual(['feito', 'feito', 'feito', 'fazendo']);
    vi.advanceTimersByTime(10000);
    expect(marcas()).toEqual(['feito', 'feito', 'feito', 'fazendo']);
    // relógio em segundos com vírgula
    expect($('tempo').textContent).toMatch(/^\d+,\d s$/);
  });

  it('escolher fecha o cartão com ler feito', () => {
    const c = criarCartao(raiz);
    c.etapa('ler');
    c.etapa('escolher');
    expect(visivel()).toBe(false);
    expect(marcas()).toEqual(['feito', '', '', '']);
    // ao escolher a obra, o cartão volta com a 1ª etapa já feita
    c.etapa('estradas');
    expect(visivel()).toBe(true);
    expect(marcas()).toEqual(['feito', 'fazendo', '', '']);
  });

  it('pronto marca tudo e fecha', () => {
    const c = criarCartao(raiz);
    c.etapa('ler');
    c.etapa('desenho');
    c.etapa('pronto');
    expect(marcas()).toEqual(['feito', 'feito', 'feito', 'feito']);
    expect($('barra-etapas').style.transform).toBe('scaleX(1)');
    expect(visivel()).toBe(true);
    vi.advanceTimersByTime(600);
    expect(visivel()).toBe(false);
  });

  it('RF1: aviso sem pronto fecha o cartão', () => {
    const a = ligarAnimacao(raiz, () => false);
    a.etapa('ler');
    a.mudou({ ocupado: true, aviso: null, desenho: null, detalhe: null }, null);
    a.etapa('estradas');
    expect(visivel()).toBe(true);
    a.mudou({ ocupado: false, aviso: 'Não deu para ler o arquivo', desenho: null, detalhe: null }, null);
    expect(visivel()).toBe(false);
  });
});

describe('traço ao abrir', () => {
  it('RF2: abrir de novo no meio do traço para o anterior', () => {
    animateFalso();
    const svg = desenharSvg(D);
    document.body.append(svg);
    animarTraco(svg, { reduzir: false });
    const primeiras = [...animacoes];
    expect(primeiras.length).toBeGreaterThan(0);
    animarTraco(svg, { reduzir: false });
    for (const a of primeiras) expect(a.cancel).toHaveBeenCalled();
    // o desenho continua um só, com as camadas no lugar
    expect(svg.querySelectorAll('g[data-camada="ESTRADA"]').length).toBe(1);
  });

  it('parar deixa o desenho final', () => {
    animateFalso();
    const svg = desenharSvg(D);
    const antes = svg.outerHTML;
    const t = animarTraco(svg, { reduzir: false });
    t.parar();
    for (const a of animacoes) expect(a.cancel).toHaveBeenCalled();
    expect(svg.outerHTML).toBe(antes);
  });

  it('com reduzir não cria animação de transform nem de dashoffset', () => {
    animateFalso();
    const svg = desenharSvg(D);
    animarTraco(svg, { reduzir: true });
    const props = animacoes.flatMap((a) => a.quadros.flatMap((q) => Object.keys(q)));
    expect(props).not.toContain('transform');
    expect(props).not.toContain('strokeDashoffset');
  });

  it('sem Element.animate (navegador antigo) não quebra', () => {
    const svg = desenharSvg(D);
    expect(() => animarTraco(svg, { reduzir: false }).parar()).not.toThrow();
  });

  it('RF4: a câmera usa o centro da obra do desenho', () => {
    animateFalso();
    const svg = desenharSvg(D);
    animarTraco(svg, { reduzir: false });
    const camera = animacoes.find((a) => a.quadros.some((q) => String(q.transform).startsWith('scale(1.35')))!;
    expect(camera).toBeTruthy();
    const el = camera.el as SVGElement;
    expect(el.style.transformOrigin).toBe('50px 70px');
    expect(el.style.transformBox).toBe('view-box');
  });

  it('as estradas se desenham com o traço e a rota tem o ponto na frente', () => {
    animateFalso();
    const svg = desenharSvg(D);
    animarTraco(svg, { reduzir: false });
    const tracadas = animacoes.filter((a) => a.quadros.some((q) => 'strokeDashoffset' in q)).map((a) => a.el.parentElement!.getAttribute('data-camada'));
    expect(tracadas).toEqual(expect.arrayContaining(['ESTRADA', 'ESTRADA_EIXO', 'CARROÇAL', 'ROTA']));
    expect(svg.querySelector('.m-ponta')).not.toBeNull();
  });

  it('com detalhe, uma cortina abre de cima para baixo', () => {
    animateFalso();
    const svg = desenharSvg(D);
    animarTraco(svg, { reduzir: false, detalhe: [120, 40, 190, 75] });
    const cortina = svg.querySelector<SVGRectElement>('rect.m-cortina')!;
    expect(cortina.getAttribute('x')).toBe('120');
    expect(cortina.getAttribute('y')).toBe('5');
    expect(animacoes.some((a) => a.el === cortina)).toBe(true);
  });
});

describe('ligação com a tela', () => {
  it('o traço roda no primeiro desenho depois de "desenho"; ajuste depois não anima', () => {
    animateFalso();
    const a = ligarAnimacao(raiz, () => false);
    a.etapa('ler');
    a.etapa('desenho');
    const svg = desenharSvg(D);
    a.mudou({ ocupado: true, aviso: null, desenho: D, detalhe: null }, svg);
    const n = animacoes.length;
    expect(n).toBeGreaterThan(0);
    a.etapa('pronto');
    a.mudou({ ocupado: false, aviso: null, desenho: D, detalhe: null }, null);
    a.mudou({ ocupado: true, aviso: null, desenho: D, detalhe: null }, null);
    a.mudou({ ocupado: false, aviso: null, desenho: D, detalhe: null }, desenharSvg(D));
    expect(animacoes.length).toBe(n);
  });

  it('clique na prancha termina o traço na hora', () => {
    animateFalso();
    const a = ligarAnimacao(raiz, () => false);
    a.etapa('desenho');
    const svg = desenharSvg(D);
    $('palco').append(svg);
    a.mudou({ ocupado: true, aviso: null, desenho: D, detalhe: null }, svg);
    svg.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    for (const x of animacoes) expect(x.cancel).toHaveBeenCalled();
  });

  it('o fio corre com ocupado e para quando termina', () => {
    const fio = $('fio');
    ligarFio(fio, true);
    expect(fio.classList.contains('m-correndo')).toBe(true);
    ligarFio(fio, false);
    expect(fio.classList.contains('m-correndo')).toBe(false);
    // na tela: ajuste (sem cartão) liga o fio enquanto ocupado
    const a = ligarAnimacao(raiz, () => false);
    a.mudou({ ocupado: true, aviso: null, desenho: D, detalhe: null }, null);
    expect(fio.classList.contains('m-correndo')).toBe(true);
    a.mudou({ ocupado: false, aviso: null, desenho: D, detalhe: null }, null);
    expect(fio.classList.contains('m-correndo')).toBe(false);
  });
});
