// Área "Bases do computador" (redesign, parte 1): o KMZ de Áreas Protegidas e as malhas de faixa de domínio, com a data de carga de cada uma.
import type { TipoMalha } from '../nucleo/faixa.ts';
import { ERRO_BASE_ANTIGA, type Estado, type Retrato } from './estado.ts';
import { botaoTrocar, h, lerBytes, milhar, zona, type Filho } from './painel.ts';

const dois = (n: number): string => String(n).padStart(2, '0');

/** "carregada em dd/mm/aaaa" (hora local) ou "data desconhecida". */
export function dataCarregada(ms: number | null): string {
  if (ms === null) return 'data desconhecida';
  const d = new Date(ms);
  return `carregada em ${dois(d.getDate())}/${dois(d.getMonth() + 1)}/${d.getFullYear()}`;
}

/** O conteúdo do passo 1 de hoje (KMZ, revisão, malhas e textos), mais a data de carga de cada base. */
export function corpoBases(estado: Estado, r: Retrato): Filho[] {
  const base = r.base;
  const lerKmz = (f: File) => void lerBytes(f).then((b) => estado.carregarKmz(b, f.name));
  const avisoRevisao = base?.revisao === '?'
    ? h('p', { class: 'amarelo-txt' }, 'Revisão não identificada no nome do arquivo; confira se é a mais nova.')
    : null;
  const rotulos: [TipoMalha, string][] = [['DNIT', 'DNIT (rodovias federais)'], ['SOP', 'SOP (rodovias estaduais)'], ['FERROVIA', 'Ferrovia']];
  // malhas de rodovia e ferrovia: opcionais, mas sem elas o site só avisa que não conferiu a faixa de domínio
  const malhas: Filho[] = [
    h('p', { class: 'ajuda' }, h('strong', {}, 'Malhas de faixa de domínio (opcional)')),
    r.erroMalha ? h('p', { class: 'erro', role: 'alert' }, r.erroMalha) : null,
    ...rotulos.map(([tipo, rotulo]) => {
      const lerMalhaArquivo = (f: File) => void lerBytes(f).then((b) => estado.carregarMalha(b, f.name, tipo));
      const m = r.malhas.find((x) => x.tipo === tipo);
      return m
        ? h('div', { class: 'arquivo' },
          h('div', {}, h('div', { class: 'nome' }, m.nome), h('div', { class: 'det' }, `${rotulo} · ${milhar(m.linhas.length)} linhas · lido e guardado neste computador · ${dataCarregada(r.datasBases[tipo])}`)),
          botaoTrocar('.kml,.kmz', lerMalhaArquivo, `Escolher outra malha ${rotulo}`))
        : zona(`Arraste aqui a malha ${rotulo}, ou clique para escolher.`, '.kml,.kmz', lerMalhaArquivo, `Escolher a malha ${rotulo}`);
    }),
    h('p', { class: 'ajuda' }, 'Com elas o site avisa quando a rede nova entra na faixa de domínio de uma rodovia ou ferrovia. Só na primeira vez; ficam guardadas aqui.'),
  ];
  return [
    r.erroPasso === 1 && r.erro ? h('p', { class: 'erro', role: 'alert' }, r.erro) : null,
    r.ocupado && r.trabalho ? h('p', { class: 'ajuda', role: 'status' }, r.trabalho) : null,
    base
      ? h('div', { class: 'arquivo' },
        h('div', {}, h('div', { class: 'nome' }, r.kmzNome ?? 'KMZ'),
          h('div', { class: 'det' }, `${base.revisao === '?' ? 'lido e guardado neste computador' : `Rev. ${base.revisao} · ${base.data} · lido e guardado neste computador`} · ${dataCarregada(r.datasBases.kmz)}`)),
        botaoTrocar('.kmz,.kml', lerKmz, 'Escolher outro KMZ de Áreas Protegidas'))
      : zona('Arraste aqui o KMZ de Áreas Protegidas, ou clique para escolher.', '.kmz,.kml', lerKmz, 'Escolher o KMZ de Áreas Protegidas'),
    avisoRevisao,
    ...malhas,
    h('p', { class: 'ajuda' }, 'É o mapa de todas as áreas protegidas do Ceará. ', h('strong', {}, 'Só precisa na primeira vez.'), ' O arquivo não sai do seu computador.'),
  ];
}

/** Resumo para a casca: as malhas são opcionais e não mudam o nível. */
export function situacaoBases(r: Retrato): { nivel: 'ok' | 'falta' | 'antiga'; texto: string } {
  if (!r.base && r.erro === ERRO_BASE_ANTIGA) return { nivel: 'antiga', texto: 'Carregue o KMZ de novo' };
  if (!r.base) return { nivel: 'falta', texto: 'Falta o KMZ' };
  return { nivel: 'ok', texto: 'Bases em dia' };
}

/** O diálogo "Bases do computador": o mesmo corpo do passo 1, redesenhado quando o estado muda. Esc fecha (nativo do dialog). */
export function criarBases(dialogo: HTMLDialogElement, estado: Estado): { abrir(): void } {
  dialogo.classList.add('bases');
  dialogo.setAttribute('aria-labelledby', 'bases-titulo');
  const desenhar = () => {
    dialogo.replaceChildren(
      h('h2', { id: 'bases-titulo' }, 'Bases do computador'),
      ...corpoBases(estado, estado.ler()).filter((f): f is Node | string => f !== null && f !== false && f !== undefined),
      h('button', { type: 'button', class: 'secundario', onclick: () => dialogo.close() }, 'Fechar'),
    );
  };
  desenhar();
  estado.aoMudar(desenhar);
  return {
    abrir() {
      if (typeof dialogo.showModal === 'function') dialogo.showModal();
      else dialogo.setAttribute('open', '');
    },
  };
}
