// Mapa SVG em coordenada UTM (y invertido), com arrastar e roda do mouse para zoom.
// Mostra os vãos (cor por tipo e situação), os postes, os contornos das áreas a até 1 km e as estradas da base.
// Tamanhos de traço são em pixels (vector-effect), nunca em metros.
import { aguaAjustada, comMargem, type AppProposta } from '../nucleo/app.ts';
import { ehAgua } from '../nucleo/areas.ts';
import type { Aresta, Janela } from '../nucleo/base.ts';
import { BORDA_CURTA } from '../nucleo/margem.ts';
import type { Poste, Pt, Rede, Vao } from '../nucleo/tipos.ts';
import { TEXTOS_SATELITE } from '../regras/textos-margem.ts';
import type { Retrato } from './estado.ts';
import { quadroAcima, quadrosVisiveis, type Quadro } from './satelite.ts';

export interface AcoesMapa {
  marcarVao(id: string): void;
  /** Clique no mapa com um modo ativo (árvore sem GPS, limpeza de faixa, margem do rio ou UC), em UTM. */
  clicarNoMapa?(p: Pt): void;
  /** Duplo clique com um modo de desenho ativo: fecha a limpeza de faixa ou a margem do rio. */
  fecharDesenho?(): void;
  /** A pessoa mudou a borda do rio dessa água (bolinha arrastada, criada ou apagada). Só ao soltar. */
  moverMargem?(aguaId: number, borda: Pt[]): void;
  /** O satélite ligou ou desligou (o botão, ou sozinho quando a obra muda). */
  aoMudarSatelite?(ligado: boolean): void;
}
export type EntradaMapa = Pick<Retrato, 'base' | 'rede'> & Partial<Pick<Retrato, 'apps' | 'arvores' | 'limpeza' | 'modoMapa' | 'projeto'>> & {
  /** Parte 2: a UC do cliente (5a), os outros blocos de UC achados no DXF e o modo de clique da UC. */
  uc?: Pt | null; candidatosUc?: Pt[]; marcandoUc?: boolean;
  /** Passo 6b aberto: o quadro de cada folha da planta (caixa em UTM: x0, y0, x1, y1) com o rótulo. Sem isso, nada é desenhado. */
  folhas?: { caixa: [number, number, number, number]; rotulo: string }[];
};
export interface Mapa {
  elemento: SVGSVGElement;
  atualizar(r: EntradaMapa): void;
  definirEstradas(arestas: Aresta[]): void;
  ajustar(): void;
  /** Liga ou desliga a imagem de satélite no fundo. Só ligado o mapa pede alguma coisa à internet. */
  mostrarSatelite(sim: boolean): void;
}

const NS = 'http://www.w3.org/2000/svg';
const RAIO_AREAS = 1000; // m: áreas com a caixa a até isso da rede entram no mapa
const PASSO_MIN = 2; // m: vértices mais perto que isso saem do desenho (contornos enormes)
const LIMITE_ARRASTO = 4; // px: menos que isso ainda é clique
const ASPECTO_PADRAO = 0.7;
const NIVEIS_ACIMA = 3; // quantos zooms o satélite recua onde não há foto
const ESPERA_SATELITE = 150; // ms depois do último zoom ou arrasto
const LARGURA_PADRAO = 1000; // px: tela ainda sem tamanho

type Caixa = [number, number, number, number];

function el(tag: string, attrs: Record<string, string | number> = {}, filhos: (Node | string)[] = []): SVGElement {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  for (const f of filhos) e.append(f);
  return e as SVGElement;
}
const titulo = (t: string) => el('title', {}, [t]);

// y vai negado: o SVG cresce para baixo e o norte fica em cima
const ponto = (p: Pt): string => `${p[0].toFixed(2)},${(-p[1]).toFixed(2)}`;
const pontos = (ps: Pt[]): string => ps.map(ponto).join(' ');
const caminho = (poligonos: Pt[][][]): string =>
  poligonos.map((aneis) => aneis.map((anel) => `M${pontos(alivia(anel)).replace(/ /g, ' L')}Z`).join(' ')).join(' ');
const marca = (p: Pt): string => `M${ponto(p).replace(',', ' ')} l0 0`; // traço de tamanho zero: o ponto é a ponta redonda, em pixels

