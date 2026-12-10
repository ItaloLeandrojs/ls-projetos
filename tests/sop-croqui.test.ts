import { describe, expect, it } from 'vitest';
import type { Malha } from '../src/nucleo/faixa.ts';
import type { TextoDxf } from '../src/nucleo/dxf.ts';
import { kmlOcupacao } from '../src/nucleo/sop-kml.ts';
import { ocupacoesSop, postesNaFaixa } from '../src/nucleo/sop.ts';
import { dadosVazios } from '../src/nucleo/obra.ts';
import type { Rede } from '../src/nucleo/tipos.ts';
import { carimboDoDxf, MARCAS_CROQUI, nomeDoCroqui, nomeDaFotoDoCroqui, preencherCroqui, valoresDoCroqui } from '../src/nucleo/sop-croqui.ts';
import { CHAVES_SOP, guardadosVazios, guardarSop, lerGuardadosSop, type ArmazemSop } from '../src/tela/guardados-sop.ts';

// tudo inventado
const OS = '0000000000';

/** Modelo mínimo de croqui: TEXT, MTEXT, uma IMAGE com o IMAGEDEF dela e um IMAGEDEF de sobra (obra antiga). */
function modelo(o: { versao?: string; textos?: string[]; mtextos?: string[]; mtextoLongo?: string[]; limites?: [number, number, number, number] } = {}): Uint8Array {
  const v = o.versao ?? 'AC1027';
  const [a, b, c, d] = o.limites ?? [0, 0, 12, 9];
  const ls: string[] = [
    '0', 'SECTION', '2', 'HEADER',
    '9', '$ACADVER', '1', v,
    '9', '$DWGCODEPAGE', '3', 'ANSI_1252',
    '9', '$EXTMIN', '10', '96.5', '20', '74.9', '30', '0.0',
    '9', '$EXTMAX', '10', '516.5', '20', '371.9', '30', '0.0',
    '9', '$LIMMIN', '10', String(a), '20', String(b),
    '9', '$LIMMAX', '10', String(c), '20', String(d),
    '9', '$HANDSEED', '5', 'FFF',
    '0', 'ENDSEC',
    '0', 'SECTION', '2', 'ENTITIES',
  ];
  let h = 0x100;
  for (const t of o.textos ?? ['{{OS}}']) {
    ls.push('0', 'TEXT', '5', (h++).toString(16).toUpperCase(), '330', '1F', '100', 'AcDbEntity', '8', 'coords1', '100', 'AcDbText',
      '10', '461.3', '20', '122.1', '30', '0.0', '40', '1.5', '1', t, '7', 'ROMANS', '100', 'AcDbText');
  }
  for (const t of o.mtextos ?? ['{{DESCRICAO_1}}']) {
    ls.push('0', 'MTEXT', '5', (h++).toString(16).toUpperCase(), '330', '1F', '100', 'AcDbEntity', '8', 'coords1', '100', 'AcDbMText',
      '10', '394.6', '20', '118.8', '30', '0.0', '40', '1.5', '41', '84.6', '71', '1', '72', '5', '1', t, '7', 'ROMANS',
      '1001', 'ACAD', '1000', 'MTEXTBEGIN', '1070', '73', '1000', 'MTEXTEND');
  }
  if (o.mtextoLongo) {
    const pedacos = o.mtextoLongo;
    ls.push('0', 'MTEXT', '5', (h++).toString(16).toUpperCase(), '330', '1F', '100', 'AcDbEntity', '8', '0', '100', 'AcDbMText',
      '10', '1.0', '20', '2.0', '30', '0.0', '40', '1.5', '71', '1');
    for (const p of pedacos.slice(0, -1)) ls.push('3', p);
    ls.push('1', pedacos[pedacos.length - 1], '7', 'ROMANS');
  }
  ls.push(
    '0', 'IMAGE', '5', 'A0', '330', '1F', '100', 'AcDbEntity', '8', 'POSTE', '100', 'AcDbRasterImage', '90', '0',
    '10', '10.0', '20', '10.0', '30', '0.0', '11', '1.0', '21', '0.0', '31', '0.0', '12', '0.0', '22', '1.0', '32', '0.0',
    '13', '100.0', '23', '50.0', '340', 'A1', '70', '7', '280', '0', '281', '50', '282', '50', '283', '0', '360', 'A2',
    '71', '1', '91', '2', '14', '-0.5', '24', '-0.5', '14', '99.5', '24', '49.5', '290', '0',
    '0', 'ENDSEC',
    '0', 'SECTION', '2', 'OBJECTS',
    '0', 'IMAGEDEF', '5', 'B2', '330', 'C', '100', 'AcDbRasterImageDef', '90', '0', '1', 'C:\\outro\\velho.jpg', '10', '640.0', '20', '480.0',
    '11', '0.26', '21', '0.26', '280', '1', '281', '5',
    '0', 'IMAGEDEF', '5', 'A1', '330', 'C', '100', 'AcDbRasterImageDef', '90', '0', '1', 'C:\\x\\2.jpg', '10', '100.0', '20', '50.0',
    '11', '0.26', '21', '0.26', '280', '1', '281', '5',
    '0', 'ENDSEC', '0', 'EOF',
  );
  const s = ls.map((x, i) => (i % 2 === 0 ? x.padStart(3, ' ') : x)).join('\r\n') + '\r\n';
  return new Uint8Array([...s].map((ch) => ch.charCodeAt(0)));
}

