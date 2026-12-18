/// <reference types="vite/client" />
// Web Worker do mapa de situação: o estado da tela (base, estradinhas, composição) roda aqui, fora da página.
// O KML não chega aqui: a página lê o arquivo e manda o ArquivoGoogle pronto. A base vem do próprio site.
import type { Buscar } from '../nucleo/base.ts';
import { criarBuscarGuardado, type CachesLike } from './buscar-guardado.ts';
import { criarEstado } from './estado.ts';
import { atenderPonte, type PedidoAoWorker } from './ponte.ts';

const buscarRede: Buscar = async (caminho) => {
  const r = await fetch(new URL(`base/${caminho}`, new URL(import.meta.env.BASE_URL, self.location.origin)));
  if (!r.ok) throw new Error(`${caminho}: ${r.status}`);
  return r.json();
};

// a base fica guardada no navegador: a segunda vez não baixa de novo (sem Cache Storage, busca de sempre)
const buscar = criarBuscarGuardado(buscarRede, typeof caches === 'undefined' ? undefined : (caches as unknown as CachesLike), __VERSAO_BASE__);

const atender = atenderPonte(criarEstado(buscar), (m) => (self as unknown as { postMessage(m: unknown): void }).postMessage(m));
self.onmessage = (e: MessageEvent<PedidoAoWorker>) => atender(e.data);
