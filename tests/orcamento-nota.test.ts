import { describe, expect, it } from 'vitest';
import { lerNota, textoDaNota, textoParaCopiar } from '../src/orcamento/nota.ts';

// Notas inventadas.
const nota = (linhas: string[]) => lerNota(linhas.join('\r\n'), 'nota.txt');
const item = (nome: string, qtd: number, codigo: string | null = null, retirada = false) =>
  ({ nome, qtd, codigo, retirada });

describe('lerNota', () => {
  it('lê as três seções', () => {
    const n = nota([
      'ORÇAMENTO: 0059000001', 'OBRA INVENTADA', '',
      'ESTRUTURA:', 'S2C_S - 3', 'SPALÇA50_S - 6 OK', '////////',
      'MATÉRIAL:', '300/9 - 3', '330993 - 90',
      'MÃO DE OBRA:', 'POSTE BT - 3 - 3000020047', 'CABO - 86 - 5000000391',
    ]);
    expect(n.arquivo).toBe('nota.txt');
    expect(n.numero).toBe('0059000001');
    expect(n.cabecalho).toEqual(['ORÇAMENTO: 0059000001', 'OBRA INVENTADA']);
    expect(n.itens.estrutura).toEqual([item('S2C_S', 3), item('SPALÇA50_S', 6)]);
    expect(n.itens.material).toEqual([item('300/9', 3), item('330993', 90)]);
    expect(n.itens.maoDeObra[1]).toEqual(item('CABO', 86, '5000000391'));
    expect(n.itens.maoDeObra[1].codigo).toBe('5000000391');
    expect(n.lida).toBe(true);
  });

  it('RETIRADA dentro da seção', () => {
    const n = nota(['ESTRUTURA:', 'N3 - 1', 'RETIRADA -', 'TR15 - 1', 'MATERIAL:', '600/12 - 2']);
    expect(n.itens.estrutura).toEqual([item('N3', 1), item('TR15', 1, null, true)]);
    expect(n.itens.material).toEqual([item('600/12', 2)]);
  });

  it('formatos de item', () => {
    const n = nota([
      'MATERIAL  ', '330993 = 57 OK', 'POSTE MT - 2 3000020091 OK', '150/10,5 - 2 - 231658',
      'TENSIONAR - 3 - 3000020332', 'CABO NU - 10,5 KO', 'ATER-SP - 1', 'MB1CAA1/0S_S-1  ',
      'SPCXDT  =  2', 'linha solta sem quantidade',
    ]);
    expect(n.itens.material).toEqual([
      item('330993', 57),
      item('POSTE MT', 2, '3000020091'),
      item('150/10,5', 2, '231658'),
      item('TENSIONAR', 3, '3000020332'),
      item('CABO NU', 10.5),
      item('ATER-SP', 1),
      item('MB1CAA1/0S_S', 1),
      item('SPCXDT', 2),
    ]);
  });

  it('nº colado e nota sem cabeçalho', () => {
    expect(nota(['ORÇAMENTO:0059000002']).numero).toBe('0059000002');
    expect(nota(['OS: 0059000003', 'ORÇAMENTO: 0059000004']).numero).toBe('0059000003');
    const n = nota(['ESTRUTURA:', 'N1 - 1']);
    expect(n.numero).toBeNull();
    expect(n.lida).toBe(true);
  });

  it('SERVIÇO e CENTRO DE EDIÇÃO encerram a seção; título só casa na linha inteira', () => {
    const n = nota([
      'ESTRUTURA', 'MATERIAL EXTRA - 1', 'SERVIÇO:', 'N1 - 1', 'MAO DE OBRA', 'CABO - 1',
      'CENTRO DE EDIÇÃO: TESTE', 'N2 - 1',
    ]);
    expect(n.itens.estrutura).toEqual([item('MATERIAL EXTRA', 1)]);
    expect(n.itens.maoDeObra).toEqual([item('CABO', 1)]);
    expect(n.cabecalho).toEqual(['SERVIÇO:', 'N1 - 1', 'CENTRO DE EDIÇÃO: TESTE', 'N2 - 1']);
  });

  it('não é nota', () => {
    const n = nota(['A000000000', 'senha-de-teste']);
    expect(n.lida).toBe(false);
    expect(n.itens.estrutura).toEqual([]);
  });
});

