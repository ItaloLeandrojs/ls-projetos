import { describe, expect, it } from 'vitest';
import type { DxfGeo, TextoDxf } from '../src/nucleo/dxf.ts';
import type { Pt, Rede, TipoRede, Vao } from '../src/nucleo/tipos.ts';
import { chavePoste, fichaDaNota, fichaDoDxf } from '../src/orcamento/ficha.ts';
import { lerNota } from '../src/orcamento/nota.ts';

// Notas e desenhos inventados.
const nota = (linhas: string[]) => lerNota(linhas.join('\r\n'), 'nota.txt');
const texto = (t: string, ponto: Pt = [0, 0], altura?: number): TextoDxf => ({ camada: 'TEXTO', linhas: [t], ponto, cor: null, altura });
const desenho = (textos: string[], modelos: string[] = []): DxfGeo => ({
  versao: 'AC1027', linhas: [], blocos: [], textos: textos.map((t) => texto(t)),
  cotas: modelos.map((modelo) => ({ camada: 'COTA', estilo: 'PADRAO', modelo, p1: [0, 0], p2: [10, 0], medida: 10 })),
});
const vao = (tipo: TipoRede, vaoEtiqueta: number, situacao: Vao['situacao'] = 'novo'): Vao =>
  ({ id: `v${vaoEtiqueta}`, pts: [[0, 0], [vaoEtiqueta, 0]], camada: tipo, tipo, situacao, motivo: '', vaoEtiqueta });
const rede = (...vaos: Vao[]): Rede => ({ origem: 'dxf', vaos, postes: [] });

describe('chavePoste', () => {
  it('normaliza o poste e recusa o resto', () => {
    expect(chavePoste('(1)300/9')).toBe('300/9');
    expect(chavePoste('(1) 150/10,5')).toBe('150/10.5');
    expect(chavePoste('150/10,5')).toBe('150/10.5');
    expect(chavePoste('330993')).toBeNull();
    expect(chavePoste('TT15KVA')).toBeNull();
  });
});

