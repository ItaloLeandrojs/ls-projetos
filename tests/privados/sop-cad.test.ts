// T3 da fase 2: CAD geral da SOP dentro do DXF do projetista, nas obras reais. Os valores da obra (km da malha, distâncias
// enviadas) vêm do prova.json de casos-privados/sop/<obra>, fora do repositório; a OS vem do nome do DXF da obra.
// O DXF de saída fica em casos-privados/sop/saida/ para conferir no ZWCAD.
import { beforeAll, describe, expect, it } from 'vitest';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { PRIVADOS } from './caminhos.ts';
import { carregarObra, MALHA_SOP, type Obra } from './sop-obras.ts';
import { lerMalha, type Malha } from '../../src/nucleo/faixa.ts';
import { lerPares, type EntidadeNova } from '../../src/nucleo/dxf-acrescentar.ts';
import { kmTexto, ocupacoesSop, postesNaFaixa, type OcupacaoSop, type PosteSop } from '../../src/nucleo/sop.ts';
import { cadGeralSop, entidadesCadGeral } from '../../src/nucleo/sop-cad.ts';
import { corteDaTravessia } from '../../src/nucleo/sop-travessia.ts';
import { caboTravessia } from '../../src/regras/cabos-travessia.ts';
import { foraDaCaixa, textosCruzados, textosSobreLinhas } from '../travessia-conflitos.ts';
// cota de um poste: começa no centro dele ou 1,5 m adiante na direção da cota (a borda do símbolo, 18/12)
const cotaDoPoste = (cotas: { pts: number[][] }[], q: number[]) => cotas.find((l) => {
  const [a, b] = l.pts, d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (Math.hypot(a[0] - q[0], a[1] - q[1]) < 1e-9) return true;
  return d > 0 && Math.hypot(a[0] - 1.5 * (b[0] - a[0]) / d - q[0], a[1] - 1.5 * (b[1] - a[1]) / d - q[1]) < 1e-6;
});

const SOP = join(PRIVADOS, 'sop');
const OBRAS_CAD: Obra[] = ['obra-paralelismo', 'obra-travessia'];
const pronto = existsSync(MALHA_SOP) && OBRAS_CAD.every((c) => existsSync(join(SOP, c, 'prova.json')));
const numBr = (n: number) => n.toFixed(2).replace('.', ',');
type Linha = Extract<EntidadeNova, { t: 'linha' }>;
const textos = (es: EntidadeNova[]): string[] => es.flatMap((e) => (e.t === 'texto' ? [e.texto] : e.t === 'mtexto' ? e.linhas : []));

/** O DXF que a obra usa (o da prova ou o _CAD.dxf) e a OS, tirada do nome dele. */
function dxfDaObra(c: Obra): { nome: string; os: string } {
  const prova = JSON.parse(readFileSync(join(SOP, c, 'prova.json'), 'utf-8')) as { dxf?: string };
  const nome = prova.dxf ?? readdirSync(join(SOP, c)).find((n) => n.endsWith('_CAD.dxf'))!;
  return { nome, os: /^(\d+)_/.exec(nome)![1] };
}