describe('lerNota, ajustes das notas reais', () => {
  it('título com enfeite e plural; linha com número não é título', () => {
    for (const t of ['ESTRUTURAS', '**ESTRUTURA:**', 'ESTRUTURA:,', '- Estrutura -']) {
      expect(nota([t, 'N1 - 1']).itens.estrutura).toEqual([item('N1', 1)]);
    }
    const n = nota(['MATERIAIS', '300/9 - 1', 'MATERIAL 2', 'MÃOS DE OBRA', 'CABO - 1']);
    expect(n.itens.material).toEqual([item('300/9', 1)]);
    expect(n.naoLidas).toEqual(['MATERIAL 2']);
    expect(n.itens.maoDeObra).toEqual([item('CABO', 1)]);
  });

  it('tira o markdown antes de tudo, também do cabeçalho e do número', () => {
    const n = nota(['**ORÇAMENTO:** 0059000005', 'OBRA\\_TESTE', '**ESTRUTURA:**', '**S2B\\_S - 3**']);
    expect(n.numero).toBe('0059000005');
    expect(n.cabecalho).toEqual(['ORÇAMENTO: 0059000005', 'OBRA_TESTE']);
    expect(n.itens.estrutura).toEqual([item('S2B_S', 3)]);
  });

  it('RET=, RET: e RETIRADA= sozinhos ligam a retirada', () => {
    for (const r of ['RET=', 'RET:', 'RETIRADA=', 'RETIRADA = ']) {
      const n = nota(['ESTRUTURA:', r, 'N1 - 1']);
      expect(n.itens.estrutura).toEqual([item('N1', 1, null, true)]);
      expect(n.naoLidas).toEqual([]);
    }
  });

  it('nome, quantidade e OK ou KO sem traço é item; sem OK ou KO não é', () => {
    const n = nota(['ESTRUTURA:', 'S2B 1 OK', 'S1 2,5 KO', 'N1 1']);
    expect(n.itens.estrutura).toEqual([item('S2B', 1), item('S1', 2.5)]);
    expect(n.naoLidas).toEqual(['N1 1']);
  });

  it('SERVIÇOS: não é OS:', () => {
    expect(nota(['SERVIÇOS: 0059000009', 'OS: 0059000006']).numero).toBe('0059000006');
    expect(nota(['SERVIÇOS: 0059000009']).numero).toBeNull();
  });

  it('naoLidas só com linhas de dentro das seções, sem separador, título e RETIRADA', () => {
    const n = nota([
      'linha do cabeçalho', 'ESTRUTURA:', '////', '', 'linha solta', 'RETIRADA:', 'outra solta',
      'MATERIAL:', '330993 - 5', 'SERVIÇO:', 'texto do serviço',
    ]);
    expect(n.naoLidas).toEqual(['linha solta', 'outra solta']);
  });
});

describe('lerNota, revisão final', () => {
  it('título com complemento terminado em ":"; seções repetidas somam', () => {
    const n = nota(['ESTRUTURA MT:', 'N1 - 1', '**ESTRUTURA BT:**', 'S1 - 2', 'MATERIAL BT:', '330993 - 5', 'MÃO DE OBRA MT:', 'CABO - 1']);
    expect(n.itens.estrutura).toEqual([item('N1', 1), item('S1', 2)]);
    expect(n.itens.material).toEqual([item('330993', 5)]);
    expect(n.itens.maoDeObra).toEqual([item('CABO', 1)]);
    expect(n.naoLidas).toEqual([]);
  });

  it('título com complemento que diz RETIRAD abre a seção já com a retirada ligada', () => {
    for (const t of ['MATERIAL RETIRADO:', 'MATERIAL DE RETIRADA:', '**MATERIAL RETIRADAS:**']) {
      const n = nota(['ESTRUTURA RETIRADA:', 'N1 - 1', t, '300/9 - 2', 'MÃO DE OBRA:', 'CABO - 1']);
      expect(n.itens.estrutura).toEqual([item('N1', 1, null, true)]);
      expect(n.itens.material).toEqual([item('300/9', 2, null, true)]);
      expect(n.itens.maoDeObra).toEqual([item('CABO', 1)]);
    }
  });

  it('item depois de SERVIÇO: vai para o cabeçalho e também para naoLidas', () => {
    const n = nota([
      'N9 - 9', 'ESTRUTURA:', 'N1 - 1', 'SERVIÇO: TESTE - 1', 'N2 - 1', 'texto solto',
      'CENTRO DE EDIÇÃO: 2', 'S1 - 2',
    ]);
    expect(n.cabecalho).toEqual(['N9 - 9', 'SERVIÇO: TESTE - 1', 'N2 - 1', 'texto solto', 'CENTRO DE EDIÇÃO: 2', 'S1 - 2']);
    expect(n.naoLidas).toEqual(['N2 - 1', 'S1 - 2']);
  });

  it('linha sem número que começa com RETIRAD liga a retirada', () => {
    for (const r of ['RETIRADAS:', 'RETIRADA DE MATERIAL:', '(RETIRADA)', '- Retirado -']) {
      const n = nota(['ESTRUTURA:', r, 'N1 - 1']);
      expect(n.itens.estrutura).toEqual([item('N1', 1, null, true)]);
      expect(n.naoLidas).toEqual([]);
    }
  });
});

describe('textoDaNota', () => {
  it('uma parte embaixo da outra, com a retirada dentro da parte; lida de novo, dá os mesmos itens', () => {
    const nota = lerNota('ESTRUTURA:\nN3 - 1 OK\nRETIRADA:\nN1 - 2\nMÃO DE OBRA\nCABO - 9,5 3000000000', 'a');
    const texto = textoDaNota(nota.itens);
    expect(texto).toBe('ESTRUTURA:\nN3 - 1\nRETIRADA:\nN1 - 2\n\nMATERIAL:\n\nMÃO DE OBRA:\nCABO - 9,5 - 3000000000');
    expect(lerNota(texto, 'a').itens).toEqual(nota.itens);
  });
});

describe('textoParaCopiar', () => {
  it('normais primeiro, depois os retirados', () => {
    expect(textoParaCopiar([
      item('TR15', 1, null, true), item('N3', 2), item('150/10,5', 10.5, '231658'),
    ])).toBe('N3 - 2\n150/10,5 - 10,5 - 231658\nRETIRADA:\nTR15 - 1');
  });

  it('sem retirados não tem linha RETIRADA', () => {
    expect(textoParaCopiar([item('N3', 1)])).toBe('N3 - 1');
  });
});
