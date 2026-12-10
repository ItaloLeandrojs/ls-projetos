// T4 (fase 2): memorial da SOP da obra-paralelismo comparado com o memorial enviado (PDF em casos-privados/sop/<obra>),
// seção por seção, nas frases com número (km, metros, área, distâncias, postes). A frase tem de ter a mesma forma nos
// dois; o número do site é o do próprio caso (km da malha, decisão P9) e fica perto do enviado. A justificativa técnica
// fica de fora (rascunho em amarelo, F2-4). Nada da obra real fica aqui: tudo é lido dos arquivos enviados.
import { beforeAll, describe, expect, it } from 'vitest';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { PRIVADOS } from './caminhos.ts';
import { carregarObra, lerProva, MALHA_SOP } from './sop-obras.ts';
import { lerMalha } from '../../src/nucleo/faixa.ts';
import { distanciaAoEixo, kmTexto, metrosDosDocumentos, numBr, ocupacoesSop, postesNaFaixa, rotulosDosPostes, type OcupacaoSop, type PosteSop } from '../../src/nucleo/sop.ts';
import { caboDaOcupacao } from '../../src/nucleo/sop-kml.ts';
import { montarMemorialSop, nomeDoMemorialSop } from '../../src/nucleo/memorial-sop.ts';
import { gravarDocx, textoDoDocumento, textoDoDocx } from '../../src/nucleo/docx.ts';
import { dadosVazios } from '../../src/nucleo/obra.ts';
import { corteDaTravessia } from '../../src/nucleo/sop-travessia.ts';
import { caboTravessia } from '../../src/regras/cabos-travessia.ts';
import { lerComPdfjs } from '../../src/nucleo/pdf-texto.ts';

const OBRA = 'obra-paralelismo';
const PASTA = join(PRIVADOS, 'sop', OBRA);
const pronto = existsSync(MALHA_SOP) && existsSync(join(PASTA, 'prova.json'));
// texto corrido: um espaço entre as palavras (o PDF quebra as frases em linhas e páginas; a leitura do PDF põe um espaço
// entre o rótulo em negrito e os dois pontos: "ASSUNTO :")
const plano = (s: string): string => s.replace(/\s+/g, ' ').replace(/ :/g, ':').trim();
// página do PDF sem o rodapé (número da página e o site da empresa, no começo do texto da página)
const semRodape = (pag: string): string => pag.split('\n').filter((l) => !/^\d{1,2}$/.test(l.trim()) && !/^www\./.test(l.trim())).join('\n');
const num = (s: string): number => Number(s.replace(/\./g, '').replace(',', '.'));
const km = (s: string): number => Number(s);

