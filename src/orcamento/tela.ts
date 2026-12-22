/// <reference types="vite/client" />
// Tela "Orçamento parecido": pasta de notas, DXF da obra nova e as obras já orçadas mais parecidas.
// O conteúdo das notas entra sempre como texto. O kit carrega este arquivo só quando a pessoa abre a ferramenta.
import { h } from '../tela/painel.ts';
import { criarBiblioteca, type ArquivoTxt, type Biblioteca } from './biblioteca.ts';
import { fichaDoArquivoDxf } from './ficha-dxf.ts';
import { fichaDaNota, type Ficha } from './ficha.ts';
import { lerNota, textoParaCopiar, type Secao } from './nota.ts';
import { motivo, ordenar, type Candidato, type Resultado } from './ordem.ts';
import type { PedidoDxf, RespostaDxf } from './trabalhador.ts';
import './orcamento.css';

export interface DepsTela { biblioteca: Biblioteca; lerDxf(bytes: Uint8Array): Promise<Ficha>; aoVoltar(): void }

const ERRO_DXF = 'Não consegui ler este DXF. Confira se é o DXF do projeto e solte de novo.';
const SEM_REDE = 'O DXF não tem rede nova nem poste novo marcado com (1). Confira o desenho.';
const ERRO_COPIA = 'Não consegui copiar sozinho: selecione o texto e use Ctrl+C.';
// Regra do Italo (22/12/2026): só ligação nova; acréscimo de carga o cliente já paga. A carga não vem no DXF.
const LEMBRETE_TRIFASICA = 'Ligação trifásica: se for ligação nova com carga até 37,5 kW, o cliente custeia uma fase. Confira a carga no pedido.';
const LIGACAO = { 1: 'ligação monofásica', 2: 'ligação bifásica', 3: 'ligação trifásica' } as const;
const BLOCOS: [Secao, string][] = [['estrutura', 'Estrutura'], ['material', 'Material'], ['maoDeObra', 'Mão de obra']];

const plural = (n: number, um: string, varios: string): string => `${n} ${n === 1 ? um : varios}`;
const erroDePasta = (nome: string | null): string => `Não consegui abrir a pasta${nome ? ` ${nome}` : ''}. Escolha a pasta de novo.`;

// lê num Web Worker (a página não trava); sem Worker (navegador antigo, testes) lê aqui mesmo
function lerDxfPadrao(bytes: Uint8Array): Promise<Ficha> {
  const naPagina = async () => fichaDoArquivoDxf(bytes);
  if (typeof Worker === 'undefined') return naPagina();
  let w: Worker;
  try {
    w = new Worker(new URL('./trabalhador.ts', import.meta.url), { type: 'module' });
  } catch {
    return naPagina();
  }
  return new Promise((ok, falha) => {
    w.onmessage = (e: MessageEvent<RespostaDxf>) => {
      w.terminate();
      if (e.data.ok) ok(e.data.ficha);
      else falha(new Error(e.data.erro));
    };
    // Worker que não carrega: lê na própria página
    w.onerror = w.onmessageerror = () => { w.terminate(); naPagina().then(ok, falha); };
    w.postMessage({ bytes } satisfies PedidoDxf);
  });
}

