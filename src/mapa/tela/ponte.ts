// Ponte entre a página e o cálculo do mapa, que roda num Web Worker (a página nunca congela).
// Tem a mesma cara do estado da tela (criarEstado): `ler()` continua síncrono, com a última cópia que o worker mandou.
// Por cima dessa cópia a página mostra na hora o que ainda não voltou do worker:
// - arrastar um nome (e desfazer os ajustes): o mesmo cálculo do estado (comAjuste/desenhoAjustado), sem esperar;
// - chaves clicadas (lugar, virada, referência, detalhe, crédito): ficam como clicadas até o pedido terminar.
import { lerArquivoGoogle } from '../nucleo/kml.ts';
import type { ArquivoGoogle, Desenho, Janela, PtU, Quadro } from '../nucleo/tipos.ts';
import { comAjuste, desenhoAjustado, type Ajustes, type Estado, type EstadoDaTela, type Etapa } from './estado.ts';

/** O que a tela do mapa (painel, arrasto, prévia) usa do estado: criarEstado e a ponte têm esta cara. */
export type TelaDoMapa = Omit<EstadoDaTela, 'retrato' | 'abrirArquivoLido' | 'avisarErro'>;

export interface WorkerLike {
  postMessage(m: unknown): void;
  onmessage: ((e: { data: unknown }) => void) | null;
  onerror?: ((e: unknown) => void) | null;
  onmessageerror?: ((e: unknown) => void) | null;
}

export const ERRO_CALCULO = 'O cálculo do mapa parou. Recarregue a página para continuar';

// métodos que o worker atende: os que voltam quando o mapa fica pronto e os imediatos (não esperam a fila)
export type MetodoFila = Exclude<keyof EstadoDaTela, 'ler' | 'aoMudar' | 'aoEtapa' | 'retrato' | 'ajustarTexto' | 'desfazerAjustes' | 'abrirArquivo'>;
export type PedidoAoWorker =
  | { seq: number; metodo: MetodoFila; args: unknown[] }
  | { seq: number; imediato: 'ajustarTexto'; args: [string, PtU, { janela: Janela; quadro: Quadro }] }
  | { seq: number; imediato: 'desfazerAjustes'; args: [] };
export type RespostaDoWorker =
  | {
    tipo: 'estado'; estado: Estado; ajustes: Ajustes; janela: Janela | null; quadro: Quadro;
    semAjustes?: Desenho | null; // só vem quando mudou
    desenho?: Desenho | null; // só vem quando mudou (estado.desenho vem sempre null): a prévia só é refeita quando muda
    versao: number; // muda quando o desenho, o semAjustes ou os ajustes mudam
    imediatos: number; // último ajuste/desfazer que o worker já aplicou
  }
  | { tipo: 'feito'; seq: number }
  | { tipo: 'etapa'; etapa: Etapa }; // cartão da tela ao abrir: o worker avisa cada etapa que começa

// o ajuste guarda a área e o quadro do desenho em que o nome foi arrastado
type Imediato = { seq: number; tipo: 'ajuste'; id: string; centro: PtU; janela: Janela; quadro: Quadro } | { seq: number; tipo: 'desfazer' };
type Chave = (e: Estado) => Estado;

const alternar = (lista: string[], nome: string, ligado: boolean) =>
  (ligado ? lista.filter((n) => n !== nome) : [...lista.filter((n) => n !== nome), nome]);

