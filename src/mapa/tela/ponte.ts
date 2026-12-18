// Ponte entre a página e o cálculo do mapa, que roda num Web Worker (a página nunca congela).
// Tem a mesma cara do estado da tela (criarEstado): `ler()` continua síncrono, com a última cópia que o worker mandou.
// Por cima dessa cópia a página mostra na hora o que ainda não voltou do worker:
// - arrastar um nome (e desfazer os ajustes): o mesmo cálculo do estado (comAjuste/desenhoAjustado), sem esperar;
// - chaves clicadas (lugar, virada, referência, detalhe, crédito): ficam como clicadas até o pedido terminar.
import { lerArquivoGoogle } from '../nucleo/kml.ts';
import type { ArquivoGoogle, Desenho, Janela, PtU, Quadro } from '../nucleo/tipos.ts';
import { comAjuste, desenhoAjustado, type Ajustes, type Estado, type EstadoDaTela } from './estado.ts';

/** O que a tela do mapa (painel, arrasto, prévia) usa do estado: criarEstado e a ponte têm esta cara. */
export type TelaDoMapa = Omit<EstadoDaTela, 'retrato' | 'abrirArquivoLido' | 'avisarErro'>;

export interface WorkerLike {
  postMessage(m: unknown): void;
  onmessage: ((e: { data: unknown }) => void) | null;
}

// métodos que o worker atende: os que voltam quando o mapa fica pronto e os imediatos (não esperam a fila)
export type MetodoFila = Exclude<keyof EstadoDaTela, 'ler' | 'aoMudar' | 'retrato' | 'ajustarTexto' | 'desfazerAjustes' | 'abrirArquivo'>;
export type PedidoAoWorker =
  | { seq: number; metodo: MetodoFila; args: unknown[] }
  | { seq: number; imediato: 'ajustarTexto'; args: [string, PtU] }
  | { seq: number; imediato: 'desfazerAjustes'; args: [] };
export type RespostaDoWorker =
  | {
    tipo: 'estado'; estado: Estado; ajustes: Ajustes; janela: Janela | null; quadro: Quadro;
    semAjustes?: Desenho | null; // só vem quando mudou
    imediatos: number; // último ajuste/desfazer que o worker já aplicou
  }
  | { tipo: 'feito'; seq: number };

type Imediato = { seq: number; tipo: 'ajuste'; id: string; centro: PtU } | { seq: number; tipo: 'desfazer' };
type Chave = (e: Estado) => Estado;

const alternar = (lista: string[], nome: string, ligado: boolean) =>
  (ligado ? lista.filter((n) => n !== nome) : [...lista.filter((n) => n !== nome), nome]);

export function criarPonte(worker: WorkerLike, lerArquivo: (b: Uint8Array) => ArquivoGoogle = lerArquivoGoogle): TelaDoMapa {
  let seq = 0;
  let recebido: Extract<RespostaDoWorker, { tipo: 'estado' }> | null = null;
  let semAjustes: Desenho | null = null;
  let imediatos: Imediato[] = []; // mandados e ainda não aplicados pelo worker
  const chaves = new Map<number, Chave>(); // pedidos de chave ainda não terminados
  const esperando = new Map<number, () => void>();
  const ouvintes: ((e: Estado) => void)[] = [];
  let visto: Estado = {
    arquivo: null, obra: null, candidatos: [], janela: null, quadro: { w: 124.6, h: 113 }, ligados: [], lugaresNaJanela: [],
    ajustes: {}, credito: true, desenho: null, aviso: null, ocupado: false,
    detalhe: { disponivel: false, ligado: false, canto: 'id', automatico: true, sugestao: 'nenhuma', viradas: [], viradasDesligadas: [], refs: [], refsDesligadas: [] },
  };

  // o que a tela mostra: o último estado do worker, com os ajustes e as chaves que ainda não voltaram
  function recalcular(): void {
    if (!recebido) return;
    let e: Estado = { ...recebido.estado };
    if (imediatos.length > 0 && semAjustes && recebido.janela) {
      let a = recebido.ajustes;
      for (const i of imediatos) a = i.tipo === 'desfazer' ? {} : comAjuste(a, recebido.janela, recebido.quadro, semAjustes, i.id, i.centro);
      const r = desenhoAjustado(semAjustes, a, recebido.janela, recebido.quadro);
      e = { ...e, ajustes: r.ajustes, desenho: r.desenho };
    }
    for (const f of chaves.values()) e = f(e);
    visto = e;
  }
  const avisar = () => {
    const e = { ...visto };
    for (const f of ouvintes) f(e);
  };

  worker.onmessage = ({ data }) => {
    const r = data as RespostaDoWorker;
    if (r.tipo === 'estado') {
      recebido = r;
      if ('semAjustes' in r) semAjustes = r.semAjustes ?? null;
      imediatos = imediatos.filter((i) => i.seq > r.imediatos);
    } else {
      chaves.delete(r.seq);
      esperando.get(r.seq)?.();
      esperando.delete(r.seq);
    }
    recalcular();
    avisar();
  };

  function pedir(metodo: MetodoFila, args: unknown[], chave?: Chave): Promise<void> {
    const n = ++seq;
    if (chave) {
      chaves.set(n, chave);
      recalcular();
      avisar();
    }
    const feito = new Promise<void>((res) => esperando.set(n, res));
    worker.postMessage({ seq: n, metodo, args } satisfies PedidoAoWorker);
    return feito;
  }

  return {
    ler: () => ({ ...visto }),
    aoMudar(f: (e: Estado) => void): void {
      ouvintes.push(f);
    },
    abrirArquivo(bytes: Uint8Array): Promise<void> {
      let arquivo: ArquivoGoogle;
      try {
        arquivo = lerArquivo(bytes);
      } catch (erro) {
        return pedir('avisarErro', [erro instanceof Error ? erro.message : String(erro)]);
      }
      return pedir('abrirArquivoLido', [arquivo]);
    },
    escolherObra: (p) => pedir('escolherObra', [p]),
    propostaArea: () => pedir('propostaArea', []),
    moverArea: (dx, dy) => pedir('moverArea', [dx, dy]),
    aproximarArea: (f) => pedir('aproximarArea', [f]),
    centralizarNaObra: () => pedir('centralizarNaObra', []),
    ligarLugar: (nome, v) => pedir('ligarLugar', [nome, v], (e) => ({
      ...e, ligados: v ? [...new Set([...e.ligados, nome])] : e.ligados.filter((n) => n !== nome),
    })),
    ajustarTexto(id: string, centro: PtU): void {
      if (!recebido || !semAjustes || !recebido.janela) return;
      const n = ++seq;
      imediatos.push({ seq: n, tipo: 'ajuste', id, centro });
      worker.postMessage({ seq: n, imediato: 'ajustarTexto', args: [id, centro] } satisfies PedidoAoWorker);
      recalcular();
      avisar();
    },
    desfazerAjustes(): void {
      const n = ++seq;
      imediatos.push({ seq: n, tipo: 'desfazer' });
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
  let mandado: Desenho | null | undefined; // o semAjustes que a página já tem
  const mandar = () => {
    const r = estado.retrato();
    const m: RespostaDoWorker = { tipo: 'estado', estado: estado.ler(), ajustes: r.ajustes, janela: r.janela, quadro: r.quadro, imediatos };
    if (r.semAjustes !== mandado) {
      m.semAjustes = r.semAjustes;
      mandado = r.semAjustes;
    }
    postar(m);
  };
  estado.aoMudar(mandar);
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
