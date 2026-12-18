import { describe, expect, it } from 'vitest';
import type { Caixa } from '../src/nucleo/caso.ts';
import { dadosVazios } from '../src/nucleo/obra.ts';
import type { OcupacaoSop, PosteSop } from '../src/nucleo/sop.ts';
import { corteDaTravessia, type CorteTravessia } from '../src/nucleo/sop-travessia.ts';
import {
  MARCAS_DETALHAMENTO, MARCAS_SINALIZACAO, MARCAS_SO_TRAVESSIA, preencherDetalhamento, preencherSinalizacao, valoresDaSinalizacao, valoresDoDetalhamento,
} from '../src/nucleo/sop-detalhamento.ts';
import type { ExtraCroqui } from '../src/nucleo/sop-croqui.ts';
import type { Poste, Pt } from '../src/nucleo/tipos.ts';
import { caboTravessia } from '../src/regras/cabos-travessia.ts';
import { problemasContraOModelo } from './igual-ao-modelo.ts';
import { CHAVES_SOP, guardadosVazios, guardarSop, lerGuardadosSop, type ArmazemSop } from '../src/tela/guardados-sop.ts';

// Caso sintético, nada de obra real: rodovia reta sobre o eixo x, esquerda = +y, faixa 20 + 20, pista 6, postes a 6 e 2 m dos bordos.
const OS = '0000000000';
const eixo: Pt[] = [[-100, 0], [100, 0]];
const poste = (id: string, ponto: Pt): Poste => ({ id, ponto, numero: null, novo: true, coordEscrita: null, etiqueta: null });
const posteSop = (id: string, nome: string, ponto: Pt, lado: PosteSop['lado'], distBordo: number | null): PosteSop => ({
  poste: poste(id, ponto), nome, situacao: 'A IMPLANTAR', lado, distBordo, estado: 'A IMPLANTAR', fora: false, distLimite: 0,
});
function ocupacao(tensao: 'BT' | 'MT' = 'BT'): OcupacaoSop {
  return {
    rodovia: 'CE-000', lado: 'esquerdo', kmIni: 1, kmFim: 1, tipo: 'travessia', tensao, metros: 14, area: 0, largura: 20, fonteLargura: 'malha',
    angulo: 90, eixo, limites: [[], []], larguras: [20, 20], vaos: [], avisos: [], trecho: { kmIni: 0, kmFim: 2, situacao: 'PAV', pavimento: 'CBUQ' },
    medida: 'malha SOP', pista: null,
  };
}
const postes = (): PosteSop[] => [posteSop('a', 'P1', [0, 9], 'esquerdo', 6), posteSop('b', 'P2', [0, -5], 'direito', 2)];
function corte(comCabo = true, tensao: 'BT' | 'MT' = 'BT'): CorteTravessia {
  return corteDaTravessia({ o: ocupacao(tensao), postes: postes(), plataforma: 6, pavimentada: true, cabo: comCabo ? caboTravessia('AM035T') : null, amarracao: { P1: 9.85, P2: 8.65 } })!;
}
const extra = (x: Partial<ExtraCroqui> = {}): ExtraCroqui => ({
  data: '01/01/2026', uc: [123456.7, 9500000.2], cabo: 'AM035T', plataforma: 6, distOrla: '', rede: null, carimbo: null, ...x,
});

// ---------- modelo mínimo ----------
const QUADRO: Record<string, Caixa> = { QUADRO_PERFIL: [10, 100, 90, 180], QUADRO_PROJECAO: [100, 100, 190, 180], QUADRO_CORTE: [200, 100, 300, 180] };
const g = (c: number, v: string | number): string => `${String(c).padStart(3, ' ')}\r\n${v}\r\n`;
const txt = (camada: string, x: number, y: number, t: string, extraPar = ''): string =>
  g(0, 'TEXT') + g(5, 'AAA') + g(330, '1F') + g(100, 'AcDbEntity') + g(8, camada) + g(100, 'AcDbText') + g(10, x) + g(20, y) + g(30, 0) + g(40, 2.5) + g(1, t) + extraPar + g(100, 'AcDbText');
