import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import type { Malha } from '../src/nucleo/faixa.ts';
import type { LinhaDxf } from '../src/nucleo/dxf.ts';
import { lerDxfGeometria } from '../src/nucleo/dxf.ts';
import { acrescentarAoDxf, lerPares, type EntidadeNova } from '../src/nucleo/dxf-acrescentar.ts';
import { distanciaAoEixo, linhasDaPista, ocupacoesSop, postesNaFaixa, type OcupacaoSop, type PosteSop } from '../src/nucleo/sop.ts';
import { cadGeralSop, entidadesCadGeral } from '../src/nucleo/sop-cad.ts';
import { limitesDaEntidade } from '../src/nucleo/sop-travessia-desenho.ts';
import { corteDaTravessia } from '../src/nucleo/sop-travessia.ts';
import { caboTravessia } from '../src/regras/cabos-travessia.ts';
import type { Pt, Rede, Vao } from '../src/nucleo/tipos.ts';

// tudo inventado: rodovia reta no eixo X, de x=0 a x=2000, km 10 a 12 (o trecho seguinte confirma o sentido do km)
const vao = (id: string, pts: Pt[]): Vao => ({ id, pts, camada: 'BT', tipo: 'BT', situacao: 'novo', motivo: '' });
const poste = (id: string, ponto: Pt, novo = true): Rede['postes'][number] => ({ id, ponto, numero: null, novo, coordEscrita: null, etiqueta: null });
const malha: Malha = {
  tipo: 'SOP', nome: 'SOP.kml',
  linhas: [
    { nome: 'CE-999', pts: [[0, 0], [2000, 0]], trecho: { kmIni: 10, kmFim: 12, situacao: 'SIMPLES', pavimento: 'PAV' } },
    { nome: 'CE-999', pts: [[2000, 0], [3000, 0]], trecho: { kmIni: 12, kmFim: 13, situacao: 'SIMPLES', pavimento: 'PAV' } },
  ],
};
// rede com vãos seguidos ligando os postes na ordem dada
const redeDe = (pos: Pt[]): Rede => ({
  origem: 'dxf', vaos: pos.slice(1).map((q, i) => vao(`v${i + 1}`, [pos[i], q])), postes: pos.map((p, i) => poste(`p${i}`, p, i !== 1)),
});
const caso = (r: Rede, plataforma: number | null, pista: Pt[][] | null = null): { o: OcupacaoSop; postes: PosteSop[] } => {
  const [o] = ocupacoesSop(r, malha, {}, pista);
  return { o, postes: postesNaFaixa(r, o, plataforma).postes };
};
// paralelismo de 67,49 m a 8 m do eixo (lado esquerdo), 3 postes; km 10.263 a 10.33049
const PARALELA = redeDe([[263, 8], [300, 8], [330.49, 8]]);
// travessia: um poste de cada lado da pista
const TRAVESSIA: Rede = { origem: 'dxf', vaos: [vao('v1', [[497, -10], [503, 10]])], postes: [poste('dir', [497, -10]), poste('esq', [503, 10])] };
// bordos da pista desenhada 4,5 m acima do eixo da malha (y = 1,5 e y = 7,5, eixo do CAD em y = 4,5)
const lin = (pts: Pt[]): LinhaDxf => ({ camada: 'Rodoviária', cor: null, pts });
const PISTA = linhasDaPista({ versao: 'AC1027', linhas: [lin([[100, 1.5], [600, 1.5]]), lin([[100, 7.5], [600, 7.5]])], blocos: [], textos: [], cotas: [] });

type Linha = Extract<EntidadeNova, { t: 'linha' }>;
type Texto = Extract<EntidadeNova, { t: 'texto' }>;
const linhas = (es: EntidadeNova[], camada: string): Linha[] => es.filter((e): e is Linha => e.t === 'linha' && e.camada === camada);
const textos = (es: EntidadeNova[]): string[] => es.flatMap((e) => (e.t === 'texto' ? [e.texto] : e.t === 'mtexto' ? e.linhas : []));
const perto = (a: Pt, b: Pt, tol = 1e-6): boolean => Math.hypot(a[0] - b[0], a[1] - b[1]) <= tol;
// linha principal da cota de um poste: a linha de COTA_FAIXA que começa na borda do símbolo dele (1,5 m do centro, na
// direção da cota) ou, com o poste quase no bordo, no centro
const FOLGA_POSTE = 1.5;
const cotaDo = (es: EntidadeNova[], p: Pt): Linha | undefined => linhas(es, 'COTA_FAIXA').find((l) => {
  if (l.pts.length !== 2) return false;
  if (perto(l.pts[0], p)) return true;
  const [a, b] = l.pts, d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (d === 0) return false;
  const volta: Pt = [a[0] - ((b[0] - a[0]) / d) * FOLGA_POSTE, a[1] - ((b[1] - a[1]) / d) * FOLGA_POSTE];
  return perto(volta, p);
});
const numBr = (n: number) => n.toFixed(2).replace('.', ',');