const latin1 = (b: Uint8Array): string => { let s = ''; for (const x of b) s += String.fromCharCode(x); return s; };
const linhas = (b: Uint8Array): string[] => latin1(b).split('\r\n');
/** Valor do primeiro par com o código dado depois da linha `depois` (pares alinhados). */
function valor(ls: string[], codigo: string, depois: string, desde = 0): string {
  const i = ls.indexOf(depois, desde);
  for (let k = i + 1; k + 1 < ls.length; k += 2) if (ls[k].trim() === codigo) return ls[k + 1];
  return '';
}
const valoresMinimos = (x: Record<string, string> = {}): Record<string, string> => ({ OS, DESCRICAO_1: 'EXTENSÃO DE REDE SECUNDÁRIA', ...x });

describe('croqui: preencher o modelo guardado', () => {
  it('troca as marcas, aponta a foto <OS>_CROQUI_FOTO.jpg e grava o LIMITS pela extensão da moldura', () => {
    const r = preencherCroqui(modelo(), valoresMinimos(), null);
    expect(r.nome).toBe(`${OS}_CAD_OCUPAÇÃO.dxf`);
    expect(nomeDoCroqui(OS)).toBe(r.nome);
    const s = latin1(r.bytes);
    expect(s).not.toContain('{{');
    const ls = linhas(r.bytes);
    expect(ls).toContain(OS);
    expect(new TextDecoder().decode(r.bytes)).toContain('EXTENSÃO DE REDE SECUNDÁRIA');
    // só o IMAGEDEF da IMAGE (340 = A1) muda; a sobra de obra antiga fica
    expect(ls).toContain(nomeDaFotoDoCroqui(OS));
    expect(nomeDaFotoDoCroqui(OS)).toBe(`${OS}_CROQUI_FOTO.jpg`);
    expect(ls).not.toContain('C:\\x\\2.jpg');
    expect(ls).toContain('C:\\outro\\velho.jpg');
    expect([valor(ls, '10', '$LIMMIN'), valor(ls, '20', '$LIMMIN')]).toEqual(['96.5', '74.9']);
    expect([valor(ls, '10', '$LIMMAX'), valor(ls, '20', '$LIMMAX')]).toEqual(['516.5', '371.9']);
    // sem foto: amarelo dizendo o nome que o DXF espera
    const sem = r.avisos.find((a) => a.codigo === 'CROQUI_SEM_FOTO');
    expect(sem?.nivel).toBe('amarelo');
    expect(sem?.texto).toContain(`${OS}_CROQUI_FOTO.jpg`);
    expect(r.avisos.some((a) => a.nivel === 'vermelho')).toBe(false);
  });

  it('nenhuma outra linha muda (mesmo número de linhas, só os valores trocados)', () => {
    const m = modelo();
    const r = preencherCroqui(m, valoresMinimos(), null);
    const a = linhas(m), b = linhas(r.bytes);
    expect(b).toHaveLength(a.length);
    const mudou = a.map((x, i) => (x === b[i] ? null : x)).filter((x) => x !== null);
    expect(mudou.sort()).toEqual(['0', '0', '12', '9', 'C:\\x\\2.jpg', '{{DESCRICAO_1}}', '{{OS}}'].sort());
  });

  it('LIMITS já marcado no modelo fica como está', () => {
    const m = modelo({ limites: [90, 70, 520, 380] });
    const ls = linhas(preencherCroqui(m, valoresMinimos(), null).bytes);
    expect([valor(ls, '10', '$LIMMIN'), valor(ls, '20', '$LIMMAX')]).toEqual(['90', '380']);
  });

  it('marca do site que falta no modelo: amarelo CROQUI_MARCA com o nome; o resto sai preenchido', () => {
    const r = preencherCroqui(modelo(), valoresMinimos(), null);
    const a = r.avisos.find((x) => x.codigo === 'CROQUI_MARCA');
    expect(a?.nivel).toBe('amarelo');
    expect(a?.texto).toContain('{{TITULO}}');
    expect(a?.texto).not.toContain('{{OS}}');
    expect(latin1(r.bytes)).not.toContain('{{');
  });

  it('marca repetida no modelo: as duas saem preenchidas e o amarelo diz qual (Review Focus 4)', () => {
    const r = preencherCroqui(modelo({ textos: ['{{OS}}', '{{OS}}'] }), valoresMinimos(), null);
    expect(linhas(r.bytes).filter((l) => l === OS)).toHaveLength(2);
    const a = r.avisos.find((x) => x.codigo === 'CROQUI_MARCA_REPETIDA');
    expect(a?.nivel).toBe('amarelo');
    expect(a?.texto).toContain('{{OS}}');
    expect(a?.texto).not.toContain('{{DESCRICAO_1}}');
    expect(r.avisos.some((x) => x.nivel === 'vermelho')).toBe(false);
  });

  it('marca sem repetição não dá o aviso de repetida', () => {
    expect(preencherCroqui(modelo(), valoresMinimos(), null).avisos.map((a) => a.codigo)).not.toContain('CROQUI_MARCA_REPETIDA');
  });

  it('marca que o site não conhece fica no texto, com amarelo (nunca some calada)', () => {
    const r = preencherCroqui(modelo({ textos: ['{{OS}}', '{{XYZ}}'] }), valoresMinimos(), null);
    expect(linhas(r.bytes)).toContain('{{XYZ}}');
    const a = r.avisos.find((x) => x.codigo === 'CROQUI_MARCA_DESCONHECIDA');
    expect(a?.nivel).toBe('amarelo');
    expect(a?.texto).toContain('{{XYZ}}');
  });

  it('{{...}} fora do formato (minúscula, espaço) também fica com amarelo dizendo qual', () => {
    const r = preencherCroqui(modelo({ textos: ['{{OS}}', '{{titulo}}', '{{SUB ALIM}}'] }), valoresMinimos(), null);
    const ls = linhas(r.bytes);
    expect(ls).toContain('{{titulo}}');
    expect(ls).toContain('{{SUB ALIM}}');
    const a = r.avisos.find((x) => x.codigo === 'CROQUI_MARCA_DESCONHECIDA');
    expect(a?.texto).toContain('{{titulo}}');
    expect(a?.texto).toContain('{{SUB ALIM}}');
  });

  it('modelo só com {{...}} fora do formato: amarelo da marca, não o vermelho de modelo sem marca', () => {
    const r = preencherCroqui(modelo({ textos: ['{{os}}'], mtextos: [] }), valoresMinimos(), null);
    expect(r.avisos.map((a) => a.codigo)).toEqual(expect.arrayContaining(['CROQUI_MARCA_DESCONHECIDA', 'CROQUI_MARCA']));
    expect(r.avisos.some((a) => a.nivel === 'vermelho')).toBe(false);
  });

  it('modelo sem marca nenhuma (um croqui de obra): vermelho CROQUI_MODELO', () => {
    const r = preencherCroqui(modelo({ textos: ['OBRA ANTIGA'], mtextos: ['TEXTO ANTIGO'] }), valoresMinimos(), null);
    const a = r.avisos.find((x) => x.codigo === 'CROQUI_MODELO');
    expect(a?.nivel).toBe('vermelho');
    expect(a?.texto).toContain('modelo com marcas');
  });

  it('valor com [PREENCHER] sai amarelo dizendo qual campo', () => {
    const r = preencherCroqui(modelo({ textos: ['{{OS}}', '{{PROJ}}'] }), valoresMinimos({ PROJ: '[PREENCHER]' }), null);
    const a = r.avisos.find((x) => x.codigo === 'CROQUI_PREENCHER');
    expect(a?.nivel).toBe('amarelo');
    expect(a?.texto).toContain('PROJ');
  });

  it('foto de outro tamanho: tamanho no IMAGEDEF e vetores da IMAGE refeitos na caixa antiga, centralizada', () => {
    const r = preencherCroqui(modelo(), valoresMinimos(), { nome: `${OS}_CROQUI_FOTO.jpg`, largura: 200, altura: 50 });
    const ls = linhas(r.bytes);
    // caixa antiga 100 x 50 (pixel = 1); 200 x 50 cabe com 0,5 por pixel: 100 x 25, sobe 12,5 para centralizar
    const img = ls.indexOf('IMAGE');
    expect([valor(ls, '10', 'IMAGE', img), valor(ls, '20', 'IMAGE', img)].map(Number)).toEqual([10, 22.5]);
    expect([valor(ls, '11', 'IMAGE', img), valor(ls, '22', 'IMAGE', img)].map(Number)).toEqual([0.5, 0.5]);
    expect([valor(ls, '13', 'IMAGE', img), valor(ls, '23', 'IMAGE', img)].map(Number)).toEqual([200, 50]);
    // recorte em pixels da foto nova
    const k = ls.indexOf(' 91', img);
    expect(ls.slice(k + 2, k + 10).filter((_, i) => i % 2 === 1).map(Number)).toEqual([-0.5, -0.5, 199.5, 49.5]);
    const def = ls.indexOf(`${OS}_CROQUI_FOTO.jpg`);
    expect([ls[def + 2], ls[def + 4]].map(Number)).toEqual([200, 50]);
    expect(r.avisos.some((a) => a.codigo === 'CROQUI_SEM_FOTO')).toBe(false);
    expect(ls).toHaveLength(linhas(modelo()).length);
  });

  it('texto fora do ASCII: UTF-8 no AC1027, \\U+XXXX no AC1015', () => {
    const v = valoresMinimos({ OS: 'AÇÃO' });
    expect(latin1(preencherCroqui(modelo(), v, null).bytes)).toContain('A\xc3\x87\xc3\x83O');
    expect(linhas(preencherCroqui(modelo({ versao: 'AC1015' }), v, null).bytes)).toContain('A\\U+00C7\\U+00C3O');
  });

  it('MTEXT longo: o valor passa de 250 caracteres e vai em pedaços 3 + 1; marca em pedaços também é achada', () => {
    const longo = 'X'.repeat(300);
    const r = preencherCroqui(modelo({ mtextos: [], mtextoLongo: ['{{DESC', 'RICAO_1}}'] }), valoresMinimos({ DESCRICAO_1: longo }), null);
    const ls = linhas(r.bytes);
    const i = ls.indexOf('X'.repeat(250));
    expect(i).toBeGreaterThan(0);
    expect(ls[i - 1].trim()).toBe('3');
    expect(ls[i + 1].trim()).toBe('1');
    expect(ls[i + 2]).toBe('X'.repeat(50));
    expect(latin1(r.bytes)).not.toContain('{{');
  });

  it('MTEXT: barra e chaves do valor saem escapadas', () => {
    const r = preencherCroqui(modelo(), valoresMinimos({ DESCRICAO_1: 'A\\B {C}' }), null);
    expect(linhas(r.bytes)).toContain('A\\\\B \\{C\\}');
  });

  it('TEXT com espaços antes da marca: os espaços ficam e o valor vem depois, na mesma linha', () => {
    const esp = ' '.repeat(20);
    const m = modelo({ textos: [`${esp}{{OS}}`], mtextos: [] });
    const r = preencherCroqui(m, valoresMinimos(), null);
    const a = linhas(m), b = linhas(r.bytes);
    expect(b).toHaveLength(a.length);
    const i = a.indexOf(`${esp}{{OS}}`);
    expect(i).toBeGreaterThan(0);
    expect(b[i]).toBe(`${esp}${OS}`);
  });

  it('MTEXT com espaços antes da marca: os espaços ficam e o valor vem depois, na mesma linha', () => {
    const esp = ' '.repeat(20);
    const m = modelo({ textos: [], mtextos: [`${esp}{{DESCRICAO_1}}`] });
    const r = preencherCroqui(m, valoresMinimos({ DESCRICAO_1: 'TEXTO FICTICIO' }), null);
    const a = linhas(m), b = linhas(r.bytes);
    expect(b).toHaveLength(a.length);
    const i = a.indexOf(`${esp}{{DESCRICAO_1}}`);
    expect(i).toBeGreaterThan(0);
    expect(b[i]).toBe(`${esp}TEXTO FICTICIO`);
  });
});

