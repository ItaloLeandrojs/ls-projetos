// @vitest-environment happy-dom
import { criarBiblioteca, decodificarTxt } from '../src/orcamento/biblioteca.ts';

// "MÃO DE OBRA" em Windows-1252: o Ã é um byte só (0xC3).
const CP1252 = new Uint8Array([0x4D, 0xC3, 0x4F, 0x20, 0x44, 0x45, 0x20, 0x4F, 0x42, 0x52, 0x41]);

const erro = (nome: string): DOMException => new DOMException('', nome);
const arquivo = (name: string, texto: string) => ({
  kind: 'file', name, getFile: async () => new File([texto], name),
});

function pasta(entradas: unknown[], opc: { consulta?: string; pedido?: string | Error; falha?: Error } = {}) {
  const chamadas = { pedidos: 0 };
  const handle = {
    kind: 'directory',
    name: 'Notas',
    async *values() {
      if (opc.falha) throw opc.falha;
      yield* entradas;
    },
    queryPermission: async () => opc.consulta ?? 'prompt',
    requestPermission: async () => {
      chamadas.pedidos++;
      if (opc.pedido instanceof Error) throw opc.pedido;
      return opc.pedido ?? 'granted';
    },
  };
  return { handle, chamadas };
}

// IndexedDB falso: só o que a biblioteca usa, guardando num Map.
function bancoFalso(dados = new Map<string, unknown>()) {
  const depois = (f: () => void) => { setTimeout(f, 0); };
  const db = {
    createObjectStore: () => undefined,
    close: () => undefined,
    transaction: () => {
      const tx: Record<string, any> = {};
      const pedido = (acao: () => unknown) => {
        const p: Record<string, any> = {};
        depois(() => { p.result = acao(); p.onsuccess?.(); depois(() => tx.oncomplete?.()); });
        return p;
      };
      tx.objectStore = () => ({
        get: (k: string) => pedido(() => dados.get(k)),
        put: (v: unknown, k: string) => pedido(() => { dados.set(k, v); }),
      });
      return tx;
    },
  };
  return {
    open: () => {
      const p: Record<string, any> = { result: db };
      depois(() => { p.onupgradeneeded?.(); p.onsuccess?.(); });
      return p;
    },
  };
}

const janela = (extra: Record<string, unknown>): Window => extra as unknown as Window;
const guardada = (handle: unknown): Window => janela({ indexedDB: bancoFalso(new Map([['atual', handle]])) });

describe('decodificarTxt', () => {
  it('UTF-8 com BOM', () => {
    const bytes = new Uint8Array([0xEF, 0xBB, 0xBF, ...new TextEncoder().encode('MÃO DE OBRA')]);
    expect(decodificarTxt(bytes)).toBe('MÃO DE OBRA');
  });

  it('Windows-1252', () => {
    expect(decodificarTxt(CP1252)).toBe('MÃO DE OBRA');
  });
});

describe('criarBiblioteca', () => {
  it('escolherPasta lê só .txt, em ordem de nome, e lembra a pasta', async () => {
    const { handle } = pasta([
      arquivo('b.TXT', 'bê'), arquivo('foto.jpg', 'x'), { kind: 'directory', name: 'velhas.txt' }, arquivo('a.txt', 'á'),
    ]);
    const b = criarBiblioteca(janela({ showDirectoryPicker: async () => handle, indexedDB: bancoFalso() }));
    expect(b.temPasta()).toBe(true);
    expect(await b.pastaLembrada()).toBeNull();
    expect(await b.escolherPasta()).toEqual({
      nome: 'Notas', arquivos: [{ nome: 'a.txt', texto: 'á' }, { nome: 'b.TXT', texto: 'bê' }],
    });
    expect(await b.pastaLembrada()).toEqual({ nome: 'Notas' });
  });

  it('escolherPasta funciona sem IndexedDB, só não lembra', async () => {
    const { handle } = pasta([arquivo('a.txt', '1')]);
    const quebrado = { open: () => { throw erro('SecurityError'); } };
    for (const indexedDB of [undefined, quebrado]) {
      const b = criarBiblioteca(janela({ showDirectoryPicker: async () => handle, indexedDB }));
      expect((await b.escolherPasta()).arquivos).toHaveLength(1);
      expect(await b.pastaLembrada()).toBeNull();
    }
  });

  it('cancelar o seletor sobe o AbortError', async () => {
    const b = criarBiblioteca(janela({ showDirectoryPicker: async () => { throw erro('AbortError'); } }));
    await expect(b.escolherPasta()).rejects.toMatchObject({ name: 'AbortError' });
  });

  it('arquivo que falha volta com texto vazio e os outros seguem', async () => {
    const ruim = { kind: 'file', name: 'b.txt', getFile: async () => { throw erro('NotFoundError'); } };
    const { handle } = pasta([arquivo('a.txt', '1'), ruim, arquivo('c.txt', '3')], { consulta: 'granted' });
    expect(await criarBiblioteca(guardada(handle)).lerPastaLembrada()).toEqual({
      nome: 'Notas',
      arquivos: [{ nome: 'a.txt', texto: '1' }, { nome: 'b.txt', texto: '' }, { nome: 'c.txt', texto: '3' }],
    });
  });

  it('licença já dada não é pedida de novo; se faltar, pede', async () => {
    const dada = pasta([arquivo('a.txt', '1')], { consulta: 'granted' });
    await criarBiblioteca(guardada(dada.handle)).lerPastaLembrada();
    expect(dada.chamadas.pedidos).toBe(0);
    const falta = pasta([arquivo('a.txt', '1')]);
    expect(await criarBiblioteca(guardada(falta.handle)).lerPastaLembrada()).toMatchObject({ nome: 'Notas' });
    expect(falta.chamadas.pedidos).toBe(1);
  });

  it('licença negada ou erro ao pedir dá sem-licenca', async () => {
    for (const pedido of ['denied', erro('SecurityError')]) {
      const { handle } = pasta([], { pedido });
      expect(await criarBiblioteca(guardada(handle)).lerPastaLembrada()).toBe('sem-licenca');
    }
  });

  it('pasta que sumiu, ou nenhuma guardada, dá sumiu', async () => {
    const { handle } = pasta([], { consulta: 'granted', falha: erro('NotFoundError') });
    expect(await criarBiblioteca(guardada(handle)).lerPastaLembrada()).toBe('sumiu');
    expect(await criarBiblioteca(janela({ indexedDB: bancoFalso() })).lerPastaLembrada()).toBe('sumiu');
  });

  it('sem showDirectoryPicker, lerArquivos lê os .txt escolhidos', async () => {
    const b = criarBiblioteca(janela({}));
    expect(b.temPasta()).toBe(false);
    expect(await b.lerArquivos([new File(['2'], 'b.txt'), new File([CP1252], 'a.TXT'), new File(['x'], 'c.jpg')]))
      .toEqual([{ nome: 'a.TXT', texto: 'MÃO DE OBRA' }, { nome: 'b.txt', texto: '2' }]);
  });
});
