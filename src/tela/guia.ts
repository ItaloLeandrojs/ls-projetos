// Guia da primeira vez de cada fase (redesign, parte 1): caixa no alto do painel; depois de vista, só uma linha com o botão "?".
import { TEXTOS_GUIA } from '../regras/textos-guia.ts';
import type { Fase } from './fases.ts';
import { h } from './painel.ts';

export interface Guia {
  mostrar(f: Fase): void;
  /** Abre ou fecha a caixa da fase atual (tecla ?). */
  alternar(): void;
}

const chave = (f: Fase): string => `ka-guia-${f}`;

export function criarGuia(el: HTMLElement, local: Pick<Storage, 'getItem' | 'setItem'>): Guia {
  let fase: Fase = 'obra';
  let aberta = false;
  const visto = (f: Fase): boolean => { try { return local.getItem(chave(f)) === '1'; } catch { return false; } };

  function desenhar(foco: 'ajuda' | null = null): void {
    const t = TEXTOS_GUIA[fase];
    if (aberta) {
      const id = `guia-titulo-${fase}`;
      el.replaceChildren(h('section', { class: 'guia-caixa', 'aria-labelledby': id },
        h('h2', { id }, t.titulo),
        ...t.texto.map((p) => h('p', {}, p)),
        h('button', { type: 'button', class: 'botao guia-esconder', onclick: esconder }, 'Entendi, esconder')));
    } else {
      el.replaceChildren(h('div', { class: 'guia-linha' },
        h('h2', {}, t.titulo),
        h('button', { type: 'button', class: 'guia-ajuda', 'aria-label': 'Mostrar o guia desta fase', 'aria-expanded': 'false', onclick: () => { aberta = true; desenhar(); } }, '?')));
    }
    if (foco === 'ajuda') el.querySelector<HTMLElement>('.guia-ajuda')?.focus();
  }

  function esconder(): void {
    try { local.setItem(chave(fase), '1'); } catch { /* sem armazenamento: só esconde nesta vez */ }
    aberta = false;
    desenhar('ajuda');
  }

  return {
    mostrar(f) { fase = f; aberta = !visto(f); desenhar(); },
    alternar() { if (aberta) esconder(); else { aberta = true; desenhar(); } },
  };
}
