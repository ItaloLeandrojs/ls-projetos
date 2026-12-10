import { describe, expect, it } from 'vitest';
import { CABOS_TRAVESSIA, FLECHA_A1, FLECHA_A2, FLECHA_A4, caboTravessia } from '../src/regras/cabos-travessia.ts';

// Só números da norma CNS-OMBR-MAT-19-0285 Rev.05 e do GSCC-009: nada de obra real.
describe('tabelas de flecha da norma 0285', () => {
  it('A.1 tem 11 temperaturas x 12 vãos e cada linha fecha', () => {
    expect(FLECHA_A1.temps).toHaveLength(11);
    expect(FLECHA_A1.vaos).toHaveLength(12);
    expect(FLECHA_A1.cm).toHaveLength(11);
    for (const l of FLECHA_A1.cm) expect(l).toHaveLength(12);
  });
  it('A.1: a 50 °C e 15 m dá 27 cm; a 0 °C e 60 m dá 155 cm', () => {
    const i = FLECHA_A1.temps.indexOf(50);
    const j = FLECHA_A1.vaos.indexOf(15);
    expect(FLECHA_A1.cm[i][j]).toBe(27);
    expect(FLECHA_A1.cm[FLECHA_A1.temps.indexOf(0)][FLECHA_A1.vaos.indexOf(60)]).toBe(155);
  });
  it('A.2 (nua, 10 a 160 m) e A.4 (spacer 15 kV, 5 a 40 m) têm grade completa', () => {
    expect(FLECHA_A2.vaos[0]).toBe(10);
    expect(FLECHA_A2.vaos[FLECHA_A2.vaos.length - 1]).toBe(160);
    expect(FLECHA_A4.vaos).toEqual([5, 10, 15, 20, 25, 30, 35, 40]);
    for (const t of [FLECHA_A2, FLECHA_A4]) {
      expect(t.temps).toHaveLength(11);
      expect(t.cm).toHaveLength(11);
      for (const l of t.cm) expect(l).toHaveLength(t.vaos.length);
    }
  });
  it('A.2: a 50 °C e 160 m dá 390,89 cm; A.4 (em cm): a 50 °C e 40 m dá 73,55 cm', () => {
    expect(FLECHA_A2.cm[10][FLECHA_A2.vaos.indexOf(160)]).toBe(390.89);
    expect(FLECHA_A2.cm[0][FLECHA_A2.vaos.indexOf(10)]).toBe(1.07);
    expect(FLECHA_A4.cm[10][FLECHA_A4.vaos.indexOf(40)]).toBe(73.55);
  });
});

describe('consistência das tabelas de flecha', () => {
  it.each([['A.1', FLECHA_A1], ['A.2', FLECHA_A2], ['A.4', FLECHA_A4]] as const)('%s: dimensões batem e a flecha não decresce com vão nem temperatura', (_n, t) => {
    expect(t.cm).toHaveLength(t.temps.length);
    for (const l of t.cm) expect(l).toHaveLength(t.vaos.length);
    for (let i = 0; i < t.temps.length; i++) {
      for (let j = 1; j < t.vaos.length; j++) expect(t.cm[i][j]).toBeGreaterThanOrEqual(t.cm[i][j - 1]);
    }
    for (let j = 0; j < t.vaos.length; j++) {
      for (let i = 1; i < t.temps.length; i++) expect(t.cm[i][j]).toBeGreaterThanOrEqual(t.cm[i - 1][j]);
    }
  });
});

describe('catálogo de cabos da travessia', () => {
  it('AM035T: 0,70 kg/m, 37 mm, ruptura 1.693 kgf, tabela A1', () => {
    const c = caboTravessia('AM035T');
    expect(c).not.toBeNull();
    expect(c!.pesoKgM).toBe(0.7);
    expect(c!.diametroMm).toBe(37);
    expect(c!.rupturaKgf).toBe(1693);
    expect(c!.tabela).toBe('A1');
  });
  it('CAA 4: E 8000, S 24,71, peso 0,0854, ruptura 843', () => {
    const c = caboTravessia('CAA 4');
    expect(c!.E).toBe(8000);
    expect(c!.S).toBe(24.71);
    expect(c!.pesoKgM).toBe(0.0854);
    expect(c!.rupturaKgf).toBe(843);
  });
  it('CAA 4 usa a tabela A2 (rede nua)', () => {
    expect(caboTravessia('CAA 4')!.tabela).toBe('A2');
  });
  it('CAA 1/0: E 8061,16, S 62,47, peso 0,2163, diâmetro 10,11, ruptura 1904, tabela A2', () => {
    const c = caboTravessia('CAA 1/0')!;
    expect(c.E).toBe(8061.16);
    expect(c.S).toBe(62.47);
    expect(c.pesoKgM).toBe(0.2163);
    expect(c.diametroMm).toBe(10.11);
    expect(c.rupturaKgf).toBe(1904);
    expect(c.tabela).toBe('A2');
  });
  it('todo cabo nu do catálogo (MT) usa a A2', () => {
    for (const c of CABOS_TRAVESSIA.filter((x) => x.tensao === 'MT')) expect(c.tabela).toBe('A2');
  });
  it.each([
    ['3x50+1x54,6', 37, 0.765],
    ['3x95+1x54,6', 43, 1.27],
    ['3x150+1x80', 51, 1.878],
  ])('multiplexado %s: Tabela 9 (%s mm, %s kg/m), A1, sem ruptura', (cod, diam, peso) => {
    const c = caboTravessia(cod)!;
    expect(c).not.toBeNull();
    expect(c.diametroMm).toBe(diam);
    expect(c.pesoKgM).toBe(peso);
    expect(c.tabela).toBe('A1');
    expect(c.rupturaKgf).toBeUndefined();
  });
  it('busca sem diferenciar maiúsculas e sem espaços', () => {
    expect(caboTravessia('caa4')).toBe(caboTravessia('CAA 4'));
    expect(caboTravessia(' am035t ')).not.toBeNull();
  });
  it('código desconhecido dá null', () => {
    expect(caboTravessia('XYZ999')).toBeNull();
  });
  it('todo cabo tem fonte e códigos únicos', () => {
    const cods = CABOS_TRAVESSIA.map((c) => c.codigo.replace(/\s/g, '').toUpperCase());
    expect(new Set(cods).size).toBe(cods.length);
    for (const c of CABOS_TRAVESSIA) expect(c.fonte.length).toBeGreaterThan(5);
  });
});
