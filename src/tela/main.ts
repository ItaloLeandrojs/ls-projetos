import './estilo.css';
import { carregarBase, type Buscar } from '../nucleo/base.ts';
import type { Pt } from '../nucleo/tipos.ts';
import type { BaseAreas } from '../nucleo/areas.ts';
import { apagar, guardar, gravar, ler } from './armazem.ts';
import { criarBases, situacaoBases } from './bases.ts';
import { criarCasca, type Casca } from './casca.ts';
import { criarGuia } from './guia.ts';
import { ligarLegenda } from './legenda.ts';
import { criarEntrada } from './entrada.ts';
import { criarInicio } from './inicio.ts';
import { faseDoPasso, type Fase } from './fases.ts';
import { ligarGuardarSozinho } from './guardar-sozinho.ts';
import { criarEstado } from './estado.ts';
import { criarEstadoKit, type LerModelo } from './estado-kit.ts';
import { criarMapa, ligarEstradas, type EntradaMapa } from './mapa.ts';
import { TEXTOS_SATELITE } from '../regras/textos-margem.ts';
import { criarStatus, salvarNoNavegador } from './painel.ts';
import { criarPainelKit } from './painel-kit.ts';
import { criarPainelSop, type PainelSop } from './painel-sop.ts';
import { guardarSop, lerGuardadosSop } from './guardados-sop.ts';
import { escalaTexto } from './painel-planta.ts';
import { lerConteudoNoNavegador, lerItensNoNavegador, lerPdfNoNavegador } from './pdf.ts';
import type { Malha, TipoMalha } from '../nucleo/faixa.ts';
import type { PedidoTrabalho, RespostaTrabalho } from './trabalhador.ts';

// o KMZ e as malhas são lidos num Web Worker: a página não trava com 40 MB (KMZ) ou 168 MB (malha do DNIT)
function noTrabalhador(pedido: PedidoTrabalho, falha: string): Promise<RespostaTrabalho & { ok: true }> {
  return new Promise((resolve, reject) => {
    const t = new Worker(new URL('./trabalhador.ts', import.meta.url), { type: 'module' });
    t.onmessage = (e: MessageEvent<RespostaTrabalho>) => {
      t.terminate();
      if (e.data.ok) resolve(e.data);
      else reject(new Error(e.data.erro));
    };
    t.onerror = () => { t.terminate(); reject(new Error(falha)); };
    t.postMessage(pedido, [pedido.bytes.buffer]);
  });
}

async function lerNoTrabalhador(bytes: Uint8Array, nome: string): Promise<BaseAreas> {
  const r = await noTrabalhador({ tipo: 'kmz', bytes, nome }, 'Não consegui ler o KMZ. Tente de novo.');
  if (r.tipo !== 'kmz') throw new Error('Resposta inesperada do leitor.');
  return r.base;
}

async function lerMalhaNoTrabalhador(bytes: Uint8Array, nome: string, tipoMalha: TipoMalha): Promise<Malha> {
  const r = await noTrabalhador({ tipo: 'malha', bytes, nome, tipoMalha }, 'Não consegui ler a malha. Tente de novo.');
  if (r.tipo !== 'malha') throw new Error('Resposta inesperada do leitor.');
  return r.malha;
}

// as chamadas de rede são para o próprio site (estradas, modelos); fora dele, só o satélite do mapa (satelite.ts), quando a pessoa liga
const buscar: Buscar = async (caminho) => {
  const r = await fetch(`${import.meta.env.BASE_URL}base/${caminho}`);
  if (!r.ok) throw new Error(caminho);
  return r.json();
};

// o modelo do projeto do QGIS (texto, só carregado quando se baixa a planta) e a malha de estados do próprio site
const lerModelo: LerModelo = async () => {
  const [modelo, estados] = await Promise.all([import('../planta/modelo.qgs?raw'), buscar('estados.json')]);
  return { modelo: modelo.default, estados };
};

