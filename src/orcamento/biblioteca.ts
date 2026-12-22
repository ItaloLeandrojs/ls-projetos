// Lê os .txt da pasta de notas da equipe e lembra a pasta escolhida. Só leitura, nada sai do computador.

export interface ArquivoTxt { nome: string; texto: string }
export interface Biblioteca {
  temPasta(): boolean;                          // há showDirectoryPicker
  escolherPasta(): Promise<{ nome: string; arquivos: ArquivoTxt[] }>;
  pastaLembrada(): Promise<{ nome: string } | null>;
  lerPastaLembrada(): Promise<{ nome: string; arquivos: ArquivoTxt[] } | 'sem-licenca' | 'sumiu'>;
  lerArquivos(lista: FileList | File[]): Promise<ArquivoTxt[]>; // seletor de vários .txt
}

// Da File System Access API, só o que se usa (o TS ainda não traz tudo).
interface Arquivo { kind: 'file'; name: string; getFile(): Promise<File> }
interface Pasta {
  name: string;
  values(): AsyncIterable<Arquivo | { kind: 'directory'; name: string }>;
  queryPermission(opc: { mode: 'read' }): Promise<PermissionState>;
  requestPermission(opc: { mode: 'read' }): Promise<PermissionState>;
}
type Janela = Window & { showDirectoryPicker?: (opc: { mode: 'read' }) => Promise<Pasta> };

const BANCO = 'ls-orcamento';
const STORE = 'pasta';
const CHAVE = 'atual';

export function decodificarTxt(bytes: Uint8Array): string {
  const temBom = bytes[0] === 0xEF && bytes[1] === 0xBB && bytes[2] === 0xBF;
  const corpo = temBom ? bytes.subarray(3) : bytes;
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(corpo);
  } catch {
    return new TextDecoder('windows-1252').decode(corpo);
  }
}

const ehTxt = (nome: string): boolean => /\.txt$/i.test(nome);
const porNome = (a: ArquivoTxt, b: ArquivoTxt): number => a.nome.localeCompare(b.nome, 'pt-BR');
const sumiu = (e: unknown): boolean => (e as { name?: string } | null)?.name === 'NotFoundError';

// Arquivo que não abre volta com texto vazio, para a tela listar em "não lidos".
async function lerUm(nome: string, abrir: () => Promise<File> | File): Promise<ArquivoTxt> {
  try {
    const arquivo = await abrir();
    return { nome, texto: decodificarTxt(new Uint8Array(await arquivo.arrayBuffer())) };
  } catch {
    return { nome, texto: '' };
  }
}

// Só os .txt da própria pasta, sem subpastas. Erro ao listar (pasta sumida) sobe.
async function lerPasta(pasta: Pasta): Promise<{ nome: string; arquivos: ArquivoTxt[] }> {
  const arquivos: ArquivoTxt[] = [];
  for await (const e of pasta.values()) {
    if (e.kind === 'file' && ehTxt(e.name)) arquivos.push(await lerUm(e.name, () => e.getFile()));
  }
  return { nome: pasta.name, arquivos: arquivos.sort(porNome) };
}

// Abre o IndexedDB, faz um pedido na store e fecha.
async function noBanco<T>(janela: Window, modo: IDBTransactionMode, pedir: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await new Promise<IDBDatabase>((ok, falha) => {
    const p = janela.indexedDB.open(BANCO, 1);
    p.onupgradeneeded = () => { p.result.createObjectStore(STORE); };
    p.onsuccess = () => ok(p.result);
    p.onerror = () => falha(p.error);
  });
  try {
    return await new Promise<T>((ok, falha) => {
      const tx = db.transaction(STORE, modo);
      const p = pedir(tx.objectStore(STORE));
      tx.oncomplete = () => ok(p.result);
      tx.onerror = tx.onabort = () => falha(tx.error);
    });
  } finally {
    db.close();
  }
}

export function criarBiblioteca(janela: Window = window): Biblioteca {
  const j = janela as Janela;

  // Sem IndexedDB a escolha continua valendo, só não fica lembrada.
  const guardada = async (): Promise<Pasta | null> => {
    try {
      return (await noBanco<Pasta | undefined>(j, 'readonly', (s) => s.get(CHAVE))) ?? null;
    } catch {
      return null;
    }
  };

  return {
    temPasta: () => typeof j.showDirectoryPicker === 'function',

    async escolherPasta() {
      const pasta = await j.showDirectoryPicker!({ mode: 'read' }); // AbortError sobe para a tela
      try {
        await noBanco(j, 'readwrite', (s) => s.put(pasta, CHAVE));
      } catch { /* não lembra */ }
      return lerPasta(pasta);
    },

    async pastaLembrada() {
      const pasta = await guardada();
      return pasta ? { nome: pasta.name } : null;
    },

    async lerPastaLembrada() {
      const pasta = await guardada();
      if (!pasta) return 'sumiu';
      try {
        let licenca = await pasta.queryPermission({ mode: 'read' });
        if (licenca !== 'granted') licenca = await pasta.requestPermission({ mode: 'read' });
        if (licenca !== 'granted') return 'sem-licenca';
      } catch (e) {
        return sumiu(e) ? 'sumiu' : 'sem-licenca'; // ex.: SecurityError por falta de clique
      }
      try {
        return await lerPasta(pasta);
      } catch (e) {
        if (sumiu(e)) return 'sumiu';
        throw e;
      }
    },

    async lerArquivos(lista) {
      const txt = Array.from(lista).filter((f) => ehTxt(f.name));
      return (await Promise.all(txt.map((f) => lerUm(f.name, () => f)))).sort(porNome);
    },
  };
}