describe.skipIf(!pronto)('memorial da SOP: obra-paralelismo como o enviado (T4)', () => {
  let o: OcupacaoSop, postes: PosteSop[], site = '', enviado = '';
  const prova = pronto ? lerProva(OBRA) : null;
  // a forma da frase tem de casar nos dois textos; devolve os grupos [site, enviado]
  const par = (re: RegExp): [RegExpExecArray, RegExpExecArray] => {
    const s = re.exec(site), e = re.exec(enviado);
    expect(e, `o enviado não tem ${re}`).not.toBeNull();
    expect(s, `o site não tem ${re}`).not.toBeNull();
    return [s!, e!];
  };

  // metros: o do próprio caso (o site mede, o enviado foi medido à mão), perto do enviado (prova.json)
  const metrosPerto = (doSite: string, doEnviado: string, metros: number) => {
    expect(doSite).toBe(numBr(metros));
    expect(Math.abs(num(doSite) - num(doEnviado))).toBeLessThanOrEqual(prova!.esperado.metrosEnviado.tol);
  };

  beforeAll(async () => {
    const malha = lerMalha(new Uint8Array(readFileSync(MALHA_SOP)), 'SOP.kmz');
    const ob = carregarObra(OBRA);
    o = ocupacoesSop(ob.rede, malha, ob.correcao, ob.pista)[0];
    postes = postesNaFaixa(ob.rede, o, ob.prova.plataforma, { rotulos: rotulosDosPostes(ob.textos, ob.rede.postes) }).postes;
    const pdf = readdirSync(PASTA).find((n) => /_MEMORIAL_DESCRITIVO_.*\.pdf$/.test(n))!;
    const os = /^(\d+)_/.exec(pdf)![1];
    const d = dadosVazios();
    d.interessado.nome = 'Solicitante Exemplo';
    d.obra = { endereco: 'Endereço Exemplo', municipio: 'Município Exemplo', sed: 'SED', alimentador: 'AL01', csi: 'X0001', dataSob: '', zona: 'RURAL' };
    d.rede = { caboMT: '', caboBT: 'multiplexado 3x35+1x54,6 mm²', postes: [] };
    const doc = montarMemorialSop({
      os, o, postes, dados: d, empresa: { nome: 'Empresa Exemplo', cnpj: '', endereco: '', municipio: '', telefone: '', email: '', logo: null },
      rt: { nome: 'RT Exemplo', registro: '', rnp: '', email: '', assinatura: null }, uc: null, cabo: caboDaOcupacao(ob.rede, o),
      plataforma: ob.prova.plataforma, pavimentada: true, data: new Date(2026, 10, 1), assinar: false, figuras: {}, fotos: [],
    });
    site = plano(textoDoDocumento(doc));
    const lido = await lerComPdfjs(await import('pdfjs-dist/legacy/build/pdf.mjs') as never, new Uint8Array(readFileSync(join(PASTA, pdf))));
    enviado = plano(lido.paginas.map(semRodape).join('\n'));
    // para abrir no Word e comparar com o enviado (pasta fora do git)
    const bytes = gravarDocx(doc);
    expect(textoDoDocx(bytes)).toBe(textoDoDocumento(doc));
    mkdirSync(join(PRIVADOS, 'sop', 'saida'), { recursive: true });
    writeFileSync(join(PRIVADOS, 'sop', 'saida', nomeDoMemorialSop(os, o.tipo)), bytes);
  }, 300_000);

  it('as seções 1 a 8 com os mesmos títulos do enviado', () => {
    const titulos = ['1. DADOS DA OBRA', '2. RESPONSÁVEL PELO PROJETO', '3. OBJETIVO', '4. LOCALIZAÇÃO',
      '5. INFORMAÇÕES SOBRE A SITUAÇÃO PARA TRAVESSIA/INTERVENÇÃO NA FAIXA DE DOMÍNIO', '6. FAIXA DE SEGURANÇA',
      '7. CARACTERÍSTICAS DA OBRA', '7.1 Rede de distribuição a ser implantada', '7.2 Relação de Unidades a Instalar/Retirar',
      '7.3 Relação de Materiais a Instalar/Retirar', '8. FOTOS DA REGIÃO', 'DADOS DO INTERESSADO', 'Interessado: ENEL DISTRIBUIÇÃO CEARÁ',
      'CARACTERÍSTICAS GERAIS DO PARALELISMO:', 'JUSTIFICATIVA TÉCNICA:', 'QUADRO DE DISTRIBUIÇÃO DE REDE COM INDICAÇÃO DA TENSÃO DE DISTRIBUIÇÃO',
      'RELAÇÃO DOS POSTES', 'Figura 3', 'Vias existentes e limites da faixa de domínio'];
    for (const t of titulos) { expect(enviado, t).toContain(t); expect(site, t).toContain(t); }
    // na ordem do enviado (depois do sumário)
    const ordem = (txt: string) => titulos.slice(0, 11).map((t) => txt.lastIndexOf(t));
    expect(ordem(site)).toEqual([...ordem(site)].sort((a, b) => a - b));
  });

  it('capa: rodovia, trecho da malha, km do caso (perto do enviado) e tipo', () => {
    const [s, e] = par(/Interferência na faixa de domínio da (CE-\d+), trecho km ([\d.]+) - ([\d.]+), do KM ([\d.]+) ao KM ([\d.]+) \(paralelismo\), em .+? - CE/);
    expect(s.slice(1, 4)).toEqual(e.slice(1, 4));
    expect([s[4], s[5]]).toEqual([kmTexto(o.kmIni), kmTexto(o.kmFim)]);
    expect(Math.abs(km(s[4]) - km(e[4]))).toBeLessThanOrEqual(prova!.esperado.tolKm + 1e-9);
    expect(Math.abs(km(s[5]) - km(e[5]))).toBeLessThanOrEqual(prova!.esperado.tolKm + 1e-9);
  });

  it('5: assunto, rodovia, trecho e o item do paralelismo', () => {
    let [s, e] = par(/ASSUNTO: Interferência na faixa de domínio da (CE-\d+), no município de/);
    expect(s[1]).toBe(e[1]);
    [s, e] = par(/RODOVIA: (CE-\d+) TRECHO: km ([\d.]+) - ([\d.]+)/);
    expect(s.slice(1)).toEqual(e.slice(1));
    [s, e] = par(/PARALELISMO \(OCUPAÇÃO LONGITUDINAL\): • PARALELISMO 01 do km ([\d.]+) ao km ([\d.]+), lado (direito|esquerdo) da rodovia \(sentido crescente\)/);
    expect([s[1], s[2]]).toEqual([kmTexto(o.kmIni), kmTexto(o.kmFim)]);
    expect(s[3]).toBe(e[3]);
  });

  it('5: o poste do início (km inicial) e o do fim (km final) são os mesmos do enviado', () => {
    const [s, e] = par(/do km ([\d.]+) \(poste (\S+)\) ao km ([\d.]+) \(poste (\S+)\)/);
    // no site: o 1º e o último poste da relação
    expect([s[2], s[4]]).toEqual([postes[0].nome, postes[postes.length - 1].nome]);
    // no enviado: o 1º e o último da relação enviada (prova.json, na ordem da relação) são os postes da frase
    const ordemEnviada = [...enviado.slice(enviado.lastIndexOf('RELAÇÃO DOS POSTES')).matchAll(/(\S+) (?:Existente|A implantar)/g)].map((m) => m[1]);
    expect([e[2], e[4]]).toEqual([ordemEnviada[0], ordemEnviada[ordemEnviada.length - 1]]);
    // e são o mesmo poste: coordenada do 1º e do último do site = a do 1º e do último da relação enviada
    const esp = prova!.esperado.postes;
    const perto = (p: PosteSop, [x, y]: [number, number, string]) => Math.hypot(p.poste.ponto[0] - x, p.poste.ponto[1] - y);
    expect(perto(postes[0], esp[0])).toBeLessThanOrEqual(2);
    expect(perto(postes[postes.length - 1], esp[esp.length - 1])).toBeLessThanOrEqual(2);
    // o 1º e o último são as duas pontas da rede na faixa (um vão só chega neles), o 1º do lado do km menor (o km cresce
    // com s ao longo do eixo). Não é o poste de menor s: o do transformador fica 13 m para fora e meio metro para trás
    const vaosNo = (p: PosteSop) => o.vaos.filter((v) => [v.pts[0], v.pts[v.pts.length - 1]].some((q) => Math.hypot(q[0] - p.poste.ponto[0], q[1] - p.poste.ponto[1]) <= 2)).length;
    expect(postes.map(vaosNo)).toEqual(postes.map((_, i) => (i === 0 || i === postes.length - 1 ? 1 : 2)));
    const sDe = (p: PosteSop) => distanciaAoEixo(o.eixo, p.poste.ponto).s;
    expect(sDe(postes[0])).toBeLessThan(sDe(postes[postes.length - 1]));
  });

  it('5: faixa de domínio no trecho (larguras, total, pavimento e plataforma) iguais', () => {
    const [s, e] = par(/do KM ([\d.]+) ao KM ([\d.]+), é de (\d+)m no lado crescente da via \(lado direito\) e de (\d+)m no lado decrescente da via \(lado esquerdo\) totalizando (\d+)m de um lado a outro da rodovia\. A rodovia é pavimentada, com plataforma de (\d+) metros\./);
    expect(s.slice(3)).toEqual(e.slice(3));
  });

  it('5: características gerais iguais, linha a linha', () => {
    for (const re of [/Tensão nominal (\S+ V)/, /Frequência (60 Hz em CA)/, /Nº de fases (\d)/, /Nº de circuitos (\d)/, /Nº de cabos por fase (\d)/,
      /Cabo condutor (\S+ \(multiplexado [^)]+\))/, /Material das estruturas (Concreto armado)/, /Padrão de estruturas (Urbano)/]) {
      const [s, e] = par(re);
      expect(s[1]).toBe(e[1]);
    }
  });

  it('5: parágrafo do paralelismo com os metros, os km e a menor distância ao bordo', () => {
    const [s, e] = par(/PARALELISMO 01 A interferência se dará por uma ocupação longitudinal \(paralelismo\) na via, de forma aérea, com a instalação de ([\d,]+) metros de rede de baixa tensão no lado direito da rodovia \(sentido crescente\), do km ([\d.]+) \(poste \S+\) ao km ([\d.]+) \(poste \S+\), dentro dos limites da faixa de domínio, com os postes a no mínimo ([\d,]+) metros do bordo da pista\. Este projeto não tem travessia da rodovia\./);
    metrosPerto(s[1], e[1], metrosDosDocumentos(o));
    expect([s[2], s[3]]).toEqual([kmTexto(o.kmIni), kmTexto(o.kmFim)]);
    const min = Math.min(...postes.filter((p) => !p.fora && p.distBordo !== null).map((p) => p.distBordo!));
    expect(s[4]).toBe(numBr(min));
    expect(Math.abs(num(s[4]) - num(e[4]))).toBeLessThanOrEqual(0.05);
  });

  it('6: faixa de segurança: menor afastamento, altura dos postes e a conta da área', () => {
    let [s, e] = par(/na ocupação longitudinal os postes devem ficar a no mínimo 3,00 metros do bordo da plataforma da rodovia, o que foi respeitado em todo o projeto: o menor afastamento é de ([\d,]+) metros, no poste \S+\. Em relação ao terreno natural da faixa de domínio, a altura mínima exigida é de 5 metros; a rede de baixa tensão fica fixada em postes de (\d+) metros, acima dessa altura em todos os vãos\./);
    expect(Math.abs(num(s[1]) - num(e[1]))).toBeLessThanOrEqual(0.05);
    expect(s[2]).toBe(e[2]);
    [s, e] = par(/Para esse projeto temos: ([\d,]+) metros de extensão de rede x (\d+) metros \(largura da faixa de servidão para rede de baixa tensão\), totalizando ([\d,]+) m² de área a ser ocupada dentro dos limites da faixa de domínio\./);
    metrosPerto(s[1], e[1], o.metros);
    expect(s[2]).toBe(e[2]);
    expect(s[3]).toBe(numBr(o.area));
    expect(Math.abs(num(s[3]) - num(e[3]))).toBeLessThanOrEqual(prova!.esperado.metrosEnviado.tol * Number(e[2]));
  });

  it('7.1: metros da rede, postes a implantar e o tipo do poste', () => {
    let [s, e] = par(/O projeto inclui a utilização de ([\d,]+) metros de extensão de rede de baixa tensão em cabo .+?, em paralelismo com a (CE-\d+)\./);
    metrosPerto(s[1], e[1], metrosDosDocumentos(o));
    expect(s[2]).toBe(e[2]);
    [s, e] = par(/o projeto inclui a implantação de (\d+) poste \(\S+\)/);
    expect(s[1]).toBe(e[1]);
    [s, e] = par(/Poste a implantar \(\S+\): (\d+) metros de altura e (\d+) daN de capacidade de carga\./);
    expect(s.slice(1)).toEqual(e.slice(1));
  });

  it('7: quadro de distribuição com a mesma rodovia, coordenadas, extensão, tensão e ocupação', () => {
    // no PDF a célula "BAIXA TENSÃO" quebra a linha e o TENSÃO vem depois de LONGITUDINAL
    const [s, e] = par(/(CE-\d+) \S+ (\d+), (\d+) \S+ (\d+), (\d+) ([\d,]+) m BAIXA (?:TENSÃO )?LONGITUDINAL/);
    expect(s[1]).toBe(e[1]);
    for (const i of [2, 3, 4, 5]) expect(Math.abs(Number(s[i]) - Number(e[i])), `coordenada ${i}`).toBeLessThanOrEqual(1);
    metrosPerto(s[6], e[6], o.metros);
  });

  it('7: relação dos postes com o mesmo lado e coordenada; distância ao bordo perto da enviada', () => {
    const linhas = (t: string) => [...t.slice(t.lastIndexOf('RELAÇÃO DOS POSTES')).matchAll(/(Direito|Esquerdo) (\d{6}), (\d{7}) ([\d,]+) m/g)];
    const s = linhas(site), e = linhas(enviado);
    expect(s).toHaveLength(e.length);
    s.forEach((m, i) => {
      expect(m[1]).toBe(e[i][1]);
      expect(Math.abs(Number(m[2]) - Number(e[i][2]))).toBeLessThanOrEqual(1);
      expect(Math.abs(Number(m[3]) - Number(e[i][3]))).toBeLessThanOrEqual(1);
      expect(m[4]).toBe(numBr(postes[i].distBordo!));
    });
    // as distâncias que a prova confere (o 1º poste é medido de outro jeito no enviado: fica de fora, como na fase 1)
    for (const [i, , tol] of prova!.esperado.distBordo!) expect(Math.abs(num(s[i][4]) - num(e[i][4])), `poste ${i}`).toBeLessThanOrEqual(Math.min(tol, 0.05));
  });

  it('sem o GOM da obra: unidades e materiais para colar', () => {
    expect(site).toContain('7.2 Relação de Unidades a Instalar/Retirar UNIDADE DESCRIÇÃO QTDE. [COLAR DO GOM]');
    expect(site).toContain('7.3 Relação de Materiais a Instalar/Retirar CÓDIGO DESCRIÇÃO QTDE. UND. [COLAR DO GOM]');
  });
});

