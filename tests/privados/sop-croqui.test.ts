// T5 (fase 2): o modelo do croqui (Tarefa 0, casos-privados/sop/croqui/modelo-croqui.dxf) preenchido com a
// obra-paralelismo dá os textos do croqui enviado (croqui-obra-paralelismo.dxf, o mesmo DXF sem as marcas). Os dados que
// o site só repassa (nome, endereço, data, CSI) vêm do próprio croqui enviado; o que o site calcula (título, km,
// referência, legenda, quadro, extensões, postes, PROJ e DES do carimbo do DXF da obra) é comparado com ele. O km é o da
// malha (P9) e os metros são os da fase 1: ficam perto do enviado. Nada da obra real fica aqui: tudo é lido dos arquivos.
import { beforeAll, describe, expect, it } from 'vitest';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { PRIVADOS } from './caminhos.ts';
import { carregarObra, lerProva, MALHA_SOP } from './sop-obras.ts';
import { lerMalha } from '../../src/nucleo/faixa.ts';
import { kmTexto, numBr, ocupacoesSop, postesNaFaixa, rotulosDosPostes, type OcupacaoSop, type PosteSop } from '../../src/nucleo/sop.ts';
import { caboDaOcupacao } from '../../src/nucleo/sop-kml.ts';
import { carimboDoDxf, MARCAS_CROQUI, nomeDaFotoDoCroqui, preencherCroqui, valoresDoCroqui } from '../../src/nucleo/sop-croqui.ts';
import { lerImagem } from '../../src/nucleo/docx.ts';
import { dadosVazios } from '../../src/nucleo/obra.ts';
import type { Aviso, Pt } from '../../src/nucleo/tipos.ts';

const OBRA = 'obra-paralelismo';
const PASTA = join(PRIVADOS, 'sop', OBRA);
const CROQUI = join(PRIVADOS, 'sop', 'croqui');
const SAIDA = join(PRIVADOS, 'sop', 'saida');
const pronto = existsSync(MALHA_SOP) && existsSync(join(PASTA, 'prova.json')) && existsSync(join(CROQUI, 'modelo-croqui.dxf'));

const latin1 = (b: Uint8Array): string => { let s = ''; for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode(...b.subarray(i, i + 32768)); return s; };
const utf8 = (s: string): string => new TextDecoder().decode(Uint8Array.from(s, (c) => c.charCodeAt(0)));
const km = (s: string): number => Number(s);
const num = (s: string): number => Number(s.replace(/\./g, '').replace(',', '.'));