describe.skipIf(!pronto)('SOP: CAD geral nas obras enviadas', () => {
  let malha: Malha;
  const casos = new Map<Obra, { o: OcupacaoSop; postes: PosteSop[]; plataforma: number | null }>();
  beforeAll(() => {
    malha = lerMalha(new Uint8Array(readFileSync(MALHA_SOP)), 'SOP.kmz');
    for (const c of OBRAS_CAD) {
      const ob = carregarObra(c);
      const [o] = ocupacoesSop(ob.rede, malha, ob.correcao, ob.pista);
      casos.set(c, { o, postes: postesNaFaixa(ob.rede, o, ob.prova.plataforma).postes, plataforma: ob.prova.plataforma });
    }
  }, 300_000);

  it('obra-paralelismo: uma cota por poste com o texto do distBordo e o comprimento dele, perto do enviado', () => {
    const { o, postes, plataforma } = casos.get('obra-paralelismo')!;
    expect(o.medida).toBe('pista do CAD');
    const es = entidadesCadGeral(o, postes, plataforma).entidades;
    const ts = textos(es);
    const cotas = es.filter((e): e is Linha => e.t === 'linha' && e.camada === 'COTA_FAIXA');
    for (const p of postes) {
      expect(p.distBordo).not.toBeNull();
      expect(ts).toContain(`${numBr(p.distBordo!)}m`);
      const c = cotaDoPoste(cotas, p.poste.ponto)!;
      expect(c, p.nome).toBeDefined();
      // a cota sai da borda do símbolo do poste (1,5 m do centro), salvo poste quase no bordo
      expect(Math.hypot(c.pts[1][0] - p.poste.ponto[0], c.pts[1][1] - p.poste.ponto[1])).toBeCloseTo(p.distBordo!, 2);
    }
    // distâncias enviadas (prova.json): [índice do poste, valor, tolerância da fase 1]; aqui a régua é 0,05 m
    const prova = carregarObra('obra-paralelismo').prova.esperado;
    for (const [i, valor] of prova.distBordo!) expect(Math.abs(postes[i].distBordo! - valor), `poste ${i}`).toBeLessThanOrEqual(0.05);
  });

  // o eixo do CAD guardado na fase 1 vai e volta nesta obra (a malha não é paralela à pista): o limite desenhado não pode
  // dar pico (vértice com volta maior que 30 graus)
  for (const c of pronto ? OBRAS_CAD : []) {
    it(`${c}: os dois limites sem pico nem volta`, () => {
      const { o, postes, plataforma } = casos.get(c)!;
      const ls = entidadesCadGeral(o, postes, plataforma).entidades.filter((e): e is Linha => e.t === 'linha' && e.camada === 'FAIXA_DOMINIO');
      expect(ls).toHaveLength(2);
      for (const l of ls) {
        for (let k = 1; k + 1 < l.pts.length; k++) {
          const [a, b, d] = [l.pts[k - 1], l.pts[k], l.pts[k + 1]];
          const u = [b[0] - a[0], b[1] - a[1]], v = [d[0] - b[0], d[1] - b[1]];
          const ang = Math.abs(Math.atan2(u[0] * v[1] - u[1] * v[0], u[0] * v[0] + u[1] * v[1])) * 180 / Math.PI;
          expect(ang, `vértice ${k}`).toBeLessThan(30);
        }
      }
    });
  }

  it('obra-paralelismo: caixas de km pela malha (não o km da tabela), OBS e relação', () => {
    const { o, postes, plataforma } = casos.get('obra-paralelismo')!;
    const e = carregarObra('obra-paralelismo').prova.esperado;
    expect([kmTexto(o.kmIni), kmTexto(o.kmFim)]).toEqual([kmTexto(e.kmIni), kmTexto(e.kmFim!)]);
    const ts = textos(entidadesCadGeral(o, postes, plataforma).entidades);
    expect(ts).toContain(`KM ${kmTexto(e.kmIni)}`);
    expect(ts).toContain(`KM ${kmTexto(e.kmFim!)}`);
    expect(ts).toContain('INÍCIO DO PARALELISMO:');
    expect(ts).toContain('FIM DO PARALELISMO:');
    expect(ts).toContain(`A PARALELISMO = ${numBr(o.metros)} x 3 = ${numBr(o.area)} M²`);
    for (const p of postes) expect(ts.filter((t) => t === p.nome)).toHaveLength(1);
  });

  it('obra-travessia: caixa TRAVESSIA 01 com o km do cruzamento e cota de cada poste ao bordo do lado dele', () => {
    const { o, postes, plataforma } = casos.get('obra-travessia')!;
    expect(o.tipo).toBe('travessia');
    const es = entidadesCadGeral(o, postes, plataforma).entidades;
    const ts = textos(es);
    expect(ts).toContain('TRAVESSIA 01');
    expect(ts).toContain(`KM ${kmTexto(o.kmIni)}`);
    expect(ts.some((t) => t.startsWith('INÍCIO'))).toBe(false);
    // postes dos dois lados: a ponta da cota fica do mesmo lado do eixo que o poste, a plataforma/2 do eixo
    const lados = new Set(postes.map((p) => p.lado));
    expect(lados.size).toBe(2);
    const cotas = es.filter((e): e is Linha => e.t === 'linha' && e.camada === 'COTA_FAIXA');
    const [a, b] = o.eixo.length >= 2 ? [o.eixo[0], o.eixo[o.eixo.length - 1]] : [[0, 0], [1, 0]];
    const lado = (p: number[]) => Math.sign((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]));
    for (const p of postes) {
      const c = cotaDoPoste(cotas, p.poste.ponto)!;
      expect(c, p.nome).toBeDefined();
      expect(lado(c.pts[1])).toBe(lado(p.poste.ponto));
      // a cota sai da borda do símbolo do poste (1,5 m do centro), salvo poste quase no bordo
      expect(Math.hypot(c.pts[1][0] - p.poste.ponto[0], c.pts[1][1] - p.poste.ponto[1])).toBeCloseTo(p.distBordo!, 2);
      expect(ts).toContain(`${numBr(p.distBordo!)}m`);
    }
  });

  // F3-3 (Tarefa 6): o corte AA acrescentado ao CAD geral da obra-travessia, com B1/LP/B2 da prancha enviada como na T3
  it('obra-travessia com o corte AA: título numa moldura que não cruza a relação dos postes; DXF gravado para o ZWCAD', () => {
    const { o, postes, plataforma } = casos.get('obra-travessia')!;
    const comDist = postes.map((p) => ({ ...p, distBordo: p.lado === 'esquerdo' ? 6.11 : 1.87 }));
    const corte = corteDaTravessia({ o, postes: comDist, plataforma: 6.02, pavimentada: true, cabo: caboTravessia('AM035T'), amarracao: { P1: 9.85, P2: 8.65 } })!;
    expect(corte).not.toBeNull();
    const { entidades } = entidadesCadGeral(o, postes, plataforma, corte);
    const titulo = entidades.find((e) => e.t === 'texto' && e.texto === 'CORTE AA - TRAVESSIA 01 - PERPENDICULAR');
    expect(titulo).toBeDefined();
    const caixa = (l: Linha): [number, number, number, number] => [Math.min(...l.pts.map((p) => p[0])), Math.min(...l.pts.map((p) => p[1])), Math.max(...l.pts.map((p) => p[0])), Math.max(...l.pts.map((p) => p[1]))];
    const rs = entidades.filter((e): e is Linha => e.t === 'linha' && e.camada === 'SOP_TEXTOS' && !!e.fechada && e.pts.length === 4).map(caixa);
    const dentro = (c: number[], p: number[]) => p[0] >= c[0] && p[0] <= c[2] && p[1] >= c[1] && p[1] <= c[3];
    const pt = (t: string) => (entidades.find((e) => e.t === 'texto' && e.texto === t) as Extract<EntidadeNova, { t: 'texto' }>).ponto;
    const moldura = rs.find((c) => dentro(c, (titulo as Extract<EntidadeNova, { t: 'texto' }>).ponto))!;
    const tabela = rs.find((c) => dentro(c, pt('DIST. AO BORDO DA PISTA')))!;
    expect(moldura).toBeDefined(); expect(tabela).toBeDefined();
    expect(moldura[0] < tabela[2] && tabela[0] < moldura[2] && moldura[1] < tabela[3] && tabela[1] < moldura[3]).toBe(false);
    // T5b: nas entidades do corte (camadas SOP_TRAV_*) nenhum texto cruza texto nem linha
    const figura = entidades.filter((e) => e.camada.startsWith('SOP_TRAV_'));
    expect(figura.length).toBeGreaterThan(10);
    expect(foraDaCaixa(figura, moldura as [number, number, number, number])).toEqual([]); // 4(a): tudo dentro da moldura
    expect(textosCruzados(figura, true)).toEqual([]);
    expect(textosSobreLinhas(figura, true)).toEqual([]);
    console.log(`moldura do corte (obra-travessia): ${(moldura[2] - moldura[0]).toFixed(1)} x ${(moldura[3] - moldura[1]).toFixed(1)} m`);
    const d = dxfDaObra('obra-travessia');
    const r = cadGeralSop(d.os, new Uint8Array(readFileSync(join(SOP, 'obra-travessia', d.nome))), o, postes, plataforma, corte);
    expect(r.avisos.filter((a) => a.nivel === 'vermelho')).toEqual([]);
    writeFileSync(join(SOP, 'cad-geral-corte-teste.dxf'), r.bytes);
  }, 300_000);

  // o DXF da prova de cada obra e, na paralelismo, também o _CAD.dxf original (o da prova é o CAD geral de 28/11, que
  // já tem um rascunho nas camadas FAIXA_DOMINIO/COTA_FAIXA): a saída do original é a que vai para o ZWCAD
  const dxfs: { c: Obra; outro?: string; sufixo: string }[] = [
    { c: 'obra-paralelismo', sufixo: '_SOBRE_RASCUNHO_28-11' }, { c: 'obra-paralelismo', outro: '_CAD.dxf', sufixo: '' }, { c: 'obra-travessia', sufixo: '' },
  ];
  for (const { c, outro, sufixo } of pronto ? dxfs : []) {
    it(`${c}${outro ? ` (${outro})` : ''}: DXF do projetista intacto, só com as linhas novas, o $HANDSEED e as contagens das tabelas`, () => {
      const d = dxfDaObra(c);
      const nome = outro ? readdirSync(join(SOP, c)).find((n) => n.endsWith(outro))! : d.nome;
      const ob = carregarObra(c, outro ? nome : undefined);
      const [o] = ocupacoesSop(ob.rede, malha, ob.correcao, ob.pista);
      const plataforma = ob.prova.plataforma;
      const { postes } = postesNaFaixa(ob.rede, o, plataforma);
      const os = d.os;
      const original = new Uint8Array(readFileSync(join(SOP, c, nome)));
      const r = cadGeralSop(os, original, o, postes, plataforma);
      expect(r.avisos.filter((a) => a.nivel === 'vermelho')).toEqual([]);
      expect(r.nome).toBe(`${os}_CAD_GERAL_${o.tipo === 'travessia' ? 'TRAVESSIA' : 'PARALELISMO'}.dxf`);
      mkdirSync(join(SOP, 'saida'), { recursive: true });
      writeFileSync(join(SOP, 'saida', r.nome.replace(/\.dxf$/, `${sufixo}.dxf`)), r.bytes);

      const latin1 = (b: Uint8Array) => new TextDecoder('latin1').decode(b);
      const eol = latin1(original.subarray(0, 4096)).includes('\r\n') ? '\r\n' : '\n';
      const orig = latin1(original).split(eol), saida = latin1(r.bytes).split(eol);
      const po = lerPares(orig);
      // linhas que podem mudar: o valor do $HANDSEED e o 70 (contagem) das tabelas LAYER e LTYPE
      const mudam = new Set<number>();
      const iSeed = po.findIndex((x) => x.codigo === 9 && x.valor.trim() === '$HANDSEED');
      mudam.add(po[iSeed + 1].i + 1);
      for (let k = 0; k + 1 < po.length; k++) {
        if (!(po[k].codigo === 0 && po[k].valor.trim() === 'TABLE' && ['LAYER', 'LTYPE'].includes(po[k + 1].valor.trim()))) continue;
        const c70 = po.slice(k + 2).find((x) => x.codigo === 70 || x.codigo === 0)!;
        if (c70.codigo === 70) mudam.add(c70.i + 1);
      }
      let i = 0;
      const novas: string[] = [];
      for (const l of saida) {
        if (i < orig.length && (l === orig[i] || mudam.has(i))) i++;
        else novas.push(l);
      }
      expect(i).toBe(orig.length); // todas as linhas do original, na mesma ordem
      expect(saida.length - orig.length).toBe(novas.length);

      // handles novos: únicos, nenhum repetido do original, todos acima do seed antigo; o seed novo acima de todos
      // (o 5 logo depois do $HANDSEED é o próprio seed, não um handle)
      const handles = (ps: ReturnType<typeof lerPares>) =>
        ps.filter((x, k) => (x.codigo === 5 || x.codigo === 105) && !(ps[k - 1]?.codigo === 9 && ps[k - 1].valor.trim() === '$HANDSEED')).map((x) => x.valor.trim());
      const antigos = new Set(handles(po));
      const ps = lerPares(saida);
      const todos = handles(ps);
      const seedAntigo = parseInt(po[iSeed + 1].valor.trim(), 16);
      const seedNovo = parseInt(ps[ps.findIndex((x) => x.codigo === 9 && x.valor.trim() === '$HANDSEED') + 1].valor.trim(), 16);
      const novos = todos.filter((h) => !antigos.has(h));
      const { camadas, entidades } = entidadesCadGeral(o, postes, plataforma);
      expect(novos.length).toBeGreaterThanOrEqual(entidades.length);
      expect(new Set(novos).size).toBe(novos.length);
      expect(todos.length - novos.length).toBe(handles(po).length); // nenhum handle novo repete um antigo
      for (const h of novos) expect(parseInt(h, 16)).toBeGreaterThanOrEqual(seedAntigo);
      for (const h of todos) expect(parseInt(h, 16)).toBeLessThan(seedNovo);
      expect(camadas.map((x) => x.nome)).toEqual(['FAIXA_DOMINIO', 'COTA_FAIXA', 'SOP_TEXTOS']);

      // camadas novas com a mesma estrutura das do arquivo (o ZWCAD pede recuperação se faltar o 390 do estilo de
      // plotagem): os mesmos códigos da camada 0, tirando o dicionário (102/360), e os mesmos 390/347/348
      const registro = (k: number) => {
        const r: [number, string][] = [];
        for (let m = k + 1; m < ps.length && ps[m].codigo !== 0; m++) r.push([ps[m].codigo, ps[m].valor.trim()]);
        return r;
      };
      const camadasSaida = ps.flatMap((x, k) => (x.codigo === 0 && x.valor.trim() === 'LAYER' ? [registro(k)] : []));
      const nomeDe = (r: [number, string][]) => r.find(([c]) => c === 2)![1];
      const zero = camadasSaida.find((r) => nomeDe(r) === '0')!;
      const codigos = (r: [number, string][]) => r.map(([c]) => c).filter((c) => c !== 102 && c !== 360 && c !== 1001 && c < 1000);
      const ponteiros = (r: [number, string][]) => r.filter(([c]) => c === 390 || c === 347 || c === 348);
      const novasCamadas = camadasSaida.filter((r) => novos.includes(r.find(([c]) => c === 5)![1]));
      expect(novasCamadas.length).toBeGreaterThan(0);
      expect(ponteiros(zero).some(([c]) => c === 390)).toBe(true);
      for (const r of novasCamadas) {
        expect(codigos(r), nomeDe(r)).toEqual(codigos(zero));
        expect(ponteiros(r), nomeDe(r)).toEqual(ponteiros(zero));
      }
    }, 300_000);
  }
});
