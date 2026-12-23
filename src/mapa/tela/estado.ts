// estado da tela: o que a pessoa escolheu, a base carregada e o último desenho bom
import { aproximar, lugaresLigadosDePartida, mover, proporArea } from '../nucleo/area.ts';
import { carregarBase, type Buscar } from '../nucleo/base.ts';
import { caminhoRiscado, entradaMaisPerto, obraNaBeira, sugerirCaminho, viradas, type Chegada, type Virada } from '../nucleo/chegada.ts';
import { compor } from '../nucleo/compor.ts';
import {
  areaDeDentro, caixaDoDetalhe, cantoMaisVazio, LADO_MAX as LADO_MAX_DETALHE, LADO_MIN as LADO_MIN_DETALHE, obraNaReserva,
  proporJanelaDetalhe, referencias, reservaDoDetalhe, type EntradaDetalhe,
} from '../nucleo/detalhe.ts';
import { carregarEstradinhas, ERRO_CARGA_TERRA } from '../nucleo/estradinhas.ts';
import { separarRota } from '../nucleo/grafo.ts';
import { lerArquivoGoogle } from '../nucleo/kml.ts';
import { escala, escalaNaCaixa, MEDIDAS } from '../nucleo/medidas.ts';
import { candidatosObra, escolherObra as obraAutomatica, type CandidatoObra } from '../nucleo/obra.ts';
import {
  acharRotas, carregarCeara, ERRO_LONGE, janelaDaRota, montarMalha, partidasPerto, type Contorno, type Malha, type Partida, type RotaAchada,
} from '../nucleo/rota-automatica.ts';
import type { ArquivoGoogle, Base, Canto, Desenho, Estradinha, Janela, Lugar, Primitiva, Pt, PtU, Quadro } from '../nucleo/tipos.ts';

/** Etapas do cartão da tela ao abrir um arquivo ou escolher a obra: cada aviso diz que a etapa começou (as anteriores
 * terminaram). pronto: desenho publicado; escolher: arquivo sem obra, esperando a escolha. */
export type Etapa = 'ler' | 'estradas' | 'rota' | 'desenho' | 'pronto' | 'escolher';
/** Rota feita só com a coordenada da obra (sem KMZ): as cidades para sair, as rotas achadas e o que a pessoa escolheu. */
export interface Automatica {
  partidas: Partida[]; partida: string; rotas: RotaAchada[]; rota: number;
  passagens: Pt[]; // pontos por onde a pessoa mandou passar
  reta: number; // m em linha reta da estrada mais perto até a obra
}
export type Sugestao = 'nenhuma' | 'pendente' | 'aceita' | 'recusada';
export interface Estado {
  arquivo: ArquivoGoogle | null; obra: Pt | null; candidatos: CandidatoObra[];
  janela: Janela | null; quadro: Quadro; ligados: string[]; lugaresNaJanela: Lugar[];
  ajustes: Record<string, PtU>; credito: boolean;
  desenho: Desenho | null; aviso: string | null; ocupado: boolean;
  automatica: Automatica | null; // null: rota de um KMZ
  detalhe: {
    disponivel: boolean; // false: obra na beira da rodovia
    ligado: boolean; canto: Canto; automatico: boolean; // automatico: o canto é o de cantoMaisVazio
    sugestao: Sugestao;
    viradas: Virada[]; viradasDesligadas: string[];
    refs: string[]; refsDesligadas: string[];
  };
}

export const SEM_ESTRADINHA = 'Não achei estradinha perto da obra. Risque o caminho de terra no Google Earth';
export const COBRE_A_OBRA = 'O detalhe está cobrindo o local da obra no mapa geral';
export const DETALHE_FALHOU = 'Não consegui desenhar o detalhe da chegada nesta área. O mapa saiu sem ele.';

type Texto = Extract<Primitiva, { t: 'texto' }>;

export const QUADRO_PADRAO: Quadro = { w: 124.6, h: 113 };
const ALCANCE_SAIDAS = 80000; // m: as saídas P/ procuram a sede até 80 km da borda (saidas.ts)
const MARGEM_CARGA = 100000; // m: a base carregada cobre a janela mais 100 km (20 km de folga para mover)
const MARGEM_TERRA = 2000; // m: as estradinhas carregadas cobrem a janela do detalhe mais 2 km
const LISTA = 'detalhe:lista:'; // linhas da lista das coordenadas das viradas: andam como um bloco só

const crescer = (j: Janela, m: number): Janela => ({ x0: j.x0 - m, y0: j.y0 - m, x1: j.x1 + m, y1: j.y1 + m });
const contem = (fora: Janela, dentro: Janela) =>
  fora.x0 <= dentro.x0 && fora.y0 <= dentro.y0 && fora.x1 >= dentro.x1 && fora.y1 >= dentro.y1;
const naJanela = (p: Pt, j: Janela) => p[0] >= j.x0 && p[0] <= j.x1 && p[1] >= j.y0 && p[1] <= j.y1;

function caixaDe(pts: Pt[]): Janela {
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
}

// mesma área com o centro mantido, crescendo o lado que falta para a proporção alvo (largura / altura)
function naProporcaoDe(j: Janela, alvo: number): Janela {
  const cx = (j.x0 + j.x1) / 2, cy = (j.y0 + j.y1) / 2;
  let w = j.x1 - j.x0, h = j.y1 - j.y0;
  if (w / h < alvo) w = h * alvo;
  else h = w / alvo;
  return { x0: cx - w / 2, y0: cy - h / 2, x1: cx + w / 2, y1: cy + h / 2 };
}
// na proporção da área útil do quadro, com o lado maior no limite
const naProporcao = (j: Janela, q: Quadro): Janela =>
  aproximar(naProporcaoDe(j, (q.w - 2 * MEDIDAS.margem) / (q.h - MEDIDAS.margem - MEDIDAS.topo)), 1);

