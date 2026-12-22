// Web Worker do orçamento parecido: lê o DXF fora da tela.
import { fichaDoArquivoDxf } from './ficha-dxf.ts';
import type { Ficha } from './ficha.ts';

export interface PedidoDxf { bytes: Uint8Array }
export type RespostaDxf = { ok: true; ficha: Ficha } | { ok: false; erro: string };

self.onmessage = (e: MessageEvent<PedidoDxf>) => {
  let r: RespostaDxf;
  try {
    r = { ok: true, ficha: fichaDoArquivoDxf(e.data.bytes) };
  } catch (err) {
    r = { ok: false, erro: err instanceof Error ? err.message : String(err) };
  }
  (self as unknown as { postMessage(m: unknown): void }).postMessage(r);
};