describe('entidadesCadGeral', () => {
  it('camadas novas: FAIXA_DOMINIO magenta tracejada, COTA_FAIXA e SOP_TEXTOS vermelhas', () => {
    const { o, postes } = caso(PARALELA, 6);
    expect(entidadesCadGeral(o, postes, 6).camadas).toEqual([
      { nome: 'FAIXA_DOMINIO', cor: 6, tracejada: true }, { nome: 'COTA_FAIXA', cor: 1 }, { nome: 'SOP_TEXTOS', cor: 1 },
    ]);
  });

  it('dois limites em FAIXA_DOMINIO a 20 m do eixo, pelo trecho do eixo perto da rede', () => {
    const { o, postes } = caso(PARALELA, 6);
    const ls = linhas(entidadesCadGeral(o, postes, 6).entidades, 'FAIXA_DOMINIO');
    expect(ls).toHaveLength(2);
    expect(ls[0].pts.every(([, y]) => Math.abs(y - 20) < 1e-6)).toBe(true);
    expect(ls[1].pts.every(([, y]) => Math.abs(y + 20) < 1e-6)).toBe(true);
    // o mesmo trecho do eixo da ocupação
    expect(ls[0].pts[0][0]).toBeCloseTo(o.eixo[0][0], 6);
    expect(ls[0].pts[ls[0].pts.length - 1][0]).toBeCloseTo(o.eixo[o.eixo.length - 1][0], 6);
  });

  it('uma cota por poste, da borda do símbolo dele ao bordo do lado dele, com o texto igual ao distBordo (medido do centro)', () => {
    const { o, postes } = caso(PARALELA, 6);
    const es = entidadesCadGeral(o, postes, 6).entidades;
    for (const p of postes) {
      const c = cotaDo(es, p.poste.ponto)!;
      expect(c).toBeDefined();
      expect(perto(c.pts[0], p.poste.ponto)).toBe(false); // não sai do centro: o traço cortaria o símbolo do poste
      expect(c.pts[1][0]).toBeCloseTo(p.poste.ponto[0], 6);
      expect(c.pts[1][1]).toBeCloseTo(3, 6); // bordo de cima: eixo + 6/2
      expect(Math.hypot(c.pts[1][0] - c.pts[0][0], c.pts[1][1] - c.pts[0][1])).toBeCloseTo(p.distBordo! - FOLGA_POSTE, 6);
    }
    expect(postes.map((p) => p.distBordo)).toEqual([5, 5, 5]);
    expect(textos(es).filter((t) => t === '5,00m')).toHaveLength(3);
  });

  it('cota do poste com traço só na ponta do bordo, perpendicular à linha da cota (nada em cima do símbolo do poste)', () => {
    const { o, postes } = caso(PARALELA, 6);
    const es = entidadesCadGeral(o, postes, 6).entidades;
    const c = cotaDo(es, postes[0].poste.ponto)!;
    const tracoEm = (ponta: Pt) => linhas(es, 'COTA_FAIXA').find((l) => l !== c && perto([(l.pts[0][0] + l.pts[1][0]) / 2, (l.pts[0][1] + l.pts[1][1]) / 2], ponta));
    const traco = tracoEm(c.pts[1]);
    expect(traco).toBeDefined();
    expect(Math.abs(traco!.pts[0][1] - traco!.pts[1][1])).toBeLessThan(1e-9); // a cota é vertical, o traço horizontal
    expect(tracoEm(c.pts[0])).toBeUndefined();
    // nenhuma linha de cota chega a menos de 1,4 m do centro do poste (meia diagonal do bloco de 2,50 x 1,25 m)
    const dPonto = (q: Pt, a: Pt, b: Pt): number => {
      const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
      return Math.hypot(q[0] - a[0] - t * dx, q[1] - a[1] - t * dy);
    };
    for (const p of postes) for (const l of linhas(es, 'COTA_FAIXA')) expect(dPonto(p.poste.ponto, l.pts[0], l.pts[l.pts.length - 1])).toBeGreaterThan(1.4);
  });

  it('travessia: a cota de cada poste vai ao bordo do lado dele, nunca ao do outro lado da pista', () => {
    const { o, postes } = caso(TRAVESSIA, 6);
    expect(o.tipo).toBe('travessia');
    const es = entidadesCadGeral(o, postes, 6).entidades;
    const esq = postes.find((p) => p.lado === 'esquerdo')!, dir = postes.find((p) => p.lado === 'direito')!;
    expect(cotaDo(es, esq.poste.ponto)!.pts[1][1]).toBeCloseTo(3, 6);
    expect(cotaDo(es, dir.poste.ponto)!.pts[1][1]).toBeCloseTo(-3, 6);
    expect(textos(es).filter((t) => t === `${numBr(esq.distBordo!)}m`)).toHaveLength(2); // 7,00 dos dois lados
  });

  it('travessia com a pista do CAD: cota ao bordo desenhado do lado do poste, como o distBordo', () => {
    const t: Rede = { origem: 'dxf', vaos: [vao('v1', [[495, -10], [500, 16]])], postes: [poste('dir', [495, -10]), poste('esq', [500, 16])] };
    const { o, postes } = caso(t, null, PISTA);
    expect([o.tipo, o.medida]).toEqual(['travessia', 'pista do CAD']);
    const es = entidadesCadGeral(o, postes, null).entidades;
    const esq = postes.find((p) => p.poste.id === 'esq')!, dir = postes.find((p) => p.poste.id === 'dir')!;
    expect(cotaDo(es, esq.poste.ponto)!.pts[1][1]).toBeCloseTo(7.5, 6);
    expect(cotaDo(es, dir.poste.ponto)!.pts[1][1]).toBeCloseTo(1.5, 6);
    expect([esq.distBordo, dir.distBordo]).toEqual([8.5, 11.5]);
    expect(textos(es)).toContain('8,50m');
    expect(textos(es)).toContain('11,50m');
  });

  it('com a pista do CAD, os limites são o eixo do CAD deslocado pela largura de cada lado', () => {
    const { o, postes } = caso(redeDe([[263, 12], [300, 12], [330.49, 12]]), null, PISTA);
    expect(o.medida).toBe('pista do CAD');
    const ls = linhas(entidadesCadGeral(o, postes, null).entidades, 'FAIXA_DOMINIO');
    expect(ls).toHaveLength(2);
    expect(ls[0].pts.every(([, y]) => Math.abs(y - 24.5) < 1e-6)).toBe(true);
    expect(ls[1].pts.every(([, y]) => Math.abs(y + 15.5) < 1e-6)).toBe(true);
    // só o trecho do eixo da ocupação (o eixo do CAD vai além, até a ponta dos bordos + 100 m)
    expect(Math.min(...ls[0].pts.map(([x]) => x))).toBeCloseTo(o.eixo[0][0], 6);
    expect(Math.max(...ls[0].pts.map(([x]) => x))).toBeCloseTo(o.eixo[o.eixo.length - 1][0], 6);
  });

  it('eixo do CAD com os pontos fora de ordem (vai e volta, como quando a malha não é paralela à pista): limites sem pico', () => {
    const { o, postes } = caso(redeDe([[263, 12], [300, 12], [330.49, 12]]), null, PISTA);
    const vaiEVolta: Pt[] = [[0, 4.5], [250, 4.5], [200, 4.5], [400, 4.5], [300, 4.5], [350, 4.5], [700, 4.5]];
    const o2: OcupacaoSop = { ...o, pista: { ...o.pista!, eixo: vaiEVolta } };
    const ls = linhas(entidadesCadGeral(o2, postes, null).entidades, 'FAIXA_DOMINIO');
    expect(ls).toHaveLength(2);
    for (const [l, y] of [[ls[0], 24.5], [ls[1], -15.5]] as const) {
      expect(l.pts.every((p) => Math.abs(p[1] - y) < 1e-6)).toBe(true);
      expect(l.pts.every((p, i) => i === 0 || p[0] > l.pts[i - 1][0])).toBe(true); // sempre para a frente
    }
  });

  it('pista do CAD torta em relação à malha: limites paralelos ao meio dos bordos, a 20 m dele', () => {
    const torta = linhasDaPista({
      versao: 'AC1027', blocos: [], textos: [], cotas: [],
      linhas: [lin([[100, -3], [350, 0]]), lin([[350, 0], [600, 3]]), lin([[100, 3], [350, 6]]), lin([[350, 6], [600, 9]])],
    });
    const { o, postes } = caso(redeDe([[300, 12], [400, 12]]), null, torta);
    expect(o.medida).toBe('pista do CAD');
    const ls = linhas(entidadesCadGeral(o, postes, null).entidades, 'FAIXA_DOMINIO');
    // meio dos bordos: y = (x - 100) * 3/250; distância com sinal de cada vértice à reta do meio
    const k = 3 / 250, c = Math.hypot(1, k);
    const dist = ([x, y]: Pt) => (y - (x - 100) * k) / c;
    for (const [l, d] of [[ls[0], 20], [ls[1], -20]] as const) {
      expect(l.pts.length).toBe(2); // uma reta só, sem pico
      for (const p of l.pts) expect(dist(p)).toBeCloseTo(d, 6);
    }
  });

  it('sem plataforma e sem pista do CAD: nenhuma cota de poste (só as duas do eixo ao limite)', () => {
    const { o, postes } = caso(PARALELA, null);
    const es = entidadesCadGeral(o, postes, null).entidades;
    for (const p of postes) expect(cotaDo(es, p.poste.ponto)).toBeUndefined();
    expect(textos(es).filter((t) => t.endsWith('m') && /^\d/.test(t))).toEqual(['20,00m', '20,00m']);
  });

  it('duas cotas do eixo ao limite (20,00m), num ponto do eixo longe dos postes', () => {
    const { o, postes } = caso(PARALELA, 6);
    const es = entidadesCadGeral(o, postes, 6).entidades;
    expect(textos(es).filter((t) => t === '20,00m')).toHaveLength(2);
    const cotas = linhas(es, 'COTA_FAIXA').filter((l) => Math.abs(Math.hypot(l.pts[1][0] - l.pts[0][0], l.pts[1][1] - l.pts[0][1]) - 20) < 1e-6);
    expect(cotas).toHaveLength(2);
    for (const c of cotas) {
      expect(c.pts[0][1]).toBeCloseTo(0, 6); // sai do eixo
      for (const p of postes) expect(Math.abs(c.pts[0][0] - p.poste.ponto[0])).toBeGreaterThan(10);
    }
  });

  it('textos do eixo e dos dois limites, deitados no sentido do eixo', () => {
    const { o, postes } = caso(PARALELA, 6);
    const es = entidadesCadGeral(o, postes, 6).entidades;
    const t = es.filter((e): e is Texto => e.t === 'texto');
    expect(t.filter((e) => e.texto === 'EIXO DA RODOVIA')).toHaveLength(1);
    const lim = t.filter((e) => e.texto === 'LIMITE DA FAIXA DE DOMÍNIO');
    expect(lim).toHaveLength(2);
    for (const e of [...lim, ...t.filter((x) => x.texto === 'EIXO DA RODOVIA')]) expect(e.rotacao ?? 0).toBeCloseTo(0, 6);
    expect(t.every((e) => e.altura === 1.5)).toBe(true);
  });

  it('paralelismo: caixas de km do início e do fim, com o trecho da malha', () => {
    const { o, postes } = caso(PARALELA, 6);
    const ts = textos(entidadesCadGeral(o, postes, 6).entidades);
    expect(ts.filter((t) => t === 'CE-999 10.000 - 12.000')).toHaveLength(2);
    expect(ts).toContain('INÍCIO DO PARALELISMO:');
    expect(ts).toContain('KM 10.263');
    expect(ts).toContain('FIM DO PARALELISMO:');
    expect(ts).toContain('KM 10.330');
    expect(ts).not.toContain('TRAVESSIA 01');
  });

  it('travessia: caixa TRAVESSIA 01 com o km do cruzamento, sem INÍCIO nem FIM', () => {
    const { o, postes } = caso(TRAVESSIA, 6);
    const ts = textos(entidadesCadGeral(o, postes, 6).entidades);
    expect(ts).toContain('TRAVESSIA 01');
    expect(ts).toContain('KM 10.500'); // a rede cruza o eixo em x = 500
    expect(ts.some((t) => t.startsWith('INÍCIO'))).toBe(false);
    expect(ts.some((t) => t.startsWith('FIM'))).toBe(false);
  });

  it('caixas de km com retângulo vermelho fechado em volta', () => {
    const { o, postes } = caso(PARALELA, 6);
    const es = entidadesCadGeral(o, postes, 6).entidades;
    expect(linhas(es, 'SOP_TEXTOS').filter((l) => l.fechada && l.pts.length === 4).length).toBeGreaterThanOrEqual(2);
  });

  it('OBS da área com os metros e a área da ocupação', () => {
    const { o, postes } = caso(PARALELA, 6);
    const ts = textos(entidadesCadGeral(o, postes, 6).entidades);
    expect(ts).toContain('OBS: ÁREA DE OCUPAÇÃO DA FAIXA DE DOMÍNIO = EXTENSÃO DA REDE x LARGURA DA FAIXA DE SERVIDÃO DA REDE BT (3 M).');
    expect(ts).toContain('A PARALELISMO = 67,49 x 3 = 202,47 M²');
  });

  it('relação dos postes: título, cabeçalho, uma linha por poste e a distância mínima', () => {
    const { o, postes } = caso(PARALELA, 6);
    const ts = textos(entidadesCadGeral(o, postes, 6).entidades);
    expect(ts).toContain('RELAÇÃO DOS POSTES');
    for (const h of ['POSTE', 'SITUAÇÃO', 'DIST. AO BORDO DA PISTA']) expect(ts.filter((t) => t === h)).toHaveLength(1);
    for (const p of postes) {
      expect(ts.filter((t) => t === p.nome)).toHaveLength(1);
      expect(ts).toContain(p.situacao);
    }
    expect(ts.filter((t) => t === '5,00 m')).toHaveLength(3);
    expect(ts).toContain('*DISTÂNCIA MÍNIMA DE 3,00 METROS DO POSTE PARA O BORDO DA PISTA (NT 01.1 SOP)');
  });

  it('sem distância ao bordo, a célula sai [PREENCHER]', () => {
    const { o, postes } = caso(PARALELA, null);
    expect(textos(entidadesCadGeral(o, postes, null).entidades).filter((t) => t === '[PREENCHER]')).toHaveLength(3);
  });

  it('caixas, OBS e relação do lado de fora da faixa, do lado oposto ao da rede', () => {
    const { o, postes } = caso(PARALELA, 6); // rede do lado esquerdo (y > 0)
    const es = entidadesCadGeral(o, postes, 6).entidades;
    const fora = es.filter((e) => e.camada === 'SOP_TEXTOS');
    expect(fora.length).toBeGreaterThan(0);
    for (const e of fora) {
      const pts = e.t === 'linha' ? e.pts : [e.ponto];
      // as linhas de chamada das caixas vão até o poste; o resto fica abaixo do limite de baixo (y < -20)
      if (e.t === 'linha' && !e.fechada && pts.length === 2) continue;
      for (const [, y] of pts) expect(y).toBeLessThan(-20);
    }
  });
});

