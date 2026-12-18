// Tela de entrada do LS Projetos: as ferramentas. Kit ambiental (obra nova, continuar uma guardada, conferir um zip),
// mapa de situação, e o estado das Bases.
// Só lê o `GuardarSozinho` e chama de volta o que a casca decide; não calcula nada que vá para saída.
import { TEXTOS_FAIXA as T } from '../regras/textos.ts';
import type { GuardarSozinho } from './guardar-sozinho.ts';
import { h } from './painel.ts';

// troca cada {chave} pelo valor, sem os padrões especiais do replace ($&, $1...) que um motivo pode trazer
export const preencher = (modelo: string, valores: Record<string, string>): string =>
  modelo.replace(/\{(\w+)\}/g, (todo, k: string) => valores[k] ?? todo);
// o modelo do naoRepos já põe o ponto depois do motivo
export const semPontoFinal = (t: string): string => t.trim().replace(/\.+$/, '');

export type Processo = 'licenca' | 'travessia-sop' | 'paralelismo-sop';

export const PROCESSOS: { id: Processo; nome: string; curto: string }[] = [
  { id: 'licenca', nome: 'Licença ambiental', curto: 'Licença' },
  { id: 'travessia-sop', nome: 'Travessia SOP', curto: 'Travessia SOP' },
  { id: 'paralelismo-sop', nome: 'Paralelismo SOP', curto: 'Paralelismo SOP' },
];

export interface DepsEntrada {
  guardar: GuardarSozinho;
  situacaoBases: () => { nivel: 'ok' | 'falta' | 'antiga'; texto: string };
  aoObraNova(processos: Processo[]): void;
  aoContinuar(): void;
  aoConferir(): void;
  /** Abre a tela do mapa de situação. */
  aoMapa(): void;
  abrirBases(): void;
}

const MAX_LISTA = 8;
const dois = (n: number): string => String(n).padStart(2, '0');
const quando = (t: number): string => {
  const d = new Date(t);
  return `${dois(d.getDate())}/${dois(d.getMonth() + 1)} às ${dois(d.getHours())}:${dois(d.getMinutes())}`;
};

