// Casca do redesign (parte 1): liga a barra preta, as quatro fases, a coluna de avisos, o cartão das Bases, a entrada e as teclas.
// Só lê os retratos de hoje (Estado, EstadoKit, GuardarSozinho); quem calcula e quem desenha os passos continua o mesmo.
import type { Aviso } from '../nucleo/tipos.ts';
import { TEXTOS_FAIXA as T } from '../regras/textos.ts';
import { criarColunaAvisos, juntarAvisos, type AvisoNaColuna } from './avisos-coluna.ts';
import { situacaoBases } from './bases.ts';
import { criarEtapas, desenharFicha } from './casca-desenho.ts';
import { PROCESSOS, type Processo } from './entrada.ts';
import type { Estado } from './estado.ts';
import type { EstadoKit } from './estado-kit.ts';
import { faseDoPasso, faseInicial, FASES, faseTravada, type Fase, type SituacaoPasso } from './fases.ts';
import type { GuardarSozinho } from './guardar-sozinho.ts';
import { h } from './painel.ts';
import { temFaixaSop } from './painel-sop.ts';

export interface DepsCasca {
  estado: Pick<Estado, 'ler' | 'aoMudar' | 'cancelarModo'>;
  kit: Pick<EstadoKit, 'ler' | 'aoMudar'>;
  guardar: GuardarSozinho;
  painel: { situacao(): SituacaoPasso[]; abrir(id: string): void; mostrarFase(f: Fase): void; /** Redesenha o painel (a aba SOP aparece ou some quando o processo SOP é marcado). */ desenhar?(): void };
  avisosSop: () => Aviso[];
  local: Pick<Storage, 'getItem' | 'setItem'>;
  /** Abre o diálogo das Bases (o botão da barra e o cartão "Primeiro, as Bases" chamam isto). */
  abrirBases: () => void;
  /** Chamado quando a entrada passa a aparecer (a entrada se redesenha para mostrar o estado de agora). */
  aoMostrarEntrada?: () => void;
  /** Tecla ?: abre ou fecha o guia da fase atual. */
  aoAjuda?: () => void;
  /** Chamado uma vez, com a casca já desenhada: quem criou os painéis antes dela pode agora perguntar `sopMarcada()` e redesenhar. */
  aoIniciar?: (c: Pick<Casca, 'sopMarcada'>) => void;
}

export interface Casca {
  irPara(f: Fase): void;
  /** Vai à fase do passo, abre a aba (ou o passo) e põe o foco nela; é o que o clique num aviso da coluna faz. */
  irParaPasso(passo: string): void;
  fase(): Fase;
  /** O processo da SOP (travessia ou paralelismo) está marcado na obra aberta. */
  sopMarcada(): boolean;
  mostrarEntrada(sim: boolean): void;
  /** Processos da obra que vai abrir (caminho "Obra nova"); valem para a próxima OS aberta. */
  definirProcessos(p: Processo[]): void;
  /** Depois de continuar uma obra guardada: vai para a fase guardada, ou a primeira livre. */
  continuar(): void;
  desligar(): void;
}

const LARGURA_MINIMA = 1000; // abaixo disto (zoom de 200%) a coluna de avisos vira faixa
const TEXTO_BASES = 'É o mapa de todas as áreas protegidas do Ceará. Só precisa na primeira vez.';
const SOP_CRUZA = 'Esta rede cruza a faixa da SOP. Incluir travessia ou paralelismo SOP?';
const SOP_SEM_FAIXA = 'Processo SOP marcado, mas a rede não toca a faixa da SOP.';
const ehProcesso = (x: unknown): x is Processo => PROCESSOS.some((p) => p.id === x);

