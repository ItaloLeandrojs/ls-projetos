// Base do mapa guardada no navegador (Cache Storage). Os arquivos da base (rodovias, cidades, estradinhas) só
// mudam quando a base é refeita, e cada base tem a data no índice: o índice vai sempre à rede (é pequeno) e os
// outros arquivos ficam guardados com a data do índice deles. Base nova: baixa de novo e apaga a de antes.
// Qualquer erro do Cache Storage é ignorado (segue pela rede); erro da rede continua sendo erro.
import type { Buscar } from '../nucleo/base.ts';

export interface CacheLike {
  match(chave: string): Promise<{ text(): Promise<string> } | undefined>;
  put(chave: string, resposta: Response): Promise<void>;
}
export interface CachesLike {
  open(nome: string): Promise<CacheLike>;
  keys(): Promise<string[]>;
  delete(nome: string): Promise<boolean>;
}

const PREFIXO = 'ls-projetos-mapa';
// cada família de arquivos tem o seu índice (e a sua data)
const familia = (caminho: string) => (caminho.startsWith('estradinhas/') ? 'estradinhas' : 'base');
const INDICE: Record<string, string> = { base: 'indice.json', estradinhas: 'estradinhas/indice.json' };
const chaveDoArquivo = (caminho: string) => `https://ls-projetos.mapa/${caminho}`; // o Cache Storage pede uma URL

// `versao`: impressão digital dos arquivos da base, feita no build (a data do índice sozinha não basta: a base
// pode ser refeita sem mudar a data). Entra no nome do que fica guardado junto com a data.
export function criarBuscarGuardado(buscarRede: Buscar, caches?: CachesLike, versao = ''): Buscar {
  if (!caches) return buscarRede;
  const datas = new Map<string, Promise<string | null>>(); // família -> data do índice desta visita
  const nomeGuardado = (f: string, data: string) => `${PREFIXO}-${f}-${data}${versao ? `-${versao}` : ''}`;

  function lerIndice(f: string): Promise<unknown> {
    const p = buscarRede(INDICE[f]);
    datas.set(f, p.then((i) => {
      const d = (i as { data?: unknown })?.data;
      return typeof d === 'string' ? d : null;
    }, () => null));
    void datas.get(f)!.then((d) => (d ? limpar(f, d) : undefined));
    return p;
  }

  // apaga as bases guardadas de outras datas (fica só a de agora)
  async function limpar(f: string, data: string): Promise<void> {
    try {
      const atual = nomeGuardado(f, data);
      for (const nome of await caches!.keys()) if (nome.startsWith(`${PREFIXO}-${f}-`) && nome !== atual) await caches!.delete(nome);
    } catch {
      // sem limpar: na próxima visita tenta de novo
    }
  }

  return async (caminho) => {
    const f = familia(caminho);
    if (caminho === INDICE[f]) return lerIndice(f);
    if (!datas.has(f)) await lerIndice(f).catch(() => undefined);
    const data = await datas.get(f)!;
    if (!data) return buscarRede(caminho);
    let guardado: CacheLike | null = null;
    try {
      guardado = await caches.open(nomeGuardado(f, data));
      const r = await guardado.match(chaveDoArquivo(caminho));
      if (r) return JSON.parse(await r.text());
    } catch {
      // Cache Storage com problema: segue pela rede
    }
    const json = await buscarRede(caminho);
    // guardar não atrasa o mapa; cota cheia ou navegação restrita: fica sem guardar
    if (guardado) {
      const g = guardado;
      void (async () => g.put(chaveDoArquivo(caminho), new Response(JSON.stringify(json), { headers: { 'content-type': 'application/json' } })))()
        .catch(() => undefined);
    }
    return json;
  };
}
