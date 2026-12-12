// Coluna "O que falta nesta obra" (redesign, parte 1): junta os avisos da obra numa lista única e desenha a coluna.
// Só lê os retratos; não calcula nada que vá para saída. O CSS é da casca.
import type { Aviso } from '../nucleo/tipos.ts';
import type { Retrato } from './estado.ts';
import type { RetratoKit } from './estado-kit.ts';
import { FASES, type Fase } from './fases.ts';
import { AVISOS_DA_REDE, h } from './painel.ts';

export interface AvisoNaColuna { aviso: Aviso; fase: Fase; passo: string; trava: boolean }

const NOME_DA_FASE = (f: Fase): string => FASES.find((x) => x.id === f)!.nome;
const ORDEM_DA_FASE = (f: Fase): number => FASES.findIndex((x) => x.id === f);

/** Cada aviso uma vez (chave codigo + texto); vermelhos que travam, outros vermelhos, amarelos; dentro do grupo, pela ordem das fases. */
export function juntarAvisos(r: Retrato, k: RetratoKit, sop: Aviso[]): AvisoNaColuna[] {
  const todos: AvisoNaColuna[] = [];
  const pôr = (lista: Aviso[], fase: Fase, passo: string, trava: boolean) => {
    for (const aviso of lista) todos.push({ aviso, fase, passo, trava: trava && aviso.nivel === 'vermelho' });
  };
  const doCaso = r.caso?.avisos ?? [];
  if (r.bloqueio) pôr([r.bloqueio], 'obra', '3', true); // o vermelho da rede que impede o caso
  pôr(doCaso.filter((a) => AVISOS_DA_REDE.has(a.codigo)), 'obra', '3', true);
  pôr(r.avisosArvores, 'obra', '4', true);
  pôr(doCaso.filter((a) => !AVISOS_DA_REDE.has(a.codigo)), 'caso', '5', true);
  pôr(r.avisosEmArea, 'caso', '5', true);
  pôr(r.avisosFaixa, 'caso', '5', true);
  pôr(k.avisosDados, 'caso', '5b', true);
  pôr(k.planta?.avisos ?? [], 'documentos', '6b', false);
  pôr(sop, 'documentos', 'sop', false);

  const vistos = new Map<string, AvisoNaColuna>();
  for (const x of todos) {
    if (x.aviso.nivel !== 'vermelho' && x.aviso.nivel !== 'amarelo') continue;
    const chave = `${x.aviso.codigo}${x.aviso.texto}`;
    const antes = vistos.get(chave);
    if (!antes) vistos.set(chave, x);
    else if (x.trava) antes.trava = true;
  }
  const grupo = (x: AvisoNaColuna): number => (x.trava ? 0 : x.aviso.nivel === 'vermelho' ? 1 : 2);
  return [...vistos.values()]
    .map((x, i) => ({ x, i }))
    .sort((a, b) => grupo(a.x) - grupo(b.x) || ORDEM_DA_FASE(a.x.fase) - ORDEM_DA_FASE(b.x.fase) || a.i - b.i)
    .map((p) => p.x);
}

export function criarColunaAvisos(el: HTMLElement, aoIr: (a: AvisoNaColuna) => void): {
  /** `extraPare`: vermelhos que vêm em `extra` (não estão na lista) e contam na faixa. */
  desenhar(lista: AvisoNaColuna[], modo: 'aberta' | 'faixa', proximo: string, extra?: Node[], extraPare?: number): void;
  abrirPorCima(abrir: boolean): void;
} {
  let porCima = false;
  let ultimo: { lista: AvisoNaColuna[]; modo: 'aberta' | 'faixa'; proximo: string; extra: Node[]; extraPare: number } = { lista: [], modo: 'aberta', proximo: '', extra: [], extraPare: 0 };
  const aside = el.tagName === 'ASIDE' ? el : h('aside', {});
  aside.setAttribute('aria-label', 'Avisos da obra');
  if (aside !== el) el.append(aside);

  const abrirPorCima = (abrir: boolean): void => {
    porCima = abrir;
    if (abrir) el.setAttribute('data-por-cima', ''); else el.removeAttribute('data-por-cima');
    redesenhar();
  };

  const item = (x: AvisoNaColuna): HTMLElement => {
    const nivel = x.aviso.nivel === 'vermelho' ? 'vermelho' : 'amarelo';
    return h('button', { type: 'button', class: `aviso-item ${nivel}`, onclick: () => aoIr(x) },
      h('strong', {}, nivel === 'vermelho' ? 'Pare' : 'Confira'),
      h('span', { class: 'texto' }, x.aviso.texto),
      h('span', { class: 'fase' }, `em ${NOME_DA_FASE(x.fase)}`));
  };

  function redesenhar(): void {
    const { lista, modo, proximo, extra, extraPare } = ultimo;
    // os nós fixos (data-fixo) nunca saem da coluna: tirar e pôr de novo faria o leitor de tela ler outra vez
    for (const c of [...aside.children]) if (!c.hasAttribute('data-fixo')) c.remove();
    const fechada = modo === 'faixa' && !porCima;
    for (const c of aside.querySelectorAll<HTMLElement>('[data-fixo]')) c.hidden = fechada;
    if (modo === 'faixa') {
      const pare = lista.filter((x) => x.aviso.nivel === 'vermelho').length + extraPare;
      const confira = lista.filter((x) => x.aviso.nivel === 'amarelo').length;
      aside.append(h('button', { type: 'button', class: 'faixa-avisos', 'aria-expanded': porCima ? 'true' : 'false', onclick: () => abrirPorCima(!porCima) },
        h('span', { class: 'vermelho' }, `${pare} Pare`), h('span', { class: 'amarelo' }, `${confira} Confira`)));
      if (!porCima) return;
    }
    aside.append(h('h2', {}, 'O que falta nesta obra'), ...extra);
    if (lista.length === 0 && extraPare === 0) aside.append(h('p', {}, 'Nada a resolver agora.'));
    else aside.append(h('ul', {}, ...lista.map((x) => h('li', {}, item(x)))));
    aside.append(h('p', { class: 'depois' }, h('span', { class: 'rotulo' }, 'Depois disso'), ' ', proximo));
  }

  return { desenhar(lista, modo, proximo, extra = [], extraPare = 0) { ultimo = { lista, modo, proximo, extra, extraPare }; redesenhar(); }, abrirPorCima };
}