export function criarCasca(deps: DepsCasca): Casca {
  const { estado, kit, guardar, painel, local } = deps;
  const porId = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;
  const body = document.body;
  const app = document.querySelector<HTMLElement>('.app')!;
  const entrada = porId('entrada');
  const ficha = porId('ficha');
  const avisosEl = porId('avisos');
  const passosEl = porId('passos');
  const anuncio = porId('anuncio');
  const botaoBases = porId<HTMLButtonElement>('abrir-bases');
  const caixaBases = porId('bases');

  let fase: Fase = 'obra';
  let modo: 'aberta' | 'faixa' = 'aberta';
  let processos: Processo[] = ['licenca'];
  let pendentes: Processo[] | null = null; // escolhidos na entrada, esperam o projeto abrir
  let osVista: string | null = null;
  let sopMarcadaAntes = false;

  // a obra nunca fica "travada" por falta de base: ela mostra o cartão das Bases no lugar dos passos
  const passos = (): SituacaoPasso[] => painel.situacao().map((p) => (faseDoPasso(p.id) === 'obra' ? { ...p, travado: false } : p));
  const motivo = (f: Fase): string | null => faseTravada(f, passos());

  // ---------- processos da obra (D4) ----------
  const chaveProcessos = (os: string): string => `ka-processos:${os}`;
  const guardarProcessos = (os: string): void => { try { local.setItem(chaveProcessos(os), JSON.stringify(processos)); } catch { /* sem armazenamento: vale só nesta sessão */ } };
  function lerProcessos(os: string): Processo[] {
    try {
      const v: unknown = JSON.parse(local.getItem(chaveProcessos(os)) ?? 'null');
      if (Array.isArray(v) && v.every(ehProcesso)) return v;
    } catch { /* guardado estragado: volta ao padrão */ }
    return ['licenca'];
  }
  function sincronizarProcessos(os: string | null): void {
    if (os === osVista) return;
    osVista = os;
    if (!os) return;
    if (pendentes) { processos = pendentes; pendentes = null; guardarProcessos(os); } else processos = lerProcessos(os);
  }
  const sopMarcada = (): boolean => processos.includes('travessia-sop') || processos.includes('paralelismo-sop');

  function avisosDeProcesso(): Node[] {
    const r = estado.ler();
    if (!r.caso) return [];
    const cruza = temFaixaSop(r.avisosFaixa);
    const marcada = sopMarcada();
    if (cruza && !marcada) {
      return [h('div', { class: 'aviso-processo' },
        h('strong', {}, 'Confira'), h('span', { class: 'texto' }, SOP_CRUZA),
        h('button', { type: 'button', class: 'botao', onclick: () => {
          if (!processos.includes('travessia-sop')) processos = [...processos, 'travessia-sop'];
          if (osVista) guardarProcessos(osVista);
          redesenhar();
        } }, 'Incluir'))];
    }
    if (!cruza && marcada) return [h('div', { class: 'aviso-processo' }, h('strong', {}, 'Confira'), h('span', { class: 'texto' }, SOP_SEM_FAIXA))];
    return [];
  }

  // a gravação sozinha falhou: o aviso fica no alto da coluna em qualquer tela (a entrada mostra o seu)
  // o nó é fixo (está no index.html, dentro da coluna): só o texto muda, para o leitor de tela não ler de novo a cada redesenho
  const alertaGuardar = porId('alerta-guardar');
  const falhouGuardar = (): boolean => !!guardar.ler().falhaGuardar;

  // ---------- peças ----------
  const etapas = criarEtapas(porId('etapas'), (f) => irPara(f));
  function irParaPasso(passo: string, daFase: Fase | null = faseDoPasso(passo)): void {
    if (!daFase) return;
    irPara(daFase);
    if (fase === daFase) {
      painel.abrir(passo); // depois de trocar de fase: o painel só abre o que ele desenhou
      (document.querySelector<HTMLElement>(`[data-foco="aba:${passo}"]`)
        ?? document.querySelector<HTMLElement>(`summary[data-foco="passo:${passo}"]`))?.focus();
    }
  }
  const coluna = criarColunaAvisos(avisosEl, (x: AvisoNaColuna) => {
    irParaPasso(x.passo, x.fase); // o aviso da SOP leva à aba SOP da fase Documentos
    coluna.abrirPorCima(false);
  });
  avisosEl.tabIndex = -1;

  const cartao = h('div', { class: 'primeiro-bases', hidden: true });
  passosEl.before(cartao);

  function proximo(): string {
    const p = painel.situacao().find((x) => x.id !== '1' && !x.feito);
    const f = p ? faseDoPasso(p.id) : null;
    return p && f ? `${FASES.find((x) => x.id === f)!.nome}: ${p.legenda}` : 'Montar e conferir o kit';
  }

  function desenharCartao(): void {
    const sit = situacaoBases(estado.ler());
    const mostrar = fase === 'obra' && sit.nivel !== 'ok';
    cartao.hidden = !mostrar;
    passosEl.hidden = mostrar;
    if (!mostrar) { cartao.replaceChildren(); return; }
    if (cartao.childElementCount > 0 && cartao.dataset.nivel === sit.nivel) return;
    cartao.dataset.nivel = sit.nivel;
    cartao.replaceChildren(
      h('h2', {}, sit.nivel === 'antiga' ? 'Carregue o KMZ de novo' : 'Primeiro, as Bases'),
      h('p', {}, TEXTO_BASES),
      h('button', { type: 'button', class: 'botao forte', onclick: () => deps.abrirBases() }, 'Abrir as Bases'));
  }

  function desenharBotaoBases(): void {
    const sit = situacaoBases(estado.ler());
    botaoBases.dataset.nivel = sit.nivel;
    botaoBases.replaceChildren(h('span', { class: 'ponto', 'aria-hidden': 'true' }), sit.texto);
  }

  function ajustarModo(): void {
    const novo = fase === 'documentos' || fase === 'kit' || window.innerWidth < LARGURA_MINIMA ? 'faixa' : 'aberta';
    if (novo === 'aberta') coluna.abrirPorCima(false);
    modo = novo;
    body.dataset.avisos = novo;
  }

  function redesenhar(): void {
    const r = estado.ler();
    const k = kit.ler();
    sincronizarProcessos(r.projeto?.os ?? null);
    desenharFicha(ficha, r, k, processos);
    desenharBotaoBases();
    etapas.desenhar(fase, r, k, passos());
    ajustarModo();
    const textoAlerta = falhouGuardar() ? T.naoGuardou : '';
    if (alertaGuardar.textContent !== textoAlerta) alertaGuardar.textContent = textoAlerta;
    coluna.desenhar(juntarAvisos(r, r.caso ? k : { ...k, avisosDados: [] }, deps.avisosSop()), modo, proximo(),
      avisosDeProcesso(), falhouGuardar() ? 1 : 0);
    desenharCartao();
    // marcar ou desmarcar a SOP muda as abas de Documentos: o painel se redesenha só quando isso muda
    const marcada = sopMarcada();
    if (marcada !== sopMarcadaAntes) { sopMarcadaAntes = marcada; deps.painel.desenhar?.(); }
  }

  function aplicar(f: Fase): void {
    fase = f;
    body.dataset.fase = f;
    // o clique do mapa só vale na fase do botão que o ligou: árvore e limpeza na Obra, margem do rio no Caso
    const modoMapa = estado.ler().modoMapa;
    if (modoMapa && f !== (modoMapa.t === 'margem' ? 'caso' : 'obra')) estado.cancelarModo();
    coluna.abrirPorCima(false);
    painel.mostrarFase(f);
    redesenhar();
  }

  function irPara(f: Fase): void {
    if (motivo(f) !== null) return;
    const mudou = f !== fase;
    try { local.setItem('ka-fase', f); } catch { /* sem armazenamento: só não lembra */ }
    const vinhaDaEntrada = !entrada.hidden;
    mostrarEntrada(false);
    aplicar(f);
    if (vinhaDaEntrada) focarFase();
    if (mudou) anuncio.textContent = `Fase ${FASES.find((x) => x.id === f)!.nome}`;
  }

  function focarFase(): void {
    porId('etapas').querySelector<HTMLElement>(`[data-fase-bt="${fase}"]`)?.focus();
  }

  function mostrarEntrada(sim: boolean): void {
    const estava = !entrada.hidden;
    entrada.hidden = !sim;
    body.dataset.tela = sim ? 'entrada' : 'obra';
    if (!sim) { app.removeAttribute('inert'); if (estava) focarFase(); return; }
    deps.aoMostrarEntrada?.();
    app.setAttribute('inert', '');
    coluna.abrirPorCima(false);
    // o foco vai para o 1º caminho (Começar obra nova), não para o LS da barra preta que volta ao Início
    (entrada.querySelector<HTMLElement>('.entrada-miolo button:not([disabled])') ?? entrada.querySelector<HTMLElement>('button:not([disabled])'))?.focus();
  }

  // ---------- teclas ----------
  const emCampo = (t: EventTarget | null): boolean => {
    const e = t as HTMLElement | null;
    return !!e && (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.tagName) || e.isContentEditable === true);
  };
  const porCima = (): boolean => avisosEl.hasAttribute('data-por-cima');
  function aoTeclar(e: KeyboardEvent): void {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    // o Início do LS Projetos ou a tela do mapa estão por cima: as teclas da obra não valem
    if (body.dataset.tela === 'mapa' || body.dataset.tela === 'orcamento' || body.dataset.tela === 'inicio') return;
    const baseAberta = caixaBases.hasAttribute('open');
    // Esc na entrada fecha mesmo com o foco num campo ou caixa de marcar (Esc não digita nada)
    if (e.key === 'Escape' && !entrada.hidden && !baseAberta && estado.ler().projeto) { mostrarEntrada(false); return; }
    if (emCampo(e.target)) return;
    if (e.key === 'Escape') {
      if (porCima()) coluna.abrirPorCima(false);
      else if (baseAberta) return; // o diálogo fecha sozinho
      else if (!entrada.hidden && estado.ler().projeto) mostrarEntrada(false);
      return;
    }
    if (baseAberta || !entrada.hidden) return;
    if (e.key === '?') { e.preventDefault(); deps.aoAjuda?.(); return; }
    const f = FASES.find((x) => x.tecla === e.key);
    if (f) {
      const noPainel = !!document.querySelector('main.painel')?.contains(document.activeElement);
      irPara(f.id);
      const foco = document.activeElement;
      if (noPainel && (!foco || foco === body || !foco.isConnected)) focarFase();
      return;
    }
    if (e.key === 'a' || e.key === 'A') {
      if (modo === 'faixa') {
        coluna.abrirPorCima(!porCima());
        if (porCima()) avisosEl.focus();
      } else avisosEl.focus();
    }
  }
  let quadro = 0; // um só redesenho pendente por quadro, por mais eventos de resize que cheguem
  const aoRedimensionar = (): void => {
    if (quadro) return;
    quadro = requestAnimationFrame(() => { quadro = 0; redesenhar(); });
  };
  document.addEventListener('keydown', aoTeclar);
  window.addEventListener('resize', aoRedimensionar);

  // ---------- ligações ----------
  document.querySelector<HTMLButtonElement>('header.topo .logo')!.addEventListener('click', () => mostrarEntrada(true));
  botaoBases.addEventListener('click', () => deps.abrirBases());
  const soltar = [estado.aoMudar(redesenhar), kit.aoMudar(redesenhar), guardar.aoMudar(redesenhar)];

  const inicial = (): Fase => faseInicial(local.getItem('ka-fase'), passos());
  aplicar(inicial());
  // o site sempre abre na entrada do LS Projetos; a obra guardada volta pelo Continuar
  mostrarEntrada(true);

  const api: Casca = {
    irPara, irParaPasso, fase: () => fase, sopMarcada, mostrarEntrada,
    definirProcessos(p) { pendentes = [...p]; processos = [...p]; },
    continuar() { pendentes = null; irPara(inicial()); },
    desligar() {
      document.removeEventListener('keydown', aoTeclar);
      window.removeEventListener('resize', aoRedimensionar);
      if (quadro) { cancelAnimationFrame(quadro); quadro = 0; }
      for (const s of soltar) s();
    },
  };
  deps.aoIniciar?.(api);
  return api;
}