const armazem = { guardar, ler };
const estado = criarEstado({ lerAreas: lerNoTrabalhador, lerMalha: lerMalhaNoTrabalhador, armazem });
// a Parte 2 fica em cima da Parte 1; o pdf.js só é carregado quando a conferência lê um PDF
const kit = criarEstadoKit(estado, { armazem, lerPdf: lerPdfNoNavegador, lerItensPdf: lerItensNoNavegador, lerModelo });
// guarda o formulário da OS aberta no navegador (gravar rejeita, para a falha aparecer no alerta fixo da coluna de avisos)
const guardarSozinho = ligarGuardarSozinho(estado, kit, { guardar: gravar, ler, apagar });
const bases = criarBases(document.getElementById('bases') as HTMLDialogElement, estado);
const barra = criarStatus(document.getElementById('status')!, estado);
const sateliteBt = document.getElementById('satelite-bt') as HTMLButtonElement;
const sateliteNota = document.getElementById('satelite-nota')!;
sateliteNota.textContent = TEXTOS_SATELITE.nota;
let sateliteLigado = false;
const desenharBotaoSatelite = (): void => {
  sateliteBt.hidden = !estado.ler().rede;
  sateliteNota.hidden = sateliteBt.hidden || sateliteLigado;
  sateliteBt.classList.toggle('ativo', sateliteLigado);
  sateliteBt.setAttribute('aria-pressed', String(sateliteLigado));
  sateliteBt.textContent = sateliteLigado ? TEXTOS_SATELITE.esconder : TEXTOS_SATELITE.mostrar;
};
estado.aoMudar(desenharBotaoSatelite);
const mapa = criarMapa(document.getElementById('palco')!, {
  marcarVao: (id) => estado.marcarVao(id),
  // o clique vai primeiro para a UC (5a); se ela não estiver esperando o clique, vai para a Parte 1 (árvore, limpeza)
  clicarNoMapa: (p) => { if (!kit.clicarNoMapa(p)) estado.clicarNoMapa(p); },
  moverMargem: (aguaId, borda) => {
    const i = estado.ler().apps.findIndex((a) => a.proposta.agua.id === aguaId);
    if (i >= 0) estado.mudarMargem(i, borda);
  },
  fecharDesenho: () => { if (estado.ler().modoMapa?.t === 'margem') estado.fecharMargem(); else estado.fecharLimpeza(); },
  aoMudarSatelite: (ligado) => {
    barra.satelite(ligado);
    sateliteLigado = ligado;
    desenharBotaoSatelite();
  },
}, (p: Pt | null) => barra.cursor(p));
// satélite no fundo: desligado até a pessoa clicar, e desligado de novo a cada obra
sateliteBt.addEventListener('click', () => mapa.mostrarSatelite(!sateliteLigado));
let plantaAberta = false; // passo 6b aberto: o mapa mostra o quadro de cada folha
let irAoPasso: ((passo: string) => void) | null = null; // ligado quando a casca nasce (o painel é criado antes dela)
let faseAtual: Fase = 'obra'; // o painel mostra só os passos da fase atual (a casca troca)
// a aba SOP da fase Documentos: o painel da SOP nasce depois (lê o que está guardado), então a aba recebe um nó fixo
// (sopAba) e o painel entra nele quando fica pronto; o nó nunca é refeito
const sopAba = document.createElement('div');
sopAba.className = 'sop-aba';
let painelSop: PainelSop | null = null;
let cascaPronta: Casca | null = null; // a casca nasce depois dos painéis; a SOP pergunta a ela se o processo está marcado
const painelKit = criarPainelKit(document.getElementById('passos')!, kit, estado, {
  topo: document.getElementById('caso-salvo'),
  aoPlantaAberta: (aberta) => { plantaAberta = aberta; mapa.atualizar(entradaDoMapa()); },
  mostrar: (id) => faseDoPasso(id) === faseAtual,
  abas: () => true, // as 4 fases (Obra, Caso, Documentos, Kit) são em abas
  irPara: (passo) => irAoPasso?.(passo),
  abaExterna: { id: 'sop', rotulo: 'SOP', legenda: () => painelSop?.legenda() ?? '', existe: () => painelSop?.existe() ?? false, elemento: sopAba },
  temAbaSop: () => painelSop?.existe() ?? false,
});
document.getElementById('ajustar')!.addEventListener('click', () => mapa.ajustar());
ligarLegenda(document.getElementById('legenda-bt') as HTMLButtonElement, document.getElementById('legenda')!, (q) => window.matchMedia(q));

