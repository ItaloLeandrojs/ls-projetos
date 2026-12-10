import { describe, expect, it } from 'vitest';
import { linhasDaPagina, normalizar } from '../src/nucleo/pdf-texto';
import { lerConteudoNoNode, lerPdfNoNode, pdfComImagem, pdfDeTexto } from './ajuda/pdf-simples';

describe('leitura de PDF', () => {
  it('lê as linhas de uma página, com pouco texto', async () => {
    const r = await lerPdfNoNode(pdfDeTexto([['MEMORIAL DESCRITIVO', 'com cerca de 308 metros']]));
    expect(r.paginas).toEqual(['MEMORIAL DESCRITIVO\ncom cerca de 308 metros']);
    expect(r.temTexto).toBe(false);
  });
  it('com 300 letras, temTexto é verdadeiro', async () => {
    const r = await lerPdfNoNode(pdfDeTexto([Array.from({ length: 6 }, () => 'a'.repeat(50))]));
    expect(r.temTexto).toBe(true);
  });
  it('mantém os acentos', async () => {
    const r = await lerPdfNoNode(pdfDeTexto([['Área de Preservação']]));
    expect(r.paginas[0]).toBe('Área de Preservação');
  });
  it('lê várias páginas', async () => {
    const r = await lerPdfNoNode(pdfDeTexto([['um'], ['dois']]));
    expect(r.paginas).toEqual(['um', 'dois']);
  });
});

describe('normalizar', () => {
  it('desfaz hifenização, espaços repetidos e NBSP', () => {
    expect(normalizar('rede de mé-\ndia tensão  e  BT')).toBe('rede de média tensão e BT');
    expect(normalizar('1.036 metros')).toBe('1.036 metros');
  });
});

describe('linhasDaPagina', () => {
  it('junta itens com y quase igual, em ordem de x', () => {
    const it = (str: string, x: number, y: number) => ({ str, x, y, fimDeLinha: false });
    expect(linhasDaPagina([it('mundo', 80, 701.5), it('olá', 10, 700), it('abaixo', 10, 680)])).toEqual(['olá mundo', 'abaixo']);
  });
});

describe('leitura do conteúdo (texto e foto)', () => {
  it('só uma imagem pequena (2% da página, como um logo): temFoto falso, texto vem junto', async () => {
    const r = await lerConteudoNoNode(pdfComImagem('croqui com logo', true));
    expect(r.temFoto).toBe(false);
    expect(r.texto).toBe('croqui com logo');
  });
  it('imagem grande (32% da página): temFoto verdadeiro', async () => {
    const r = await lerConteudoNoNode(pdfComImagem('croqui com foto', true, 'q 400 0 0 400 50 50 cm /Im1 Do Q'));
    expect(r.temFoto).toBe(true);
  });
  it('imagem pequena dentro de q...Q e depois uma grande: o Q desfaz a matriz da pequena', async () => {
    const r = await lerConteudoNoNode(pdfComImagem('x', true, 'q 20 0 0 20 5 5 cm /Im1 Do Q q 1 0 0 1 0 0 cm 400 0 0 400 50 50 cm /Im1 Do Q'));
    expect(r.temFoto).toBe(true);
  });
  it('matrizes acumuladas: escala 2 sobre 100 pt vira 200 pt (8%): ainda não é foto; escala 3 (18%) é', async () => {
    expect((await lerConteudoNoNode(pdfComImagem('x', true, 'q 2 0 0 2 0 0 cm 100 0 0 100 0 0 cm /Im1 Do Q'))).temFoto).toBe(false);
    expect((await lerConteudoNoNode(pdfComImagem('x', true, 'q 3 0 0 3 0 0 cm 100 0 0 100 0 0 cm /Im1 Do Q'))).temFoto).toBe(true);
  });
  it('PDF só com texto: temFoto falso', async () => {
    const r = await lerConteudoNoNode(pdfComImagem('croqui vazio', false));
    expect(r.temFoto).toBe(false);
    expect(r.texto).toBe('croqui vazio');
  });
});