// rodovia reta de leste a oeste (UTM 24S), km 10 a 12, como nos testes do KML
const X0 = 400000, Y0 = 9100000;
const malha: Malha = {
  tipo: 'SOP', nome: 'SOP.kml',
  linhas: [
    { nome: 'CE-999', pts: [[X0, Y0], [X0 + 2000, Y0]], trecho: { kmIni: 10, kmFim: 12, situacao: 'SIMPLES', pavimento: 'PAV' } },
  ],
};
const rede: Rede = {
  origem: 'dxf',
  vaos: [{ id: 'v1', pts: [[X0 + 263, Y0 + 8], [X0 + 324, Y0 + 8]], camada: 'BT', tipo: 'BT', situacao: 'novo', motivo: '' }],
  postes: [
    { id: 'p1', ponto: [X0 + 263, Y0 + 8], numero: 'P1', novo: true, coordEscrita: null, etiqueta: null },
    { id: 'p2', ponto: [X0 + 324, Y0 + 8], numero: 'P2', novo: false, coordEscrita: null, etiqueta: null },
  ],
};
const [o] = ocupacoesSop(rede, malha);
const { postes } = postesNaFaixa(rede, o, 7);

describe('croqui: valores', () => {
  const d = dadosVazios();
  d.interessado = { nome: 'Fulana de Tal', endereco: '', bairro: '', cep: '' };
  d.obra = { endereco: 'Sítio Exemplo 10', municipio: 'Cidade Exemplo', sed: 'ABC', alimentador: '01X1', csi: 'transformador XX0001; fonte XX0002; carga XX0003', dataSob: '', zona: 'RURAL' };
  d.finalidade = { tipo: 'ligacao-b', fases: 'mono', texto: '' };
  const cabo = { apartado: 1 as const, codigo: '1', descricao: 'CABO EXEMPLO', quantidade: 61, unidade: 'M' };
  d.gom = { nome: '', os: null, estruturas: [], materiais: [cabo] };
  const extra = { data: '01/12/2026', uc: [X0 + 340, Y0 + 30] as [number, number], cabo: 'AM035T', plataforma: 6, distOrla: '300 km ZONA A.', rede, carimbo: { proj: 'PROJETISTA EXEMPLO', des: 'DESENHISTA EXEMPLO' } };
  const v = valoresDoCroqui(OS, o, postes, d, extra);

  it('dá um valor para cada marca da lista, sem travessão', () => {
    expect(Object.keys(v).sort()).toEqual([...MARCAS_CROQUI].sort());
    expect(MARCAS_CROQUI).toHaveLength(38);
    for (const [k, x] of Object.entries(v)) expect(x, k).not.toContain('—');
  });

  it('título, referência e legenda pelo caso (km da malha, metros da fase 1)', () => {
    expect(v.TITULO).toBe('MAPA DE OCUPAÇÃO - PARALELISMO 01 - CE-999 - KM 10.263 A 10.324');
    expect(v.REFERENCIA).toBe('PARALELISMO DE REDE BT (AM035T) NA CE-999, KM 10.263 A 10.324, LADO ESQUERDO. LIGAÇÃO MONOFÁSICA.');
    expect(v.TAB_RODOVIA).toBe('CE-999');
    expect(v.TAB_LONG).toBe('61,00');
    expect(v.TAB_TRANSV).toBe('0');
    expect(v.LEG_EXT).toBe('EXT. DA REDE BT = 61,00 M');
    expect(v.LEG_REDE).toBe('REDE BT (AM035T)');
    expect(v.LEG_EIXO).toBe('EIXO DA CE-999');
    expect(v.LEG_FAIXA).toBe('FAIXA DE DOMÍNIO DA CE-999 (PISTA SIMPLES)');
    expect(v.LEG_FD).toBe('20 M DE CADA LADO DO EIXO (TOTAL 40 M)');
    expect(v.LEG_PLATAFORMA).toBe('LARGURA DA PLATAFORMA = 6,00 M');
    expect([v.LEG_POSTE_NOVO, v.LEG_NOVO_TXT, v.LEG_POSTE_EXIST]).toEqual(['P1', 'POSTE A IMPLANTAR', 'P2']);
  });

  it('carimbo e quadro pelos dados da obra', () => {
    expect([v.OS, v.DATA, v.PROJ, v.DES]).toEqual([OS, '01/12/2026', 'PROJETISTA EXEMPLO', 'DESENHISTA EXEMPLO']);
    expect([v.SOLICITANTE, v.INTERESSADO, v.ENDERECO, v.LOCALIDADE]).toEqual(['FULANA DE TAL', 'FULANA DE TAL', 'SÍTIO EXEMPLO 10', 'SÍTIO EXEMPLO 10']);
    expect([v.MUNICIPIO, v.BAIRRO, v.RAMO, v.SUB_ALIM]).toEqual(['CIDADE EXEMPLO - CE', 'ZONA RURAL', 'RURAL', 'ABC01X1']);
    expect([v.CSI_ANT, v.CSI_POST]).toEqual(['XX0002', 'XX0003']);
    expect(v.COORD_UC).toBe('(0400340,9100030)');
    expect([v.QT_POSTES, v.CLIENTES, v.QT_TRAFOS, v.POTENCIA]).toEqual(['01', '01', '00', '00']);
    expect([v.EXT_MT, v.EXT_BT]).toEqual(['0m', '61m']);
    expect([v.DESCRICAO_1, v.DESCRICAO_2]).toEqual(['EXTENSÃO DE REDE SECUNDÁRIA PARA ATENDIM.', 'A NOVA UNIDADE CONSUMIDORA DO GRUPO B']);
    expect(v.DIST_ORLA).toBe('300 km ZONA A.');
  });

  it('o que o site não sabe sai [PREENCHER], nunca zero inventado', () => {
    const w = valoresDoCroqui(OS, o, postes, dadosVazios(), { data: '', uc: null, cabo: '', plataforma: null, distOrla: '', rede: null, carimbo: null });
    for (const k of ['PROJ', 'DES', 'SOLICITANTE', 'COORD_UC', 'CSI_ANT', 'CSI_POST', 'QT_TRAFOS', 'POTENCIA', 'EXT_MT', 'EXT_BT', 'DATA', 'DIST_ORLA', 'SUB_ALIM', 'MUNICIPIO', 'DESCRICAO_1']) {
      expect(w[k], k).toContain('[PREENCHER]');
    }
    expect(w.LEG_PLATAFORMA).toBe('LARGURA DA PLATAFORMA = [PREENCHER]');
    expect(w.LEG_REDE).toBe('REDE BT');
  });

  it('transformadores pelo GOM: lido sem nenhum material = [PREENCHER]; com transformador = quantidade e kVA', () => {
    const vazio = { ...d, gom: { nome: '', os: null, estruturas: [], materiais: [] } };
    const w = valoresDoCroqui(OS, o, postes, vazio, extra);
    expect([w.QT_TRAFOS, w.POTENCIA]).toEqual(['[PREENCHER]', '[PREENCHER]']);
    const tr = { ...cabo, descricao: 'TRANSFORMADOR MONOFASICO 15KVA EXEMPLO', quantidade: 1, unidade: 'UN' };
    const comTrafo = { ...d, gom: { nome: '', os: null, estruturas: [], materiais: [cabo, tr] } };
    const x = valoresDoCroqui(OS, o, postes, comTrafo, extra);
    expect([x.QT_TRAFOS, x.POTENCIA]).toEqual(['01', '15KVA']);
  });

  it('sem poste novo na faixa: legenda do poste novo com "-" e SEM POSTE NOVO (nunca POSTE A IMPLANTAR ao lado de "-")', () => {
    const w = valoresDoCroqui(OS, o, postes.filter((p) => p.estado === 'EXISTENTE'), d, extra);
    expect([w.LEG_POSTE_NOVO, w.LEG_NOVO_TXT]).toEqual(['-', 'SEM POSTE NOVO']);
  });
});