// o trecho da borda mais perto do clique: a bolinha nova entra depois do ponto que começa esse trecho
function trechoMaisPerto(borda: Pt[], p: Pt): number {
  let melhor = 0;
  let dMin = Infinity;
  for (let i = 0; i + 1 < borda.length; i++) {
    const [a, b] = [borda[i], borda[i + 1]];
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
    const d = Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
    if (d < dMin) { dMin = d; melhor = i; }
  }
  return melhor;
}

function alivia(anel: Pt[]): Pt[] {
  const r: Pt[] = [];
  for (const p of anel) {
    const u = r[r.length - 1];
    if (!u || Math.hypot(p[0] - u[0], p[1] - u[1]) >= PASSO_MIN) r.push(p);
  }
  return r.length >= 3 ? r : anel;
}

// Só os vãos enquadram a obra; poste novo entra se não houver vão. Poste existente solto no desenho
// (o DXF traz postes do Ceará inteiro) nunca entra: abriria o mapa em centenas de km.
export function caixaDaRede(rede: Rede): Caixa | null {
  const c: Caixa = [Infinity, Infinity, -Infinity, -Infinity];
  const ve = (p: Pt) => {
    if (p[0] < c[0]) c[0] = p[0];
    if (p[1] < c[1]) c[1] = p[1];
    if (p[0] > c[2]) c[2] = p[0];
    if (p[1] > c[3]) c[3] = p[1];
  };
  for (const v of rede.vaos) v.pts.forEach(ve);
  if (!Number.isFinite(c[0])) {
    const novos = rede.postes.filter((p) => p.novo);
    (novos.length ? novos : rede.postes).forEach((p) => ve(p.ponto));
  }
  return Number.isFinite(c[0]) ? c : null;
}

const cruza = (a: Caixa, b: Caixa, folga = 0): boolean => a[0] <= b[2] + folga && a[2] >= b[0] - folga && a[1] <= b[3] + folga && a[3] >= b[1] - folga;

export const SITUACAO_TEXTO: Record<Vao['situacao'], string> = {
  novo: 'Nova (1)', existente: 'Existente', realocado: 'Realocada (2)', retirado: 'Retirada (3)',
  troca: 'Troca (3)→(1)', // aprovado pelo Italo, 02/12/2026
};
export const TIPO_TEXTO: Record<string, string> = { MT: 'MT', BT: 'BT', CONJ: 'Conjugada' };

export function classeDoVao(v: Vao): string {
  // troca: tracejado na cor do tipo, fora da conta; sem tipo não há cor, fica como fora
  if (v.situacao === 'troca') return v.tipo === null ? 'vao fora' : `vao troca ${v.tipo.toLowerCase()}`;
  if (v.situacao !== 'novo') return 'vao fora';
  if (v.tipo === null) return 'vao sem-tipo';
  return `vao ${v.tipo.toLowerCase()}`;
}