const quadro = (c: Caixa): string =>
  g(0, 'LWPOLYLINE') + g(5, 'BBB') + g(330, '1F') + g(100, 'AcDbEntity') + g(8, 'SOP_QUADRO') + g(100, 'AcDbPolyline') + g(90, 4) + g(70, 1) +
  g(10, c[0]) + g(20, c[1]) + g(10, c[2]) + g(20, c[1]) + g(10, c[2]) + g(20, c[3]) + g(10, c[0]) + g(20, c[3]);

function modeloMinimo(o: { quadros?: string[]; marcas?: boolean } = {}): Uint8Array {
  const nomes = o.quadros ?? Object.keys(QUADRO);
  let s = g(0, 'SECTION') + g(2, 'HEADER') + g(9, '$ACADVER') + g(1, 'AC1024') + g(9, '$DWGCODEPAGE') + g(3, 'ANSI_1252') + g(9, '$HANDSEED') + g(5, 'FFF');
  s += g(0, 'ENDSEC') + g(0, 'SECTION') + g(2, 'TABLES');
  s += g(0, 'TABLE') + g(2, 'LTYPE') + g(5, '2') + g(330, '0') + g(100, 'AcDbSymbolTable') + g(70, 1);
  s += g(0, 'LTYPE') + g(5, '26') + g(330, '2') + g(100, 'AcDbSymbolTableRecord') + g(100, 'AcDbLinetypeTableRecord') + g(2, 'Continuous') + g(70, 0) + g(0, 'ENDTAB');
  s += g(0, 'TABLE') + g(2, 'LAYER') + g(5, '1') + g(330, '0') + g(100, 'AcDbSymbolTable') + g(70, 2);
  for (const [i, n] of ['0', 'SOP_QUADRO'].entries()) {
    s += g(0, 'LAYER') + g(5, (0x30 + i).toString(16)) + g(330, '1') + g(100, 'AcDbSymbolTableRecord') + g(100, 'AcDbLayerTableRecord') + g(2, n) + g(70, 0) + g(62, 7) + g(6, 'Continuous');
  }
  s += g(0, 'ENDTAB');
  s += g(0, 'TABLE') + g(2, 'BLOCK_RECORD') + g(5, '9') + g(330, '0') + g(100, 'AcDbSymbolTable') + g(70, 1);
  s += g(0, 'BLOCK_RECORD') + g(5, '17') + g(330, '9') + g(100, 'AcDbSymbolTableRecord') + g(100, 'AcDbBlockTableRecord') + g(2, '*Model_Space');
  s += g(0, 'ENDTAB') + g(0, 'ENDSEC');
  // a aba de sinalização (layout de papel) mora em BLOCKS
  s += g(0, 'SECTION') + g(2, 'BLOCKS');
  s += g(0, 'BLOCK') + g(5, 'C0') + g(100, 'AcDbEntity') + g(8, '0') + g(100, 'AcDbBlockBegin') + g(2, '*Paper_Space0') + g(70, 0);
  s += txt('0', 5, 5, o.marcas === false ? 'RODOVIA FIXA' : '{{RODOVIA}}');
  s += g(0, 'ENDBLK') + g(5, 'C1') + g(100, 'AcDbEntity') + g(8, '0') + g(100, 'AcDbBlockEnd') + g(0, 'ENDSEC');
  s += g(0, 'SECTION') + g(2, 'ENTITIES');
  s += g(0, 'LWPOLYLINE') + g(5, 'CCC') + g(330, '1F') + g(100, 'AcDbEntity') + g(8, '0') + g(100, 'AcDbPolyline') + g(90, 4) + g(70, 1) +
    g(10, 0) + g(20, 0) + g(10, 594) + g(20, 0) + g(10, 594) + g(20, 420) + g(10, 0) + g(20, 420);
  if (o.marcas !== false) {
    s += txt('0', 400, 30, '{{OS}}');
    s += g(0, 'MTEXT') + g(5, 'DDD') + g(330, '1F') + g(100, 'AcDbEntity') + g(8, '0') + g(100, 'AcDbMText') + g(10, 400) + g(20, 60) + g(30, 0) + g(40, 2.5) +
      g(71, 1) + g(1, '{\\fArial|b1;PESO: {{COND_PESO}}}');
  }
  for (const n of nomes) {
    const c = QUADRO[n];
    s += quadro(c) + txt('SOP_QUADRO', c[0] + 2, c[3] - 4, `{{${n}}}`);
  }
  s += g(0, 'ENDSEC') + g(0, 'EOF');
  return Uint8Array.from(s, (ch) => ch.charCodeAt(0));
}

