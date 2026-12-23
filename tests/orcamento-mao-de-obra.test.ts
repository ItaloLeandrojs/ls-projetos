// Mão de obra A/B, valoração e cidade do carimbo. Códigos e cidades de obra inventados.
import { describe, expect, it } from 'vitest';
import type { DxfGeo } from '../src/nucleo/dxf.ts';
import { cidadeDoCarimbo } from '../src/orcamento/carimbo.ts';
import { lerTabelaAB, letraDaCidade, textoComLetra } from '../src/orcamento/mao-de-obra.ts';
import { lerNota } from '../src/orcamento/nota.ts';

const TABELA = 'TABELA MÃO DE OBRA A/B\nserviço;código A;código B;descrição\nXX1;1111111111;2222222222;Poste\nXX2;;3333333333;Sem A\n';

describe('letra da cidade', () => {
  it.each(['Crato', 'JUAZEIRO', 'Juazeiro do Norte - CE', 'BARBALHA/CE', ' barbalha '])('%s é A', (c) => expect(letraDaCidade(c)).toBe('A'));
  it.each(['MISSÃO VELHA', 'Mauriti-CE', 'Jardim'])('%s é B', (c) => expect(letraDaCidade(c)).toBe('B'));
  it.each([null, undefined, '', ' - '])('sem cidade (%s) não chuta', (c) => expect(letraDaCidade(c)).toBeNull());
});

describe('tabela A/B', () => {
  it('troca só na mão de obra, nos dois sentidos, guarda o que foi alterado e diz o que não tem par', () => {
    const t = lerTabelaAB(TABELA)!;
    const b = 'ESTRUTURA:\nN3 - 1\n\nMATERIAL:\n2222222222 - 5\n\nMÃO DE OBRA:\nPOSTE - 7 - 2222222222\nmeu recado\nX - 1 - 3333333333';
    const a = textoComLetra(b, 'A', t);
    expect(a.texto).toBe(b.replace('7 - 2222222222', '7 - 1111111111'));
    expect(a.semPar).toEqual(['X - 1 - 3333333333']);
    expect(textoComLetra(a.texto, 'B', t).texto).toBe(b);
  });
  it('nota comum não é tabela', () => expect(lerTabelaAB('ORÇAMENTO: 0000000001\nESTRUTURA\nN1 - 1')).toBeNull());
});

describe('valoração e cidade na nota', () => {
  it('lê as duas linhas e não confunde com o orçamento', () => {
    const n = lerNota('VALORAÇÃO: 0009999999\r\nCIDADE: MISSÃO VELHA\r\nORÇAMENTO: 0000000001\r\n0008888888\r\nESTRUTURA\r\nN1 - 1', 'a.txt');
    expect(n).toMatchObject({ valoracao: '0009999999', cidade: 'MISSÃO VELHA', numero: '0000000001', lida: true, naoLidas: [] });
  });
  it('nota antiga fica sem', () => expect(lerNota('ORÇAMENTO: 0000000001\nESTRUTURA\nN1 - 1', 'a')).toMatchObject({ valoracao: null, cidade: null }));
});

describe('cidade do carimbo', () => {
  const t = (x: number, y: number, s: string) => ({ camada: 'C', linhas: [s], ponto: [x, y] as [number, number], cor: null });
  const geo = (...textos: ReturnType<typeof t>[]) => ({ textos }) as unknown as DxfGeo;
  it('pega o texto à direita, não o rótulo vizinho nem o de outra linha', () =>
    expect(cidadeDoCarimbo(geo(t(0, 0, 'MUNICÍPIO:'), t(0, 3.5, 'INTERESSADO:'), t(12, 3.4, 'FULANO'), t(12, -0.2, 'JARDIM'), t(40, 0, 'DATA:')))).toBe('JARDIM'));
  it('campo vazio ou cidades diferentes: null', () => {
    expect(cidadeDoCarimbo(geo(t(0, 0, 'MUNICÍPIO:')))).toBeNull();
    expect(cidadeDoCarimbo(geo(t(0, 0, 'MUNICÍPIO:'), t(12, 0, 'CRATO'), t(500, 0, 'MUNICÍPIO:'), t(512, 0, 'JATI')))).toBeNull();
  });
});