export function criarEntrada(el: HTMLElement, deps: DepsEntrada): { desenhar(): void } {
  const { guardar } = deps;
  el.classList.add('entrada');
  const marcados = new Set<Processo>(['licenca']); // a licença vem marcada; a escolha sobrevive aos redesenhos
  let erro: string | null = null;

  function desenhar(): void {
    const r = guardar.ler();
    const lista = r.lista.slice(0, MAX_LISTA);
    const parado = r.ocupado;

    const caixas = PROCESSOS.map((p) => {
      const caixa = h('input', { type: 'checkbox', onchange: (e) => {
        if ((e.target as HTMLInputElement).checked) marcados.add(p.id); else marcados.delete(p.id);
      } });
      caixa.checked = marcados.has(p.id);
      return h('label', { class: 'caixa-processo' }, caixa, p.nome);
    });

    const obraNova = h('section', { class: 'caminho', 'aria-labelledby': 'cam-nova' },
      h('h3', { id: 'cam-nova' }, 'Obra nova'),
      h('p', { class: 'ajuda' }, 'Começa do zero. Marque o que esta obra precisa; dá para mudar depois.'),
      h('div', { class: 'processos' }, ...caixas),
      h('button', { type: 'button', class: 'botao forte grande', 'data-caminho': 'nova', disabled: parado, onclick: () => {
        guardar.comecarOutra();
        deps.aoObraNova(PROCESSOS.filter((p) => marcados.has(p.id)).map((p) => p.id));
      } }, 'Começar obra nova'));

    const continuar = h('section', { class: 'caminho', 'aria-labelledby': 'cam-cont' },
      h('h3', { id: 'cam-cont' }, 'Continuar obra guardada'),
      lista.length === 0
        ? h('p', { class: 'ajuda' }, 'Nenhuma obra guardada neste computador.')
        : h('ul', { class: 'obras-guardadas' }, ...lista.map((i) => h('li', {},
          h('button', { type: 'button', class: 'botao', disabled: parado, onclick: () => {
            erro = null;
            if (i.os === r.continuando?.os) { deps.aoContinuar(); return; }
            guardar.trocar(i.os).then(() => deps.aoContinuar(), (e: unknown) => { erro = e instanceof Error ? e.message : String(e); desenhar(); });
          } }, h('span', { class: 'os' }, i.os), h('span', { class: 'quando' }, `guardada em ${quando(i.guardadoEm)}`)),
          h('button', { type: 'button', class: 'link', disabled: parado, onclick: () => {
            // apagar não tem volta: pergunta antes
            if (!confirm(preencher(T.apagarConfirma, { os: i.os }))) return;
            erro = null;
            guardar.apagar(i.os).catch((e: unknown) => { erro = e instanceof Error ? e.message : String(e); desenhar(); });
          } }, T.apagar)))),
      lista.length === 0 ? h('button', { type: 'button', class: 'botao grande', 'data-caminho': 'continuar', disabled: true }, 'Continuar obra guardada') : null,
      r.esperandoKmz ? h('p', { class: 'ajuda', role: 'status' }, preencher(T.esperandoKmz, { os: r.esperandoKmz })) : null,
      r.comecouDoZero ? h('p', { class: 'ajuda', role: 'status' }, preencher(T.comecouDoZero, r.comecouDoZero)) : null,
      r.naoRepos ? h('p', { class: 'erro', role: 'alert' }, preencher(T.naoRepos, { os: r.naoRepos.os, motivo: semPontoFinal(r.naoRepos.motivo) })) : null,
      r.falhaGuardar ? h('p', { class: 'erro', role: 'alert' }, T.naoGuardou) : null,
      erro ? h('p', { class: 'erro', role: 'alert' }, erro) : null);

    const conferir = h('section', { class: 'caminho', 'aria-labelledby': 'cam-conf' },
      h('h3', { id: 'cam-conf' }, 'Conferir um zip pronto'),
      h('p', { class: 'ajuda' }, 'Já tem o zip do kit? Confira ele sem montar nada.'),
      h('button', { type: 'button', class: 'botao grande', 'data-caminho': 'conferir', onclick: () => deps.aoConferir() }, 'Conferir um zip pronto'));

    const bases = deps.situacaoBases();
    el.replaceChildren(h('div', { class: 'entrada-miolo' },
      h('img', { class: 'marca-entrada', src: `${import.meta.env.BASE_URL}marca/ls-projetos.svg`, alt: 'LS Projetos' }),
      h('h1', {}, 'LS Projetos'),
      h('p', { class: 'ajuda' }, 'Ferramentas para fazer o projeto.'),
      h('section', { class: 'ferramenta', 'aria-labelledby': 'fer-kit' },
        h('h2', { id: 'fer-kit' }, 'Kit ambiental'),
        h('p', { class: 'ajuda' }, 'Diz se a obra precisa de processo ambiental, monta o kit e confere o zip.'),
        h('div', { class: 'caminhos' }, obraNova, continuar, conferir)),
      h('section', { class: 'ferramenta', 'aria-labelledby': 'fer-mapa' },
        h('h2', { id: 'fer-mapa' }, 'Mapa de situação'),
        h('div', { class: 'caminho caminho-mapa' },
          h('p', { class: 'ajuda' }, 'Abra o KMZ do Google Earth com a rota e o alfinete da obra e baixe o DXF para colar na prancha. O arquivo não sai do seu computador.'),
          h('button', { type: 'button', class: 'botao forte grande', 'data-caminho': 'mapa', onclick: () => deps.aoMapa() }, 'Abrir o mapa de situação'))),
      h('footer', { class: 'entrada-rodape' },
        h('span', { class: `bases-${bases.nivel}` }, bases.texto),
        h('button', { type: 'button', class: 'botao', onclick: () => deps.abrirBases() }, 'Bases do computador'))));
  }

  guardar.aoMudar(desenhar);
  desenhar();
  return { desenhar };
}