// o mapa recebe a Parte 1 e a UC da Parte 2; o estado da Parte 2 avisa também quando a Parte 1 muda
const entradaDoMapa = (): EntradaMapa => {
  const k = kit.ler();
  const folhas = plantaAberta ? k.planta?.folhas.map((f) => ({ caixa: f.caixa, rotulo: `Folha ${f.numero} · ${escalaTexto(f.escala)}` })) : undefined;
  return { ...estado.ler(), uc: k.uc?.ponto ?? null, candidatosUc: k.candidatosUc.map((c) => c.ponto), marcandoUc: k.escolhendoUc, folhas };
};

// botão "Marcar UC" no mapa: o mesmo do passo 5a
const marcarUc = document.getElementById('marcar-uc') as HTMLButtonElement;
marcarUc.addEventListener('click', () => { if (kit.ler().escolhendoUc) kit.cancelarUc(); else kit.marcarUcNoMapa(); });
kit.aoMudar(() => {
  const marcando = kit.ler().escolhendoUc;
  marcarUc.hidden = !estado.ler().caso;
  marcarUc.classList.toggle('ativo', marcando);
  marcarUc.setAttribute('aria-pressed', String(marcando));
  marcarUc.textContent = marcando ? 'Cancelar o clique' : 'Marcar UC';
});

// estradas: busca de novo só quando a obra muda de lugar; resposta de janela velha é ignorada
ligarEstradas({ ler: entradaDoMapa, aoMudar: (f) => kit.aoMudar(f) }, mapa, (t) => barra.aviso(t), async (janela) => (await carregarBase(janela, buscar, 10000)).arestas);

// tipo do arquivo pelo fim do nome (o zip da SOP e os desenhos baixam pelo mesmo caminho)
const TIPOS: Record<string, string> = {
  zip: 'application/zip', dxf: 'application/dxf', kml: 'application/vnd.google-earth.kml+xml', kmz: 'application/vnd.google-earth.kmz',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};
const tipoDoArquivo = (nome: string): string => TIPOS[nome.split('.').pop()?.toLowerCase() ?? ''] ?? 'application/octet-stream';

// processo da SOP (faixa de domínio estadual): aparece só com o aviso FAIXA_DOMINIO de malha SOP; é outro zip (P4)
const montarSop = async (): Promise<void> => {
  const sop = criarPainelSop({
    estado,
    guardados: await lerGuardadosSop(),
    aoGuardar: guardarSop,
    baixar: (nome, bytes) => salvarNoNavegador(nome, bytes, tipoDoArquivo(nome)),
    obra: () => { const k = kit.ler(); return { municipio: k.dados.obra.municipio, regional: k.dados.regional, empresa: k.empresa?.nome ?? '', uc: k.uc?.ponto ?? null }; },
    planilhaRev08: (modelo, validador, metros) => kit.baixarPlanilhaSop(modelo, validador, metros),
    dxf: () => estado.projetoAberto()?.dxf ?? null,
    dxfBytes: () => estado.projetoAberto()?.bytes ?? null,
    kit: () => { const k = kit.ler(); return { dados: k.dados, empresa: k.empresa, rt: k.rt }; },
    lerConteudoPdf: lerConteudoNoNavegador,
    processoMarcado: () => cascaPronta?.sopMarcada() ?? false,
  });
  sopAba.replaceChildren(sop.el);
  painelSop = sop;
  kit.aoMudar(() => sop.atualizar());
  sop.atualizar();
  painelKit.desenhar(); // a aba SOP só aparece agora
};

void (async () => {
  try {
    await estado.iniciar();
    await kit.iniciar();
    await guardarSozinho.iniciar();
    await montarSop();
    montarCasca();
  } finally {
    // se algo falhou no caminho, a tela não pode ficar em branco: mostra o que houver (o erro vai para o console)
    delete document.body.dataset.carregando;
  }
})();

// localStorage pode estar bloqueado (navegação restrita): sem ele a casca só não lembra a fase e os processos
function armazenamentoLocal(): Pick<Storage, 'getItem' | 'setItem'> {
  try { return window.localStorage; } catch { return { getItem: () => null, setItem: () => {} }; }
}

// mapa de situação: tela própria por cima de tudo; o código dele só é baixado na primeira vez que abre
function abrirMapa(aoVoltar: () => void, aoFalhar: () => void): void {
  const tela = document.getElementById('tela-mapa')!;
  document.getElementById('entrada')!.hidden = true;
  document.body.dataset.tela = 'mapa';
  import('../mapa/tela/main.ts').then(({ abrirTelaMapa }) => abrirTelaMapa(tela, () => {
    tela.hidden = true;
    aoVoltar();
  }), () => {
    // sem internet, ou o site foi atualizado com a página aberta: volta para a entrada com o aviso
    tela.hidden = true;
    aoVoltar();
    aoFalhar();
  });
}

