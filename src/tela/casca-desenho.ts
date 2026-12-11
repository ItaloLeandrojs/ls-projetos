// Desenho da barra preta (ficha da obra) e das quatro fases com contagem (redesign, parte 1).
// Só lê os retratos; os metros são para mostrar, não entram em nenhuma saída.
import type { TipoRede } from '../nucleo/tipos.ts';
import { metrosDoVao, redeNova } from '../nucleo/rede.ts';
import type { Retrato } from './estado.ts';
import type { RetratoKit } from './estado-kit.ts';
import { PROCESSOS, type Processo } from './entrada.ts';
import { contagemDaFase, faseTravada, FASES, type Fase, type SituacaoPasso } from './fases.ts';
import { h, milhar } from './painel.ts';

/** Metros da rede nova por tipo, arredondados (só para a ficha). */
export function metrosPorTipo(r: Retrato): Record<TipoRede, number> {
  const t: Record<TipoRede, number> = { MT: 0, BT: 0, CONJ: 0 };
  if (r.rede) for (const v of redeNova(r.rede)) t[v.tipo!] += metrosDoVao(v);
  return { MT: Math.round(t.MT), BT: Math.round(t.BT), CONJ: Math.round(t.CONJ) };
}

export function desenharFicha(el: HTMLElement, r: Retrato, k: RetratoKit, processos: Processo[]): void {
  const os = r.projeto?.os;
  if (!os) { el.replaceChildren(h('span', { class: 'sem-obra' }, 'Nenhuma obra aberta')); return; }
  const municipio = k.dados.obra.municipio || r.caso?.municipio || '';
  const m = metrosPorTipo(r);
  const nomes = PROCESSOS.filter((p) => processos.includes(p.id)).map((p) => p.curto);
  const metros = ([['MT', m.MT], ['BT', m.BT], ['Conj', m.CONJ]] as const).filter(([, n]) => n > 0).map(([nome, n]) => `${nome} ${milhar(n)} m`);
  el.replaceChildren(...[
    h('span', {}, 'OS ', h('span', { class: 'os' }, os)),
    municipio ? h('span', {}, h('b', {}, municipio)) : null,
    nomes.length ? h('span', {}, h('b', {}, nomes.join(' · '))) : null,
    metros.length ? h('span', { class: 'metros' }, 'Rede nova ', h('b', {}, metros.join(' · '))) : null,
  ].filter((x): x is HTMLElement => x !== null));
}

/** As quatro fases como botões que ficam no lugar (o foco não se perde ao redesenhar). */
export function criarEtapas(nav: HTMLElement, aoClicar: (f: Fase) => void): {
  desenhar(atual: Fase, r: Retrato, k: RetratoKit, passos: SituacaoPasso[]): void;
} {
  const partes = new Map<Fase, { bt: HTMLButtonElement; sub: HTMLElement; conta: HTMLElement }>();
  nav.replaceChildren(...FASES.map((f) => {
    const sub = h('span', { class: 'sub' });
    const conta = h('span', { class: 'conta' });
    const bt = h('button', { type: 'button', 'data-fase-bt': f.id, 'aria-keyshortcuts': f.tecla, onclick: () => aoClicar(f.id) },
      h('span', { class: 'nome' }, `${f.tecla} · ${f.nome}`), sub, conta, h('span', { class: 'barra' }));
    partes.set(f.id, { bt, sub, conta });
    return bt;
  }));
  return {
    desenhar(atual, r, k, passos) {
      for (const f of FASES) {
        const { bt, sub, conta } = partes.get(f.id)!;
        const motivo = f.id === 'obra' ? null : faseTravada(f.id, passos);
        const c = contagemDaFase(f.id, r, k);
        if (f.id === atual) bt.setAttribute('aria-current', 'step'); else bt.removeAttribute('aria-current');
        if (motivo) bt.setAttribute('aria-disabled', 'true'); else bt.removeAttribute('aria-disabled');
        sub.textContent = motivo ?? f.sub;
        conta.classList.toggle('em-texto', !/^\d+$/.test(c.texto)); // número grande; frase pequena
        conta.replaceChildren(c.texto, ...(c.pequeno ? [h('small', {}, c.pequeno)] : []));
        bt.style.setProperty('--p', `${Math.round(Math.max(0, Math.min(1, c.progresso)) * 100)}%`);
      }
    },
  };
}