describe('fichaDaNota', () => {
  it('nota BT', () => {
    const n = nota([
      'ORÇAMENTO: 0059000001', 'OBRA INVENTADA', 'ESTRUTURA:', 'S2C_S - 3', 'SPALÇA50_S - 6 OK',
      'MATERIAL:', '300/9 - 3', '330993 - 90', 'MÃO DE OBRA:', 'POSTE BT - 3 - 3000020047', 'CABO - 86 - 5000000391',
    ]);
    expect(fichaDaNota(n)).toEqual({
      classe: 'BT', trafo: false, kva: null, fases: null, postesNovos: { '300/9': 3 }, postesRetirados: 0,
      metrosMT: null, metrosBT: 86, temRetirada: false,
    });
  });

  it('nota MT com trafo e retirada', () => {
    const n = nota([
      'ESTRUTURA:', 'N3 - 1', 'TR75 - 1', 'SPTR75 - 1', 'S2B - 1', 'RETIRADA:', 'TR15 - 1',
      'MATERIAL:', '600/12 - 2', 'TT75 - 1', 'RETIRADA:', '150/10,5 - 2',
    ]);
    expect(fichaDaNota(n)).toMatchObject({
      classe: 'MT+BT', trafo: true, kva: 75, postesNovos: { '600/12': 2 }, postesRetirados: 2, temRetirada: true,
    });
  });

  it('retirada não conta para classe nem trafo; 112,5 kVA; poste de MT na mão de obra', () => {
    const r = fichaDaNota(nota(['ESTRUTURA:', 'RETIRADA:', 'TR15 - 1', 'S1 - 1']));
    expect(r).toMatchObject({ classe: 'nenhuma', trafo: false, kva: null, metrosBT: null });
    expect(fichaDaNota(nota(['ESTRUTURA:', 'MB1CAA1/0S_S - 1', 'MATERIAL:', 'TT112,5KVA - 1'])))
      .toMatchObject({ classe: 'MT', trafo: true, kva: 112.5 });
    expect(fichaDaNota(nota(['MAO DE OBRA:', 'POSTE MT - 1'])).classe).toBe('MT');
  });

  it('nome que começa com RET ou RETIRA conta como retirado', () => {
    const r = fichaDaNota(nota([
      'ESTRUTURA:', 'RET TR15 - 1', 'RET N3 - 1', 'S1 - 1', 'MATERIAL:', 'RETIRADA 300/9 - 2', 'RET TT15 - 1',
      'MÃO DE OBRA:', 'RETIRADA POSTE MT - 1', 'RETIRAA CABO BT - 40',
    ]));
    expect(r).toMatchObject({
      classe: 'BT', trafo: false, kva: null, postesNovos: {}, postesRetirados: 2,
      metrosMT: null, metrosBT: null, temRetirada: true,
    });
  });

  const metros = (mao: string[], material: string[] = [], estrutura: string[] = []) => {
    const f = fichaDaNota(nota(['ESTRUTURA:', ...estrutura, 'MATERIAL:', ...material, 'MÃO DE OBRA:', ...mao]));
    return [f.metrosMT, f.metrosBT];
  };

  it('CABO MT e CABO BT, com ou sem código no nome', () => {
    expect(metros(['CABO MT - 100', 'CABO BT - 5000000391 - 86', 'CABO BT- 4'])).toEqual([100, 90]);
    expect(metros(['CABO MT - 100'], ['330993 - 7'])).toEqual([100, null]);
  });

  it('CABO sem tipo segue o material, depois a classe', () => {
    expect(metros(['CABO - 50 - 5000000391'], ['330993 - 7', '310001 - 3'])).toEqual([null, 50]);
    expect(metros(['CABO - 50'], ['APARTADO 8 - 310001 - 30'])).toEqual([50, null]);
    expect(metros(['CABO - 50'], ['CABO INVENTADO - 30 - 310002'])).toEqual([50, null]);
    expect(metros(['CABO - 50'], ['RET 330993 - 7', '310001 - 3'])).toEqual([50, null]);
    expect(metros(['CABO - 50'], [], ['N1 - 1'])).toEqual([50, null]);
    expect(metros(['CABO - 50'], [], ['S1 - 1'])).toEqual([null, 50]);
    expect(metros(['CABO - 50'], [], ['N1 - 1', 'S1 - 1'])).toEqual([null, null]);
  });

  it('CABO sem tipo soma no CABO BT explícito quando o material indica BT', () => {
    expect(metros(['CABO BT - 20', 'CABO - 30'], ['330994 - 1'])).toEqual([null, 50]);
    expect(metros(['CABO BT - 20', 'CABO - 30'], ['310001 - 1'])).toEqual([30, 20]);
  });

  it('sem CABO na mão de obra, metrosBT é a soma do material de cabo BT', () => {
    const n = nota(['MATERIAL:', '330993 - 10', '330994 - 20', '330757 - 5', '330786 - 1', '999999 - 7']);
    expect(fichaDaNota(n).metrosBT).toBe(36);
  });
});

