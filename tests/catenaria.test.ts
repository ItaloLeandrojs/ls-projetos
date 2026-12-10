import { describe, expect, it } from 'vitest';
import { alturaDoCabo, catenariaDoCabo, flechaDaTabela, mudancaDeEstado, vaoForaDaTabela } from '../src/nucleo/catenaria.ts';
import { FLECHA_A1, FLECHA_A2, caboTravessia } from '../src/regras/cabos-travessia.ts';

// Só números da norma 0285 Rev.05 e da planilha de tração (aba PARAMETROS): nada de obra real.
describe('flechaDaTabela', () => {
  it('A.1 a 50 °C: vão da tabela dá o valor da célula, em metros', () => {
    expect(flechaDaTabela(FLECHA_A1, 15, 50)).toBeCloseTo(0.27, 6);
  });
  it('interpola entre vãos: 14 m a 50 °C entre 17 cm (10 m) e 27 cm (15 m) = 25 cm', () => {
    expect(flechaDaTabela(FLECHA_A1, 14, 50)).toBeCloseTo(0.25, 6);
  });
  it('interpola entre temperaturas: 15 m a 47,5 °C entre 26 cm (45) e 27 cm (50)', () => {
    expect(flechaDaTabela(FLECHA_A1, 15, 47.5)).toBeCloseTo(0.265, 6);
  });
  it('temperatura fora da tabela: null', () => {
    expect(flechaDaTabela(FLECHA_A1, 15, 55)).toBeNull();
    expect(flechaDaTabela(FLECHA_A1, 15, -5)).toBeNull();
  });
  it('vão acima do último da tabela: null', () => {
    expect(flechaDaTabela(FLECHA_A1, 61, 50)).toBeNull();
    expect(flechaDaTabela(FLECHA_A2, 161, 50)).toBeNull();
  });
  it('vão abaixo do primeiro usa o valor do primeiro vão', () => {
    expect(flechaDaTabela(FLECHA_A1, 3, 50)).toBeCloseTo(0.08, 6);
    expect(flechaDaTabela(FLECHA_A2, 4, 50)).toBeCloseTo(0.1353, 6);
  });
});

describe('mudancaDeEstado (aba PARAMETROS da planilha de tração)', () => {
  const caa4 = caboTravessia('CAA 4')!;
  const c = { E: caa4.E!, S: caa4.S!, alfa: caa4.alfa!, peso: caa4.pesoKgM };
  it('CAA 4, 24 m, 161 kgf a 25 °C dá 45 kgf a 60 °C sem vento', () => {
    expect(mudancaDeEstado(c, 24, 161, 25, 60)).toBeCloseTo(45, 0);
    expect(Math.abs(mudancaDeEstado(c, 24, 161, 25, 60) - 45)).toBeLessThan(0.5);
  });
  it('com vento (peso 0,1696 no lado direito) dá 183 kgf a 20 °C', () => {
    expect(Math.abs(mudancaDeEstado(c, 24, 161, 25, 20, 0.1696) - 183)).toBeLessThan(1);
  });
});

describe('catenariaDoCabo', () => {
  it('AM035T a 14 m: flecha 0,25 m e tração 68 kgf', () => {
    const r = catenariaDoCabo(caboTravessia('AM035T'), 14);
    expect(Math.abs(r.flecha - 0.25)).toBeLessThan(0.005);
    expect(Math.abs(r.tracaoKgf - 68)).toBeLessThanOrEqual(1);
    expect(Number.isInteger(r.tracaoKgf)).toBe(true);
    expect(r.temp).toBe(50);
    expect(r.fonte).toContain('A.1');
    expect(r.avisos).toEqual([]);
  });
  it('vão 60 m é aceito; 61 m dá vermelho SOP_VAO_FORA_TABELA', () => {
    expect(catenariaDoCabo(caboTravessia('AM035T'), 60).avisos).toEqual([]);
    const r = catenariaDoCabo(caboTravessia('AM035T'), 61);
    expect(r.avisos.map((a) => [a.codigo, a.nivel])).toContainEqual(['SOP_VAO_FORA_TABELA', 'vermelho']);
    expect(r.flecha).toBe(0);
    expect(r.tracaoKgf).toBe(0);
  });
  it('vão fora da tabela com flecha manual usa a flecha, sem vermelho', () => {
    const r = catenariaDoCabo(caboTravessia('AM035T'), 61, { flecha: 2 });
    expect(r.avisos.find((a) => a.codigo === 'SOP_VAO_FORA_TABELA')).toBeUndefined();
    expect(r.flecha).toBe(2);
    expect(r.fonte).toContain('informada');
  });
  it('tração acima de 20% da ruptura dá amarelo SOP_TRACAO_EDS com o percentual', () => {
    const r = catenariaDoCabo(caboTravessia('AM035T'), 14, { ruptura: 200 });
    const a = r.avisos.find((x) => x.codigo === 'SOP_TRACAO_EDS');
    expect(a?.nivel).toBe('amarelo');
    expect(a?.texto).toMatch(/52,3%/); // 105 kgf a 25 °C sobre 200 kgf (a 50 °C seriam 68 kgf, 34%)
  });
  it('ruptura ausente dá amarelo SOP_CABO_SEM_RUPTURA e nenhum aviso de EDS', () => {
    const r = catenariaDoCabo(caboTravessia('3x50+1x54,6'), 14);
    expect(r.avisos.map((a) => a.codigo)).toEqual(['SOP_CABO_SEM_RUPTURA']);
    expect(r.avisos[0].nivel).toBe('amarelo');
    expect(r.tracaoKgf).toBeGreaterThan(0);
  });
  it('cabo null sem dados manuais dá vermelho SOP_CABO_SEM_DADOS', () => {
    const r = catenariaDoCabo(null, 14);
    expect(r.avisos.map((a) => [a.codigo, a.nivel])).toContainEqual(['SOP_CABO_SEM_DADOS', 'vermelho']);
    expect(r.flecha).toBe(0);
    expect(r.tracaoKgf).toBe(0);
  });
  it('cabo null com flecha e peso manuais usa os números digitados', () => {
    const r = catenariaDoCabo(null, 20, { flecha: 0.5, peso: 0.7, ruptura: 1000 });
    expect(r.flecha).toBe(0.5);
    expect(r.tracaoKgf).toBe(Math.round((0.7 * 400) / (8 * 0.5)));
    expect(r.avisos).toEqual([]);
  });
});

