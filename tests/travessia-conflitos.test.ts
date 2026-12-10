// O detector de cruzamentos (tests/travessia-conflitos.ts) e a máscara de chamadas (recortarChamadas) precisam falhar quando devem:
// aqui cada um recebe entidades montadas à mão que cruzam, e outras que só encostam ou não cruzam.
import { describe, expect, it } from 'vitest';
import type { EntidadeNova } from '../src/nucleo/dxf-acrescentar.ts';
import { limitesDaEntidade, recortarChamadas } from '../src/nucleo/sop-travessia-desenho.ts';
import { foraDaCaixa, segmentoCruzaCaixa, textosCruzados, textosSobreLinhas } from './travessia-conflitos.ts';

const texto = (ponto: [number, number], t: string, extra: Partial<Extract<EntidadeNova, { t: 'texto' }>> = {}): EntidadeNova =>
  ({ t: 'texto', camada: 'X', ponto, altura: 2, texto: t, fatorLargura: 1, ...extra });
const linha = (pts: [number, number][], extra: Partial<Extract<EntidadeNova, { t: 'linha' }>> = {}): EntidadeNova => ({ t: 'linha', camada: 'L', pts, ...extra });

describe('textosCruzados', () => {
  it('texto sobre texto', () => {
    expect(textosCruzados([texto([0, 0], 'ABCDEF'), texto([5, 1], 'XYZ')])).toEqual(['ABCDEF x XYZ']);
  });
  it('texto girado 90° sobre texto deitado', () => {
    expect(textosCruzados([texto([0, 0], 'ABCDEFGH'), texto([8, -4], 'GIRADO', { rotacao: 90 })])).toHaveLength(1);
  });
  it('mtexto sobre texto', () => {
    const m: EntidadeNova = { t: 'mtexto', camada: 'X', ponto: [0, 10], altura: 2, linhas: ['AAAAAA', 'BBBBBB'], fatorLargura: 1 };
    expect(textosCruzados([m, texto([3, 5], 'ZZZ')])).toHaveLength(1);
  });
  it('par que só encosta, ou que está longe, não conta', () => {
    const a = texto([0, 0], 'AB'); // largura 0,95 x 2 x 2 = 3,8
    const bA = limitesDaEntidade(a);
    expect(textosCruzados([a, texto([bA[2], 0], 'CD')])).toEqual([]);
    expect(textosCruzados([a, texto([0, 20], 'CD')])).toEqual([]);
  });
});

describe('textosSobreLinhas', () => {
  const t = texto([0, 0], 'ABCDEF'); // caixa x 0 a 11,4, y -0,6 a 2
  it('linha solta e polilinha (inclusive pelo lado que fecha) cortando o texto', () => {
    expect(textosSobreLinhas([t, linha([[5, -5], [5, 5]])])).toHaveLength(1);
    expect(textosSobreLinhas([t, linha([[-5, 1], [3, 1], [3, 20]])])).toHaveLength(1);
    expect(textosSobreLinhas([t, linha([[5, -5], [8, -5], [8, 5], [5, 5]], { fechada: false })])).toHaveLength(1);
    expect(textosSobreLinhas([t, linha([[-2, 20], [-2, -20], [20, -20]], { fechada: true })])).toHaveLength(1); // só o lado que fecha, de (20,-20) a (-2,20), passa pelo texto
  });
  it('linha que só encosta na borda ou passa longe, e a descida da vírgula (abaixo da base) conta', () => {
    expect(textosSobreLinhas([t, linha([[0, 2.5], [20, 2.5]])])).toEqual([]);
    expect(textosSobreLinhas([t, linha([[-5, -3], [20, -3]])])).toEqual([]);
    expect(textosSobreLinhas([t, linha([[-5, -0.3], [20, -0.3]])])).toHaveLength(1);
  });
  it('segmentoCruzaCaixa', () => {
    expect(segmentoCruzaCaixa([0, 0], [10, 10], [4, 4, 6, 6])).toBe(true);
    expect(segmentoCruzaCaixa([0, 0], [10, 0], [4, 4, 6, 6])).toBe(false);
  });
});

describe('foraDaCaixa', () => {
  it('só acusa o que sai', () => {
    const c: [number, number, number, number] = [0, 0, 20, 20];
    expect(foraDaCaixa([texto([2, 2], 'AB'), linha([[1, 1], [19, 19]])], c)).toEqual([]);
    expect(foraDaCaixa([texto([2, 2], 'AB'), texto([18, 2], 'ABCDEF'), linha([[1, 1], [25, 5]])], c)).toEqual(['ABCDEF', 'linha']);
  });
});

describe('recortarChamadas', () => {
  const cota = (pts: [number, number][]): EntidadeNova => ({ t: 'linha', camada: 'SOP_TRAV_COTA', pts });
  it('chamada que passa por baixo do texto fica com o furo; a que não passa fica inteira', () => {
    const t = texto([0, 0], 'ABCD'); // caixa x 0 a 7,6, y -0,6 a 2
    const r = recortarChamadas([t, cota([[3, -10], [3, 10]]), cota([[30, -10], [30, 10]])]);
    const doTexto = r.filter((e) => e.t === 'linha' && e.pts[0][0] === 3) as Extract<EntidadeNova, { t: 'linha' }>[];
    expect(doTexto).toHaveLength(2);
    expect(doTexto[0].pts).toEqual([[3, -10], [3, -1]]); // 0,4 de folga abaixo da caixa
    expect(doTexto[1].pts[0][1]).toBeCloseTo(2.4, 9);
    expect(doTexto[1].pts[1]).toEqual([3, 10]);
    expect(r.filter((e) => e.t === 'linha' && e.pts[0][0] === 30)).toEqual([cota([[30, -10], [30, 10]])]);
  });
  it('só mexe nas chamadas da camada de cota', () => {
    const t = texto([0, 0], 'ABCD');
    const outra = linha([[3, -10], [3, 10]]);
    expect(recortarChamadas([t, outra])).toEqual([t, outra]);
  });
});