describe('fichaDoDxf', () => {
  it('lê classe, metros, postes e fases', () => {
    const d = desenho(['(1)300/9', '(1)300/9', '(1)600/12', '(3)150/10,5', '(1)P3AN010100', '(1)AM035T40']);
    expect(fichaDoDxf(d, rede(vao('BT', 40), vao('BT', 40), vao('MT', 100)))).toEqual({
      classe: 'MT+BT', trafo: null, kva: null, fases: 3, postesNovos: { '300/9': 2, '600/12': 1 }, postesRetirados: 1,
      metrosMT: 100, metrosBT: 80, temRetirada: true,
    });
  });

  it('vazio', () => {
    expect(fichaDoDxf(desenho([]), rede())).toEqual({
      classe: 'nenhuma', trafo: null, kva: null, fases: null, postesNovos: {}, postesRetirados: 0,
      metrosMT: null, metrosBT: null, temRetirada: false,
    });
  });

  it('vão CONJ conta em MT e em BT', () => {
    expect(fichaDoDxf(desenho([]), rede(vao('CONJ', 50))))
      .toMatchObject({ classe: 'MT+BT', metrosMT: 50, metrosBT: 50 });
    expect(fichaDoDxf(desenho([]), rede(vao('CONJ', 50), vao('BT', 30), vao('MT', 20))))
      .toMatchObject({ metrosMT: 70, metrosBT: 80 });
  });

  it('vão retirado marca retirada e não soma metros', () => {
    expect(fichaDoDxf(desenho([]), rede(vao('BT', 30, 'retirado'))))
      .toMatchObject({ classe: 'nenhuma', metrosBT: null, temRetirada: true });
  });

  it('obra só de troca de cabo BT conta como nova e tem retirada', () => {
    expect(fichaDoDxf(desenho([]), rede(vao('BT', 35, 'troca'))))
      .toMatchObject({ classe: 'BT', metrosBT: 35, metrosMT: null, temRetirada: true });
  });

  it('troca soma com vão novo; realocado e tipo null ficam fora', () => {
    const semTipo: Vao = { ...vao('BT', 9, 'troca'), tipo: null };
    expect(fichaDoDxf(desenho([]), rede(vao('BT', 35, 'troca'), vao('BT', 40), vao('MT', 100, 'realocado'), semTipo)))
      .toMatchObject({ classe: 'BT', metrosBT: 75, metrosMT: null, temRetirada: true });
    expect(fichaDoDxf(desenho([]), rede(semTipo))).toMatchObject({ classe: 'nenhuma', temRetirada: true });
  });

  it('poste novo de 10 m ou mais conta como MT, abaixo disso como BT', () => {
    expect(fichaDoDxf(desenho(['(1)600/12']), rede()).classe).toBe('MT');
    expect(fichaDoDxf(desenho(['(1)150/10']), rede()).classe).toBe('MT');
    expect(fichaDoDxf(desenho(['(1)300/9']), rede()).classe).toBe('BT');
    expect(fichaDoDxf(desenho(['(3)600/12', '600/12']), rede()).classe).toBe('nenhuma');
    expect(fichaDoDxf(desenho(['(1)600/12']), rede(vao('BT', 30))).classe).toBe('MT+BT');
  });

  it('trafo novo conta como MT e BT', () => {
    expect(fichaDoDxf(desenho(['(1)TR15']), rede()).classe).toBe('MT+BT');
  });

  it('trafo e kVA do texto (1)', () => {
    expect(fichaDoDxf(desenho(['(1)TR15']), rede())).toMatchObject({ trafo: true, kva: 15 });
    expect(fichaDoDxf(desenho(['(1)TRAFO 112,5 kVA']), rede())).toMatchObject({ trafo: true, kva: 112.5 });
  });

  it('kVA solto do modelo não é trafo', () => {
    expect(fichaDoDxf(desenho(['112,5kVA', '(3)TR15']), rede())).toMatchObject({ trafo: null, kva: null });
  });

  it('fases: texto e cota, /1/; sem dígito não conta; discordância é desconhecido', () => {
    const f = (t: string[], c: string[] = []) => fichaDoDxf(desenho(t, c), rede()).fases;
    expect(f([], ['(1)P3AN004<>'])).toBe(3);
    expect(f(['/1/2AN004'])).toBe(2);
    expect(f(['(1)AM035T', '(1)2xAM050T', '(1)2XAM050T', '(1)CM016M', '(3)P3AN010', 'P3AN010'])).toBeNull();
    expect(f(['(1)P2AN004'], ['(1)P3AN004<>'])).toBeNull();
  });

  it('as fases ignoram a cota da cópia da sugestão', () => {
    const d = desenho([]);
    d.textos = [
      texto('(1)300/9', [0, 0], 2), texto('(1)600/12', [100, 0], 2),
      texto('(1)300/9', [500, 500], 1), texto('(1)600/12', [550, 500], 1),
    ];
    d.linhas = [
      { camada: 'BT', cor: null, pts: [[0, 0], [100, 0]] },
      { camada: 'BT', cor: null, pts: [[500, 500], [550, 500]] },
    ];
    const cota = (modelo: string, p1: Pt, p2: Pt) => ({ camada: 'COTA', estilo: 'PADRAO', modelo, p1, p2, medida: 10 });
    d.cotas = [cota('(1)P3AN004<>', [0, 0], [100, 0]), cota('(1)P2AN004<>', [500, 500], [550, 500])];
    expect(fichaDoDxf(d, rede()).fases).toBe(3);
  });

  it('ignora a cópia da sugestão de aterramento', () => {
    const d = desenho([]);
    // cópia pela metade do tamanho, deslocada de (500, 500)
    d.textos = [
      texto('(1)300/9', [0, 0], 2), texto('(1)600/12', [100, 0], 2),
      texto('(1)300/9', [500, 500], 1), texto('(1)600/12', [550, 500], 1),
    ];
    d.linhas = [
      { camada: 'BT', cor: null, pts: [[0, 0], [100, 0]] },
      { camada: 'BT', cor: null, pts: [[500, 500], [550, 500]] },
    ];
    expect(fichaDoDxf(d, rede()).postesNovos).toEqual({ '300/9': 1, '600/12': 1 });
  });
});
