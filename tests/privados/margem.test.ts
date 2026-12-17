import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PRIVADOS } from './caminhos.ts';
import { comMargem, confirmarApp, proporRioCad, resugerir } from '../../src/nucleo/app.ts';
import { lerDxfGeometria } from '../../src/nucleo/dxf.ts';
import { G } from '../../src/nucleo/geom.ts';
import { proporRedeDxf } from '../../src/nucleo/rede.ts';
import { acharRiosDxf } from '../../src/nucleo/rio-dxf.ts';
import { acharUcs } from '../../src/nucleo/uc.ts';

// A obra que deu origem à margem do rio: o memorial saiu "sem APP" ao lado de um rio de uns 15 m desenhado no CAD.
const ARQUIVO = join(PRIVADOS, 'dxf', 'obra-com-rio.dxf');

describe.skipIf(!existsSync(ARQUIVO))('margem do rio na obra real', () => {
  it('acha o rio do CAD perto da UC, e com 15 m de largura a faixa é de 50 m e pega rede', () => {
    const bytes = new Uint8Array(readFileSync(ARQUIVO));
    const desenho = lerDxfGeometria(bytes);
    const rede = proporRedeDxf(desenho);
    const rios = acharRiosDxf(bytes);
    expect(rios.length).toBeGreaterThan(0);
    const [uc] = acharUcs(desenho, rede);
    const ateRio = Math.min(...rios.map((l) => G.distancia(G.ponto(uc.ponto), G.linha(l))));
    expect(ateRio).toBeGreaterThan(14);
    expect(ateRio).toBeLessThan(18);

    const p = proporRioCad(rios, rede)!;
    expect(() => confirmarApp(p)).toThrow(); // sem a largura do rio ninguém confirma
    const comLargura = resugerir(p, 15, rede);
    expect(comLargura.largura).toBe(50);
    expect(confirmarApp(comLargura).poligonos.length).toBeGreaterThan(0);
    const dentro = rede.vaos.filter((v) => v.situacao === 'novo').some((v) => comLargura.poligonos.some((an) => G.distancia(G.linha(v.pts), G.poligono(an)) === 0));
    expect(dentro).toBe(true);
    const outroLado = comMargem(comLargura, { ...comLargura.margem!, lado: comLargura.margem!.lado === 1 ? -1 : 1 });
    expect(outroLado.semDesenho).toBeUndefined();
  }, 60_000);
});
