import { describe, expect, it } from 'vitest';
import { lerNota, textoParaCopiar } from '../src/orcamento/nota.ts';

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