// F3-3: o corte AA da travessia dentro do CAD geral, numa moldura do lado de fora da faixa
// hashes (sha256, 16 primeiros) da saída sem o corte (refeitos em 18/12: a cota do poste sai da borda do símbolo), para provar que o corte não muda o resto
const HASH_PARALELISMO = '2c870e4bf300deb0', HASH_TRANSVERSAL = '5bc766a64470d9ef', HASH_TRAVESSIA = '8d96fd2841fbb628';
describe('entidadesCadGeral: corte AA da travessia', () => {
  const sha = (x: unknown): string => createHash('sha256').update(JSON.stringify(x)).digest('hex').slice(0, 16);
  const corteDe = (t: { o: OcupacaoSop; postes: PosteSop[] }) =>
    corteDaTravessia({ o: t.o, postes: t.postes, plataforma: 6, pavimentada: true, cabo: caboTravessia('AM035T'), amarracao: { P1: 9.85, P2: 8.65 } })!;
  const TITULO = 'CORTE AA - TRAVESSIA 01 - PERPENDICULAR';
  type Caixa = [number, number, number, number];
  const retangulos = (es: EntidadeNova[]): Caixa[] => linhas(es, 'SOP_TEXTOS').filter((l) => l.fechada && l.pts.length === 4)
    .map((l) => [Math.min(...l.pts.map((p) => p[0])), Math.min(...l.pts.map((p) => p[1])), Math.max(...l.pts.map((p) => p[0])), Math.max(...l.pts.map((p) => p[1]))]);
  const dentro = (c: Caixa, [x, y]: Pt): boolean => x >= c[0] && x <= c[2] && y >= c[1] && y <= c[3];
  const cruzam = (a: Caixa, b: Caixa): boolean => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
  const pontoDo = (es: EntidadeNova[], texto: string): Pt => (es.find((e): e is Texto => e.t === 'texto' && e.texto === texto))!.ponto;
  const tr = caso(TRAVESSIA, 6);
  const corte = corteDe(tr);
  const com = entidadesCadGeral(tr.o, tr.postes, 6, corte);

  it('(a) o título do corte sai numa moldura e todas as entidades SOP_TRAV_ ficam dentro dela', () => {
    expect(textos(com.entidades)).toContain(TITULO);
    expect(com.camadas.map((c) => c.nome)).toEqual([
      'FAIXA_DOMINIO', 'COTA_FAIXA', 'SOP_TEXTOS', 'SOP_TRAV_DESENHO', 'SOP_TRAV_COTA', 'SOP_TRAV_CABO', 'SOP_TRAV_LIMITE',
      'SOP_TRAV_EIXO', 'SOP_TRAV_CORDA', 'SOP_TRAV_SEGURANCA', 'SOP_TRAV_TERRENO',
    ]);
    const moldura = retangulos(com.entidades).find((c) => dentro(c, pontoDo(com.entidades, TITULO)))!;
    expect(moldura).toBeDefined();
    const trav = com.entidades.filter((e) => e.camada.startsWith('SOP_TRAV_'));
    expect(trav.length).toBeGreaterThan(100);
    for (const e of trav) {
      const b = limitesDaEntidade(e);
      expect(b[0]).toBeGreaterThanOrEqual(moldura[0] - 1e-6); expect(b[1]).toBeGreaterThanOrEqual(moldura[1] - 1e-6);
      expect(b[2]).toBeLessThanOrEqual(moldura[2] + 1e-6); expect(b[3]).toBeLessThanOrEqual(moldura[3] + 1e-6);
    }
  });

  it('(b) a moldura fica toda do lado de fora da faixa e não cruza a relação dos postes nem as caixas de km; uma linha liga ao cruzamento', () => {
    const es = com.entidades;
    const rs = retangulos(es);
    const moldura = rs.find((c) => dentro(c, pontoDo(es, TITULO)))!;
    const cantos: Pt[] = [[moldura[0], moldura[1]], [moldura[2], moldura[1]], [moldura[2], moldura[3]], [moldura[0], moldura[3]]];
    for (const v of cantos) {
      const { d, cruz } = distanciaAoEixo(tr.o.eixo, v);
      expect(d).toBeGreaterThanOrEqual(tr.o.larguras[cruz > 0 ? 0 : 1] - 1e-6);
    }
    const tabela = rs.find((c) => dentro(c, pontoDo(es, 'DIST. AO BORDO DA PISTA')))!;
    const caixaKm = rs.find((c) => dentro(c, pontoDo(es, 'TRAVESSIA 01')))!;
    expect(tabela).toBeDefined(); expect(caixaKm).toBeDefined();
    expect(cruzam(moldura, tabela)).toBe(false);
    expect(cruzam(moldura, caixaKm)).toBe(false);
    // linha de chamada da moldura até o cruzamento
    const cx = tr.o.cruza!;
    const chamada = linhas(es, 'SOP_TEXTOS').find((l) => !l.fechada && l.pts.length === 2 && perto(l.pts[1], cx) && dentro(moldura, l.pts[0]) && !dentro(caixaKm, l.pts[0]));
    expect(chamada).toBeDefined();
  });

  it('(c) paralelismo e transversal: a saída com o parâmetro é a de sempre, igual à de antes da mudança', () => {
    const par = caso(PARALELA, 6), trv = caso(redeDe([[800, 5], [800, 40]]), 6);
    expect(trv.o.tipo).toBe('transversal');
    for (const [c, hash] of [[par, HASH_PARALELISMO], [trv, HASH_TRANSVERSAL]] as const) {
      const sem = entidadesCadGeral(c.o, c.postes, 6);
      expect(entidadesCadGeral(c.o, c.postes, 6, corte)).toEqual(sem);
      expect(sha(sem)).toBe(hash);
    }
  });

  it('(d) travessia sem corte (omitido ou null): a saída é a de sempre, só as 3 camadas', () => {
    const sem = entidadesCadGeral(tr.o, tr.postes, 6);
    expect(entidadesCadGeral(tr.o, tr.postes, 6, null)).toEqual(sem);
    expect(sem.camadas).toHaveLength(3);
    expect(sha(sem)).toBe(HASH_TRAVESSIA);
    // o resto da saída com corte é o mesmo de sem corte, com a moldura depois
    expect(com.entidades.slice(0, sem.entidades.length)).toEqual(sem.entidades);
    expect(com.entidades.length).toBeGreaterThan(sem.entidades.length);
  });

  it('(e) cadGeralSop com corte: bytes do original preservados, só entidades e camadas acrescentadas', () => {
    const g = (c: number, v: string | number) => `${String(c).padStart(3, ' ')}\r\n${v}\r\n`;
    const dxf = g(0, 'SECTION') + g(2, 'HEADER') + g(9, '$ACADVER') + g(1, 'AC1015') + g(9, '$HANDSEED') + g(5, '100') + g(0, 'ENDSEC')
      + g(0, 'SECTION') + g(2, 'TABLES')
      + g(0, 'TABLE') + g(2, 'LTYPE') + g(5, '2') + g(330, '0') + g(100, 'AcDbSymbolTable') + g(70, 1)
      + g(0, 'LTYPE') + g(5, '26') + g(330, '2') + g(100, 'AcDbSymbolTableRecord') + g(100, 'AcDbLinetypeTableRecord') + g(2, 'Continuous') + g(70, 0) + g(0, 'ENDTAB')
      + g(0, 'TABLE') + g(2, 'LAYER') + g(5, '1') + g(330, '0') + g(100, 'AcDbSymbolTable') + g(70, 1)
      + g(0, 'LAYER') + g(5, '30') + g(330, '1') + g(100, 'AcDbSymbolTableRecord') + g(100, 'AcDbLayerTableRecord') + g(2, '0') + g(70, 0) + g(62, 7) + g(6, 'Continuous') + g(0, 'ENDTAB')
      + g(0, 'TABLE') + g(2, 'BLOCK_RECORD') + g(5, '9') + g(330, '0') + g(100, 'AcDbSymbolTable') + g(70, 1)
      + g(0, 'BLOCK_RECORD') + g(5, '17') + g(330, '9') + g(100, 'AcDbSymbolTableRecord') + g(100, 'AcDbBlockTableRecord') + g(2, '*Model_Space') + g(0, 'ENDTAB') + g(0, 'ENDSEC')
      + g(0, 'SECTION') + g(2, 'ENTITIES') + g(0, 'LINE') + g(5, '50') + g(330, '17') + g(8, '0') + g(10, 1) + g(20, 2) + g(0, 'ENDSEC') + g(0, 'EOF');
    const original = Uint8Array.from(dxf, (c) => c.charCodeAt(0));
    const r = cadGeralSop('1234567890', original, tr.o, tr.postes, 6, corte);
    expect(r.avisos).toEqual([]);
    const orig = dxf.split('\r\n'), saida = Array.from(r.bytes, (x) => String.fromCharCode(x)).join('').split('\r\n');
    const po = lerPares(orig);
    const mudam = new Set<number>();
    mudam.add(po[po.findIndex((x) => x.codigo === 9 && x.valor.trim() === '$HANDSEED') + 1].i + 1);
    for (let k = 0; k + 1 < po.length; k++) {
      if (!(po[k].codigo === 0 && po[k].valor.trim() === 'TABLE' && ['LAYER', 'LTYPE'].includes(po[k + 1].valor.trim()))) continue;
      const c70 = po.slice(k + 2).find((x) => x.codigo === 70 || x.codigo === 0)!;
      if (c70.codigo === 70) mudam.add(c70.i + 1);
    }
    let i = 0;
    for (const l of saida) if (i < orig.length && (l === orig[i] || mudam.has(i))) i++;
    expect(i).toBe(orig.length);
    const geo = lerDxfGeometria(r.bytes);
    expect(Object.keys(geo.camadas ?? {})).toEqual(expect.arrayContaining(['SOP_TRAV_DESENHO', 'SOP_TRAV_CABO', 'SOP_TRAV_TERRENO']));
    expect(geo.textos.some((t) => t.linhas.join(' ') === TITULO)).toBe(true);
    // sem corte, o arquivo é o de antes (nenhuma camada SOP_TRAV_)
    expect(Object.keys(lerDxfGeometria(cadGeralSop('1234567890', original, tr.o, tr.postes, 6).bytes).camadas ?? {}).some((n) => n.startsWith('SOP_TRAV_'))).toBe(false);
  });
});

