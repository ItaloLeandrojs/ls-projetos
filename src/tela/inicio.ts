// Início do LS Projetos: um cartão grande por ferramenta. Ferramenta nova = mais um item em FERRAMENTAS.
// Visual aprovado em 18/12 (prova-entrada/teste-estilo). Não sabe nada das ferramentas: só chama de volta quem abre cada uma.
import { h } from './painel.ts';
import { criarCoordenada } from './rapida-coordenada.ts';

export interface DepsInicio {
  aoLicencas(): void;
  aoMapa(): void;
}

type Ferramenta = { id: 'licencas' | 'mapa'; titulo: string; texto: string; etiquetas: string[]; icone: string };

// ícones em SVG aqui mesmo (o site não busca nada fora): folha e estrada para Licenças, mapa dobrado para o Mapa
const SVG = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"';
const FOLHA_ESTRADA = `<svg viewBox="0 0 38 24" class="larga" ${SVG}><path d="M3 20c0-9 5-15 13-16 0 9-5 15-13 16z"/><path d="M3 20 11 11"/><path d="M25 3 21 21M31 3l4 18"/><path d="M28 4v3M28 10.5v3M28 17v3"/></svg>`;
const MAPA = `<svg viewBox="0 0 24 24" ${SVG}><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/></svg>`;
const SETA = `<svg viewBox="0 0 16 16" ${SVG.replace('1.8', '2')}><path d="M3 8h10M9 4l4 4-4 4"/></svg>`;

const FERRAMENTAS: Ferramenta[] = [
  { id: 'licencas', titulo: 'Licenças e autorizações', icone: FOLHA_ESTRADA,
    texto: 'Diz se a obra precisa de licença ambiental ou autorização da SOP, monta o kit e confere o zip.',
    etiquetas: ['Licença ambiental', 'Travessia SOP', 'Paralelismo SOP'] },
  { id: 'mapa', titulo: 'Mapa de situação', icone: MAPA,
    texto: 'Abre o KMZ do Google Earth com a rota e o alfinete da obra e baixa o DXF para colar na prancha.',
    etiquetas: ['KMZ para DXF'] },
];

const comSvg = (classe: string, svg: string): HTMLElement => {
  const s = h('span', { class: classe });
  s.innerHTML = svg; // texto fixo deste arquivo, nada vindo de fora
  return s;
};

export function criarInicio(el: HTMLElement, deps: DepsInicio): { mostrar(foco?: Ferramenta['id']): void; esconder(): void; avisarMapa(texto: string): void } {
  el.classList.add('inicio');
  const acao: Record<Ferramenta['id'], () => void> = { licencas: () => deps.aoLicencas(), mapa: () => deps.aoMapa() };

  const caixas = FERRAMENTAS.map((f) => h('div', { class: 'caixa-ferr', 'data-ferramenta-caixa': f.id },
    h('button', { type: 'button', class: 'cartao-ferr', 'data-ferramenta': f.id, onclick: acao[f.id] },
      comSvg('pict', f.icone),
      h('span', { class: 'titulo' }, f.titulo), // dentro de botão só cabe texto corrido: título é span, não h2
      h('span', { class: 'texto' }, f.texto),
      h('span', { class: 'etiquetas' }, ...f.etiquetas.map((t) => h('span', {}, t))),
      h('span', { class: 'abrir' }, 'Abrir', comSvg('seta', SETA)))));

  el.replaceChildren(
    h('header', { class: 'inicio-topo' },
      h('img', { class: 'marca-inicio', src: `${import.meta.env.BASE_URL}marca/ls-projetos.svg`, alt: 'LS Projetos' }),
      h('span', { class: 'lema' }, 'Ferramentas para fazer o projeto')),
    h('div', { class: 'inicio-miolo' },
      h('h1', {}, 'O que vamos fazer hoje?'),
      h('p', { class: 'chamada' }, 'Escolha a ferramenta. Nada sai do seu computador.'),
      h('div', { class: 'cartoes-ferr' }, ...caixas),
      // ferramentas pequenas, usadas ali mesmo sem trocar de tela; a próxima entra nesta faixa
      h('section', { class: 'rapidas', 'aria-labelledby': 'titulo-rapidas' },
        h('h2', { id: 'titulo-rapidas' }, 'Ferramentas rápidas'),
        criarCoordenada())));

  return {
    // o foco volta ao cartão de onde a pessoa saiu (do Mapa, cai no cartão do Mapa)
    mostrar(foco = 'licencas') {
      el.hidden = false;
      el.querySelector<HTMLElement>(`button.cartao-ferr[data-ferramenta="${foco}"]`)?.focus();
    },
    esconder() { el.hidden = true; },
    avisarMapa(texto) {
      const caixa = el.querySelector('[data-ferramenta-caixa="mapa"]')!;
      let aviso = caixa.querySelector<HTMLElement>('[role="alert"]');
      if (!aviso) { aviso = h('p', { class: 'aviso-ferr', role: 'alert' }); caixa.append(aviso); }
      aviso.textContent = texto;
    },
  };
}