export function criarPonte(worker: WorkerLike, lerArquivo: (b: Uint8Array) => ArquivoGoogle = lerArquivoGoogle): TelaDoMapa {
  let seq = 0;
  let recebido: Extract<RespostaDoWorker, { tipo: 'estado' }> | null = null;
  let semAjustes: Desenho | null = null;
  let desenho: Desenho | null = null; // o último desenho do worker (o mesmo objeto enquanto não muda)
  let imediatos: Imediato[] = []; // mandados e ainda não aplicados pelo worker
  let versaoImediatos = 0;
  let memo: { chave: string; ajustes: Estado['ajustes']; desenho: Desenho } | null = null;
  let parou = false; // o worker deu erro: tudo vira o aviso, nada fica esperando
  const chaves = new Map<number, Chave>(); // pedidos de chave ainda não terminados
  const esperando = new Map<number, () => void>();
  const ouvintes: ((e: Estado) => void)[] = [];
  const ouvintesEtapa: ((e: Etapa) => void)[] = [];
  const etapa = (x: Etapa) => {
    for (const f of ouvintesEtapa) f(x);
  };
  let visto: Estado = {
    arquivo: null, obra: null, candidatos: [], janela: null, quadro: { w: 124.6, h: 113 }, ligados: [], lugaresNaJanela: [],
    ajustes: {}, credito: true, desenho: null, aviso: null, ocupado: false, automatica: null,
    detalhe: { disponivel: false, ligado: false, canto: 'id', automatico: true, sugestao: 'nenhuma', viradas: [], viradasDesligadas: [], refs: [], refsDesligadas: [] },
  };

  // o que a tela mostra: o último estado do worker, com os ajustes e as chaves que ainda não voltaram
  // o desenho só vira outro objeto quando muda de verdade (a prévia compara pelo objeto)
  function recalcular(): void {
    if (!recebido) {
      visto = { ...visto, ocupado: esperando.size > 0, aviso: parou ? ERRO_CALCULO : visto.aviso };
      return;
    }
    let e: Estado = { ...recebido.estado, desenho };
    if (imediatos.length > 0 && semAjustes && recebido.janela) {
      const chave = `${recebido.versao}:${versaoImediatos}`;
      if (memo?.chave !== chave) {
        let a = recebido.ajustes;
        for (const i of imediatos) a = i.tipo === 'desfazer' ? {} : comAjuste(a, i.janela, i.quadro, semAjustes, i.id, i.centro);
        const r = desenhoAjustado(semAjustes, a, recebido.janela, recebido.quadro);
        memo = { chave, ajustes: r.ajustes, desenho: r.desenho };
      }
      e = { ...e, ajustes: memo.ajustes, desenho: memo.desenho };
    }
    for (const f of chaves.values()) e = f(e);
    // pedido ainda na fila também é cálculo por vir: o Baixar não pega o desenho de antes
    e.ocupado = e.ocupado || esperando.size > 0;
    if (parou) e = { ...e, ocupado: false, aviso: ERRO_CALCULO };
    visto = e;
  }
  const avisar = () => {
    const e = { ...visto };
    for (const f of ouvintes) f(e);
  };

  worker.onmessage = ({ data }) => {
    const r = data as RespostaDoWorker;
    if (r.tipo === 'etapa') {
      if (!parou) etapa(r.etapa);
      return;
    }
    if (r.tipo === 'estado') {
      recebido = r;
      if ('semAjustes' in r) semAjustes = r.semAjustes ?? null;
      if ('desenho' in r) desenho = r.desenho ?? null;
      const antes = imediatos.length;
      imediatos = imediatos.filter((i) => i.seq > r.imediatos);
      if (imediatos.length !== antes) versaoImediatos++;
    } else {
      chaves.delete(r.seq);
      esperando.get(r.seq)?.();
      esperando.delete(r.seq);
    }
    recalcular();
    avisar();
  };

  // o worker não carregou ou morreu: aviso, chaves voltam e nenhuma promessa fica pendurada
  const quebrar = () => {
    parou = true;
    chaves.clear();
    imediatos = [];
    versaoImediatos++;
    const pendentes = [...esperando.values()];
    esperando.clear();
    recalcular();
    avisar();
    for (const f of pendentes) f();
  };
  worker.onerror = quebrar;
  worker.onmessageerror = quebrar;

  function pedir(metodo: MetodoFila, args: unknown[], chave?: Chave): Promise<void> {
    if (parou) return Promise.resolve();
    const n = ++seq;
    if (chave) chaves.set(n, chave);
    const feito = new Promise<void>((res) => esperando.set(n, res));
    recalcular(); // já ocupado, e a chave já como clicada
    avisar();
    worker.postMessage({ seq: n, metodo, args } satisfies PedidoAoWorker);
    return feito;
  }

  return {
    ler: () => ({ ...visto }),
    aoMudar(f: (e: Estado) => void): void {
      ouvintes.push(f);
    },
    aoEtapa(f: (e: Etapa) => void): void {
      ouvintesEtapa.push(f);
    },
    abrirArquivo(bytes: Uint8Array): Promise<void> {
      if (!parou) etapa('ler'); // a leitura é aqui na página
      let arquivo: ArquivoGoogle;
      try {
        arquivo = lerArquivo(bytes);
      } catch (erro) {
        return pedir('avisarErro', [erro instanceof Error ? erro.message : String(erro)]);
      }
      return pedir('abrirArquivoLido', [arquivo]);
    },
    abrirCoordenada(obra) {
      if (!parou) etapa('ler');
      return pedir('abrirCoordenada', [obra]);
    },
    trocarPartida: (nome) => pedir('trocarPartida', [nome]),
    trocarRota: (i) => pedir('trocarRota', [i]),
    passarPor: (p) => pedir('passarPor', [p]),
    limparPassagens: () => pedir('limparPassagens', []),
    escolherObra: (p) => pedir('escolherObra', [p]),
    propostaArea: () => pedir('propostaArea', []),
    moverArea: (dx, dy) => pedir('moverArea', [dx, dy]),
    aproximarArea: (f) => pedir('aproximarArea', [f]),
    centralizarNaObra: () => pedir('centralizarNaObra', []),
    ligarLugar: (nome, v) => pedir('ligarLugar', [nome, v], (e) => ({
      ...e, ligados: v ? [...new Set([...e.ligados, nome])] : e.ligados.filter((n) => n !== nome),
    })),
    ajustarTexto(id: string, centro: PtU): void {
      if (parou || !recebido || !semAjustes || !recebido.janela) return;
      const n = ++seq;
      const noDesenho = { janela: recebido.janela, quadro: recebido.quadro };
      imediatos.push({ seq: n, tipo: 'ajuste', id, centro, ...noDesenho });
      versaoImediatos++;
      worker.postMessage({ seq: n, imediato: 'ajustarTexto', args: [id, centro, noDesenho] } satisfies PedidoAoWorker);
      recalcular();
      avisar();
    },
    desfazerAjustes(): void {
      if (parou) return;
      const n = ++seq;
      imediatos.push({ seq: n, tipo: 'desfazer' });
      versaoImediatos++;
      worker.postMessage({ seq: n, imediato: 'desfazerAjustes', args: [] } satisfies PedidoAoWorker);
      recalcular();
      avisar();
    },
    mudarQuadro: (q) => pedir('mudarQuadro', [q]),
    mudarCredito: (v) => pedir('mudarCredito', [v], (e) => ({ ...e, credito: v })),
    ligarDetalhe: (v) => pedir('ligarDetalhe', [v], (e) => ({ ...e, detalhe: { ...e.detalhe, ligado: v } })),
    mudarCanto: (c) => pedir('mudarCanto', [c]),
    moverDetalhe: (dx, dy) => pedir('moverDetalhe', [dx, dy]),
    aproximarDetalhe: (f) => pedir('aproximarDetalhe', [f]),
    propostaDetalhe: () => pedir('propostaDetalhe', []),
    aceitarSugestao: () => pedir('aceitarSugestao', []),
    recusarSugestao: () => pedir('recusarSugestao', []),
    ligarVirada: (id, v) => pedir('ligarVirada', [id, v], (e) => ({
      ...e, detalhe: { ...e.detalhe, viradasDesligadas: alternar(e.detalhe.viradasDesligadas, id, v) },
    })),
    ligarRef: (nome, v) => pedir('ligarRef', [nome, v], (e) => ({
      ...e, detalhe: { ...e.detalhe, refsDesligadas: alternar(e.detalhe.refsDesligadas, nome, v) },
    })),
  };
}