export function criarMapa(raiz: HTMLElement, acoes: AcoesMapa, aoMoverMouse: (p: Pt | null) => void = () => {}): Mapa {
  const svg = el('svg', { class: 'mapa', role: 'img', 'aria-label': 'Mapa da rede, das áreas protegidas e das estradas' }) as SVGSVGElement;
  const gSatelite = el('g', { class: 'satelite' });
  const gEstradas = el('g', { class: 'estradas' });
  const gAreas = el('g', { class: 'areas' });
  const gApps = el('g', { class: 'apps' });
  const gBordas = el('g', { class: 'bordas' }); // embaixo dos vãos: onde a borda cruza a rede, o clique é do vão
  const gVaos = el('g', { class: 'vaos' });
  const gPostes = el('g', { class: 'postes' });
  const gArvores = el('g', { class: 'arvores' });
  const gUcs = el('g', { class: 'ucs' });
  const gFolhas = el('g', { class: 'folhas' });
  const gBolas = el('g', { class: 'bolas' }); // por cima de tudo: é o que se arrasta
  svg.append(gSatelite, gEstradas, gAreas, gApps, gBordas, gVaos, gPostes, gArvores, gUcs, gFolhas, gBolas);
  const paragrafo = (classe: string, texto: string): HTMLElement => {
    const p = document.createElement('p');
    p.className = classe; p.textContent = texto; p.hidden = true;
    return p;
  };
  const credito = paragrafo('credito-satelite', TEXTOS_SATELITE.credito);
  const semImagem = paragrafo('aviso-satelite', TEXTOS_SATELITE.semImagem);
  semImagem.setAttribute('role', 'status');
  raiz.append(svg, credito, semImagem);

  let vb = { x: 0, y: -1000, w: 2000 }; // viewBox: canto, largura; a altura vem do formato da tela
  let chaveAjuste = '';
  let chaveAreas = '';
  let ultimaBase: EntradaMapa['base'] = null;
  let ultimasApps: NonNullable<EntradaMapa['apps']> = [];
  let arrasto: { proposta: AppProposta } | null = null; // a bolinha da margem que está sendo arrastada
  let modoAtivo = false; // há um modo de clique: o clique no mapa não troca a marca do vão

  let satelite: { origem: Pt } | null = null; // ligado: a origem da obra, já com o y do SVG
  const semFoto = new Set<string>(); // endereços que a Esri não tem: no lugar entra o quadro do zoom anterior
  let esgotados: Quadro[] = []; // os da tela que não vieram em zoom nenhum
  let esperaSatelite: ReturnType<typeof setTimeout> | undefined;
  let ultimoProjeto: EntradaMapa['projeto'] = null;
  let caixaAtual: Caixa | null = null;

  const aspecto = (): number => {
    const r = svg.getBoundingClientRect();
    return r.width > 0 && r.height > 0 ? r.height / r.width : ASPECTO_PADRAO;
  };
  const aplicar = () => {
    svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.w * aspecto()}`);
    // o rótulo da folha tem sempre 13 px na tela, qualquer que seja o zoom
    const px = metrosPorPx() * 13;
    for (const t of gFolhas.querySelectorAll('text')) {
      const topo = Number(t.getAttribute('data-topo'));
      t.setAttribute('font-size', px.toFixed(3));
      t.setAttribute('y', (topo + px * 1.3).toFixed(2));
    }
    if (satelite) {
      clearTimeout(esperaSatelite);
      esperaSatelite = setTimeout(desenharSatelite, ESPERA_SATELITE);
    }
  };

  // o próprio quadro, ou o primeiro de cima que não se sabe que falta
  function comFoto(q: Quadro): Quadro | null {
    let achado: Quadro | null = q;
    while (achado && semFoto.has(achado.url)) achado = achado.z > q.z - NIVEIS_ACIMA ? quadroAcima(achado) : null;
    return achado;
  }

  // Satélite: só ligado existe <image>, e só dos quadros que aparecem na tela.
  function desenharSatelite() {
    clearTimeout(esperaSatelite);
    if (!satelite) return;
    const h = vb.w * aspecto();
    const daTela = quadrosVisiveis([vb.x, -(vb.y + h), vb.x + vb.w, -vb.y], svg.getBoundingClientRect().width || LARGURA_PADRAO);
    esgotados = daTela.filter((q) => comFoto(q) === null);
    // vários quadros sem foto caem no mesmo quadro de cima: cada endereço entra uma vez
    const quadros = [...new Map(daTela.map(comFoto).filter((q) => q !== null).map((q) => [q.url, q])).values()];
    const [ox, oy] = satelite.origem;
    const tem = new Map([...gSatelite.querySelectorAll('image')].map((i) => [i.getAttribute('href'), i]));
    const querem = new Set(quadros.map((q) => q.url));
    for (const [url, i] of tem) {
      if (querem.has(url!)) { i.removeAttribute('data-velho'); continue; }
      // o quadro que saiu da tela fica por baixo até o novo chegar: o fundo não pisca no zoom
      if (i.hasAttribute('data-velho') || !i.hasAttribute('data-chegou')) i.remove(); else i.setAttribute('data-velho', '');
    }
    for (const q of quadros) {
      if (tem.has(q.url)) continue;
      const [a, b, c, d, e, f] = q.matriz;
      // 1,003: um fio de sobra, para não aparecer emenda entre os quadros. A posição sai da origem da obra: em coordenada
      // UTM inteira (milhões) o navegador perde a casa decimal (ver o losango da UC)
      const img = el('image', { href: q.url, 'data-z': q.z, width: 1.003, height: 1.003, preserveAspectRatio: 'none', transform: `matrix(${a} ${b} ${c} ${d} ${e - ox} ${f - oy})` });
      img.addEventListener('load', () => { img.setAttribute('data-chegou', ''); conferirSatelite(); });
      img.addEventListener('error', () => {
        if (!img.isConnected) return; // resposta de quadro que já saiu da tela
        semFoto.add(q.url);
        desenharSatelite();
      });
      // o de zoom menor fica por baixo: não tampa o vizinho mais nítido
      gSatelite.insertBefore(img, [...gSatelite.children].find((i) => Number(i.getAttribute('data-z')) > q.z) ?? null);
    }
    conferirSatelite();
  }

  function conferirSatelite() {
    const atuais = [...gSatelite.querySelectorAll('image:not([data-velho])')];
    const chegou = atuais.some((i) => i.hasAttribute('data-chegou'));
    if (chegou) semImagem.hidden = true;
    if ((atuais.length === 0 && esgotados.length === 0) || !atuais.every((i) => i.hasAttribute('data-chegou'))) return;
    // todos os quadros da tela responderam: só avisa se nenhum veio
    semImagem.hidden = chegou;
    for (const i of gSatelite.querySelectorAll('image[data-velho]')) i.remove();
    // sem foto em zoom nenhum é falta de internet, não de foto: na próxima vez que a tela andar, é pedido de novo
    for (const q of esgotados) for (let i: Quadro | null = q; i; i = quadroAcima(i)) semFoto.delete(i.url);
  }

  function mostrarSatelite(sim: boolean) {
    const liga = sim && caixaAtual !== null;
    if (liga === (satelite !== null)) return;
    clearTimeout(esperaSatelite);
    if (liga) {
      satelite = { origem: [Math.round(caixaAtual![0]), -Math.round(caixaAtual![1])] };
      gSatelite.setAttribute('transform', `translate(${satelite.origem.join(',')})`);
    } else {
      satelite = null;
      semFoto.clear();
      gSatelite.replaceChildren();
    }
    credito.hidden = !liga;
    semImagem.hidden = true;
    svg.classList.toggle('com-satelite', liga);
    desenharSatelite();
    acoes.aoMudarSatelite?.(liga);
  }
  // o svg muda de tamanho sem o zoom mudar (janela, painel): o rótulo é refeito para continuar com 13 px
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => aplicar()).observe(svg);
  const metrosPorPx = (): number => {
    const r = svg.getBoundingClientRect();
    return r.width > 0 ? vb.w / r.width : 1;
  };
  const deTela = (cx: number, cy: number): Pt => {
    const r = svg.getBoundingClientRect();
    const m = metrosPorPx();
    return [vb.x + (cx - r.left) * m, -(vb.y + (cy - r.top) * m)];
  };

  function ajustar() {
    if (!caixaAtual) return;
    const [x0, y0, x1, y1] = caixaAtual;
    const a = aspecto();
    const w = Math.max(x1 - x0, (y1 - y0) / a, 60) * 1.2;
    const h = w * a;
    vb = { x: (x0 + x1) / 2 - w / 2, y: -((y0 + y1) / 2) - h / 2, w };
    aplicar();
  }

  function desenharAreas(base: NonNullable<EntradaMapa['base']>, caixa: Caixa) {
    gAreas.replaceChildren();
    for (const a of base.areas) {
      if (!cruza(a.caixa, caixa, RAIO_AREAS)) continue;
      const agua = ehAgua(a) !== null;
      const classe = agua ? 'area agua' : 'area';
      const nome = a.nome || 'Área sem nome';
      if (a.poligonos.length) {
        const d = a.poligonos
          .map((aneis) => aneis.map((anel) => `M${pontos(alivia(anel)).replace(/ /g, ' L')}Z`).join(' '))
          .join(' ');
        gAreas.append(el('path', { class: classe, d, 'fill-rule': 'evenodd' }, [titulo(nome)]));
      }
      for (const l of a.linhas) gAreas.append(el('polyline', { class: `${classe} linha`, points: pontos(l) }, [titulo(nome)]));
    }
  }

  // APP proposta (tracejada) ou confirmada (cheia); a recusada não aparece
  function desenharApps(apps: NonNullable<EntradaMapa['apps']>) {
    gApps.replaceChildren(); gBordas.replaceChildren(); gBolas.replaceChildren();
    for (const a of apps) {
      if (a.resposta === 'recusada') continue;
      const { margem, agua } = a.proposta;
      const rotulo = `APP de ${a.proposta.agua.nome}, ${a.proposta.largura} m (${a.resposta === 'confirmada' ? 'confirmada' : 'proposta'})`;
      if (margem) gApps.append(el('path', { class: 'rio', 'data-rio': agua.id, 'fill-rule': 'evenodd' }, [titulo(agua.nome)]));
      gApps.append(el('path', { class: `app ${a.resposta}`, 'data-app': agua.id, 'fill-rule': 'evenodd' }, [titulo(rotulo)]));
      if (margem && a.resposta === 'pendente' && !modoAtivo) {
        gBordas.append(el('polyline', { class: 'margem', 'data-borda': agua.id }));
        gBordas.append(el('polyline', { class: 'margem-toque', 'data-borda': agua.id, 'data-margem': agua.id }, [titulo('Beira do rio. Clique para criar uma bolinha.')]));
        margem.borda.forEach((_, i) => gBolas.append(el('g', { class: 'bola', 'data-bola': i, 'data-agua': agua.id }, [
          el('path', { class: 'bola-toque' }, [titulo('Arraste até a beira do rio. Duplo clique apaga.')]),
          el('path', { class: 'bola-borda' }), el('path', { class: 'bola-miolo' }),
        ])));
      }
      tracarApp(a.proposta);
    }
    if (arrasto) tracarApp(arrasto.proposta); // redesenhou no meio do arrasto: a margem segue onde está o dedo
  }

  // o traço de uma APP nos elementos que já existem; no arrasto da bolinha é só isto que muda
  function tracarApp(p: AppProposta) {
    const { id } = p.agua;
    gApps.querySelector(`[data-app="${id}"]`)?.setAttribute('d', caminho(p.poligonos));
    if (!p.margem) return;
    gApps.querySelector(`[data-rio="${id}"]`)?.setAttribute('d', caminho(aguaAjustada(p).poligonos));
    const { borda } = p.margem;
    for (const l of gBordas.querySelectorAll(`[data-borda="${id}"]`)) l.setAttribute('points', pontos(borda));
    gBolas.querySelectorAll(`[data-agua="${id}"]`).forEach((b, i) => {
      if (borda[i]) for (const c of b.querySelectorAll('path')) c.setAttribute('d', marca(borda[i]));
    });
  }

  // árvores com ponto, limpezas fechadas e a limpeza que está sendo desenhada
  function desenharArvores(arvores: NonNullable<EntradaMapa['arvores']>, limpeza: Pt[][], modo: EntradaMapa['modoMapa']) {
    gArvores.replaceChildren();
    for (const l of limpeza) {
      gArvores.append(el('polygon', { class: 'limpeza', points: pontos(l) }, [titulo('Limpeza de faixa')]));
    }
    if ((modo?.t === 'limpeza' || modo?.t === 'margem') && modo.pts.length > 0) {
      const daMargem = modo.t === 'margem';
      gArvores.append(el('polyline', { class: daMargem ? 'margem rascunho' : 'limpeza rascunho', points: pontos(modo.pts) }));
      for (const p of modo.pts) gArvores.append(el('path', { class: daMargem ? 'bola-borda' : 'arvore-ponto rascunho', d: marca(p) }));
    }
    for (const a of arvores) {
      if (!a.ponto) continue;
      const rotulo = `${a.especie.trim() || 'Árvore'}: ${a.intervencao === 'supressao' ? 'supressão' : 'poda'}`;
      gArvores.append(el('path', { class: `arvore-ponto ${a.intervencao}`, d: `M${ponto(a.ponto).replace(',', ' ')} l0 0` }, [titulo(rotulo)]));
    }
  }

  // UC do cliente: losango amarelo (um traço mínimo na diagonal, com ponta quadrada); outro bloco de UC: anel claro
  function desenharUcs(uc: Pt | null, candidatos: Pt[]) {
    gUcs.replaceChildren();
    const mesmo = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.01;
    candidatos.forEach((p, i) => {
      if (uc && mesmo(p, uc)) return;
      const d = `M${ponto(p).replace(',', ' ')} l0 0`;
      gUcs.append(el('path', { class: 'uc-cand', d }, [titulo(`Bloco de UC ${i + 1} do desenho, não escolhido`)]));
      gUcs.append(el('path', { class: 'uc-miolo', d }));
    });
    if (uc) {
      // o traço mínimo vai em coordenada local: somado à coordenada UTM (9 milhões) ele some no float do navegador e vira quadrado
      const attrs = { d: 'M0 0 l0.001 0.001', transform: `translate(${ponto(uc)})` };
      gUcs.append(el('path', { class: 'uc-borda', ...attrs }));
      gUcs.append(el('path', { class: 'uc', ...attrs }, [titulo('UC do cliente')]));
    }
  }

  // o quadro de cada folha da planta: tracejado, com o rótulo no canto de cima
  function desenharFolhas(folhas: NonNullable<EntradaMapa['folhas']>) {
    gFolhas.replaceChildren();
    for (const f of folhas) {
      const [x0, y0, x1, y1] = f.caixa;
      gFolhas.append(el('rect', { class: 'folha-quadro', x: x0.toFixed(2), y: (-y1).toFixed(2), width: (x1 - x0).toFixed(2), height: (y1 - y0).toFixed(2) }, [titulo(f.rotulo)]));
      gFolhas.append(el('text', { class: 'folha-rotulo', x: (x0 + metrosPorPx() * 6).toFixed(2), 'data-topo': (-y1).toFixed(2) }, [f.rotulo]));
    }
    aplicar();
  }

  function desenharRede(rede: Rede) {
    gVaos.replaceChildren();
    gPostes.replaceChildren();
    for (const v of rede.vaos) {
      const rotulo = `${v.id}: ${v.tipo ? TIPO_TEXTO[v.tipo] : 'sem tipo'} · ${SITUACAO_TEXTO[v.situacao]}`;
      gVaos.append(el('polyline', { class: classeDoVao(v), points: pontos(v.pts) }));
      // área de toque larga e transparente: é nela que o clique cai
      gVaos.append(el('polyline', { class: 'toque', 'data-vao': v.id, points: pontos(v.pts) }, [titulo(`${rotulo}. Clique para mudar.`)]));
    }
    for (const p of rede.postes) gPostes.append(poste(p));
  }

  function poste(p: Poste): SVGElement {
    const classe = p.aConfirmar ? 'poste a-confirmar' : p.novo ? 'poste novo' : 'poste';
    const rotulo = `${p.numero ? `Poste ${p.numero}` : `Poste ${p.id}`}${p.aConfirmar ? ' (ponto sem nome, confirmar)' : p.novo ? ' novo' : ''}`;
    return el('path', { class: classe, d: `M${ponto(p.ponto).replace(',', ' ')} l0 0` }, [titulo(rotulo)]);
  }

  // clique x arrasto: o clique só vale se o mouse não andou
  let arrastou = false;
  svg.addEventListener('pointerdown', (e: Event) => {
    const ev = e as MouseEvent;
    if (ev.button > 0) return;
    arrastou = false;
    let x = ev.clientX, y = ev.clientY;
    const mexe = (m: Event) => {
      const me = m as MouseEvent;
      const dx = me.clientX - x, dy = me.clientY - y;
      if (!arrastou && Math.hypot(me.clientX - ev.clientX, me.clientY - ev.clientY) < LIMITE_ARRASTO) return;
      arrastou = true;
      const k = metrosPorPx();
      vb = { ...vb, x: vb.x - dx * k, y: vb.y - dy * k };
      x = me.clientX; y = me.clientY;
      aplicar();
    };
    const solta = () => {
      window.removeEventListener('pointermove', mexe);
      window.removeEventListener('pointerup', solta);
      window.removeEventListener('pointercancel', solta);
    };
    window.addEventListener('pointermove', mexe);
    window.addEventListener('pointerup', solta);
    window.addEventListener('pointercancel', solta);
  });

  svg.addEventListener('click', (e: Event) => {
    if (arrastou) { arrastou = false; return; }
    if (modoAtivo) {
      const ev = e as MouseEvent;
      if (ev.detail >= 2) return; // o segundo clique do duplo clique não é um vértice novo
      acoes.clicarNoMapa?.(deTela(ev.clientX, ev.clientY));
      return;
    }
    const borda = (e.target as Element | null)?.closest?.('[data-margem]');
    if (borda) {
      const ev = e as MouseEvent;
      const p = propostaPendente(borda.getAttribute('data-margem'));
      if (ev.detail >= 2 || !p?.margem) return;
      const novo = deTela(ev.clientX, ev.clientY);
      const i = trechoMaisPerto(p.margem.borda, novo);
      acoes.moverMargem?.(p.agua.id, [...p.margem.borda.slice(0, i + 1), novo, ...p.margem.borda.slice(i + 1)]);
      return;
    }
    const alvo = (e.target as Element | null)?.closest?.('[data-vao]');
    const id = alvo?.getAttribute('data-vao');
    if (id) acoes.marcarVao(id);
  });

  svg.addEventListener('dblclick', (e: Event) => {
    if (!modoAtivo) return;
    e.preventDefault();
    acoes.fecharDesenho?.();
  });

  // margem do rio: só a APP pendente se mexe
  const propostaPendente = (id: string | null | undefined): AppProposta | null =>
    ultimasApps.find((a) => a.resposta === 'pendente' && String(a.proposta.agua.id) === id)?.proposta ?? null;
  const daBola = (e: Event): { p: AppProposta; borda: Pt[]; i: number } | null => {
    const bola = (e.target as Element | null)?.closest?.('[data-bola]');
    const p = propostaPendente(bola?.getAttribute('data-agua'));
    return bola && p?.margem ? { p, borda: p.margem.borda, i: Number(bola.getAttribute('data-bola')) } : null;
  };

  gBolas.addEventListener('dblclick', (e: Event) => {
    e.preventDefault(); e.stopPropagation();
    const b = daBola(e);
    if (b && b.borda.length > BORDA_CURTA) acoes.moverMargem?.(b.p.agua.id, b.borda.filter((_, k) => k !== b.i));
  });

  gBolas.addEventListener('pointerdown', (e: Event) => {
    const ev = e as MouseEvent;
    e.stopPropagation(); // a bolinha anda, o mapa não
    const b = daBola(e);
    if (ev.button > 0 || !b || arrasto) return;
    arrastou = false;
    const { p, borda, i } = b;
    const de = deTela(ev.clientX, ev.clientY);
    let nova = borda;
    const mexe = (m: Event) => {
      const me = m as MouseEvent;
      if (!arrastou && Math.hypot(me.clientX - ev.clientX, me.clientY - ev.clientY) < LIMITE_ARRASTO) return;
      arrastou = true;
      const ate = deTela(me.clientX, me.clientY);
      // a bolinha anda o mesmo que o dedo: não pula para baixo dele quando ele pega a beirada dela
      nova = borda.map((q, k): Pt => (k === i ? [q[0] + ate[0] - de[0], q[1] + ate[1] - de[1]] : q));
      arrasto = { proposta: comMargem(p, { ...p.margem!, borda: nova, ajustada: true }) };
      tracarApp(arrasto.proposta);
    };
    const solta = (fim: Event) => {
      window.removeEventListener('pointermove', mexe);
      window.removeEventListener('pointerup', solta);
      window.removeEventListener('pointercancel', solta);
      if (!arrasto) return;
      arrasto = null;
      // interrompido, ou a APP mudou no meio do arrasto: vale a margem que está guardada
      if (fim.type === 'pointercancel' || propostaPendente(String(p.agua.id)) !== p) { desenharApps(ultimasApps); return; }
      acoes.moverMargem?.(p.agua.id, nova);
    };
    window.addEventListener('pointermove', mexe);
    window.addEventListener('pointerup', solta);
    window.addEventListener('pointercancel', solta);
  });

  svg.addEventListener('pointermove', (e: Event) => {
    const ev = e as MouseEvent;
    aoMoverMouse(deTela(ev.clientX, ev.clientY));
  });
  svg.addEventListener('pointerleave', () => aoMoverMouse(null));

  svg.addEventListener('wheel', (e: Event) => {
    const ev = e as WheelEvent;
    ev.preventDefault();
    const antes = deTela(ev.clientX, ev.clientY);
    const w = Math.min(2_000_000, Math.max(20, vb.w * Math.exp(ev.deltaY * 0.0015)));
    const r = svg.getBoundingClientRect();
    const k = r.width > 0 ? w / r.width : 1;
    // o ponto sob o mouse fica parado
    vb = { x: antes[0] - (ev.clientX - r.left) * k, y: -antes[1] - (ev.clientY - r.top) * k, w };
    aplicar();
  }, { passive: false });

  aplicar();

  return {
    elemento: svg,
    ajustar,
    mostrarSatelite,
    atualizar({ base, rede, projeto, apps, arvores, limpeza, modoMapa, uc, candidatosUc, marcandoUc, folhas }) {
      // a escolha não passa de uma obra para a outra: a região da obra nova só vai à Esri se a pessoa ligar de novo
      if (!rede || (projeto ?? null) !== ultimoProjeto) mostrarSatelite(false);
      ultimoProjeto = projeto ?? null;
      modoAtivo = !!rede && (!!modoMapa || !!marcandoUc);
      ultimasApps = rede ? (apps ?? []) : [];
      desenharApps(ultimasApps);
      svg.classList.toggle('clicando', modoAtivo);
      if (!rede) {
        gVaos.replaceChildren(); gPostes.replaceChildren(); gAreas.replaceChildren(); gArvores.replaceChildren(); gUcs.replaceChildren(); gFolhas.replaceChildren();
        caixaAtual = null; chaveAjuste = ''; chaveAreas = '';
        return;
      }
      const caixa = caixaDaRede(rede);
      caixaAtual = caixa;
      desenharRede(rede);
      desenharArvores(arvores ?? [], limpeza ?? [], modoMapa ?? null);
      desenharUcs(uc ?? null, candidatosUc ?? []);
      desenharFolhas(folhas ?? []);
      if (!caixa) return;
      const chave = caixa.map((n) => Math.round(n)).join(',');
      if (base && (base !== ultimaBase || chave !== chaveAreas)) {
        desenharAreas(base, caixa);
        ultimaBase = base;
        chaveAreas = chave;
      }
      // só enquadra quando a obra muda; marcar vão não mexe na tela
      if (chave !== chaveAjuste) {
        mostrarSatelite(false);
        chaveAjuste = chave;
        ajustar();
      }
    },
    definirEstradas(arestas) {
      gEstradas.replaceChildren();
      for (const a of arestas) {
        gEstradas.append(el('polyline', { class: `estrada ${a.classe}`, points: pontos(a.pts) }));
      }
    },
  };
}

export const AVISO_SEM_ESTRADAS = 'Sem a base de estradas: o mapa fica sem elas';

/**
 * Estradas: busca de novo só quando a obra muda de lugar. A resposta de uma janela que já não é a atual
 * (a obra mudou de lugar ou saiu) é ignorada: não troca nem apaga as estradas da busca nova.
 * Estrada é só referência: sem ela o mapa segue, com um aviso na barra; sem projeto, o aviso sai.
 */
export function ligarEstradas(
  // a fonte pode juntar a Parte 1 e a Parte 2 (main.ts): o mapa recebe também a UC
  estado: { ler(): EntradaMapa; aoMudar(f: () => void): () => void },
  mapa: Pick<Mapa, 'atualizar' | 'definirEstradas'>,
  avisar: (texto: string | null) => void,
  carregar: (janela: Janela) => Promise<Aresta[]>,
): void {
  let chave = '';
  let comAviso = false;
  const aviso = (t: string | null) => { comAviso = t !== null; avisar(t); };
  estado.aoMudar(() => {
    const r = estado.ler();
    mapa.atualizar(r);
    const caixa = r.rede ? caixaDaRede(r.rede) : null;
    if (!caixa) {
      chave = '';
      if (comAviso) aviso(null);
      return;
    }
    const janela: Janela = { x0: caixa[0], y0: caixa[1], x1: caixa[2], y1: caixa[3] };
    const nova = [janela.x0, janela.y0, janela.x1, janela.y1].map((n) => Math.round(n / 1000)).join(',');
    if (nova === chave) return;
    chave = nova;
    carregar(janela).then(
      (arestas) => { if (chave !== nova) return; aviso(null); mapa.definirEstradas(arestas); },
      () => { if (chave !== nova) return; mapa.definirEstradas([]); aviso(AVISO_SEM_ESTRADAS); },
    );
  });
}
