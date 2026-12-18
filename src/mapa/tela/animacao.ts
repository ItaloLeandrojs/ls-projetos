// Movimento da tela do mapa: o cartão "Montando o mapa" (cada etapa só ganha ✓ quando o cálculo avisa), o traço
// sobre o desenho de verdade quando ele chega (≈1,6 s) e a linha fina no alto da prancha durante os ajustes.
// Nada disso mexe no desenho: parar() devolve o SVG exatamente como a prévia o fez.
import type { Desenho } from '../nucleo/tipos.ts';
import type { Etapa } from './estado.ts';
import { idMapa } from './marcacao.ts';
import { CORES, FUNDO_PREVIA } from './previa.ts';

const SVG = 'http://www.w3.org/2000/svg';
const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
const EASE_IN_OUT = 'cubic-bezier(0.77, 0, 0.175, 1)';
const EASE_MOLA = 'cubic-bezier(0.34, 1.4, 0.64, 1)';

const ORDEM = ['ler', 'estradas', 'rota', 'desenho'] as const;
const FECHA_DEPOIS_DO_PRONTO = 600; // ms com tudo ✓ antes de o cartão sumir

/** Caixa [x0, y0, x1, y1] em unidade da prancha, com o y para cima (como no DXF). */
export type CaixaPrancha = [number, number, number, number];

export interface Cartao {
  etapa(e: Etapa): void;
  fechar(): void;
  aberto(): boolean;
}

/** Cartão das etapas de `raiz` (a marcação da tela do mapa). */
export function criarCartao(raiz: HTMLElement): Cartao {
  const $ = (id: string) => raiz.querySelector<HTMLElement>(`#${idMapa(id)}`)!;
  const cartao = $('etapas');
  const tempo = $('tempo');
  const barra = $('barra-etapas');
  let relogio: ReturnType<typeof setInterval> | null = null;
  let fechamento: ReturnType<typeof setTimeout> | null = null;
  let t0 = 0;

  const escrever = () => {
    tempo.textContent = `${((Date.now() - t0) / 1000).toFixed(1).replace('.', ',')} s`;
  };
  const pararRelogio = () => {
    if (relogio !== null) clearInterval(relogio);
    relogio = null;
  };
  const cancelarFechamento = () => {
    if (fechamento !== null) clearTimeout(fechamento);
    fechamento = null;
  };
  // até `feitas` etapas com ✓; a de índice `fazendo` girando
  const marcar = (feitas: number, fazendo: number | null) => {
    ORDEM.forEach((id, i) => {
      const li = cartao.querySelector(`li[data-etapa="${id}"]`)!;
      li.classList.toggle('m-feito', i < feitas);
      li.classList.toggle('m-fazendo', i === fazendo);
    });
    barra.style.transform = `scaleX(${feitas / ORDEM.length})`;
  };
  const abrir = () => {
    cancelarFechamento();
    if (cartao.classList.contains('m-visivel')) return;
    cartao.classList.add('m-visivel');
    t0 = Date.now();
    escrever();
    pararRelogio();
    relogio = setInterval(escrever, 100);
  };
  const fechar = () => {
    cancelarFechamento();
    pararRelogio();
    cartao.classList.remove('m-visivel');
  };

  return {
    etapa(e) {
      if (e === 'escolher') {
        marcar(1, null);
        fechar();
      } else if (e === 'pronto') {
        marcar(ORDEM.length, null);
        pararRelogio();
        escrever();
        cancelarFechamento();
        fechamento = setTimeout(fechar, FECHA_DEPOIS_DO_PRONTO);
      } else {
        const i = ORDEM.indexOf(e);
        abrir();
        marcar(i, i);
      }
    },
    fechar,
    aberto: () => cartao.classList.contains('m-visivel'),
  };
}

/** Linha fina laranja no alto da prancha enquanto o cálculo trabalha num ajuste. */
export function ligarFio(fio: HTMLElement, ocupado: boolean): void {
  fio.classList.toggle('m-correndo', ocupado);
}

/** Um brilho passa uma vez no botão (Baixar DXF, quando o traço termina). */
export function brilhar(botao: HTMLElement): void {
  botao.classList.remove('m-brilha');
  void botao.offsetWidth; // recomeça a animação do CSS
  botao.classList.add('m-brilha');
  botao.addEventListener('animationend', () => botao.classList.remove('m-brilha'), { once: true });
}