const ERRO_MAPA_SEM_CODIGO = 'Não consegui abrir o mapa de situação. Confira a internet e recarregue a página.';

// orçamento parecido: igual ao mapa, o código só é baixado quando a ferramenta abre
function abrirOrcamento(aoVoltar: () => void, aoFalhar: () => void): void {
  const tela = document.getElementById('tela-orcamento')!;
  document.getElementById('entrada')!.hidden = true;
  document.body.dataset.tela = 'orcamento';
  import('../orcamento/tela.ts').then(({ abrirTelaOrcamento }) => abrirTelaOrcamento(tela, () => {
    tela.hidden = true;
    aoVoltar();
  }), () => {
    tela.hidden = true;
    aoVoltar();
    aoFalhar();
  });
}

const ERRO_ORCAMENTO_SEM_CODIGO = 'Não consegui abrir o orçamento parecido. Confira a internet e recarregue a página.';

// a casca (barra, fases, avisos, entrada e teclas) lê os estados e decide entrada ou fase só depois de a OS guardada voltar
function montarCasca(): void {
  let casca: Casca;
  const local = armazenamentoLocal();
  const guia = criarGuia(document.getElementById('guia')!, local);
  // Início do LS Projetos: um cartão por ferramenta; o site sempre abre nele
  const inicio = criarInicio(document.getElementById('inicio')!, {
    aoLicencas: () => { inicio.esconder(); casca.mostrarEntrada(true); },
    aoMapa: () => { inicio.esconder(); abrirMapa(() => irAoInicio('mapa'), () => inicio.avisar('mapa', ERRO_MAPA_SEM_CODIGO)); },
    aoOrcamento: () => { inicio.esconder(); abrirOrcamento(() => irAoInicio('orcamento'), () => inicio.avisar('orcamento', ERRO_ORCAMENTO_SEM_CODIGO)); },
  });
  function irAoInicio(foco: 'licencas' | 'mapa' | 'orcamento' = 'licencas'): void {
    document.getElementById('entrada')!.hidden = true;
    document.getElementById('tela-mapa')!.hidden = true;
    document.getElementById('tela-orcamento')!.hidden = true;
    document.body.dataset.tela = 'inicio';
    document.querySelector('.app')!.setAttribute('inert', '');
    delete document.body.dataset.carregando;
    inicio.mostrar(foco);
  }
  const entrada = criarEntrada(document.getElementById('entrada')!, {
    guardar: guardarSozinho,
    situacaoBases: () => situacaoBases(estado.ler()),
    aoObraNova: (processos) => { casca.definirProcessos(processos); casca.irPara('obra'); },
    aoContinuar: () => casca.continuar(),
    aoConferir: () => casca.irParaPasso('8'),
    aoInicio: () => irAoInicio(),
    abrirBases: () => bases.abrir(),
  });
  casca = criarCasca({
    estado, kit, guardar: guardarSozinho,
    painel: {
      situacao: () => painelKit.situacao(),
      abrir: (id) => painelKit.abrir(id),
      desenhar: () => { painelSop?.atualizar(); painelKit.desenhar(); },
      mostrarFase: (f) => { if (f !== faseAtual && kit.ler().escolhendoUc) kit.cancelarUc(); faseAtual = f; painelKit.desenhar(); guia.mostrar(f); },
    },
    avisosSop: () => [], // Parte 1: os avisos da SOP ficam dentro do bloco da SOP, em Documentos
    local,
    aoAjuda: () => guia.alternar(),
    abrirBases: () => bases.abrir(),
    aoMostrarEntrada: () => entrada.desenhar(),
    // a primeira desenhada da casca roda dentro de criarCasca, antes de ela existir aqui: com a SOP marcada na obra reaberta
    // a aba nascia vazia. Agora que ela responde, a SOP e o painel se redesenham.
    aoIniciar: (c) => { cascaPronta = c as Casca; painelSop?.atualizar(); painelKit.desenhar(); },
  });
  irAoPasso = (passo) => casca.irParaPasso(passo);
  irAoInicio();
  estado.aoMudar(() => { if (!document.getElementById('entrada')!.hidden) entrada.desenhar(); });
}