describe.skipIf(!pronto)('croqui da SOP: modelo preenchido com a obra-paralelismo dá o croqui enviado (T5)', () => {
  const prova = pronto ? lerProva(OBRA) : null;
  let o: OcupacaoSop;
  let postes: PosteSop[] = [];
  let enviado: Record<string, string> = {};
  let site: Record<string, string> = {};
  let valores: Record<string, string> = {};
  let avisos: Aviso[] = [];
  let os = '';
  let modelo: string[] = [], saida: string[] = [], original: string[] = [];

  beforeAll(() => {
    const malha = lerMalha(new Uint8Array(readFileSync(MALHA_SOP)), 'SOP.kmz');
    const ob = carregarObra(OBRA);
    o = ocupacoesSop(ob.rede, malha, ob.correcao, ob.pista)[0];
    postes = postesNaFaixa(ob.rede, o, ob.prova.plataforma, { rotulos: rotulosDosPostes(ob.textos, ob.rede.postes) }).postes;
    os = /^(\d+)_/.exec(readdirSync(PASTA).find((n) => /^\d+_CAD\.dxf$/.test(n))!)![1];

    // o croqui enviado e o modelo têm as mesmas linhas: a marca de cada linha do modelo dá o texto enviado da mesma linha
    const bModelo = new Uint8Array(readFileSync(join(CROQUI, 'modelo-croqui.dxf')));
    modelo = latin1(bModelo).split('\r\n');
    original = latin1(new Uint8Array(readFileSync(join(CROQUI, 'croqui-obra-paralelismo.dxf')))).split('\r\n');
    expect(original).toHaveLength(modelo.length);
    for (let i = 0; i < modelo.length; i++) {
      const m = /^\s*\{\{([A-Z0-9_]+)\}\}$/.exec(modelo[i]);
      if (m) enviado[m[1]] = utf8(original[i]).trim();
    }

    // o que o site só repassa: digitado na tela, aqui lido do croqui enviado
    const e = enviado;
    const d = dadosVazios();
    d.interessado = { nome: e.SOLICITANTE, endereco: '', bairro: e.BAIRRO, cep: '' };
    d.obra = {
      endereco: e.ENDERECO, municipio: e.MUNICIPIO, sed: e.SUB_ALIM.slice(0, 3), alimentador: e.SUB_ALIM.slice(3),
      csi: `fonte ${e.CSI_ANT}; carga ${e.CSI_POST}`, dataSob: '', zona: e.RAMO === 'RURAL' ? 'RURAL' : 'URBANA',
    };
    d.finalidade = { tipo: 'ligacao-b', fases: 'mono', texto: '' };
    // GOM lido sem transformador (o croqui enviado diz 00 trafos): um material qualquer a instalar
    d.gom = { nome: '', os: null, estruturas: [], materiais: [{ apartado: 1, codigo: '1', descricao: 'CABO EXEMPLO', quantidade: 1, unidade: 'M' }] };
    const uc = /\((\d+),(\d+)\)/.exec(e.COORD_UC)!;
    valores = valoresDoCroqui(os, o, postes, d, {
      data: e.DATA, uc: [Number(uc[1]), Number(uc[2])] as Pt, cabo: caboDaOcupacao(ob.rede, o), plataforma: ob.prova.plataforma,
      distOrla: e.DIST_ORLA, rede: ob.rede, carimbo: carimboDoDxf(ob.textos),
    });

    // a foto enviada (mesmo tamanho da do modelo), com o nome relativo do zip
    const jpg = readdirSync(PASTA).find((n) => /\.jpg$/i.test(n))!;
    const img = lerImagem(new Uint8Array(readFileSync(join(PASTA, jpg))))!;
    const r = preencherCroqui(bModelo, valores, { nome: nomeDaFotoDoCroqui(os), largura: img.largura, altura: img.altura });
    avisos = r.avisos;
    saida = latin1(r.bytes).split('\r\n');
    for (let i = 0; i < modelo.length; i++) {
      const m = /^\s*\{\{([A-Z0-9_]+)\}\}$/.exec(modelo[i]);
      if (m) site[m[1]] = utf8(saida[i]).trim();
    }
    // para abrir no ZWCAD (pasta fora do git): o DXF e a foto ao lado, com o nome que ele aponta
    mkdirSync(SAIDA, { recursive: true });
    writeFileSync(join(SAIDA, r.nome), r.bytes);
    copyFileSync(join(PASTA, jpg), join(SAIDA, nomeDaFotoDoCroqui(os)));
    writeFileSync(join(SAIDA, `${os}_CROQUI_COMPARACAO.txt`),
      MARCAS_CROQUI.map((k) => `${k}\t${site[k] ?? '(sem marca)'}\t${enviado[k] ?? '(sem marca)'}${site[k] === enviado[k] ? '' : '\t<- diferente'}`).join('\n') + '\n');
  }, 300_000);

  it('o modelo tem as 38 marcas e todas saem preenchidas, sem vermelho', () => {
    expect(Object.keys(enviado).sort()).toEqual([...MARCAS_CROQUI].sort());
    expect(saida.join('\n')).not.toContain('{{');
    expect(avisos.filter((a) => a.nivel === 'vermelho')).toEqual([]);
    expect(avisos.map((a) => a.codigo)).not.toContain('CROQUI_MARCA');
  });

  it('fora as marcas, as linhas são as do modelo (a foto e o LIMITS mudam só no valor)', () => {
    expect(saida).toHaveLength(modelo.length);
    const mudou = modelo.map((x, i) => (x === saida[i] || /^\s*\{\{/.test(x) ? null : i)).filter((i) => i !== null) as number[];
    // caminho da foto, LIMMIN e LIMMAX (2 + 2 valores); a foto enviada tem o mesmo tamanho da do modelo
    expect(mudou.map((i) => saida[i])).toEqual(expect.arrayContaining([nomeDaFotoDoCroqui(os)]));
    expect(mudou).toHaveLength(5);
  });

  it('título com o km da malha, perto do km do enviado', () => {
    const re = /^MAPA DE OCUPAÇÃO - PARALELISMO 01 - (CE-\d+) - KM ([\d.]+) A ([\d.]+)$/;
    const s = re.exec(site.TITULO)!, e = re.exec(enviado.TITULO)!;
    expect(s, site.TITULO).not.toBeNull();
    expect(s[1]).toBe(e[1]);
    expect([s[2], s[3]]).toEqual([kmTexto(o.kmIni), kmTexto(o.kmFim)]);
    expect(Math.abs(km(s[2]) - km(e[2]))).toBeLessThanOrEqual(prova!.esperado.tolKm + 1e-9);
    expect(Math.abs(km(s[3]) - km(e[3]))).toBeLessThanOrEqual(prova!.esperado.tolKm + 1e-9);
  });

  it('referência: a mesma frase, com o km da malha', () => {
    const tiraKm = (x: string) => x.replace(/KM [\d.]+ A [\d.]+/, 'KM # A #');
    expect(tiraKm(site.REFERENCIA)).toBe(tiraKm(enviado.REFERENCIA));
    expect(site.REFERENCIA).toContain(`KM ${kmTexto(o.kmIni)} A ${kmTexto(o.kmFim)}`);
  });

  it('extensão na faixa: metros da fase 1, perto do enviado', () => {
    expect(site.TAB_LONG).toBe(numBr(o.metros));
    expect(Math.abs(num(site.TAB_LONG) - num(enviado.TAB_LONG))).toBeLessThanOrEqual(prova!.esperado.metrosEnviado.tol);
    expect(site.LEG_EXT.replace(/[\d,]+ M$/, '# M')).toBe(enviado.LEG_EXT.replace(/[\d,]+ M$/, '# M'));
    expect(site.LEG_EXT).toContain(`${numBr(o.metros)} M`);
  });

  it('o que o site calcula sai igual ao enviado', () => {
    const iguais = ['PROJ', 'DES', 'QT_POSTES', 'CLIENTES', 'QT_TRAFOS', 'POTENCIA', 'EXT_MT', 'DESCRICAO_1', 'DESCRICAO_2',
      'LEG_NOVO_TXT', 'LEG_REDE', 'LEG_EIXO', 'LEG_FAIXA', 'LEG_FD', 'LEG_PLATAFORMA',
      'TAB_RODOVIA', 'TAB_TRANSV', 'OS', 'RAMO', 'SUB_ALIM', 'CSI_ANT', 'CSI_POST', 'COORD_UC', 'MUNICIPIO', 'BAIRRO'];
    const dif = iguais.filter((k) => site[k] !== enviado[k]).map((k) => `${k}: site "${site[k]}" x enviado "${enviado[k]}"`);
    expect(dif).toEqual([]);
  });

  it('postes da legenda: o mesmo poste da relação enviada (o nome é o automático do site, D6)', () => {
    // prova: postes na ordem da relação enviada e quais são novos; o site dá P1, P2... (diferencas.nomes da prova)
    const esp = prova!.esperado;
    const iNovo = esp.novos!.indexOf(true), iExist = esp.novos!.indexOf(false);
    expect(site.LEG_POSTE_NOVO).toBe(postes[iNovo].nome);
    expect(site.LEG_POSTE_EXIST).toBe(postes[iExist].nome);
    for (const i of [iNovo, iExist]) {
      expect(Math.hypot(postes[i].poste.ponto[0] - esp.postes[i][0], postes[i].poste.ponto[1] - esp.postes[i][1])).toBeLessThanOrEqual(2);
    }
  });

  it('extensão BT da obra: a soma do site, perto da enviada', () => {
    // o enviado soma as etiquetas dos vãos (30 + 30 + 10); a etiqueta do vão marcado na tela não liga ao vão (nota da
    // prova) e ele entra pelo desenho, então o site dá uns 2 m a menos
    expect(Math.abs(Number(site.EXT_BT.replace('m', '')) - Number(enviado.EXT_BT.replace('m', '')))).toBeLessThanOrEqual(3);
  });

  // foto de outro tamanho: a da obra-travessia (sem ela, o teste aparece como pulado)
  const pastaTravessia = join(PRIVADOS, 'sop', 'obra-travessia');
  const jpgTravessia = existsSync(pastaTravessia) ? readdirSync(pastaTravessia).find((n) => /\.jpg$/i.test(n)) : undefined;
  it.skipIf(!jpgTravessia)('foto de outro tamanho (a da obra-travessia): cabe na caixa da foto do modelo, na proporção, centralizada', () => {
    const pasta = pastaTravessia, jpg = jpgTravessia!;
    const img = lerImagem(new Uint8Array(readFileSync(join(pasta, jpg))))!;
    const bModelo = new Uint8Array(readFileSync(join(CROQUI, 'modelo-croqui.dxf')));
    const r = preencherCroqui(bModelo, valores, { nome: nomeDaFotoDoCroqui(os), largura: img.largura, altura: img.altura });
    const ls = latin1(r.bytes).split('\r\n');
    expect(ls).toHaveLength(modelo.length);
    // a IMAGE: inserção (10, 20), u (11, 21), v (12, 22) e tamanho (13, 23)
    const imagem = (l: string[]): Record<number, number> => {
      const k = l.findIndex((x, i) => x === 'IMAGE' && l[i - 1].trim() === '0' && i > l.indexOf('ENTITIES'));
      const r: Record<number, number> = {};
      for (let i = k + 1; l[i].trim() !== '0'; i += 2) { const c = Number(l[i].trim()); if (c >= 10 && c <= 23 && !(c in r)) r[c] = Number(l[i + 1]); }
      return r;
    };
    const a = imagem(modelo), b = imagem(ls);
    expect([b[13], b[23]]).toEqual([img.largura, img.altura]);
    const W = a[11] * a[13], H = a[22] * a[23], w = b[11] * b[13], h = b[22] * b[23];
    expect(w).toBeLessThanOrEqual(W + 1e-6);
    expect(h).toBeLessThanOrEqual(H + 1e-6);
    expect(Math.min(Math.abs(w - W), Math.abs(h - H))).toBeLessThan(1e-6);
    expect(b[11] / b[22]).toBeCloseTo(1, 9); // pixel quadrado: a proporção da foto fica
    expect(b[10] + w / 2).toBeCloseTo(a[10] + W / 2, 6);
    expect(b[20] + h / 2).toBeCloseTo(a[20] + H / 2, 6);
    // para conferir no ZWCAD
    const dir = join(SAIDA, 'croqui-foto-outro-tamanho');
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, r.nome), r.bytes);
    copyFileSync(join(pasta, jpg), join(dir, nomeDaFotoDoCroqui(os)));
  });

  it('o que o site só repassa sai igual', () => {
    for (const k of ['SOLICITANTE', 'INTERESSADO', 'LOCALIDADE', 'ENDERECO', 'DATA', 'DIST_ORLA']) expect(site[k], k).toBe(enviado[k]);
  });

  it('referência: a linha da saída começa com os mesmos espaços da linha do croqui enviado', () => {
    const i = modelo.findIndex((x) => /^\s*\{\{REFERENCIA\}\}$/.test(x));
    expect(i).toBeGreaterThan(0);
    const esp = (l: string): number => l.match(/^ */)![0].length;
    expect(esp(original[i])).toBe(20);
    expect(esp(saida[i])).toBe(esp(original[i]));
  });
});
