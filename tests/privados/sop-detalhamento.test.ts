// T5 (fase 3): o modelo do detalhamento (Tarefa 0, casos-privados/sop/detalhamento/modelo-detalhamento.dxf) preenchido com a
// obra-travessia: tabelas da prancha e corte AA com os números da prancha enviada. Nada da obra real fica aqui: tudo é lido
// dos arquivos. A saída vai para casos-privados/sop/detalhamento/saida-teste.dxf, para abrir no ZWCAD.
//
// Diferenças conhecidas da prancha enviada (decisões do Italo, F3-5): a ruptura sai 1.693 kgf (a do catálogo) em vez de 235 kgf;
// a tração sai a da conta (mesma flecha do desenho) em vez de 42 kgf; formação e seção vêm do catálogo, não do texto da prancha.
import { beforeAll, describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { PRIVADOS } from './caminhos.ts';
import { carregarObra, MALHA_SOP } from './sop-obras.ts';
import { lerMalha } from '../../src/nucleo/faixa.ts';
import { dadosVazios } from '../../src/nucleo/obra.ts';
import { numBr, ocupacoesSop, postesNaFaixa, rotulosDosPostes, type OcupacaoSop, type PosteSop } from '../../src/nucleo/sop.ts';
import { carimboDoDxf } from '../../src/nucleo/sop-croqui.ts';
import { caboDaOcupacao } from '../../src/nucleo/sop-kml.ts';
import { MARCAS_DETALHAMENTO, preencherDetalhamento, valoresDoDetalhamento } from '../../src/nucleo/sop-detalhamento.ts';
import { corteDaTravessia, type CorteTravessia } from '../../src/nucleo/sop-travessia.ts';
import { problemasContraOModelo } from '../igual-ao-modelo.ts';
import { caboTravessia } from '../../src/regras/cabos-travessia.ts';
import { desenhosDaTravessia } from '../../src/nucleo/sop-travessia-desenho.ts';
import { foraDaCaixa, textosCruzados, textosSobreLinhas } from '../travessia-conflitos.ts';
import type { Aviso } from '../../src/nucleo/tipos.ts';

const OBRA = 'obra-travessia';
const PASTA = join(PRIVADOS, 'sop', OBRA);
const MODELO = join(PRIVADOS, 'sop', 'detalhamento', 'modelo-detalhamento.dxf');
const SAIDA = join(PRIVADOS, 'sop', 'detalhamento', 'saida-teste.dxf');
const pronto = existsSync(MALHA_SOP) && existsSync(join(PASTA, 'prova.json')) && existsSync(MODELO);

const latin1 = (b: Uint8Array): string => { let s = ''; for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode(...b.subarray(i, i + 32768)); return s; };
const utf8 = (s: string): string => new TextDecoder().decode(Uint8Array.from(s, (c) => c.charCodeAt(0)));

describe.skipIf(!pronto)('detalhamento da SOP: modelo preenchido com a obra-travessia (T5 da fase 3)', () => {
  let o: OcupacaoSop, postes: PosteSop[], c: CorteTravessia;
  let valores: Record<string, string> = {};
  let avisos: Aviso[] = [];
  let saida = '';
  let nome = '';
  let ms = 0;
  let problemas: string[] = [];

  beforeAll(() => {
    const malha = lerMalha(new Uint8Array(readFileSync(MALHA_SOP)), 'SOP.kmz');
    const ob = carregarObra(OBRA);
    [o] = ocupacoesSop(ob.rede, malha, ob.correcao, ob.pista);
    const rotulos = rotulosDosPostes(ob.textos, ob.rede.postes);
    postes = postesNaFaixa(ob.rede, o, ob.prova.plataforma, { rotulos }).postes;
    const os = /^(\d+)_/.exec(readdirSync(PASTA).find((n) => /^\d+_CAD\.dxf$/.test(n))!)![1];
    // como no caso (a) da T3: distâncias da prancha enviada (B1 6,11, B2 1,87, LP 6,02) e amarração 9,85 / 8,65
    const dist = postes.map((p) => ({ ...p, distBordo: p.lado === 'esquerdo' ? 6.11 : 1.87 }));
    c = corteDaTravessia({ o, postes: dist, plataforma: 6.02, pavimentada: true, cabo: caboTravessia('AM035T'), amarracao: { P1: 9.85, P2: 8.65 } })!;
    valores = valoresDoDetalhamento(os, o, postes, dadosVazios(), c, {
      data: '01/01/2026', uc: null, cabo: caboDaOcupacao(ob.rede, o), plataforma: ob.prova.plataforma, distOrla: '', rede: ob.rede, carimbo: carimboDoDxf(ob.textos),
    });
    const modelo = new Uint8Array(readFileSync(MODELO));
    const t0 = performance.now();
    const r = preencherDetalhamento(modelo, valores, c, o);
    ms = performance.now() - t0;
    avisos = r.avisos;
    nome = r.nome;
    problemas = problemasContraOModelo(latin1(modelo).split(/\r?\n/), latin1(r.bytes).split(/\r?\n/));
    writeFileSync(SAIDA, r.bytes);
    saida = utf8(latin1(r.bytes));
    console.log(`detalhamento: ${Math.round(ms)} ms; avisos: ${avisos.map((a) => `${a.nivel}:${a.codigo}`).join(', ')}`);
  }, 300_000);

  it('as 46 marcas têm valor e o nome do arquivo leva a OS', () => {
    expect(Object.keys(valores).sort()).toEqual([...MARCAS_DETALHAMENTO].sort());
    expect(nome).toBe(`${valores.OS}_CAD_DETALHAMENTO_TRAVESSIA.dxf`);
  });

  it('saída sem {{, sem aviso de marca faltando nem de quadro faltando, sem vermelho', () => {
    expect(saida).not.toContain('{{');
    const cod = avisos.map((a) => a.codigo);
    expect(cod).not.toContain('DETALHAMENTO_MARCA');
    expect(cod).not.toContain('DETALHAMENTO_QUADRO');
    expect(cod).not.toContain('DETALHAMENTO_MODELO');
    expect(avisos.filter((a) => a.nivel === 'vermelho')).toEqual([]);
  });

  it('tabela do condutor e do vão: AM035T, 0,70kg/m, 1.693kgf (F3-5) e o vão real pelas coordenadas', () => {
    expect(valores.COND_CODIGO).toBe('AM035T');
    expect(valores.COND_PESO).toBe('0,70kg/m');
    expect(valores.COND_RUPTURA).toBe('1.693kgf');
    expect(valores.VAO).toBe(`${numBr(c.L)} metros`);
    expect(c.L).toBeGreaterThan(13.9);
    expect(c.L).toBeLessThan(14.1);
    for (const s of ['AM035T', '0,70kg/m', '1.693kgf', `${numBr(c.L)} metros`, `${c.cat.tracaoKgf}kgf`]) expect(saida, s).toContain(s);
  });

  // a prancha diz A1 = 10,88; com o eixo da pista desenhada (18/12) sai 10,89
  it('corte AA com os números da prancha enviada: A1 = 10,89 m (prancha 10,88) e H = 8,69 m', () => {
    expect(saida).toContain('A1 = 10,89 m');
    expect(saida).toContain('H = 8,69 m');
    expect(saida).toContain('CORTE AA');
  });

  it('a aba de sinalização foi preenchida (a rodovia aparece onde só havia marca)', () => {
    expect(saida).toContain(valores.SIN_REDE);
    expect(saida).toContain(valores.SIN_LEG_REDE);
  });

  it('T5b: corte, perfil e projeção da obra real em quadros do tamanho da prancha, nas duas unidades: nenhum texto cruza texto nem linha', () => {
    const mm = { perfil: [27, 264, 162, 398], projecao: [166, 188, 292, 402], corte: [166, 79, 292, 181] } as const;
    const metro = { perfil: [0, 0, 150, 130], projecao: [200, 0, 330, 210], corte: [400, 0, 560, 130] } as const;
    for (const [unidade, caixas] of [['mm-papel', mm], ['metro-1:1000', metro]] as const) {
      for (const f of ['perfil', 'projecao', 'corte'] as const) {
        const caixa = [...caixas[f]] as [number, number, number, number];
        const es = desenhosDaTravessia(c, o, { [f]: caixa }, unidade).entidades;
        expect(es.length, `${f} ${unidade}`).toBeGreaterThan(10);
        expect(foraDaCaixa(es, caixa), `${f} ${unidade} dentro da caixa`).toEqual([]);
        expect(textosCruzados(es, true), `${f} ${unidade}`).toEqual([]);
        expect(textosSobreLinhas(es, true), `${f} ${unidade}`).toEqual([]);
      }
    }
  });

  it('tirando as marcas trocadas e o que foi acrescentado, a saída é igual ao modelo real, linha a linha', () => {
    expect(problemas.slice(0, 5)).toEqual([]);
  });
});
