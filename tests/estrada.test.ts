import { describe, expect, it } from 'vitest';
import type { DxfGeo, LinhaDxf } from '../src/nucleo/dxf.ts';
import { estradaDesenhada } from '../src/nucleo/estrada.ts';
import { proporRedeDxf } from '../src/nucleo/rede.ts';
import { linhasDaPista } from '../src/nucleo/sop.ts';
import type { Pt } from '../src/nucleo/tipos.ts';

const lin = (camada: string, pts: Pt[], cor: number | null = null): LinhaDxf => ({ camada, cor, pts });
const geo = (linhas: LinhaDxf[], postes: Pt[] = []): DxfGeo => ({
  versao: 'AC1027', linhas, blocos: postes.map((p) => ({ camada: 'POSTE', nome: 'PI', ponto: p })), textos: [], cotas: [],
});
// pista de 6 m na camada LINHABT: bordos em y = 0 e y = 6, linha do meio em y = 3 (amarela)
const PISTA_BT = [lin('LINHABT', [[0, 0], [100, 0]], 252), lin('LINHABT', [[0, 3], [100, 3]], 2), lin('LINHABT', [[0, 6], [100, 6]], 252)];

describe('estradaDesenhada', () => {
  it('três paralelas com o meio à mesma distância dos bordos: bordos e meio, em qualquer camada', () => {
    const e = estradaDesenhada(geo(PISTA_BT), []);
    expect([...e.chaves].sort()).toEqual(['0:0', '1:0', '2:0']);
    expect(e.bordos.map((b) => b.pts[0][1]).sort()).toEqual([0, 6]);
    expect(e.bordos.every((b) => b.camada === 'LINHABT')).toBe(true);
  });

  it('bordo em pedaços (falha numa entrada de rua) ainda conta', () => {
    const e = estradaDesenhada(geo([lin('X', [[0, 0], [45, 0]]), lin('X', [[55, 0], [100, 0]]), lin('X', [[0, 3], [100, 3]]), lin('X', [[0, 6], [100, 6]])]), []);
    expect(e.chaves.size).toBe(4);
  });

  it('sem simetria, sem a linha do meio, larga demais ou de poste a poste: não é pista', () => {
    expect(estradaDesenhada(geo([lin('X', [[0, 0], [100, 0]]), lin('X', [[0, 3], [100, 3]]), lin('X', [[0, 8], [100, 8]])]), []).chaves.size).toBe(0);
    expect(estradaDesenhada(geo([lin('X', [[0, 0], [100, 0]]), lin('X', [[0, 6], [100, 6]])]), []).chaves.size).toBe(0);
    expect(estradaDesenhada(geo([lin('X', [[0, 0], [100, 0]]), lin('X', [[0, 15], [100, 15]]), lin('X', [[0, 30], [100, 30]])]), []).chaves.size).toBe(0);
    // três vãos de rede paralelos, cada um de poste a poste
    const postes: Pt[] = [[0, 0], [100, 0], [0, 3], [100, 3], [0, 6], [100, 6]];
    expect(estradaDesenhada(geo(PISTA_BT, postes), postes).chaves.size).toBe(0);
  });

  it('cerca e o desenho do próprio site (SOP_, COTA_FAIXA, FAIXA_DOMINIO) nunca são pista', () => {
    expect(estradaDesenhada(geo([lin('CERCA', [[0, 0], [100, 0]]), lin('CERCA', [[0, 3], [100, 3]]), lin('CERCA', [[0, 6], [100, 6]])]), []).chaves.size).toBe(0);
    expect(estradaDesenhada(geo([lin('COTA_FAIXA', [[0, 0], [100, 0]]), lin('SOP_TEXTOS', [[0, 3], [100, 3]]), lin('FAIXA_DOMINIO', [[0, 6], [100, 6]])]), []).chaves.size).toBe(0);
  });
});

describe('pista desenhada na camada da rede', () => {
  it('não vira vão da rede, e só o vão de poste a poste fica', () => {
    const vao = lin('LINHABT', [[50, -12], [50, 18]]); // travessia de poste a poste
    const r = proporRedeDxf(geo([...PISTA_BT, vao], [[50, -12], [50, 18]]));
    expect(r.vaos.map((v) => v.pts)).toEqual([[[50, -12], [50, 18]]]);
  });

  it('os bordos entram nas linhas da pista da SOP (a do meio não)', () => {
    const ls = linhasDaPista(geo(PISTA_BT));
    expect(ls.map((l) => l[0][1]).sort()).toEqual([0, 6]);
  });

  it('pista na camada ESTRADA não entra duas vezes', () => {
    const d = geo([lin('ESTRADA', [[0, 0], [100, 0]]), lin('ESTRADA', [[0, 3], [100, 3]]), lin('ESTRADA', [[0, 6], [100, 6]])]);
    expect(linhasDaPista(d)).toHaveLength(3); // as 3 da camada, como antes
  });
});
