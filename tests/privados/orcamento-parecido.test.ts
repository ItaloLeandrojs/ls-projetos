// Conferência com as notas e os DXFs reais (fora do git). Pula quando a pasta não existe.
import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PRIVADOS } from './caminhos.ts';
import { decodificarTxt } from '../../src/orcamento/biblioteca.ts';
import { fichaDoArquivoDxf } from '../../src/orcamento/ficha-dxf.ts';
import { fichaDaNota } from '../../src/orcamento/ficha.ts';
import { lerNota } from '../../src/orcamento/nota.ts';
import { ordenar } from '../../src/orcamento/ordem.ts';

const NOTAS = join(PRIVADOS, 'orcamentos');
const DXFS = join(PRIVADOS, 'orcamentos-dxf');
const listar = (pasta: string, ext: string): string[] =>
  (existsSync(pasta) ? readdirSync(pasta).filter((n) => n.toLowerCase().endsWith(ext)).sort() : []);
const bytes = (pasta: string, nome: string) => new Uint8Array(readFileSync(join(pasta, nome)));

const textos = listar(NOTAS, '.txt').map((nome) => ({ nome, texto: decodificarTxt(bytes(NOTAS, nome)) }));
const notas = textos.map((t) => lerNota(t.texto, t.nome));
const candidatos = notas.filter((n) => n.lida).map((nota) => ({ nota, ficha: fichaDaNota(nota) }));

// As mensagens usam só posições e contagens: nada da pasta privada vai para a saída.
describe.skipIf(textos.length === 0)('orçamento parecido nas notas reais', () => {
  it('toda nota real é lida', () => {
    const comEstrutura = textos.flatMap((t, i) => (t.texto.includes('ESTRUTURA') ? [i] : []));
    const fora = comEstrutura.filter((i) => !notas[i].lida);
    console.log(`notas lidas: ${comEstrutura.length - fora.length} de ${comEstrutura.length}`);
    expect(comEstrutura.length).toBeGreaterThan(0);
    expect(fora).toEqual([]);
  });

  it('cada nota acha a si mesma', () => {
    const perdidas = candidatos.flatMap((c, i) => {
      const r = ordenar(c.ficha, candidatos);
      const eu = r.find((x) => x.nota === c.nota)!;
      const achou = eu.mesmoTipo && (r[0] === eu || (eu.distancia === 0 && r[0].distancia === 0));
      return achou ? [] : [i];
    });
    console.log(`acham a si mesmas: ${candidatos.length - perdidas.length} de ${candidatos.length}`);
    expect(perdidas).toEqual([]);
  });
});

describe.skipIf(textos.length === 0 || listar(DXFS, '.dxf').length === 0)('orçamento parecido nos DXFs reais', () => {
  it('DXF real acha a própria nota entre as 3 primeiras', () => {
    const posicoes = listar(DXFS, '.dxf').map((nome) => {
      const numero = nome.replace(/\.dxf$/i, '');
      const r = ordenar(fichaDoArquivoDxf(bytes(DXFS, nome)), candidatos);
      const i = r.findIndex((x) => x.nota.numero === numero || x.nota.arquivo === `${numero}.txt`);
      return { posicao: i + 1, mesmoTipo: i >= 0 && r[i].mesmoTipo };
    });
    posicoes.forEach((p, i) => console.log(`DXF ${i + 1}: posição ${p.posicao}, mesmo tipo ${p.mesmoTipo ? 'sim' : 'não'}`));
    expect(posicoes.map((p) => p.posicao >= 1 && p.posicao <= 3 && p.mesmoTipo)).toEqual(posicoes.map(() => true));
  }, 60_000);
});
