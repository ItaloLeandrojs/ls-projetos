// T3 da fase 3: números do corte AA da travessia na obra real (casos-privados/sop/obra-travessia). Valores da prancha
// enviada e da obra ficam só aqui, fora do repositório público.
import { beforeAll, describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PRIVADOS } from './caminhos.ts';
import { carregarObra, MALHA_SOP } from './sop-obras.ts';
import { lerMalha } from '../../src/nucleo/faixa.ts';
import { ocupacoesSop, postesNaFaixa, rotulosDosPostes, type OcupacaoSop, type PosteSop, type RotuloPoste } from '../../src/nucleo/sop.ts';
import { corteDaTravessia } from '../../src/nucleo/sop-travessia.ts';
import { caboTravessia } from '../../src/regras/cabos-travessia.ts';
import type { Rede } from '../../src/nucleo/tipos.ts';

const pronto = existsSync(MALHA_SOP) && existsSync(join(PRIVADOS, 'sop', 'obra-travessia', 'prova.json'));

describe.skipIf(!pronto)('SOP: corte AA da obra-travessia', () => {
  let o: OcupacaoSop, postes: PosteSop[], plataforma: number | null, rede: Rede, rotulos: Map<string, RotuloPoste>;
  beforeAll(() => {
    const malha = lerMalha(new Uint8Array(readFileSync(MALHA_SOP)), 'SOP.kmz');
    const ob = carregarObra('obra-travessia');
    [o] = ocupacoesSop(ob.rede, malha, ob.correcao, ob.pista);
    rede = ob.rede;
    plataforma = ob.prova.plataforma;
    rotulos = rotulosDosPostes(ob.textos, ob.rede.postes);
    postes = postesNaFaixa(ob.rede, o, plataforma, { rotulos }).postes;
  }, 300_000);

  const cabo = caboTravessia('AM035T');
  const comDist = (b1: number, b2: number): PosteSop[] => postes.map((p) => ({ ...p, distBordo: p.lado === 'esquerdo' ? b1 : b2 }));

  it('(a) com B1/LP/B2 da prancha enviada (6,11 / 6,02 / 1,87) e amarração 9,85 / 8,65: A1, A2 e alturas nos bordos', () => {
    const c = corteDaTravessia({ o, postes: comDist(6.11, 1.87), plataforma: 6.02, pavimentada: true, cabo, amarracao: { P1: 9.85, P2: 8.65 } })!;
    expect(c.p1.nome).toBe('P1');
    // com a pista desenhada (18/12) o eixo é o do CAD: 1 cm da prancha, como as alturas
    expect(Math.abs(c.A1 - 10.88)).toBeLessThanOrEqual(0.02);
    expect(Math.abs(c.A2 - 15.12)).toBeLessThanOrEqual(0.02);
    expect(Math.abs(c.hBordo[0] - 9.08)).toBeLessThanOrEqual(0.02);
    expect(Math.abs(c.hBordo[1] - 8.69)).toBeLessThanOrEqual(0.02);
    expect(Math.abs(c.hPista - 8.69)).toBeLessThanOrEqual(0.02);
    expect(c.cat.flecha).toBeCloseTo(0.25, 2);
  });

  // até 18/12 o site media esta obra pela malha (B1 7,96 / B2 0,02); com a pista desenhada reconhecida (estrada.ts) dá a prancha
  it('(b) com as distâncias do site (como saem de postesNaFaixa): números registrados', () => {
    const c = corteDaTravessia({ o, postes, plataforma, pavimentada: true, cabo, amarracao: { P1: 9.85, P2: 8.65 } })!;
    expect(c.B1).toBeCloseTo(6.1, 2);
    expect(c.LP).toBeCloseTo(6, 2);
    expect(c.B2).toBeCloseTo(1.86, 2);
    expect(c.A1).toBeCloseTo(10.9, 2);
    expect(c.A2).toBeCloseTo(15.14, 2);
    expect(c.L).toBeCloseTo(14, 2);
    expect(c.hBordo[0]).toBeCloseTo(9.08, 2);
    expect(c.hBordo[1]).toBeCloseTo(8.69, 2);
  });

  // o rótulo de P2 não existe no DXF (só P1 e dois postes existentes ligados a outros) e não há vão de MT perto dele: a proposta
  // dá 9,85 nos dois postes, e P2 entra com a altura suposta de 12 m. A prancha enviada tem 8,65 em P2 (MT no poste).
  it('(c) amarração proposta automática da obra: registra o que dá', () => {
    const c = corteDaTravessia({ o, postes, plataforma, pavimentada: true, cabo, rotulos, rede })!;
    expect(c.sup[0]).toBeCloseTo(9.85, 2);
    expect(c.sup[1]).toBeCloseTo(9.85, 2);
    expect(c.poste).toEqual([12, 12]);
    const a = c.avisos.find((x) => x.codigo === 'SOP_AMARRACAO_PROPOSTA')!;
    expect(a.texto).toContain('P2');
    expect(a.texto).toContain('suposta');
  });
});