describe('cadGeralSop', () => {
  const g = (c: number, v: string | number) => `${String(c).padStart(3, ' ')}\r\n${v}\r\n`;
  const dxfMinimo = (versao = 'AC1015') =>
    g(0, 'SECTION') + g(2, 'HEADER') + g(9, '$ACADVER') + g(1, versao) + g(9, '$HANDSEED') + g(5, '100') + g(0, 'ENDSEC')
    + g(0, 'SECTION') + g(2, 'TABLES')
    + g(0, 'TABLE') + g(2, 'LTYPE') + g(5, '2') + g(330, '0') + g(100, 'AcDbSymbolTable') + g(70, 1)
    + g(0, 'LTYPE') + g(5, '26') + g(330, '2') + g(100, 'AcDbSymbolTableRecord') + g(100, 'AcDbLinetypeTableRecord') + g(2, 'Continuous') + g(70, 0) + g(0, 'ENDTAB')
    + g(0, 'TABLE') + g(2, 'LAYER') + g(5, '1') + g(330, '0') + g(100, 'AcDbSymbolTable') + g(70, 1)
    + g(0, 'LAYER') + g(5, '30') + g(330, '1') + g(100, 'AcDbSymbolTableRecord') + g(100, 'AcDbLayerTableRecord') + g(2, '0') + g(70, 0) + g(62, 7) + g(6, 'Continuous') + g(0, 'ENDTAB')
    + g(0, 'TABLE') + g(2, 'BLOCK_RECORD') + g(5, '9') + g(330, '0') + g(100, 'AcDbSymbolTable') + g(70, 1)
    + g(0, 'BLOCK_RECORD') + g(5, '17') + g(330, '9') + g(100, 'AcDbSymbolTableRecord') + g(100, 'AcDbBlockTableRecord') + g(2, '*Model_Space') + g(0, 'ENDTAB') + g(0, 'ENDSEC')
    + g(0, 'SECTION') + g(2, 'ENTITIES') + g(0, 'LINE') + g(5, '50') + g(330, '17') + g(8, '0') + g(10, 1) + g(20, 2) + g(0, 'ENDSEC') + g(0, 'EOF');
  const bin = (s: string) => Uint8Array.from(s, (c) => c.charCodeAt(0));
  const txt = (b: Uint8Array) => Array.from(b, (x) => String.fromCharCode(x)).join('');

  it('nome do arquivo pelo tipo: paralelismo e transversal usam PARALELISMO, travessia usa TRAVESSIA', () => {
    const p = caso(PARALELA, 6);
    expect(cadGeralSop('1234567890', bin(dxfMinimo()), p.o, p.postes, 6).nome).toBe('1234567890_CAD_GERAL_PARALELISMO.dxf');
    const t = caso(TRAVESSIA, 6);
    expect(cadGeralSop('1234567890', bin(dxfMinimo()), t.o, t.postes, 6).nome).toBe('1234567890_CAD_GERAL_TRAVESSIA.dxf');
    const tr = caso(redeDe([[800, 5], [800, 40]]), 6);
    expect(tr.o.tipo).toBe('transversal');
    expect(cadGeralSop('1234567890', bin(dxfMinimo()), tr.o, tr.postes, 6).nome).toBe('1234567890_CAD_GERAL_PARALELISMO.dxf');
  });

  it('acrescenta tudo ao DXF: as entidades lidas de volta estão nas camadas novas', () => {
    const { o, postes } = caso(PARALELA, 6);
    const r = cadGeralSop('1234567890', bin(dxfMinimo()), o, postes, 6);
    expect(r.avisos).toEqual([]);
    const geo = lerDxfGeometria(r.bytes);
    expect(geo.camadas).toMatchObject({ FAIXA_DOMINIO: 6, COTA_FAIXA: 1, SOP_TEXTOS: 1 });
    expect(geo.linhas.filter((l) => l.camada === 'FAIXA_DOMINIO')).toHaveLength(2);
    expect(geo.textos.some((t) => t.linhas.join(' ').includes('202,47 M²'))).toBe(true);
    expect(txt(r.bytes)).toContain('202,47 M\\U+00B2');
  });

  it('aviso vermelho do DXF (versão antiga) passa adiante e o arquivo não muda', () => {
    const { o, postes } = caso(PARALELA, 6);
    const orig = bin(dxfMinimo('AC1009'));
    const r = cadGeralSop('1234567890', orig, o, postes, 6);
    expect(r.avisos.map((a) => [a.nivel, a.codigo])).toEqual([['vermelho', 'DXF_ANTIGO']]);
    expect(Array.from(r.bytes)).toEqual(Array.from(orig));
  });

  it('TEXT centralizado e girado sai com 50, 72 = 1, ponto 11 e 73 depois do segundo AcDbText', () => {
    const r = acrescentarAoDxf(bin(dxfMinimo()), [{ nome: 'SOP_TEXTOS', cor: 1 }],
      [{ t: 'texto', camada: 'SOP_TEXTOS', ponto: [10, 20], altura: 1.5, texto: 'KM 1.000', rotacao: 30, alinhamento: 'centro' }]);
    const p = lerPares(txt(r.bytes).split(/\r?\n/));
    const i = p.findIndex((x) => x.codigo === 0 && x.valor === 'TEXT');
    const fim = p.findIndex((x, k) => k > i && x.codigo === 0);
    const ent = p.slice(i, fim).map((x) => [x.codigo, x.valor.trim()]);
    const valor = (c: number) => ent.find(([k]) => k === c)?.[1];
    expect(Number(valor(50))).toBe(30);
    expect(valor(72)).toBe('1');
    expect([valor(10), valor(20), valor(11), valor(21)].map(Number)).toEqual([10, 20, 10, 20]);
    expect(valor(1)).toBe('KM 1.000');
    const cods = ent.map(([k]) => k);
    const segundo = cods.lastIndexOf(100);
    expect(ent[segundo][1]).toBe('AcDbText');
    expect(cods.indexOf(73)).toBeGreaterThan(segundo);
    expect(cods.indexOf(72)).toBeLessThan(segundo);
    expect(cods.indexOf(50)).toBeLessThan(cods.indexOf(72));
    const geo = lerDxfGeometria(r.bytes);
    expect(geo.textos.map((t) => [t.camada, t.linhas.join(''), t.ponto])).toEqual([['SOP_TEXTOS', 'KM 1.000', [10, 20]]]);
  });
});