describe('alturaDoCabo', () => {
  it('nas pontas dá a cota do poste', () => {
    expect(alturaDoCabo(8, 9, 0.5, 0)).toBe(8);
    expect(alturaDoCabo(8, 9, 0.5, 1)).toBe(9);
  });
  it('no meio com as duas pontas iguais dá z menos a flecha', () => {
    expect(alturaDoCabo(8, 8, 0.5, 0.5)).toBeCloseTo(7.5, 9);
  });
});

describe('SOP_TRACAO_EDS pela tração a 25 °C (revisão final, item 2)', () => {
  it('CCN 25 a 100 m (a CAA 4 a 160 m dá só 9,7% a 25 °C): 50 °C dá menos de 20% da ruptura, 25 °C dá mais: avisa e diz a 25 °C', () => {
    const cabo = caboTravessia('CCN 25')!;
    const r = catenariaDoCabo(cabo, 100);
    const f25 = flechaDaTabela(FLECHA_A2, 100, 25)!;
    const t25 = (cabo.pesoKgM * 100 * 100) / (8 * f25);
    expect(r.tracaoKgf / cabo.rupturaKgf!).toBeLessThan(0.2);
    expect(t25 / cabo.rupturaKgf!).toBeGreaterThan(0.2);
    const a = r.avisos.find((x) => x.codigo === 'SOP_TRACAO_EDS');
    expect(a?.nivel).toBe('amarelo');
    expect(a?.texto).toContain('a 25 °C');
    expect(a?.texto).toContain(`${Math.round(t25)} kgf`);
    // o que vai à prancha e ao memorial continua sendo a tração do desenho (50 °C)
    expect(r.tracaoKgf).toBe(Math.round((cabo.pesoKgM * 100 * 100) / (8 * r.flecha)));
  });
  it('AM035T a 14 m continua sem aviso e com tração 69', () => {
    const r = catenariaDoCabo(caboTravessia('AM035T'), 14);
    expect(r.avisos).toEqual([]);
    expect(r.tracaoKgf).toBe(69);
  });
  it('flecha digitada: compara com a tração da flecha digitada e diz isso', () => {
    const r = catenariaDoCabo(caboTravessia('AM035T'), 14, { flecha: 0.05 });
    const a = r.avisos.find((x) => x.codigo === 'SOP_TRACAO_EDS');
    expect(a?.texto).toContain('na flecha digitada');
    expect(a?.texto).not.toContain('a 25 °C');
  });
});

describe('vaoForaDaTabela', () => {
  it('BT passa de 60 m; MT passa de 160 m; sem cabo nunca', () => {
    expect(vaoForaDaTabela(caboTravessia('AM035T'), 60)).toBe(false);
    expect(vaoForaDaTabela(caboTravessia('AM035T'), 61)).toBe(true);
    expect(vaoForaDaTabela(caboTravessia('CAA 4'), 160)).toBe(false);
    expect(vaoForaDaTabela(caboTravessia('CAA 4'), 161)).toBe(true);
    expect(vaoForaDaTabela(null, 500)).toBe(false);
  });
});

describe('SOP_CABO_SEM_RUPTURA (revisão final, item 6)', () => {
  it('o comoCorrigir não manda informar a ruptura (não há campo): manda conferir no catálogo', () => {
    const a = catenariaDoCabo(caboTravessia('3x50+1x54,6'), 14).avisos.find((x) => x.codigo === 'SOP_CABO_SEM_RUPTURA')!;
    expect(a.comoCorrigir).toBe('Confira no catálogo do fabricante se a tração fica abaixo de 20% da ruptura do cabo.');
  });
});