/** O lado do worker: atende os pedidos da ponte com um estado de verdade e manda o estado a cada mudança. */
export function atenderPonte(estado: EstadoDaTela, postar: (m: RespostaDoWorker) => void): (p: PedidoAoWorker) => void {
  let imediatos = 0;
  let versao = 0;
  // o que a página já tem (undefined: nada ainda)
  let mandado: Desenho | null | undefined, desenhoMandado: Desenho | null | undefined, ajustesMandados: unknown;
  const mandar = () => {
    const r = estado.retrato();
    const e = estado.ler();
    const m: RespostaDoWorker = {
      tipo: 'estado', estado: { ...e, desenho: null }, ajustes: r.ajustes, janela: r.janela, quadro: r.quadro, imediatos, versao,
    };
    let mudou = r.ajustes !== ajustesMandados;
    ajustesMandados = r.ajustes;
    if (r.semAjustes !== mandado) {
      m.semAjustes = r.semAjustes;
      mandado = r.semAjustes;
      mudou = true;
    }
    if (e.desenho !== desenhoMandado) {
      m.desenho = e.desenho;
      desenhoMandado = e.desenho;
      mudou = true;
    }
    if (mudou) m.versao = ++versao;
    postar(m);
  };
  estado.aoMudar(mandar);
  // o ler a página já avisou (ela lê o arquivo); as outras etapas vão na ordem, antes do "feito" do pedido
  estado.aoEtapa((etapa) => {
    if (etapa !== 'ler') postar({ tipo: 'etapa', etapa });
  });
  return (p) => {
    if ('imediato' in p) {
      imediatos = p.seq;
      if (p.imediato === 'ajustarTexto') estado.ajustarTexto(...p.args);
      else estado.desfazerAjustes();
      mandar(); // mesmo quando não havia o que ajustar: a página tira o pendente
      return;
    }
    const f = estado[p.metodo] as (...a: unknown[]) => Promise<void> | void;
    void Promise.resolve(f(...p.args)).then(() => postar({ tipo: 'feito', seq: p.seq }));
  };
}