// área de dentro do quadrinho (o tamanho é o mesmo nos quatro cantos)
const dentroDoDetalhe = (q: Quadro) => areaDeDentro(caixaDoDetalhe(q, 'id'));
// janela do detalhe aproximada pelo fator, com o lado maior entre os limites da janela proposta
function aproximarJanelaDetalhe(j: Janela, fator: number): Janela {
  const maior = Math.max(j.x1 - j.x0, j.y1 - j.y0);
  const f = Math.min(LADO_MAX_DETALHE, Math.max(LADO_MIN_DETALHE, maior / fator)) / maior / 2;
  const cx = (j.x0 + j.x1) / 2, cy = (j.y0 + j.y1) / 2;
  return { x0: cx - (j.x1 - j.x0) * f, y0: cy - (j.y1 - j.y0) * f, x1: cx + (j.x1 - j.x0) * f, y1: cy + (j.y1 - j.y0) * f };
}
function detalheNaProporcao(j: Janela, q: Quadro): Janela {
  const [x0, y0, x1, y1] = dentroDoDetalhe(q);
  return aproximarJanelaDetalhe(naProporcaoDe(j, (x1 - x0) / (y1 - y0)), 1);
}

// ids das linhas que andam junto quando a primeira linha do bloco é ajustada (os blocos de compor.ts e de
// detalhe.ts). ids: os ids de texto do desenho, para a lista das viradas, que anda inteira
export function idsDoBloco(id: string, ids: string[] = []): string[] {
  if (id === 'obra:nome') return [id, 'obra:coord'];
  if (id === 'detalhe:obra' || id === 'detalhe:entrada') return [id, `${id}:coord`];
  if (id.startsWith(LISTA)) return [id, ...ids.filter((i) => i.startsWith(LISTA) && i !== id)];
  if (id.startsWith('trecho:') && !id.endsWith(':km')) return [id, `${id}:km`];
  return [id];
}

// caixa do quadrinho na prancha, quando o desenho mostra o detalhe
export function caixaDoDetalheNaTela(e: Pick<Estado, 'desenho' | 'detalhe' | 'quadro'>): [number, number, number, number] | null {
  if (!e.desenho?.prims.some((p) => p.t === 'texto' && p.id === 'detalhe:titulo')) return null;
  return caixaDoDetalhe(e.quadro, e.detalhe.canto);
}

// ajustes de texto sobre o desenho composto sem ajustes, com a regra de compor: a primeira linha ajustada
// leva o bloco; uma linha seguinte com ajuste próprio fica no lugar dela
export function aplicarAjustes(d: Desenho, ajustes: Record<string, PtU>): Desenho {
  const original = new Map<string, PtU>();
  for (const p of d.prims) if (p.t === 'texto') original.set(p.id, p.centro);
  const novos = new Map<string, PtU>();
  for (const [id, pedido] of Object.entries(ajustes)) {
    const o = original.get(id);
    if (!o) continue;
    novos.set(id, pedido);
    for (const outro of idsDoBloco(id, [...original.keys()]).slice(1)) {
      const c = original.get(outro);
      if (c && !(outro in ajustes)) novos.set(outro, [c[0] + pedido[0] - o[0], c[1] + pedido[1] - o[1]]);
    }
  }
  if (novos.size === 0) return d;
  return {
    quadro: d.quadro,
    prims: d.prims.map((p): Primitiva => (p.t === 'texto' && novos.has(p.id) ? { ...(p as Texto), centro: novos.get(p.id)! } : p)),
  };
}

// nome de cidade, de estrada e da obra anda com o mapa: o ajuste fica guardado em metros (UTM);
// SEM ESCALA, crédito e P/ ficam presos à borda: o ajuste fica em unidade da prancha
const presoAoMapa = (id: string) => /^(cidade|trecho|obra):/.test(id);
export type Ajustes = Record<string, Pt | PtU>; // id -> centro em metros (presoAoMapa) ou em unidade da prancha

// os ajustes guardados em unidade da prancha para a área e o quadro de agora
function naPrancha(ajustes: Ajustes, j: Janela, q: Quadro): Record<string, PtU> {
  const esc = escala(j, q);
  return Object.fromEntries(Object.entries(ajustes).map(([id, p]) => [id, presoAoMapa(id) ? esc.paraU(p) : p]));
}

// só os ajustes de texto que existem no desenho: o resto é descartado
function soOsDoDesenho(ajustes: Ajustes, d: Desenho): Ajustes {
  const ids = new Set(d.prims.flatMap((p) => (p.t === 'texto' ? [p.id] : [])));
  return Object.fromEntries(Object.entries(ajustes).filter(([id]) => ids.has(id)));
}