export interface OpcoesTraco {
  reduzir: boolean;
  detalhe?: CaixaPrancha | null; // caixa do quadrinho da chegada, se o desenho tem detalhe
  aoTerminar?: () => void; // o traço chegou ao fim sozinho (não chamado por parar)
}

const emAndamento = new WeakMap<SVGSVGElement, () => void>();

/** Anima o desenho que acabou de chegar. parar() cancela tudo e deixa o desenho final. */
export function animarTraco(svg: SVGSVGElement, opcoes: OpcoesTraco): { parar(): void } {
  emAndamento.get(svg)?.(); // abrir de novo no meio do traço: o anterior para antes
  const animacoes: Animation[] = [];
  const relogios: ReturnType<typeof setTimeout>[] = [];
  const temporarios: Element[] = [];
  const comEstilo: SVGElement[] = []; // estilo posto só para animar: sai em parar()
  let camera: SVGGElement | null = null;
  let quadro = 0; // requestAnimationFrame do ponto da rota
  let parado = false;

  const parar = () => {
    if (parado) return;
    parado = true;
    emAndamento.delete(svg);
    for (const a of animacoes) a.cancel();
    for (const r of relogios) clearTimeout(r);
    if (quadro) cancelAnimationFrame(quadro);
    for (const el of temporarios) el.remove();
    for (const el of comEstilo) {
      for (const p of ['stroke-dasharray', 'transform-box', 'transform-origin']) el.style.removeProperty(p);
      if (el.getAttribute('style') === '') el.removeAttribute('style');
    }
    if (camera) {
      camera.replaceWith(...camera.childNodes);
      camera = null;
    }
  };
  const controle = { parar };
  if (typeof svg.animate !== 'function') return controle;
  emAndamento.set(svg, parar);

  const anima = (el: Element, quadros: Keyframe[], o: KeyframeAnimationOptions) => {
    const a = el.animate(quadros, { fill: 'both', ...o });
    animacoes.push(a);
    return a;
  };

  if (opcoes.reduzir) {
    // movimento reduzido: sem traço, câmera, onda nem brilho; só um esmaecer curto
    anima(svg, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease' });
    relogios.push(setTimeout(parar, 250));
    return controle;
  }

  const [, , w, h] = (svg.getAttribute('viewBox') ?? '0 0 0 0').split(/\s+/).map(Number);
  const camada = (c: string) => svg.querySelector<SVGGElement>(`g[data-camada="${c}"]`);
  const obra = camada('LOCAL_DA_OBRA')?.querySelector('circle');
  const telaPorUnidade = Math.abs(svg.getScreenCTM?.()?.a ?? 1) || 1; // pixels da tela por unidade da prancha
  const [ox, oy] = obra ? [Number(obra.getAttribute('cx')), Number(obra.getAttribute('cy'))] : [w / 2, h / 2];
  const rObra = obra ? Number(obra.getAttribute('r')) : 1;

  // câmera: tudo dentro de um <g> que começa perto da obra e abre até a prancha inteira
  camera = document.createElementNS(SVG, 'g');
  camera.setAttribute('class', 'm-camera');
  camera.append(...svg.childNodes);
  svg.append(camera);
  camera.style.transformBox = 'view-box';
  camera.style.transformOrigin = `${ox}px ${oy}px`;
  const cam = camera; // sai em parar(), devolvendo os filhos ao svg
  anima(svg, [{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: 'ease' });
  anima(cam, [{ transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 1500, delay: 80, easing: EASE_IN_OUT });

  // linhas se desenhando: as que já são tracejadas (só da prévia) só aparecem
  const tracar = (el: SVGGeometryElement, atraso: number, duracao: number, easing = EASE_OUT) => {
    if (el.hasAttribute('stroke-dasharray') || typeof el.getTotalLength !== 'function') {
      anima(el, [{ opacity: 0 }, { opacity: 1 }], { duration: duracao, delay: atraso, easing });
      return null;
    }
    // com vector-effect: non-scaling-stroke o tracejado é medido em pixels da tela: o comprimento vai para a tela,
    // com a folga do zoom maior da câmera (1,35), para a linha terminar inteira
    const L = el.getTotalLength() * (el.getAttribute('vector-effect') === 'non-scaling-stroke' ? telaPorUnidade * 1.35 : 1);
    el.style.strokeDasharray = `${L} ${L}`;
    comEstilo.push(el);
    return anima(el, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: duracao, delay: atraso, easing });
  };
  const linhas = (c: string) => [...(camada(c)?.querySelectorAll<SVGGeometryElement>('polyline, polygon') ?? [])];
  // cascata espalhada pelo tempo, qualquer que seja o número de linhas
  const cascata = (els: SVGGeometryElement[], inicio: number, espalho: number, duracao: number) =>
    els.forEach((el, i) => tracar(el, inicio + (els.length > 1 ? (i / (els.length - 1)) * espalho : 0), duracao));
  cascata(linhas('ESTRADA'), 150, 350, 550);
  cascata(linhas('ESTRADA_EIXO'), 180, 350, 550);
  cascata(linhas('CARROÇAL'), 560, 150, 350);

  // nomes
  const cidade = camada('CIDADE');
  if (cidade) anima(cidade, [{ opacity: 0 }, { opacity: 1 }], { duration: 250, delay: 650, easing: EASE_OUT });
  const textos = [...(camada('TEXTO')?.querySelectorAll('text') ?? [])];
  textos.forEach((t, i) =>
    anima(t, [{ opacity: 0, transform: `translateY(${num(h * 0.006)}px)` }, { opacity: 1, transform: 'none' }],
      { duration: 180, delay: 660 + (textos.length > 1 ? (i / (textos.length - 1)) * 200 : 0), easing: EASE_OUT }));
  const titulo = camada('TITULO');
  if (titulo) anima(titulo, [{ opacity: 0 }, { opacity: 1 }], { duration: 250, delay: 700, easing: EASE_OUT });

  // rota até a obra, com um ponto na frente da mais longa
  const rotas = linhas('ROTA');
  let principal: { el: SVGGeometryElement; L: number; a: Animation } | null = null;
  for (const r of rotas) {
    const a = tracar(r, 880, 400, EASE_IN_OUT);
    if (a && typeof r.getPointAtLength === 'function') {
      const L = r.getTotalLength(); // em unidade da prancha
      if (!principal || L > principal.L) principal = { el: r, L, a };
    }
  }
  if (principal) {
    const { el, L, a } = principal;
    const ponta = document.createElementNS(SVG, 'circle');
    ponta.setAttribute('class', 'm-ponta');
    ponta.setAttribute('r', num(rObra * 0.6));
    ponta.setAttribute('fill', CORES.ROTA);
    ponta.setAttribute('stroke', FUNDO_PREVIA);
    ponta.setAttribute('vector-effect', 'non-scaling-stroke');
    ponta.setAttribute('opacity', '0');
    cam.append(ponta);
    temporarios.push(ponta);
    const seguir = () => {
      const t = a.effect?.getComputedTiming().progress;
      if (t == null) {
        quadro = requestAnimationFrame(seguir);
        return;
      }
      const p = el.getPointAtLength(L * Math.min(1, Math.max(0, t)));
      ponta.setAttribute('cx', num(p.x));
      ponta.setAttribute('cy', num(p.y));
      ponta.setAttribute('opacity', t < 1 ? '1' : '0');
      if (t < 1) quadro = requestAnimationFrame(seguir);
    };
    relogios.push(setTimeout(() => (quadro = requestAnimationFrame(seguir)), 880));
  }

  // a obra aparece com uma onda
  const grupoObra = camada('LOCAL_DA_OBRA');
  if (grupoObra) {
    grupoObra.style.transformBox = 'view-box';
    grupoObra.style.transformOrigin = `${ox}px ${oy}px`;
    comEstilo.push(grupoObra);
    anima(grupoObra, [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1)' }],
      { duration: 190, delay: 1250, easing: EASE_MOLA });
    const onda = document.createElementNS(SVG, 'circle');
    onda.setAttribute('class', 'm-onda');
    onda.setAttribute('cx', num(ox));
    onda.setAttribute('cy', num(oy));
    onda.setAttribute('r', num(rObra));
    onda.setAttribute('fill', 'none');
    onda.setAttribute('stroke', CORES.LOCAL_DA_OBRA);
    onda.setAttribute('vector-effect', 'non-scaling-stroke');
    onda.setAttribute('opacity', '0');
    cam.append(onda);
    temporarios.push(onda);
    anima(onda, [{ opacity: 0.9, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(4.5)' }],
      { duration: 400, delay: 1265, easing: EASE_OUT, fill: 'none' });
    onda.style.transformBox = 'fill-box';
    onda.style.transformOrigin = '50% 50%';
  }

  // o detalhe abre como uma cortina: uma folha do papel por cima dele encolhe para baixo
  if (opcoes.detalhe) {
    const [x0, y0, x1, y1] = opcoes.detalhe;
    const cortina = document.createElementNS(SVG, 'rect');
    cortina.setAttribute('class', 'm-cortina');
    cortina.setAttribute('x', num(x0));
    cortina.setAttribute('y', num(h - y1));
    cortina.setAttribute('width', num(x1 - x0));
    cortina.setAttribute('height', num(y1 - y0));
    cortina.setAttribute('fill', FUNDO_PREVIA);
    cortina.style.transformBox = 'fill-box';
    cortina.style.transformOrigin = '50% 100%';
    cam.append(cortina);
    temporarios.push(cortina);
    anima(cortina, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(0)' }], { duration: 260, delay: 1340, easing: EASE_IN_OUT });
  }

  relogios.push(setTimeout(() => {
    parar();
    opcoes.aoTerminar?.();
  }, 1700));
  return controle;
}

const num = (v: number) => String(Number(v.toFixed(4)));

/** O que a ligação precisa saber do estado. `detalhe`: caixa do quadrinho na prancha, ou null. */
export interface EstadoParaAnimar {
  ocupado: boolean;
  aviso: string | null;
  desenho: Desenho | null;
  detalhe: CaixaPrancha | null;
}

/**
 * Liga o movimento à tela. O traço só roda no primeiro desenho depois de um aviso de `desenho` (abrir o arquivo ou
 * escolher a obra); os ajustes usam só o fio. Clique, roda do mouse ou tecla na prancha termina o traço na hora.
 * `svgNovo` em mudou(): o SVG que a prévia acabou de pôr no palco (null quando não trocou).
 */
export function ligarAnimacao(raiz: HTMLElement, reduzir: () => boolean) {
  const $ = (id: string) => raiz.querySelector<HTMLElement>(`#${idMapa(id)}`)!;
  const cartao = criarCartao(raiz);
  const fio = $('fio');
  const baixar = $('baixar');
  let tracoPendente = false;
  let esperandoPronto = false;
  let ocupadoAntes = false;
  let traco: { parar(): void } | null = null;

  const interromper = () => {
    traco?.parar();
    traco = null;
  };
  const prancha = $('prancha');
  for (const tipo of ['pointerdown', 'wheel', 'keydown']) prancha.addEventListener(tipo, interromper, { capture: true, passive: true });

  return {
    etapa(e: Etapa): void {
      cartao.etapa(e);
      if (e === 'ler') interromper();
      if (e === 'desenho') tracoPendente = true;
      esperandoPronto = e !== 'pronto' && e !== 'escolher';
    },
    mudou(e: EstadoParaAnimar, svgNovo: SVGSVGElement | null): void {
      // o cálculo terminou sem o pronto (erro, aviso): o cartão não fica girando
      if (ocupadoAntes && !e.ocupado && esperandoPronto) {
        esperandoPronto = false;
        tracoPendente = false;
        cartao.fechar();
      }
      ocupadoAntes = e.ocupado;
      ligarFio(fio, e.ocupado && !cartao.aberto());
      if (!svgNovo) return;
      interromper(); // o SVG anterior saiu do palco
      if (tracoPendente && e.desenho) {
        tracoPendente = false;
        const sem = reduzir();
        traco = animarTraco(svgNovo, { reduzir: sem, detalhe: e.detalhe, aoTerminar: sem ? undefined : () => brilhar(baixar) });
      }
    },
  };
}