export function montarTela(el: HTMLElement, deps: DepsTela): void {
  if (el.dataset.montada === 'sim') return;
  el.dataset.montada = 'sim';
  el.classList.add('tela-orcamento');
  const { biblioteca } = deps;

  let candidatos: Candidato[] | null = null; // null = nenhuma pasta lida
  let ficha: Ficha | null = null;
  let resultados: Resultado[] = [];
  let ocupado = true; // uma leitura de pasta por vez
  let pedido = 0; // o último DXF solto é o que vale

  // ---------- passo 1 ----------
  const situacao = h('p', { class: 'orc-situacao', 'aria-live': 'polite' });
  const erroPasta = h('p', { class: 'orc-erro', role: 'alert' });
  const dica = h('p', { class: 'orc-vazio' }, 'Escolha a pasta da equipe com um .txt por obra. Nada sai do seu computador.');
  const naoLidos = h('div', { class: 'orc-naolidos' });
  const botao = (rotulo: string, aoClicar: () => void, classe = 'botao') =>
    h('button', { type: 'button', class: classe, onclick: aoClicar }, rotulo);

  const comPicker = biblioteca.temPasta();
  const seletor = h('input', { type: 'file', multiple: true, accept: '.txt', id: 'orc-notas' });
  // o campo fica invisível, mas com foco; quem aparece é o rótulo com cara de botão
  const rotuloSeletor = h('label', { for: 'orc-notas', class: 'botao forte' }, 'Escolher os arquivos .txt das notas');
  const caixaSeletor = h('div', { class: 'orc-seletor' }, seletor, rotuloSeletor);
  const escolher = botao('Escolher a pasta das notas', () => void abrirPasta(), 'botao forte');
  const lerDeNovo = botao('Ler de novo', () => void relerPasta());
  const trocar = botao('Trocar pasta', () => void abrirPasta());
  const botoes = [escolher, lerDeNovo, trocar];

  function travar(sim: boolean): void {
    ocupado = sim;
    // aria-disabled em vez de disabled: o botão não perde o foco durante a leitura
    for (const b of botoes) b.setAttribute('aria-disabled', String(sim));
    seletor.disabled = sim;
    if (!sim && ficha && !candidatos) desenharResultados(); // troca o "Lendo a pasta…" do resultado
  }
  function mostrarBotoes(quais: HTMLButtonElement[]): void {
    const focado = botoes.find((b) => b === document.activeElement);
    for (const b of botoes) b.hidden = !quais.includes(b);
    caixaSeletor.hidden = comPicker;
    if (focado?.hidden) (quais[0] ?? seletor).focus();
  }

  function falhaDePasta(nome: string | null, podeReler: boolean): void {
    candidatos = null;
    dica.hidden = false;
    situacao.textContent = '';
    erroPasta.textContent = erroDePasta(nome);
    naoLidos.replaceChildren();
    mostrarBotoes(comPicker ? (podeReler ? [escolher, lerDeNovo] : [escolher]) : []);
    desenharResultados();
  }

  function carregar(nome: string | null, arquivos: ArquivoTxt[]): void {
    const notas = arquivos.map((a) => lerNota(a.texto, a.nome));
    candidatos = notas.filter((n) => n.lida).map((nota) => ({ nota, ficha: fichaDaNota(nota) }));
    const fora = notas.filter((n) => !n.lida);
    const obras = plural(candidatos.length, 'obra', 'obras');
    dica.hidden = true;
    situacao.textContent = nome === null ? `Arquivos escolhidos: ${obras}` : `Pasta: ${nome}, ${obras}`;
    erroPasta.textContent = candidatos.length ? ''
      : nome === null ? 'Não achei nota com ESTRUTURA nesses arquivos. Escolha outros arquivos.'
        : `Não achei nota com ESTRUTURA na pasta ${nome}. Escolha outra pasta.`;
    naoLidos.replaceChildren(...(fora.length ? [h('details', {},
      h('summary', {}, plural(fora.length, 'arquivo não lido', 'arquivos não lidos')),
      h('ul', {}, ...fora.map((n) => h('li', {}, n.arquivo))))] : []));
    rotuloSeletor.textContent = 'Trocar os arquivos .txt das notas';
    mostrarBotoes(comPicker ? [lerDeNovo, trocar] : []);
    desenharResultados();
  }

  // escolher chama o seletor do navegador na hora do clique (ele exige o gesto da pessoa)
  async function abrirPasta(): Promise<void> {
    if (ocupado) return;
    travar(true);
    try {
      const r = await biblioteca.escolherPasta();
      carregar(r.nome, r.arquivos);
    } catch (e) {
      if ((e as { name?: string } | null)?.name !== 'AbortError') {
        erroPasta.textContent = erroDePasta(null);
      }
    } finally {
      travar(false);
    }
  }

  async function relerPasta(): Promise<void> {
    if (ocupado) return;
    travar(true);
    await lerLembrada(true);
    travar(false);
  }

  // aPedido: a pessoa clicou em Ler de novo; sem pasta guardada, o clique não pode ficar sem resposta
  async function lerLembrada(aPedido = false): Promise<void> {
    let nome: string | null = null;
    try {
      const lembrada = await biblioteca.pastaLembrada();
      if (!lembrada) {
        if (aPedido) erroPasta.textContent = erroDePasta(null); // o que já foi lido continua
        return;
      }
      nome = lembrada.nome;
      situacao.textContent = 'Lendo a pasta…';
      erroPasta.textContent = '';
      const r = await biblioteca.lerPastaLembrada();
      if (r === 'sumiu' || r === 'sem-licenca') falhaDePasta(nome, r === 'sem-licenca');
      else carregar(r.nome, r.arquivos);
    } catch {
      falhaDePasta(nome, false);
    }
  }

  seletor.addEventListener('change', async () => {
    const lista = Array.from(seletor.files ?? []);
    if (ocupado || !lista.length) return;
    seletor.value = ''; // escolher os mesmos arquivos de novo também vale
    travar(true);
    try {
      carregar(null, await biblioteca.lerArquivos(lista));
    } catch {
      erroPasta.textContent = 'Não consegui ler os arquivos. Escolha de novo.';
    } finally {
      travar(false);
    }
  });

  // ---------- passo 2 ----------
  const andamento = h('p', { class: 'orc-situacao', 'aria-live': 'polite' });
  const erroDxf = h('p', { class: 'orc-erro', role: 'alert' });
  const seletorDxf = h('input', { type: 'file', accept: '.dxf', hidden: true });
  const area = h('div', { class: 'orc-soltar' },
    h('p', {}, 'Solte o DXF da obra aqui'),
    botao('Escolher o .dxf', () => seletorDxf.click()),
    seletorDxf);

  async function lerObra(arquivo: File): Promise<void> {
    const meu = ++pedido;
    ficha = null;
    erroDxf.textContent = '';
    andamento.textContent = 'Lendo o DXF…';
    desenharResultados();
    try {
      const lida = await deps.lerDxf(new Uint8Array(await arquivo.arrayBuffer()));
      if (meu !== pedido) return;
      ficha = lida;
      andamento.textContent = `DXF lido: ${arquivo.name}`;
    } catch {
      if (meu !== pedido) return;
      andamento.textContent = '';
      erroDxf.textContent = ERRO_DXF;
    }
    desenharResultados();
  }

  seletorDxf.addEventListener('change', () => {
    const arquivo = seletorDxf.files?.[0];
    seletorDxf.value = '';
    if (arquivo) void lerObra(arquivo);
  });

  // a tela cobre a página toda: arquivo solto fora da área não pode fazer o navegador abrir o arquivo
  el.addEventListener('dragover', (e) => e.preventDefault());
  el.addEventListener('drop', (e) => e.preventDefault());
  area.addEventListener('dragover', () => area.classList.add('sobre'));
  area.addEventListener('dragleave', () => area.classList.remove('sobre'));
  area.addEventListener('drop', (e) => {
    e.preventDefault();
    area.classList.remove('sobre');
    const arquivo = e.dataTransfer?.files[0];
    if (arquivo) void lerObra(arquivo);
  });

  // ---------- resultado ----------
  const resumo = h('p', { class: 'orc-ficha' });
  const aviso = h('p', { class: 'orc-aviso', 'aria-live': 'polite' });
  const lembrete = h('p', { class: 'orc-aviso', 'aria-live': 'polite' });
  const lista = h('div', { class: 'orc-lista' });
  const verMais = botao('Ver mais', () => {
    const antes = lista.children.length;
    mostrarMais(5);
    // o botão some quando acaba: o foco vai para o primeiro que apareceu
    if (verMais.hidden) (lista.children[antes] as HTMLElement | undefined)?.focus();
  });

  const faseDesconhecida = (f: Ficha) => (f.fases === null ? h('span', { class: 'orc-fase' }, 'fase ?') : null);
  const trafoDesconhecido = (f: Ficha) => (f.trafo === null ? h('span', { class: 'orc-fase' }, 'trafo ?') : null);

  function bloco(r: Resultado, secao: Secao, titulo: string): HTMLElement {
    const itens = r.nota.itens[secao];
    const titulado = h('h4', {}, titulo);
    if (!itens.length) return h('div', { class: 'orc-bloco' }, titulado, h('p', { class: 'orc-vazio' }, 'A nota não tem itens aqui.'));
    const texto = textoParaCopiar(itens);
    const feito = h('p', { class: 'orc-feito', 'aria-live': 'polite' });
    const falhou = h('p', { class: 'orc-erro', role: 'alert' });
    const copiar = botao('Copiar', async () => {
      feito.textContent = falhou.textContent = '';
      try {
        await navigator.clipboard.writeText(texto);
        feito.textContent = 'Copiado.';
      } catch {
        falhou.textContent = ERRO_COPIA;
      }
    });
    copiar.setAttribute('aria-label', `Copiar ${titulo.toLowerCase()} de ${r.nota.arquivo}`);
    return h('div', { class: 'orc-bloco' }, titulado, h('pre', { tabindex: '0' }, texto), copiar, feito, falhou);
  }

  function artigo(r: Resultado): HTMLElement {
    // a marca já diz "tipo diferente": o motivo não repete
    const porque = r.mesmoTipo ? r.motivo : r.motivo.replace(/^tipo diferente: /, '');
    return h('article', { class: 'orc-obra', tabindex: '-1' },
      h('h3', {}, r.nota.arquivo),
      r.nota.numero ? h('p', { class: 'orc-numero' }, `Orçamento ${r.nota.numero}`) : null,
      h('p', { class: 'orc-motivo' },
        r.mesmoTipo ? null : h('span', { class: 'orc-marca' }, 'tipo diferente'),
        h('span', {}, porque),
        faseDesconhecida(r.ficha)),
      r.nota.naoLidas.length
        ? h('p', { class: 'orc-aviso' }, `Linhas que não entendi (confira na nota): ${r.nota.naoLidas.join('; ')}`)
        : null,
      h('div', { class: 'orc-blocos' }, ...BLOCOS.map(([secao, titulo]) => bloco(r, secao, titulo))),
      r.nota.cabecalho.length
        ? h('details', {}, h('summary', {}, 'Ver cabeçalho'), h('pre', { tabindex: '0' }, r.nota.cabecalho.join('\n')))
        : null);
  }

  // só acrescenta: o que já está na tela (cabeçalho aberto, foco) fica como está
  function mostrarMais(quantos: number): void {
    const de = lista.children.length;
    lista.append(...resultados.slice(de, de + quantos).map(artigo));
    verMais.hidden = lista.children.length >= resultados.length;
  }

  function desenharResultados(): void {
    resultados = [];
    lista.replaceChildren();
    resumo.replaceChildren();
    aviso.textContent = lembrete.textContent = '';
    verMais.hidden = true;
    if (!ficha) return;
    resumo.append(h('span', {}, `Obra nova: ${motivo(ficha, ficha)}${ficha.ligacao ? `, ${LIGACAO[ficha.ligacao]}` : ''}`), ...[trafoDesconhecido(ficha), ficha.ligacao ? null : faseDesconhecida(ficha)].filter((x) => x !== null));
    if (ficha.ligacao === 3) lembrete.textContent = LEMBRETE_TRIFASICA;
    if (ficha.classe === 'nenhuma' && !Object.keys(ficha.postesNovos).length) aviso.textContent = SEM_REDE;
    else if (!candidatos) aviso.textContent = ocupado ? 'Lendo a pasta…' : 'Escolha a pasta das notas no passo 1 para ver as obras parecidas.';
    else {
      resultados = ordenar(ficha, candidatos);
      mostrarMais(3);
    }
  }

  el.replaceChildren(h('div', { class: 'orc-miolo' },
    h('header', { class: 'orc-topo' }, botao('Voltar ao início', () => deps.aoVoltar()), h('h1', {}, 'Orçamento parecido')),
    h('section', { class: 'orc-passo' }, h('h2', {}, '1. Biblioteca'), dica, situacao, erroPasta,
      h('div', { class: 'orc-botoes' }, ...botoes, caixaSeletor), naoLidos),
    h('section', { class: 'orc-passo' }, h('h2', {}, '2. Obra nova'), area, andamento, erroDxf),
    h('section', { class: 'orc-resultado', 'aria-label': 'Obras parecidas' }, resumo, aviso, lembrete, lista, verMais)));

  verMais.hidden = true;
  travar(true);
  mostrarBotoes(comPicker ? [escolher] : []);
  // pasta lembrada: lê já; sem licença, a mensagem traz o botão que pede
  void (comPicker ? lerLembrada() : Promise.resolve()).finally(() => travar(false));
}

let voltar: () => void = () => {};

/** Mostra a tela em `el` (monta só na primeira vez). `aoVoltar`: o botão "Voltar ao início". */
export function abrirTelaOrcamento(el: HTMLElement, aoVoltar: () => void): void {
  voltar = aoVoltar;
  montarTela(el, { biblioteca: criarBiblioteca(), lerDxf: lerDxfPadrao, aoVoltar: () => voltar() });
  el.hidden = false;
  el.querySelector<HTMLElement>('.orc-topo button')?.focus();
}