describe('croqui: PROJ e DES do carimbo do DXF da obra', () => {
  const t = (linha: string, x: number, y: number): TextoDxf => ({ camada: 'CARIMBO', linhas: [linha], ponto: [x, y], cor: null });
  it('texto à direita de PROJ: e de DESENHO:/DES:', () => {
    const textos = [t('PROJ:', 100, 50), t('FULANO EXEMPLO', 110, 50.1), t('OUTRO LONGE', 300, 50), t('DESENHO:', 100, 43.5), t('BELTRANO EXEMPLO', 115, 43.3)];
    expect(carimboDoDxf(textos)).toEqual({ proj: 'FULANO EXEMPLO', des: 'BELTRANO EXEMPLO' });
    expect(carimboDoDxf([t('PROJ: FULANO EXEMPLO', 0, 0), t('DES:', 0, -6), t('CICLANO EXEMPLO', 8, -6)])).toEqual({ proj: 'FULANO EXEMPLO', des: 'CICLANO EXEMPLO' });
  });
  it('sem carimbo: null', () => {
    expect(carimboDoDxf([t('PROJ:', 0, 0)])).toEqual({ proj: null, des: null });
  });
});

describe('croqui: KML da foto com os rótulos do croqui enviado', () => {
  const kml = kmlOcupacao(OS, o, postes, { cabo: 'AM035T', uc: [X0 + 340, Y0 + 30] });
  it('início e fim do paralelismo com o km, a UC e o cabo na linha', () => {
    expect(kml).toContain('P1 | INÍCIO DO PARALELISMO (KM 10.263) (0400263,9100008)');
    expect(kml).toContain('P2 | FIM DO PARALELISMO (KM 10.324) (0400324,9100008)');
    expect(kml).toContain('UC | SOLICITANTE (0400340,9100030)');
    expect(kml).toContain('REDE BT (AM035T) | 61 m');
  });
});

describe('guardados da SOP: modelo do croqui', () => {
  it('chave sop-croqui, grava e lê de volta', async () => {
    expect(CHAVES_SOP.croqui).toBe('sop-croqui');
    expect(guardadosVazios().croqui).toBeNull();
    const m = new Map<string, unknown>();
    const a: ArmazemSop = { ler: async (k) => m.get(k), gravar: async (k, v) => { m.set(k, v); }, apagar: async (k) => { m.delete(k); } };
    await guardarSop('croqui', { nome: 'MODELO CROQUI SOP.dxf', bytes: modelo() }, a);
    expect([...m.keys()]).toEqual(['sop-croqui']);
    expect((await lerGuardadosSop(a)).croqui?.nome).toBe('MODELO CROQUI SOP.dxf');
    await guardarSop('croqui', null, a);
    expect((await lerGuardadosSop(a)).croqui).toBeNull();
  });
});