const latin1 = (b: Uint8Array): string => { let s = ''; for (const x of b) s += String.fromCharCode(x); return s; };
const valores = (x: Record<string, string> = {}): Record<string, string> => ({ OS, COND_PESO: '0,70kg/m', RODOVIA: 'CE-000', ...x });
const codigos = (r: { avisos: { codigo: string }[] }): string[] => r.avisos.map((a) => a.codigo);

describe('detalhamento: valores das marcas', () => {
  it('a lista tem as 46 marcas, sem repetir', () => {
    expect(MARCAS_DETALHAMENTO).toHaveLength(46);
    expect(new Set(MARCAS_DETALHAMENTO).size).toBe(46);
    expect(MARCAS_DETALHAMENTO).not.toContain('QUADRO_CORTE');
  });

  it('com cabo: tabela do condutor, vão, tração da conta e legenda', () => {
    const c = corte();
    const v = valoresDoDetalhamento(OS, ocupacao(), postes(), dadosVazios(), c, extra());
    expect(Object.keys(v).sort()).toEqual([...MARCAS_DETALHAMENTO].sort());
    expect(v.OS).toBe(OS);
    expect(v.TITULO_TRAVESSIA).toBe('TRAVESSIA 01');
    expect(v.TRECHO).toBe('TRECHO -> 0.000 - 2.000');
    expect(v.LOCAL).toBe('LOCAL CE-000: 1.000 KM');
    expect(v.TENSAO_NOMINAL).toBe('380/220V');
    expect(v.FASES).toBe('3');
    expect(v.CABO).toBe('AM035T');
    expect(v.COND_CODIGO).toBe('AM035T');
    expect(v.COND_MATERIAL).toBe('ALUMÍNIO');
    expect(v.COND_FORMACAO).toBe('3x35+1x54,6');
    expect(v.COND_SECAO).toBe('3x35+54,6 mm²');
    expect(v.COND_DIAMETRO).toBe('37mm');
    expect(v.COND_RUPTURA).toBe('1.693kgf');
    expect(v.COND_PESO).toBe('0,70kg/m');
    expect(v.VAO).toBe('14,00 metros');
    expect(v.TRACAO).toBe(`${c.cat.tracaoKgf}kgf`);
    expect(v.LEG_SEGURANCA).toBe('REPRESENTAÇÃO DA DISTÂNCIA DE SEGURANÇA DE 7M, CONFORME NBR 5422');
    expect(v.RODOVIA).toBe('CE-000');
    expect(v.SIN_REDE).toBe('LINHA DE DISTRIBUIÇÃO DE BAIXA TENSÃO');
    expect(v.SIN_LEG_REDE).toBe('BT NOVA');
    expect(v.COORD_UC).toBe('(0123457,9500000)');
    expect(v.COORD_UC_X).toBe('0123457');
    expect(v.COORD_UC_Y).toBe('9500000');
  });

  it('MT: tensão nominal e legendas da sinalização de média tensão', () => {
    const v = valoresDoDetalhamento(OS, ocupacao('MT'), postes(), dadosVazios(), corte(true, 'MT'), extra());
    expect(v.TENSAO_NOMINAL).toBe('13,8kV');
    expect(v.SIN_REDE).toBe('LINHA DE DISTRIBUIÇÃO DE MÉDIA TENSÃO');
    expect(v.SIN_LEG_REDE).toBe('MT NOVA');
  });

  it('MATERIAL da tabela em forma curta (a célula cabe ~15 letras), um por tipo de cabo', () => {
    const mat = (codigo: string): string => {
      const c = corte();
      return valoresDoDetalhamento(OS, ocupacao(), postes(), dadosVazios(), { ...c, cabo: caboTravessia(codigo) }, extra()).COND_MATERIAL;
    };
    expect(mat('AM035T')).toBe('ALUMÍNIO');
    expect(mat('CAA 4')).toBe('ALUMÍNIO CAA');
    expect(mat('FAZ 3,09')).toBe('AÇO ZINCADO');
    expect(mat('CCN 25')).toBe('COBRE');
  });

  it('sem cabo e sem UC: [PREENCHER] nos campos do cabo e na coordenada', () => {
    const v: Record<string, string> = valoresDoDetalhamento(OS, ocupacao(), postes(), dadosVazios(), corte(false), extra({ uc: null, cabo: '' }));
    for (const k of ['CABO', 'COND_MATERIAL', 'COND_CODIGO', 'COND_FORMACAO', 'COND_SECAO', 'COND_DIAMETRO', 'COND_RUPTURA', 'COND_PESO', 'COORD_UC_X', 'COORD_UC_Y']) {
      expect(v[k], k).toContain('[PREENCHER');
    }
  });

  it('cabo sem ruptura no catálogo: só a ruptura fica [PREENCHER]', () => {
    const c = corte();
    const sem = { ...c, cabo: { ...c.cabo!, rupturaKgf: undefined } };
    const v = valoresDoDetalhamento(OS, ocupacao(), postes(), dadosVazios(), sem, extra());
    expect(v.COND_RUPTURA).toBe('[PREENCHER: ruptura do cabo]');
    expect(v.COND_PESO).toBe('0,70kg/m');
  });
});