// T7 da fase 3: memorial da obra-travessia com o corte (caso (a) da T3: B1/LP/B2 da prancha enviada, amarração 9,85 / 8,65)
const prontoTravessia = existsSync(MALHA_SOP) && existsSync(join(PRIVADOS, 'sop', 'obra-travessia', 'prova.json'));
describe.skipIf(!prontoTravessia)('memorial da SOP: obra-travessia com o corte (T7 da fase 3)', () => {
  let site = '';
  beforeAll(() => {
    const malha = lerMalha(new Uint8Array(readFileSync(MALHA_SOP)), 'SOP.kmz');
    const ob = carregarObra('obra-travessia');
    const o = ocupacoesSop(ob.rede, malha, ob.correcao, ob.pista)[0];
    const postes = postesNaFaixa(ob.rede, o, ob.prova.plataforma, { rotulos: rotulosDosPostes(ob.textos, ob.rede.postes) }).postes;
    const comDist = postes.map((p) => ({ ...p, distBordo: p.lado === 'esquerdo' ? 6.11 : 1.87 }));
    const corte = corteDaTravessia({ o, postes: comDist, plataforma: 6.02, pavimentada: true, cabo: caboTravessia('AM035T'), amarracao: { P1: 9.85, P2: 8.65 } })!;
    const d = dadosVazios();
    d.interessado.nome = 'Solicitante Exemplo';
    d.obra = { endereco: 'Endereço Exemplo', municipio: 'Município Exemplo', sed: 'SED', alimentador: 'AL01', csi: 'X0001', dataSob: '', zona: 'RURAL' };
    d.rede = { caboMT: '', caboBT: 'multiplexado 3x35+1x54,6 mm²', postes: [] };
    site = plano(textoDoDocumento(montarMemorialSop({
      os: '0000000001', o, postes: comDist, dados: d, empresa: { nome: 'Empresa Exemplo', cnpj: '', endereco: '', municipio: '', telefone: '', email: '', logo: null },
      rt: { nome: 'RT Exemplo', registro: '', rnp: '', email: '', assinatura: null }, uc: null, cabo: 'AM035T',
      plataforma: 6.02, pavimentada: true, data: new Date(2026, 10, 1), assinar: false, figuras: {}, fotos: [], corte,
    })));
  }, 300_000);

  it('8,69 nas duas frases e sem [PREENCHER] de flecha nem de altura', () => {
    expect(site).toContain('(flecha) ficará de 8,69 metros');
    expect(site).toContain('a menor distância é de 8,69 metros');
    expect(site).not.toContain('[PREENCHER: flecha');
    expect(site).not.toContain('[PREENCHER: menor altura');
  });
  it('tabela do condutor: AM035T, 0,70 kg/m, 1.693 kgf, 14,00 metros e 69 kgf', () => {
    expect(site).toContain('Código AM035T');
    expect(site).toContain('Peso 0,70 kg/m');
    expect(site).toContain('Tração de ruptura 1.693 kgf');
    expect(site).toContain('Vão da travessia 14,00 metros');
    expect(site).toContain('Tração mecânica no vão da travessia 69 kgf');
    expect(site).toContain('O vão entre postes na travessia é de 14,00 metros');
  });
});
