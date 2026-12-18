// Base do mapa guardada no navegador (Cache Storage): a segunda vez não baixa de novo; a data do índice manda.
import { criarBuscarGuardado, type CachesLike } from '../../src/mapa/tela/buscar-guardado';

// Cache Storage de mentira, em memória
function cachesDeMentira(falhar = { abrir: false, guardar: false }) {
  const guardados = new Map<string, Map<string, string>>();
  const caches: CachesLike = {
    async open(nome) {
      if (falhar.abrir) throw new Error('sem espaço');
      if (!guardados.has(nome)) guardados.set(nome, new Map());
      const c = guardados.get(nome)!;
      return {
        async match(chave) {
          const t = c.get(chave);
          return t === undefined ? undefined : new Response(t);
        },
        async put(chave, r) {
          if (falhar.guardar) throw new Error('cota cheia');
          c.set(chave, await r.text());
        },
      };
    },
    async keys() { return [...guardados.keys()]; },
    async delete(nome) { return guardados.delete(nome); },
  };
  return { caches, guardados };
}

function redeDeMentira(datas = { base: '2026-11-13', terra: '2026-07-24' }) {
  const pedidos: string[] = [];
  const buscar = async (c: string) => {
    pedidos.push(c);
    if (c === 'indice.json') return { data: datas.base, celula: 0.5 };
    if (c === 'estradinhas/indice.json') return { data: datas.terra, cheias: [] };
    if (c === 'falha.json') throw new Error('404');
    return { arquivo: c, n: [1, 2, 3] };
  };
  return { buscar, pedidos, datas };
}

test('segunda busca do mesmo arquivo não vai à rede; o índice vai sempre', async () => {
  const rede = redeDeMentira();
  const { caches } = cachesDeMentira();
  const b1 = criarBuscarGuardado(rede.buscar, caches);
  expect(await b1('indice.json')).toEqual({ data: '2026-11-13', celula: 0.5 });
  expect(await b1('rodovias/c0_l0.json')).toEqual({ arquivo: 'rodovias/c0_l0.json', n: [1, 2, 3] });
  await new Promise((r) => setTimeout(r, 0)); // o guardar é em segundo plano
  // outra visita (página recarregada): busca nova, mesmo Cache Storage
  const b2 = criarBuscarGuardado(rede.buscar, caches);
  await b2('indice.json');
  expect(await b2('rodovias/c0_l0.json')).toEqual({ arquivo: 'rodovias/c0_l0.json', n: [1, 2, 3] });
  expect(rede.pedidos).toEqual(['indice.json', 'rodovias/c0_l0.json', 'indice.json']);
});

test('estradinhas seguem a data do índice delas', async () => {
  const rede = redeDeMentira();
  const { caches, guardados } = cachesDeMentira();
  const b = criarBuscarGuardado(rede.buscar, caches);
  await b('estradinhas/indice.json');
  await b('estradinhas/c1_l2.json');
  await new Promise((r) => setTimeout(r, 0));
  await b('estradinhas/c1_l2.json');
  expect(rede.pedidos).toEqual(['estradinhas/indice.json', 'estradinhas/c1_l2.json']);
  expect([...guardados.keys()]).toEqual(['ls-projetos-mapa-estradinhas-2026-07-24']);
});

test('arquivo pedido antes do índice: o índice é buscado primeiro para saber a data', async () => {
  const rede = redeDeMentira();
  const { caches } = cachesDeMentira();
  const b = criarBuscarGuardado(rede.buscar, caches);
  await b('cidades.json');
  expect(rede.pedidos).toEqual(['indice.json', 'cidades.json']);
});

test('base com data nova: baixa de novo e apaga a guardada de antes', async () => {
  const rede = redeDeMentira();
  const { caches, guardados } = cachesDeMentira();
  const b1 = criarBuscarGuardado(rede.buscar, caches);
  await b1('indice.json');
  await b1('cidades.json');
  rede.datas.base = '2026-12-20';
  const b2 = criarBuscarGuardado(rede.buscar, caches);
  await b2('indice.json');
  await b2('cidades.json');
  expect(rede.pedidos.filter((p) => p === 'cidades.json')).toHaveLength(2);
  await new Promise((r) => setTimeout(r, 0));
  expect([...guardados.keys()]).toEqual(['ls-projetos-mapa-base-2026-12-20']);
});

test('erro para abrir ou guardar não vira erro: segue pela rede', async () => {
  for (const falhar of [{ abrir: true, guardar: false }, { abrir: false, guardar: true }]) {
    const rede = redeDeMentira();
    const b = criarBuscarGuardado(rede.buscar, cachesDeMentira(falhar).caches);
    await b('indice.json');
    expect(await b('cidades.json')).toEqual({ arquivo: 'cidades.json', n: [1, 2, 3] });
    expect(await b('cidades.json')).toEqual({ arquivo: 'cidades.json', n: [1, 2, 3] });
  }
});

test('erro da rede continua sendo erro (a tela mostra o aviso de sempre)', async () => {
  const rede = redeDeMentira();
  const b = criarBuscarGuardado(rede.buscar, cachesDeMentira().caches);
  await expect(b('falha.json')).rejects.toThrow('404');
});

test('sem Cache Storage: é a busca de sempre', async () => {
  const rede = redeDeMentira();
  const b = criarBuscarGuardado(rede.buscar);
  await b('cidades.json');
  await b('cidades.json');
  expect(rede.pedidos).toEqual(['cidades.json', 'cidades.json']);
});

test('base refeita com a mesma data (versão do build diferente): baixa de novo e apaga a de antes', async () => {
  const rede = redeDeMentira();
  const { caches, guardados } = cachesDeMentira();
  const b1 = criarBuscarGuardado(rede.buscar, caches, 'aaa111');
  await b1('cidades.json');
  await new Promise((r) => setTimeout(r, 0));
  const b2 = criarBuscarGuardado(rede.buscar, caches, 'bbb222');
  await b2('cidades.json');
  await new Promise((r) => setTimeout(r, 0));
  expect(rede.pedidos.filter((p) => p === 'cidades.json')).toHaveLength(2);
  expect([...guardados.keys()]).toEqual(['ls-projetos-mapa-base-2026-11-13-bbb222']);
});