describe('detalhamento: preencher o modelo', () => {
  it('troca as marcas em ENTITIES e na aba (BLOCKS) e desenha dentro do quadro do corte', () => {
    const c = corte();
    const r = preencherDetalhamento(modeloMinimo(), valores(), c, ocupacao());
    expect(r.nome).toBe(`${OS}_CAD_DETALHAMENTO_TRAVESSIA.dxf`);
    const s = latin1(r.bytes);
    expect(s).not.toContain('{{');
    const ls = s.split('\r\n');
    expect(ls).toContain(OS);
    expect(ls).toContain('CE-000'); // a marca dentro de *Paper_Space0
    expect(ls.indexOf('CE-000')).toBeLessThan(ls.indexOf('ENTITIES'));
    expect(ls).toContain('{\\fArial|b1;PESO: 0,70kg/m}');
    // as entidades novas (SOP_TRAV_*) estão dentro das caixas dos três quadros
    const novas = ls.map((x, i) => (x.trim() === '8' && ls[i + 1].startsWith('SOP_TRAV_') ? i : -1)).filter((i) => i >= 0);
    expect(novas.length).toBeGreaterThan(30);
    expect(s).toContain('CORTE AA');
    // pontos das LWPOLYLINE novas dentro da caixa de algum quadro
    const dentroDeAlgum = (x: number, y: number): boolean => Object.values(QUADRO).some((b) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3]);
    for (const i of novas) {
      let k = i; while (ls[k].trim() !== '0') k--; // volta ao código 0 da entidade
      if (ls[k + 1] !== 'LWPOLYLINE') continue;
      for (let j = i; j < ls.length && ls[j].trim() !== '0'; j += 2) {
        if (ls[j].trim() === '10') expect(dentroDeAlgum(Number(ls[j + 1]), Number(ls[j + 3]))).toBe(true);
      }
    }
    expect(r.avisos.map((a) => a.nivel)).not.toContain('vermelho');
  });

  it('o corte sai só dentro do quadro do corte quando só ele existe', () => {
    const r = preencherDetalhamento(modeloMinimo({ quadros: ['QUADRO_CORTE'] }), valores(), corte(), ocupacao());
    const ls = latin1(r.bytes).split('\r\n');
    const b = QUADRO.QUADRO_CORTE;
    const xs: number[] = [];
    for (let i = 0; i < ls.length; i++) {
      if (ls[i].trim() === '8' && ls[i + 1].startsWith('SOP_TRAV_')) {
        for (let j = i; j < ls.length && ls[j].trim() !== '0'; j++) if (ls[j].trim() === '10') xs.push(Number(ls[j + 1]));
      }
    }
    expect(xs.length).toBeGreaterThan(10);
    for (const x of xs) { expect(x).toBeGreaterThanOrEqual(b[0] - 1e-6); expect(x).toBeLessThanOrEqual(b[2] + 1e-6); }
    expect(codigos(r)).toContain('DETALHAMENTO_QUADRO');
  });

  it('marca da lista que o modelo não tem dá amarelo DETALHAMENTO_MARCA com o nome dela', () => {
    const r = preencherDetalhamento(modeloMinimo(), valores(), corte(), ocupacao());
    const a = r.avisos.find((x) => x.codigo === 'DETALHAMENTO_MARCA')!;
    expect(a.nivel).toBe('amarelo');
    expect(a.texto).toContain('{{CABO}}');
    expect(a.texto).not.toContain('{{OS}}');
    expect(a.texto).not.toContain('{{RODOVIA}}');
    expect(a.texto).not.toContain('QUADRO');
  });

  it('quadro que falta: amarelo com o nome dele e a figura dele não sai', () => {
    const r = preencherDetalhamento(modeloMinimo({ quadros: [] }), valores(), corte(), ocupacao());
    const a = r.avisos.find((x) => x.codigo === 'DETALHAMENTO_QUADRO')!;
    expect(a.nivel).toBe('amarelo');
    for (const n of ['QUADRO_PERFIL', 'QUADRO_PROJECAO', 'QUADRO_CORTE']) expect(a.texto).toContain(`{{${n}}}`);
    const s = latin1(r.bytes);
    expect(s).not.toContain('SOP_TRAV_');
    expect(s).not.toContain('CORTE AA');
  });

  it('marca repetida no modelo não dá aviso de repetida', () => {
    const r = preencherDetalhamento(modeloMinimo(), valores(), corte(), ocupacao());
    expect(codigos(r).filter((x) => /REPETIDA/.test(x))).toEqual([]);
  });

  it('marca que o site não conhece e valor [PREENCHER] saem em amarelo', () => {
    const base = latin1(modeloMinimo()).replace('{{OS}}', '{{desconhecida}}');
    const r = preencherDetalhamento(Uint8Array.from(base, (ch) => ch.charCodeAt(0)), valores({ RODOVIA: '[PREENCHER: rodovia]' }), corte(), ocupacao());
    expect(codigos(r)).toContain('DETALHAMENTO_MARCA_DESCONHECIDA');
    const p = r.avisos.find((x) => x.codigo === 'DETALHAMENTO_PREENCHER')!;
    expect(p.nivel).toBe('amarelo');
    expect(p.texto).toContain('RODOVIA');
  });

  it('modelo sem nenhuma marca: vermelho DETALHAMENTO_MODELO e o arquivo volta intacto', () => {
    const m = modeloMinimo({ quadros: [], marcas: false });
    const r = preencherDetalhamento(m, valores(), corte(), ocupacao());
    expect(r.avisos.map((a) => [a.codigo, a.nivel])).toEqual([['DETALHAMENTO_MODELO', 'vermelho']]);
    expect(r.avisos[0].texto).toMatch(/olte o modelo com marcas/);
    expect(r.bytes).toBe(m);
  });

  it('arquivo que não é DXF: vermelho e intacto', () => {
    const lixo = Uint8Array.from('isto nao e um dxf', (ch) => ch.charCodeAt(0));
    const r = preencherDetalhamento(lixo, valores(), corte(), ocupacao());
    expect(codigos(r)).toEqual(['DETALHAMENTO_MODELO']);
    expect(r.bytes).toBe(lixo);
  });

  it('tirando as marcas trocadas e o que foi acrescentado, a saída é igual ao modelo, linha a linha', () => {
    const m = modeloMinimo();
    const r = preencherDetalhamento(m, valores(), corte(), ocupacao());
    const antes = latin1(m).split('\r\n'), depois = latin1(r.bytes).split('\r\n');
    expect(problemasContraOModelo(antes, depois)).toEqual([]);
    expect(depois.length).toBeGreaterThan(antes.length);
  });

  it('o teste forte pega linha extra, linha trocada e linha que sumiu', () => {
    const m = modeloMinimo();
    const depois = latin1(preencherDetalhamento(m, valores(), corte(), ocupacao()).bytes).split('\r\n');
    const antes = latin1(m).split('\r\n');
    const k = depois.indexOf('AcDbPolyline') - 1; // dentro da moldura (modelo), antes das entidades novas
    const extra = [...depois.slice(0, k), '  8', 'INTRUSA', ...depois.slice(k)];
    expect(problemasContraOModelo(antes, extra)).not.toEqual([]);
    const trocada = depois.map((x) => (x === 'CE-000' ? 'CE-999' : x === '594' ? '595' : x));
    expect(problemasContraOModelo(antes, trocada)).not.toEqual([]);
    const sumiu = [...depois.slice(0, k), ...depois.slice(k + 2)];
    expect(problemasContraOModelo(antes, sumiu)).not.toEqual([]);
  });
});