// o km do rótulo de estrada entra no id (trecho:<ref>:<km>:<n>): afastar a área muda o km e o id some. O ajuste
// passa para o rótulo de mesma ref (e da mesma linha: a de cima ou a do km) cujo centro, no desenho novo, fica mais
// perto da posição guardada, até este tanto da prancha; sem nenhum perto, segue para o descarte de soOsDoDesenho
const ALCANCE_AJUSTE_TRECHO = 15;
function religarTrechos(ajustes: Ajustes, d: Desenho, esc: ReturnType<typeof escala>): Ajustes {
  const centros = new Map<string, PtU>();
  for (const p of d.prims) if (p.t === 'texto') centros.set(p.id, p.centro);
  const refDe = (id: string) => id.split(':')[1];
  const ehKm = (id: string) => id.endsWith(':km');
  const tomados = new Set(Object.keys(ajustes).filter((id) => centros.has(id)));
  const novos: Ajustes = {};
  for (const [id, guardado] of Object.entries(ajustes)) {
    if (!id.startsWith('trecho:') || centros.has(id)) {
      novos[id] = guardado;
      continue;
    }
    const pedido = esc.paraU(guardado);
    let melhor: string | null = null;
    let menor = ALCANCE_AJUSTE_TRECHO;
    for (const [outro, centro] of centros) {
      if (!outro.startsWith('trecho:') || tomados.has(outro) || refDe(outro) !== refDe(id) || ehKm(outro) !== ehKm(id)) continue;
      const dist = Math.hypot(centro[0] - pedido[0], centro[1] - pedido[1]);
      if (dist <= menor) [melhor, menor] = [outro, dist];
    }
    if (!melhor) continue;
    tomados.add(melhor);
    novos[melhor] = guardado;
  }
  return novos;
}

// os ajustes depois de arrastar o texto `id` para `centro` (unidade da prancha do desenho que está na tela).
// Puro: a página usa o mesmo cálculo para mostrar o arrasto na hora, sem esperar o cálculo do mapa
export function comAjuste(ajustes: Ajustes, j: Janela, q: Quadro, semAjustes: Desenho, id: string, centro: PtU): Ajustes {
  const guardado = presoAoMapa(id) ? escala(j, q).paraMetros(centro) : centro;
  // a lista anda inteira com um ajuste só: o da linha arrastada por último
  const outros = id.startsWith(LISTA)
    ? Object.fromEntries(Object.entries(ajustes).filter(([k]) => !k.startsWith(LISTA)))
    : ajustes;
  return soOsDoDesenho({ ...outros, [id]: guardado }, semAjustes);
}

// o desenho com os ajustes, e os ajustes em unidade da prancha (o que a tela mostra)
export function desenhoAjustado(semAjustes: Desenho, ajustes: Ajustes, j: Janela, q: Quadro): { ajustes: Record<string, PtU>; desenho: Desenho } {
  const naTela = naPrancha(ajustes, j, q);
  return { ajustes: naTela, desenho: aplicarAjustes(semAjustes, naTela) };
}

// sem os ajustes dos textos do detalhe (que ficam em unidade da prancha, presos ao quadrinho)
const semDetalhe = (a: Ajustes): Ajustes => Object.fromEntries(Object.entries(a).filter(([id]) => !id.startsWith('detalhe:')));

// só os ajustes dos textos do detalhe
const soDoDetalhe = (a: Ajustes): Ajustes => Object.fromEntries(Object.entries(a).filter(([id]) => id.startsWith('detalhe:')));

// o detalhe da obra de agora: o que vem da obra (disponivel, falhou, chegada, ponta) e o que a pessoa escolheu
interface EscolhasDetalhe {
  disponivel: boolean; falhou: boolean; // falhou: as estradinhas não carregaram
  chegada: Chegada | null; // caminho riscado, ou o sugerido pelas estradinhas
  ponta: Pt | null; // ponto da rodovia mais perto da obra (a entrada sem caminho)
  ligado: boolean; canto: Canto | null; janela: Janela | null; // canto null: automático
  sugestao: Sugestao; viradasDesligadas: string[]; refsDesligadas: string[];
}
const SEM_DETALHE: EscolhasDetalhe = {
  disponivel: false, falhou: false, chegada: null, ponta: null, ligado: false, canto: null, janela: null,
  sugestao: 'nenhuma', viradasDesligadas: [], refsDesligadas: [],
};
const DETALHE_VAZIO: Estado['detalhe'] = {
  disponivel: false, ligado: false, canto: 'id', automatico: true, sugestao: 'nenhuma',
  viradas: [], viradasDesligadas: [], refs: [], refsDesligadas: [],
};

// tudo o que a pessoa escolheu; só passa a valer quando o desenho novo sai sem erro
interface Escolhas {
  arquivo: ArquivoGoogle | null; candidatos: CandidatoObra[]; obra: Pt | null; janela: Janela | null;
  quadro: Quadro; credito: boolean; ajustes: Ajustes;
  ligadosAMao: Set<string>; desligadosAMao: Set<string>;
  detalhe: EscolhasDetalhe;
  automatica: Automatica | null;
}
// o que se apaga dos ajustes de texto ao compor: nada, tudo (arquivo ou obra nova), só os do detalhe ou só os do mapa geral
type Limpa = 'nada' | 'tudo' | 'detalhe' | 'geral';

// deixa o navegador pintar o "ocupado" antes da composição, que trava a página por até 1,5 s
const respirar = () =>
  // no worker não há o que pintar (e o requestAnimationFrame para com a aba escondida): só um setTimeout
  new Promise<void>((r) => (typeof document !== 'undefined' && typeof requestAnimationFrame === 'function'
    ? requestAnimationFrame(() => setTimeout(r, 0)) : setTimeout(r, 0)));

