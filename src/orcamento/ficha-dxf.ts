// Do arquivo DXF à ficha da obra. Serve ao Web Worker e à leitura na própria página.
import { lerDxfGeometria } from '../nucleo/dxf.ts';
import { proporRedeDxf } from '../nucleo/rede.ts';
import { cidadeDoCarimbo } from './carimbo.ts';
import { fichaDoDxf, type Ficha } from './ficha.ts';

export function fichaDoArquivoDxf(bytes: Uint8Array): Ficha {
  const d = lerDxfGeometria(bytes);
  return { ...fichaDoDxf(d, proporRedeDxf(d)), cidade: cidadeDoCarimbo(d) };
}