describe('detalhamento: guardado no navegador', () => {
  it('a chave sop-detalhamento guarda, lê e apaga (vazio = null)', async () => {
    const mem = new Map<string, unknown>();
    const a: ArmazemSop = {
      ler: async (k) => mem.get(k), gravar: async (k, v) => { mem.set(k, v); }, apagar: async (k) => { mem.delete(k); },
    };
    expect(CHAVES_SOP.detalhamento).toBe('sop-detalhamento');
    expect(guardadosVazios().detalhamento).toBeNull();
    expect((await lerGuardadosSop(a)).detalhamento).toBeNull();
    await guardarSop('detalhamento', { nome: 'modelo.dxf', bytes: new Uint8Array([1, 2]) }, a);
    expect((await lerGuardadosSop(a)).detalhamento).toEqual({ nome: 'modelo.dxf', bytes: new Uint8Array([1, 2]) });
    await guardarSop('detalhamento', null, a);
    expect((await lerGuardadosSop(a)).detalhamento).toBeNull();
  });
});

describe('sinalização do paralelismo (modelo do detalhamento inteiro)', () => {
  const paralelismo = (tensao: 'BT' | 'MT' = 'BT'): OcupacaoSop => ({ ...ocupacao(tensao), tipo: 'paralelismo' });

  it('as marcas da travessia saem vazias; carimbo, UC e textos da sinalização preenchidos', () => {
    const v: Record<string, string> = valoresDaSinalizacao(OS, paralelismo('MT'), postes(), dadosVazios(), extra());
    expect(Object.keys(v).sort()).toEqual([...MARCAS_DETALHAMENTO].sort());
    for (const k of MARCAS_SO_TRAVESSIA) expect(v[k], k).toBe('');
    expect(MARCAS_SINALIZACAO).toHaveLength(MARCAS_DETALHAMENTO.length - MARCAS_SO_TRAVESSIA.length);
    expect(v.OS).toBe(OS);
    expect(v.RODOVIA).toBe('CE-000');
    expect(v.SIN_REDE).toBe('LINHA DE DISTRIBUIÇÃO DE MÉDIA TENSÃO');
    expect(v.SIN_LEG_REDE).toBe('MT NOVA');
    expect(v.COORD_UC_X).toBe('0123457');
  });

  it('troca as marcas, apaga as dos quadros e não desenha nada; nome <OS>_CAD_SINALIZACAO.dxf', () => {
    const m = modeloMinimo();
    const r = preencherSinalizacao(m, valoresDaSinalizacao(OS, paralelismo(), postes(), dadosVazios(), extra()));
    expect(r.nome).toBe(`${OS}_CAD_SINALIZACAO.dxf`);
    const s = latin1(r.bytes);
    expect(s).not.toContain('{{');
    expect(s).toContain('CE-000');
    expect(s).toContain('PESO: }');
    // as linhas do arquivo são as mesmas: nenhuma entidade nova
    expect(s.split('\r\n')).toHaveLength(latin1(m).split('\r\n').length);
    expect(codigos(r)).not.toContain('DETALHAMENTO_QUADRO');
    // a marca do cabo (só travessia) ausente do modelo não vira aviso
    expect(r.avisos.find((a) => a.codigo === 'DETALHAMENTO_MARCA')?.texto ?? '').not.toContain('COND_PESO');
  });

  it('modelo sem marca: vermelho e o arquivo não muda', () => {
    const m = modeloMinimo({ marcas: false, quadros: [] });
    const r = preencherSinalizacao(m, valoresDaSinalizacao(OS, paralelismo(), postes(), dadosVazios(), extra()));
    expect(codigos(r)).toEqual(['DETALHAMENTO_MODELO']);
    expect(r.bytes).toBe(m);
  });
});