export function criarEstado(buscar: Buscar) {
  let atual: Escolhas = {
    arquivo: null, candidatos: [], obra: null, janela: null, quadro: QUADRO_PADRAO, credito: true, ajustes: {},
    ligadosAMao: new Set(), desligadosAMao: new Set(), detalhe: SEM_DETALHE, automatica: null,
  };
  const s: Estado = {
    arquivo: null, obra: null, candidatos: [], janela: null, quadro: QUADRO_PADRAO, ligados: [], lugaresNaJanela: [],
    ajustes: {}, credito: true, desenho: null, aviso: null, ocupado: false, detalhe: DETALHE_VAZIO, automatica: null,
  };
  const ouvintes: ((e: Estado) => void)[] = [];
  const ouvintesEtapa: ((e: Etapa) => void)[] = [];
  const etapa = (x: Etapa) => {
    for (const f of ouvintesEtapa) f(x);
  };
  let base: Base | null = null;
  let cobre: Janela | null = null; // área em que a base carregada vale
  let terra: Estradinha[] | null = null;
  let cobreTerra: Janela | null = null; // área em que as estradinhas carregadas valem
  let ceara: Contorno | null = null;
  let malha: { m: Malha; j: Janela; b: Base } | null = null; // a última rede da rota automática
  let semAjustes: Desenho | null = null; // último desenho composto, antes dos ajustes de texto

  const ler = (): Estado => ({ ...s });
  const avisar = () => {
    const e = ler();
    for (const f of ouvintes) f(e);
  };

  // recarrega só se a janela mais o alcance das saídas sair da área já carregada
  async function baseQueCobre(j: Janela): Promise<Base> {
    if (base && cobre && contem(cobre, crescer(j, ALCANCE_SAIDAS))) return base;
    base = await carregarBase(j, buscar, MARGEM_CARGA);
    cobre = crescer(j, MARGEM_CARGA);
    return base;
  }

  // estradinhas da janela do detalhe mais MARGEM_TERRA, guardadas como a base; erro: ERRO_CARGA_TERRA
  async function terraQueCobre(j: Janela): Promise<Estradinha[]> {
    if (terra && cobreTerra && contem(cobreTerra, j)) return terra;
    terra = await carregarEstradinhas(j, buscar, MARGEM_TERRA);
    cobreTerra = crescer(j, MARGEM_TERRA);
    return terra;
  }

  // obra nova: detalhe ligado se a obra não está na beira, canto automático, janela proposta; sem caminho riscado,
  // o caminho sugerido pelas estradinhas fica pendente
  async function detalheDaObra(b: Base, arquivo: ArquivoGoogle, obra: Pt, q: Quadro): Promise<EscolhasDetalhe> {
    if (obraNaBeira(b, obra)) return SEM_DETALHE;
    const rota = arquivo.caminhos.map((c) => c.pontos);
    const riscado = caminhoRiscado(b, obra, rota);
    const ponta = entradaMaisPerto(b, obra);
    const novo: EscolhasDetalhe = { ...SEM_DETALHE, disponivel: true, ligado: true, chegada: riscado, ponta };
    const janelaDe = (c: Chegada | null) => proporJanelaDetalhe(obra, c, c?.entrada ?? ponta, q);
    let t: Estradinha[];
    try {
      t = await terraQueCobre(janelaDe(riscado));
    } catch {
      return { ...novo, falhou: true, janela: janelaDe(riscado) };
    }
    // sugerirCaminho lança erro se a rota não toca a base
    const sugerido = riscado || separarRota(b, rota).naBase.length === 0 ? null : sugerirCaminho(b, t, obra, rota);
    const chegada = riscado ?? sugerido;
    return { ...novo, chegada, sugestao: sugerido ? 'pendente' : 'nenhuma', janela: janelaDe(chegada) };
  }

  // o detalhe da composição: a entrada para compor, o que a tela mostra e os avisos
  async function montarDetalhe(p: Escolhas, b: Base, janela: Janela, ligados: string[]) {
    const d = p.detalhe;
    const mostra: Estado['detalhe'] = {
      disponivel: d.disponivel, ligado: d.disponivel && d.ligado, canto: d.canto ?? s.detalhe.canto, automatico: d.canto === null,
      sugestao: d.sugestao, viradas: [], viradasDesligadas: d.viradasDesligadas,
      refs: referencias(p.arquivo!.alfinetes, p.obra!).map((a) => a.nome), refsDesligadas: d.refsDesligadas,
    };
    // o caminho aceito continua no mapa geral com o detalhe desligado; pendente e recusado ficam fora
    const caminhoAceito = d.sugestao === 'aceita' && d.chegada?.origem === 'sugerido' ? d.chegada.caminho : undefined;
    if (!mostra.ligado || !d.janela) return { mostra, avisos: [], caminhoAceito };
    let t: Estradinha[];
    try {
      if (d.falhou) throw new Error(ERRO_CARGA_TERRA);
      t = await terraQueCobre(d.janela);
    } catch {
      return { mostra, avisos: [ERRO_CARGA_TERRA], caminhoAceito }; // compõe sem detalhe
    }
    const chegada = d.sugestao === 'recusada' ? null : d.chegada;
    const desenhada = d.sugestao === 'pendente' ? null : chegada; // a pendente sai só na prévia
    const rota = [...p.arquivo!.caminhos.map((c) => c.pontos), ...(d.sugestao === 'aceita' && chegada ? [chegada.caminho] : [])];
    const canto = d.canto ?? cantoMaisVazio(b, janela, p.quadro, p.obra!, rota, ligados);
    const avisos: string[] = [];
    if (!d.chegada) avisos.push(SEM_ESTRADINHA);
    if (obraNaReserva(escala(janela, p.quadro).paraU(p.obra!), reservaDoDetalhe(caixaDoDetalhe(p.quadro, canto)))) avisos.push(COBRE_A_OBRA);
    const entrada: EntradaDetalhe = {
      terra: t, chegada,
      opcoes: {
        canto, janela: d.janela, viradasDesligadas: d.viradasDesligadas, refsDesligadas: d.refsDesligadas,
        sugestaoPendente: d.sugestao === 'pendente',
      },
    };
    return { entrada, mostra: { ...mostra, canto, viradas: desenhada ? viradas(desenhada, t) : [] }, avisos };
  }

  function publicar(e: Escolhas, extra: Pick<Estado, 'ligados' | 'lugaresNaJanela' | 'desenho' | 'detalhe' | 'aviso'>) {
    atual = e;
    Object.assign(s, {
      arquivo: e.arquivo, obra: e.obra, candidatos: e.candidatos, janela: e.janela, quadro: e.quadro,
      credito: e.credito, automatica: e.automatica, ajustes: e.janela ? naPrancha(e.ajustes, e.janela, e.quadro) : {}, ...extra,
    });
  }

  // o desenho atual com os ajustes de agora
  function reaplicar() {
    if (!semAjustes || !atual.janela) return;
    const r = desenhoAjustado(semAjustes, atual.ajustes, atual.janela, atual.quadro);
    s.ajustes = r.ajustes;
    s.desenho = r.desenho;
  }

  // compõe com as escolhas novas; se der erro nada muda e o desenho anterior continua.
  // ajustarTexto e desfazerAjustes não esperam a fila: os ajustes publicados são os de agora, não os da
  // cópia que a etapa pegou ao começar, a não ser na etapa que limpa os ajustes (arquivo novo, obra nova)
  // (os ajustes do detalhe também se apagam quando o canto automático muda)
  async function aplicar(pedido: Escolhas, limpa: Limpa = 'nada'): Promise<void> {
    let limpaDetalhe = limpa === 'detalhe';
    const comAjustesDeAgora = () => {
      if (limpa === 'tudo') return pedido;
      let ajustes = limpa === 'geral' ? soDoDetalhe(atual.ajustes) : atual.ajustes;
      if (limpaDetalhe) ajustes = semDetalhe(ajustes);
      return { ...pedido, ajustes };
    };
    if (!pedido.arquivo || !pedido.obra || !pedido.janela) {
      semAjustes = null;
      publicar(comAjustesDeAgora(), { ligados: [], lugaresNaJanela: [], desenho: null, detalhe: DETALHE_VAZIO, aviso: null });
      return;
    }
    const b = await baseQueCobre(pedido.janela);
    const janela = pedido.janela;
    const lugares = b.lugares.filter((l) => naJanela(l.ponto, janela));
    const nomes = new Set(lugares.map((l) => l.nome));
    const ligados = [...new Set([
      ...lugaresLigadosDePartida(b.lugares, janela),
      ...[...pedido.ligadosAMao].filter((n) => nomes.has(n)),
    ])].filter((n) => !pedido.desligadosAMao.has(n));
    let det = await montarDetalhe(pedido, b, janela, ligados);
    await respirar();
    const comporCom = (detalhe?: EntradaDetalhe, caminhoAceito?: Pt[]) => compor({
      base: b, arquivo: pedido.arquivo!, obra: pedido.obra!, janela, quadro: pedido.quadro, ligados, ajustes: {}, credito: pedido.credito,
      detalhe, caminhoAceito,
    });
    let d: Desenho;
    try {
      d = comporCom(det.entrada, det.caminhoAceito);
    } catch (erro) {
      // o detalhe que falha (erro do JSTS numa área difícil) não derruba o mapa geral: compõe de novo sem ele.
      // O detalhe mexe também no mapa geral (área reservada, caminho aceito), então é o desenho inteiro sem detalhe
      if (!det.entrada) throw erro;
      d = comporCom();
      det = { mostra: { ...det.mostra, viradas: [] }, avisos: [DETALHE_FALHOU], caminhoAceito: undefined };
    }
    semAjustes = d;
    if (det.mostra.canto !== s.detalhe.canto) limpaDetalhe = true;
    const ordem = (l: Lugar) => (l.tipo === 'sede' ? 0 : 1);
    const agora = comAjustesDeAgora();
    const e = { ...agora, ajustes: soOsDoDesenho(religarTrechos(agora.ajustes, d, escala(janela, agora.quadro)), d) };
    publicar(e, {
      ligados,
      lugaresNaJanela: lugares.sort((a, c) => ordem(a) - ordem(c) || a.nome.localeCompare(c.nome, 'pt-BR')),
      desenho: aplicarAjustes(d, naPrancha(e.ajustes, janela, e.quadro)),
      detalhe: det.mostra,
      aviso: det.avisos.length > 0 ? det.avisos.join('. ') : null,
    });
  }

  // Fila dos pedidos. Uma etapa por vez; erro vira aviso e a tela segue.
  // Cliques seguidos viram um cálculo só: os pedidos "juntáveis" que chegam enquanto um cálculo roda mudam as
  // escolhas um depois do outro (cada um sobre o resultado do anterior, como se tivesse composto) e o mapa é
  // composto uma vez, com as escolhas finais. As cargas da base e das estradinhas seguem o passo a passo, para a
  // base em memória no fim ser a mesma. Abrir arquivo, escolher obra e Proposta da área cortam a fila.
  // Se o cálculo juntado der erro, os pedidos são refeitos um por um, como antes.
  type Juntavel = (e: Escolhas) => { e: Escolhas; limpa: Limpa } | null;
  type Pedido = { juntavel: Juntavel } | { etapa: () => Promise<void> };
  const fila: { p: Pedido; feito: () => void }[] = [];
  let rodando = false;

  function pedir(p: Pedido): Promise<void> {
    return new Promise<void>((feito) => {
      fila.push({ p, feito });
      if (!rodando) {
        rodando = true;
        queueMicrotask(() => void rodar());
      }
    });
  }

  async function umaEtapa(f: () => Promise<void>): Promise<void> {
    s.ocupado = true;
    s.aviso = null;
    avisar();
    try {
      await f();
    } catch (erro) {
      s.aviso = erro instanceof Error ? erro.message : String(erro);
    } finally {
      s.ocupado = false;
      avisar();
    }
  }

  // as cargas que a composição destas escolhas faria (base e estradinhas), sem compor
  async function cargas(e: Escolhas): Promise<void> {
    if (!e.arquivo || !e.obra || !e.janela) return;
    await baseQueCobre(e.janela);
    const d = e.detalhe;
    if (d.disponivel && d.ligado && d.janela && !d.falhou) {
      try {
        await terraQueCobre(d.janela);
      } catch {
        // a composição deste passo sairia sem o detalhe, com aviso; a carga de verdade tenta de novo
      }
    }
  }

  const juntaLimpa = (a: Limpa, b: Limpa): Limpa => (a === 'detalhe' || b === 'detalhe' ? 'detalhe' : a === 'nada' ? b : a);

  async function rodar(): Promise<void> {
    while (fila.length > 0) {
      const lote = [fila.shift()!];
      const primeiro = lote[0].p;
      if ('etapa' in primeiro) {
        await umaEtapa(primeiro.etapa);
      } else {
        while (fila.length > 0 && 'juntavel' in fila[0].p) lote.push(fila.shift()!);
        const juntaveis = lote.map((x) => (x.p as { juntavel: Juntavel }).juntavel);
        let refazer = false;
        await umaEtapa(async () => {
          try {
            let e = atual;
            let limpa: Limpa = 'nada';
            let mudou = false;
            for (const f of juntaveis) {
              const r = f(e);
              if (!r) continue;
              if (mudou) await cargas(e); // o passo anterior teria composto e carregado
              e = r.e;
              limpa = juntaLimpa(limpa, r.limpa);
              mudou = true;
            }
            if (mudou) await aplicar(e, limpa);
          } catch (erro) {
            if (juntaveis.length === 1) throw erro;
            refazer = true;
          }
        });
        if (refazer) {
          for (const f of juntaveis) {
            await umaEtapa(async () => {
              const r = f(atual);
              if (r) await aplicar(r.e, r.limpa);
            });
          }
        }
      }
      for (const x of lote) x.feito();
    }
    rodando = false;
  }

  const executar = (etapa: () => Promise<void>) => pedir({ etapa });
  const juntar = (juntavel: Juntavel) => pedir({ juntavel });

  // área proposta para a obra; a base já sai carregada com a folga da sede mais longe (80 km), sem carregar duas vezes
  async function areaProposta(e: Escolhas, obra: Pt): Promise<{ b: Base; janela: Janela }> {
    const rota = e.arquivo!.caminhos.map((c) => c.pontos);
    const b = await baseQueCobre(crescer(caixaDe([obra, ...rota.flat()]), ALCANCE_SAIDAS));
    return { b, janela: proporArea(obra, rota, b.lugares, e.quadro) };
  }

  // obra nova: área proposta de novo, detalhe refeito do zero e ajustes de texto limpos
  async function comObra(e: Escolhas, obra: Pt): Promise<void> {
    etapa('estradas');
    const { b, janela } = await areaProposta(e, obra);
    etapa('rota');
    const detalhe = await detalheDaObra(b, e.arquivo!, obra, e.quadro);
    etapa('desenho');
    await aplicar({ ...e, obra, janela, ajustes: {}, detalhe }, 'tudo');
    etapa('pronto'); // aplicar que dá erro não chega aqui: a fila vira aviso
  }

  // arquivo novo: tudo do zero; com a obra marcada no arquivo, já compõe
  async function abrirLido(arquivo: ArquivoGoogle): Promise<void> {
    const novo: Escolhas = {
      ...atual, arquivo, candidatos: candidatosObra(arquivo), obra: null, janela: null, ajustes: {},
      ligadosAMao: new Set(), desligadosAMao: new Set(), detalhe: SEM_DETALHE, automatica: null,
    };
    const auto = obraAutomatica(arquivo);
    if (auto) await comObra(novo, auto.ponto);
    else {
      await aplicar(novo, 'tudo'); // sem obra: a prévia mostra a rota e os candidatos
      etapa('escolher');
    }
  }

  // rede de estradas que cobre os pontos; guardada para trocar de rota ou de passagem sem montar de novo
  async function malhaQueCobre(b: Base, pts: Pt[]): Promise<Malha> {
    if (malha && malha.b === b && contem(malha.j, janelaDaRota(pts, 0))) return malha.m;
    const j = janelaDaRota(pts);
    malha = { m: montarMalha(b, await carregarEstradinhas(j, buscar, 0), j), j, b };
    return malha.m;
  }

  // a rota escolhida vira o que um KMZ traria (caminho e alfinete da obra): dali em diante é o mapa de sempre
  function comAutomatica(e: Escolhas, obra: Pt, a: Automatica): Promise<void> {
    const arquivo: ArquivoGoogle = {
      caminhos: [{ nome: 'Rota', pontos: a.rotas[a.rota].caminho }],
      alfinetes: [{ nome: 'LOCAL DA OBRA', ponto: obra }],
    };
    return comObra({ ...e, arquivo, automatica: a, candidatos: candidatosObra(arquivo).filter((c) => c.origem === 'alfinete') }, obra);
  }

  // partida null: a sede do Ceará mais perto da obra
  async function rotaAutomatica(e: Escolhas, obra: Pt, partida: string | null, passagens: Pt[]): Promise<void> {
    etapa('estradas');
    const b = await baseQueCobre(caixaDe([obra]));
    ceara ??= await carregarCeara(buscar);
    const partidas = partidasPerto(b.lugares, ceara, obra);
    const sai = partidas.find((p) => p.nome === partida) ?? partidas[0];
    if (!sai) throw new Error(ERRO_LONGE);
    const { rotas, reta } = acharRotas(await malhaQueCobre(b, [sai.ponto, ...passagens, obra]), sai.ponto, obra, passagens);
    await comAutomatica(e, obra, { partidas, partida: sai.nome, rotas, rota: 0, passagens, reta });
  }

  const comJanela = (f: (j: Janela, e: Escolhas) => Janela) =>
    juntar((e) => (e.janela ? { e: { ...e, janela: f(e.janela, e) }, limpa: 'nada' } : null));

  // muda o detalhe e compõe de novo; o conteúdo ou o lugar dele mudou, então os ajustes dos textos dele se apagam.
  // f devolve null quando não há o que mudar
  const comDetalhe = (f: (d: EscolhasDetalhe, e: Escolhas) => EscolhasDetalhe | null) =>
    juntar((e) => {
      if (!e.obra || !e.detalhe.disponivel) return null;
      const d = f(e.detalhe, e);
      return d ? { e: { ...e, detalhe: d }, limpa: 'detalhe' } : null;
    });
  // liga ou desliga um nome numa lista de desligados
  const alternar = (lista: string[], nome: string, ligado: boolean) =>
    (ligado ? lista.filter((n) => n !== nome) : [...lista.filter((n) => n !== nome), nome]);
  const doSugerido = (d: EscolhasDetalhe) => d.chegada?.origem === 'sugerido';

  return {
    ler,
    aoMudar(f: (e: Estado) => void): void {
      ouvintes.push(f);
    },

    aoEtapa(f: (e: Etapa) => void): void {
      ouvintesEtapa.push(f);
    },

    abrirArquivo(bytes: Uint8Array): Promise<void> {
      etapa('ler');
      return executar(async () => abrirLido(lerArquivoGoogle(bytes)));
    },

    // o arquivo já lido (no navegador a leitura do KML fica na página: o DOMParser não existe no worker)
    abrirArquivoLido(arquivo: ArquivoGoogle): Promise<void> {
      etapa('ler');
      return executar(async () => abrirLido(arquivo));
    },

    // só a coordenada da obra: a rota sai da cidade do Ceará mais perto, pelas estradas da base
    abrirCoordenada(obra: Pt): Promise<void> {
      etapa('ler');
      return executar(() => rotaAutomatica({ ...atual, ligadosAMao: new Set(), desligadosAMao: new Set() }, obra, null, []));
    },

    trocarPartida(nome: string): Promise<void> {
      return executar(async () => {
        if (atual.automatica && atual.obra) await rotaAutomatica(atual, atual.obra, nome, []);
      });
    },

    trocarRota(i: number): Promise<void> {
      return executar(async () => {
        const a = atual.automatica;
        if (a?.rotas[i] && atual.obra) await comAutomatica(atual, atual.obra, { ...a, rota: i });
      });
    },

    // a rota passa por mais um ponto; os pontos vão na ordem da distância até a cidade de saída
    passarPor(p: Pt): Promise<void> {
      return executar(async () => {
        const a = atual.automatica;
        if (!a || !atual.obra) return;
        const [cx, cy] = a.partidas.find((x) => x.nome === a.partida)!.ponto;
        const longe = (q: Pt) => Math.hypot(q[0] - cx, q[1] - cy);
        await rotaAutomatica(atual, atual.obra, a.partida, [...a.passagens, p].sort((q, r) => longe(q) - longe(r)));
      });
    },

    limparPassagens(): Promise<void> {
      return executar(async () => {
        const a = atual.automatica;
        if (a?.passagens.length && atual.obra) await rotaAutomatica(atual, atual.obra, a.partida, []);
      });
    },

    // um erro que aconteceu fora (leitura do arquivo na página) vira o aviso, como se fosse uma etapa da fila
    avisarErro(mensagem: string): Promise<void> {
      return executar(async () => {
        throw new Error(mensagem);
      });
    },

    // o que a página precisa para mostrar o arrasto de um nome na hora
    retrato(): { semAjustes: Desenho | null; ajustes: Ajustes; janela: Janela | null; quadro: Quadro } {
      return { semAjustes, ajustes: atual.ajustes, janela: atual.janela, quadro: atual.quadro };
    },

    // centraliza a área na obra, com a área e o quadro que estiverem valendo quando o pedido for atendido
    centralizarNaObra(): Promise<void> {
      return juntar((e) => {
        if (!e.obra || !e.janela) return null;
        const j = e.janela, obra = e.obra;
        const k = escala(j, e.quadro).k;
        const dxU = (obra[0] - (j.x0 + j.x1) / 2) * k, dyU = (obra[1] - (j.y0 + j.y1) / 2) * k;
        const m = escala(j, e.quadro).mPorU;
        return { e: { ...e, janela: mover(j, dxU * m, dyU * m) }, limpa: 'nada' };
      });
    },

    escolherObra(p: Pt): Promise<void> {
      return executar(async () => {
        if (atual.arquivo) await comObra(atual, p);
      });
    },

    // a Proposta da área geral mexe só no mapa geral: área proposta de novo e ajustes de texto do mapa geral limpos;
    // o detalhe (canto, viradas, referências, sugestão, liga e desliga, janela e seus textos) fica como estava
    propostaArea(): Promise<void> {
      return executar(async () => {
        if (!atual.arquivo || !atual.obra) return;
        const { janela } = await areaProposta(atual, atual.obra);
        await aplicar({ ...atual, janela }, 'geral');
      });
    },

    // dxU, dyU: quanto a janela anda, em unidade da prancha
    moverArea(dxU: number, dyU: number): Promise<void> {
      return comJanela((j, e) => {
        const m = escala(j, e.quadro).mPorU;
        return mover(j, dxU * m, dyU * m);
      });
    },

    aproximarArea(fator: number): Promise<void> {
      return comJanela((j) => aproximar(j, fator));
    },

    ligarLugar(nome: string, ligado: boolean): Promise<void> {
      return juntar((e) => {
        const ligadosAMao = new Set(e.ligadosAMao);
        const desligadosAMao = new Set(e.desligadosAMao);
        if (ligado) {
          ligadosAMao.add(nome);
          desligadosAMao.delete(nome);
        } else {
          desligadosAMao.add(nome);
          ligadosAMao.delete(nome);
        }
        return { e: { ...e, ligadosAMao, desligadosAMao }, limpa: 'nada' };
      });
    },

    // só move o texto no desenho atual; a próxima composição completa já sai com ele no lugar.
    // centro em unidade da prancha do desenho que está na tela (área e quadro de agora)
    // `noDesenho`: a área e o quadro do desenho em que o nome foi arrastado, quando não é mais o de agora
    // (no worker, o arrasto solto durante um cálculo chega depois do desenho novo)
    ajustarTexto(id: string, centro: PtU, noDesenho?: { janela: Janela; quadro: Quadro }): void {
      if (!semAjustes || !atual.janela) return;
      const j = noDesenho?.janela ?? atual.janela, q = noDesenho?.quadro ?? atual.quadro;
      atual = { ...atual, ajustes: comAjuste(atual.ajustes, j, q, semAjustes, id, centro) };
      reaplicar();
      avisar();
    },

    desfazerAjustes(): void {
      atual = { ...atual, ajustes: {} };
      s.ajustes = {};
      if (semAjustes) s.desenho = semAjustes;
      avisar();
    },

    mudarQuadro(q: Quadro): Promise<void> {
      return juntar((e) => {
        const d = e.detalhe;
        return {
          e: { ...e, quadro: q, janela: e.janela && naProporcao(e.janela, q), detalhe: { ...d, janela: d.janela && detalheNaProporcao(d.janela, q) } },
          limpa: 'detalhe',
        };
      });
    },

    mudarCredito(v: boolean): Promise<void> {
      return juntar((e) => ({ e: { ...e, credito: v }, limpa: 'nada' }));
    },

    ligarDetalhe(v: boolean): Promise<void> {
      return comDetalhe((d) => ({ ...d, ligado: v }));
    },

    // null: automático (cantoMaisVazio)
    mudarCanto(c: Canto | null): Promise<void> {
      return comDetalhe((d) => ({ ...d, canto: c }));
    },

    // dxU, dyU: quanto a janela do detalhe anda, em unidade da prancha do quadrinho
    moverDetalhe(dxU: number, dyU: number): Promise<void> {
      return comDetalhe((d, e) => {
        if (!d.janela || !Number.isFinite(dxU) || !Number.isFinite(dyU)) return null; // deslocamento inválido: nada muda
        const m = escalaNaCaixa(d.janela, dentroDoDetalhe(e.quadro)).mPorU;
        return { ...d, janela: mover(d.janela, dxU * m, dyU * m) };
      });
    },

    aproximarDetalhe(fator: number): Promise<void> {
      const valido = Number.isFinite(fator) && fator > 0;
      return comDetalhe((d) => (d.janela && valido ? { ...d, janela: aproximarJanelaDetalhe(d.janela, fator) } : null));
    },

    // janela do detalhe proposta de novo, com o caminho que está valendo
    propostaDetalhe(): Promise<void> {
      return comDetalhe((d, e) => {
        const c = d.sugestao === 'recusada' ? null : d.chegada;
        return { ...d, janela: proporJanelaDetalhe(e.obra!, c, c?.entrada ?? d.ponta!, e.quadro) };
      });
    },

    aceitarSugestao(): Promise<void> {
      return comDetalhe((d) => (doSugerido(d) ? { ...d, sugestao: 'aceita' } : null));
    },

    recusarSugestao(): Promise<void> {
      return comDetalhe((d) => (doSugerido(d) ? { ...d, sugestao: 'recusada' } : null));
    },

    ligarVirada(id: string, v: boolean): Promise<void> {
      return comDetalhe((d) => ({ ...d, viradasDesligadas: alternar(d.viradasDesligadas, id, v) }));
    },

    ligarRef(nome: string, v: boolean): Promise<void> {
      return comDetalhe((d) => ({ ...d, refsDesligadas: alternar(d.refsDesligadas, nome, v) }));
    },
  };
}

export type EstadoDaTela = ReturnType<typeof criarEstado>;
