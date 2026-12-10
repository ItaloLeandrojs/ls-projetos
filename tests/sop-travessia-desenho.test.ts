import { describe, expect, it } from 'vitest';
import type { Caixa } from '../src/nucleo/caso.ts';
import type { EntidadeNova } from '../src/nucleo/dxf-acrescentar.ts';
import type { OcupacaoSop, PosteSop } from '../src/nucleo/sop.ts';
import { corteDaTravessia, type CorteTravessia, type EntradaTravessia } from '../src/nucleo/sop-travessia.ts';
import { desenhosDaTravessia, limitesDaEntidade, recortarChamadas } from '../src/nucleo/sop-travessia-desenho.ts';
import type { Poste, Pt } from '../src/nucleo/tipos.ts';
import { caboTravessia } from '../src/regras/cabos-travessia.ts';
import { foraDaCaixa, textosCruzados, textosSobreLinhas } from './travessia-conflitos.ts';

// Montagem sintética (nada de obra real): rodovia reta sobre o eixo x, esquerda = +y, faixa 20 + 20, pista 6, postes a 6 e 2 m dos bordos.
const eixo: Pt[] = [[-100, 0], [100, 0]];
const poste = (id: string, ponto: Pt): Poste => ({ id, ponto, numero: null, novo: true, coordEscrita: null, etiqueta: null });
const posteSop = (id: string, nome: string, ponto: Pt, lado: PosteSop['lado'], distBordo: number | null, estado: PosteSop['estado'] = 'A IMPLANTAR'): PosteSop => ({
  poste: poste(id, ponto), nome, situacao: estado, lado, distBordo, estado, fora: false, distLimite: 0,
});
function ocupacao(angulo: number | null = 90): OcupacaoSop {
  return {
    rodovia: 'CE-000', lado: 'esquerdo', kmIni: 1, kmFim: 1, tipo: 'travessia', tensao: 'BT', metros: 14, area: 0, largura: 20, fonteLargura: 'malha',
    angulo, eixo, limites: [[], []], larguras: [20, 20], vaos: [], avisos: [], trecho: { kmIni: 0, kmFim: 2, situacao: 'PAV', pavimento: 'CBUQ' },
    medida: 'malha SOP', pista: null,
  };
}
const dois = (desloca = 0, b1 = 6, b2 = 2, lp = 6): PosteSop[] => [
  posteSop('a', 'P1', [0, lp / 2 + b1], 'esquerdo', b1),
  posteSop('b', 'P2', [desloca, -(lp / 2 + b2)], 'direito', b2, 'EXISTENTE'),
];
const entrada = (extra: Partial<EntradaTravessia> = {}): EntradaTravessia => ({
  o: ocupacao(), postes: dois(), plataforma: 6, pavimentada: true, cabo: caboTravessia('AM035T'),
  amarracao: { P1: 9.85, P2: 8.65 }, ...extra,
});

const MODELO = { perfil: [27, 264, 162, 398], projecao: [166, 188, 292, 402], corte: [166, 79, 292, 181] } as const satisfies Record<string, Caixa>;
const METRO = { perfil: [0, 0, 150, 130], projecao: [200, 0, 330, 210], corte: [400, 0, 560, 130] } as const satisfies Record<string, Caixa>;
type Figura = 'perfil' | 'projecao' | 'corte';
const FIGURAS: Figura[] = ['perfil', 'projecao', 'corte'];

const textos = (es: EntidadeNova[]): string[] => es.flatMap((e) => (e.t === 'texto' ? [e.texto] : e.t === 'mtexto' ? [e.linhas.join('\n')] : []));
function dentro(es: EntidadeNova[], c: Caixa): void {
  expect(foraDaCaixa(es, c)).toEqual([]);
}

describe('CorteTravessia: campos novos da T4', () => {
  it('cabo e cotas vêm da entrada; sem cotas tudo 0 e informadas falso', () => {
    const c = corteDaTravessia(entrada())!;
    expect(c.cabo?.codigo).toBe('AM035T');
    expect(c.cotas).toEqual({ postes: [0, 0], pista: 0, informadas: false });
    const d = corteDaTravessia(entrada({ cotas: { postes: [1, 2], pista: 0.5 }, cabo: null }))!;
    expect(d.cabo).toBeNull();
    expect(d.cotas).toEqual({ postes: [1, 2], pista: 0.5, informadas: true });
  });
});

describe('desenhosDaTravessia: tudo dentro da caixa', () => {
  const c = corteDaTravessia(entrada())!;
  for (const [nome, caixas] of [['mm-papel', MODELO], ['metro-1:1000', METRO]] as const) {
    for (const f of FIGURAS) {
      it(`${f} em ${nome} cabe na caixa, sozinha`, () => {
        const r = desenhosDaTravessia(c, ocupacao(), { [f]: caixas[f] }, nome);
        expect(r.entidades.length).toBeGreaterThan(10);
        dentro(r.entidades, caixas[f]);
      });
    }
    it(`as três juntas em ${nome}: cada entidade cai numa das caixas`, () => {
      const r = desenhosDaTravessia(c, ocupacao(), caixas, nome);
      for (const e of r.entidades) {
        const b = limitesDaEntidade(e);
        const ok = FIGURAS.some((f) => { const k = caixas[f]; return b[0] >= k[0] - 1e-6 && b[1] >= k[1] - 1e-6 && b[2] <= k[2] + 1e-6 && b[3] <= k[3] + 1e-6; });
        expect(ok).toBe(true);
      }
    });
  }
  it('vão a 60 graus e sem ângulo também cabem', () => {
    const d = Math.sqrt((14 / Math.sin(Math.PI / 3)) ** 2 - 14 ** 2);
    const c60 = corteDaTravessia(entrada({ o: ocupacao(60), postes: dois(d) }))!;
    for (const f of FIGURAS) dentro(desenhosDaTravessia(c60, ocupacao(60), { [f]: MODELO[f] }, 'mm-papel').entidades, MODELO[f]);
    for (const f of FIGURAS) dentro(desenhosDaTravessia(c, ocupacao(null), { [f]: MODELO[f] }, 'mm-papel').entidades, MODELO[f]);
  });
});

describe('desenhosDaTravessia: camadas', () => {
  it('devolve as oito camadas, com limite magenta tracejado, eixo vermelho tracejado e cabo cor 30', () => {
    const c = corteDaTravessia(entrada())!;
    const { camadas } = desenhosDaTravessia(c, ocupacao(), {}, 'mm-papel');
    expect(camadas.map((x) => x.nome).sort()).toEqual([
      'SOP_TRAV_CABO', 'SOP_TRAV_CORDA', 'SOP_TRAV_COTA', 'SOP_TRAV_DESENHO', 'SOP_TRAV_EIXO', 'SOP_TRAV_LIMITE', 'SOP_TRAV_SEGURANCA', 'SOP_TRAV_TERRENO',
    ]);
    const por = (n: string) => camadas.find((x) => x.nome === n)!;
    expect(por('SOP_TRAV_LIMITE').cor).toBe(6);
    expect(por('SOP_TRAV_LIMITE').tracejada).toBe(true);
    expect(por('SOP_TRAV_EIXO')).toMatchObject({ cor: 1, tracejada: true });
    expect(por('SOP_TRAV_CORDA')).toMatchObject({ cor: 8, tracejada: true });
    expect(por('SOP_TRAV_CABO').cor).toBe(30);
    expect(por('SOP_TRAV_SEGURANCA').cor).toBe(5);
    expect(por('SOP_TRAV_TERRENO').cor).toBe(3);
  });

  it('caixa ausente: a figura não sai', () => {
    const c = corteDaTravessia(entrada())!;
    expect(desenhosDaTravessia(c, ocupacao(), {}, 'mm-papel').entidades).toEqual([]);
    const so = desenhosDaTravessia(c, ocupacao(), { corte: MODELO.corte }, 'mm-papel');
    expect(so.entidades.length).toBeGreaterThan(10);
    dentro(so.entidades, MODELO.corte);
    const camadasUsadas = new Set(so.entidades.map((e) => e.camada));
    for (const n of camadasUsadas) expect(so.camadas.map((x) => x.nome)).toContain(n);
  });

  it('o tracejado e a cor são da camada: os limites do corte estão em SOP_TRAV_LIMITE', () => {
    const c = corteDaTravessia(entrada())!;
    const r = desenhosDaTravessia(c, ocupacao(), { corte: MODELO.corte }, 'mm-papel');
    const lim = r.entidades.filter((e) => e.camada === 'SOP_TRAV_LIMITE' && e.t === 'linha');
    expect(lim.length).toBe(2);
    expect(textos(r.entidades.filter((e) => e.camada === 'SOP_TRAV_LIMITE')).filter((t) => t === 'LIMITE DA FAIXA DE DOMÍNIO').length).toBe(2);
  });
});

describe('corte AA: textos e números', () => {
  const c = corteDaTravessia(entrada())!;
  const corte = desenhosDaTravessia(c, ocupacao(), { corte: MODELO.corte }, 'mm-papel').entidades;
  const t = textos(corte);

  it('títulos, cotas de baixo, vão, faixa e alturas', () => {
    expect(t).toContain('CORTE AA - TRAVESSIA 01 - PERPENDICULAR');
    expect(t).toContain('CE-000 - KM 1.000 - SEM ESCALA (VERTICAL AMPLIADA 1,67 VEZ EM RELAÇÃO À HORIZONTAL)');
    for (const s of ['A1 = 11,00 m', 'B1 = 6,00 m', 'LP = 6,00 m', 'B2 = 2,00 m', 'A2 = 15,00 m', 'L = 14,00 m (VÃO)', 'H = 8,70 m', 'H = 9,09 m',
      'ALTURA DO SUPORTE = 9,85 m', 'ALTURA DO SUPORTE = 8,65 m', 'ALTURA DO POSTE = 10,20 m', '1,80 m', 'ENGASTE', 'PISTA DE', 'ROLAMENTO', 'CE-000',
      'EIXO 0,00', 'CRISTA 0,00', 'ALTURA LIVRE', 'MÍNIMA 7,00 m', 'POSTE P1 (A IMPLANTAR)', 'POSTE P2 (EXISTENTE)', 'X = 0,00   Y = 9,00']) {
      expect(t, s).toContain(s);
    }
    expect(t.filter((s) => s === 'FD = 20,00 m').length).toBe(2);
    expect(t.some((s) => s.startsWith('FLECHA f = 0,25 m - CONDIÇÃO MAIS DESFAVORÁVEL'))).toBe(true);
    expect(t.some((s) => s === '(Tabela A.1 da CNS-OMBR-MAT-19-0285, 50 °C)')).toBe(true);
    expect(t.some((s) => s.includes('50 °C') && s.indexOf('50 °C') !== s.lastIndexOf('50 °C'))).toBe(false);
    expect(t).toContain('CABO: AM035T - ' + c.cabo!.material);
    expect(t).toContain(`${c.cabo!.formacao} - ${c.cabo!.tensao}`);
  });

  it('o caso do brief (B1 6,11, LP 6,02, B2 1,87) dá A1 = 10,88 m e L = 14,00 m (VÃO)', () => {
    const cb = corteDaTravessia(entrada({ plataforma: 6.02, postes: dois(0, 6.11, 1.87, 6.02) }))!;
    const tb = textos(desenhosDaTravessia(cb, ocupacao(), { corte: MODELO.corte }, 'mm-papel').entidades);
    expect(tb).toContain('A1 = 10,88 m');
    expect(tb).toContain('A2 = 15,12 m');
    expect(tb).toContain('L = 14,00 m (VÃO)');
    expect(tb).toContain('H = 8,69 m');
  });

  it('o ponto mais baixo do cabo sobre a pista fica na altura hPista', () => {
    const cabo = corte.find((e) => e.t === 'linha' && e.camada === 'SOP_TRAV_CABO');
    expect(cabo && cabo.t === 'linha').toBe(true);
    if (!cabo || cabo.t !== 'linha') return;
    expect(cabo.pts.length).toBeGreaterThanOrEqual(40);
    const proj = c.B1 + c.LP + c.B2;
    const xs = cabo.pts.map((p) => p[0]);
    const kh = (Math.max(...xs) - Math.min(...xs)) / proj;
    const kv = (kh * 5) / 3;
    const seg = corte.find((e) => e.t === 'linha' && e.camada === 'SOP_TRAV_SEGURANCA');
    if (!seg || seg.t !== 'linha') throw new Error('sem a linha de segurança');
    const ySeg = seg.pts[0][1]; // cota da pista (0) + 7 m
    const xP1 = Math.min(...xs);
    const naPista = cabo.pts.filter((p) => { const xm = -c.LP / 2 - c.B1 + (p[0] - xP1) / kh; return xm >= -c.LP / 2 - 1e-9 && xm <= c.LP / 2 + 1e-9; });
    const h = Math.min(...naPista.map((p) => (p[1] - ySeg) / kv + c.exigido));
    expect(Math.abs(h - c.hPista)).toBeLessThanOrEqual(0.02);
  });

  it('nota das cotas, sem e com cotas informadas', () => {
    const nota = (es: EntidadeNova[]) => es.filter((e) => e.t === 'mtexto').map((e) => (e.t === 'mtexto' ? e.linhas : [])).find((l) => l.join(' ').startsWith('COTAS EM METROS'))!;
    const sem = nota(corte);
    expect(sem.join(' ')).toBe('COTAS EM METROS, EM RELAÇÃO AO EIXO DA RODOVIA (0,00). PISTA, CRISTAS E TERRENO NATURAL NO MESMO NÍVEL (TERRENO PLANO, SEM COTAS INFORMADAS). ALTURAS DOS POSTES E DO CABO MEDIDAS A PARTIR DO TERRENO NATURAL.');
    for (const l of sem) expect(l.length).toBeLessThanOrEqual(92);
    const cc = corteDaTravessia(entrada({ cotas: { postes: [1, 1.5], pista: 0.5 } }))!;
    const com = nota(desenhosDaTravessia(cc, ocupacao(), { corte: MODELO.corte }, 'mm-papel').entidades);
    expect(com.join(' ')).toBe('COTAS EM METROS, EM RELAÇÃO AO EIXO DA RODOVIA (0,00). COTAS DO TERRENO NO PÉ DOS POSTES E DA PISTA INFORMADAS PELO PROJETISTA. ALTURAS DOS POSTES E DO CABO MEDIDAS A PARTIR DO TERRENO NATURAL.');
  });

  it('com cotas informadas o desenho continua dentro da caixa', () => {
    const cc = corteDaTravessia(entrada({ cotas: { postes: [1, 1.5], pista: 0.5 } }))!;
    for (const f of FIGURAS) dentro(desenhosDaTravessia(cc, ocupacao(), { [f]: MODELO[f] }, 'mm-papel').entidades, MODELO[f]);
  });

  it('sem cabo: CABO: [PREENCHER]; sem travessão em nenhum texto', () => {
    const sc = corteDaTravessia(entrada({ cabo: null, manual: { flecha: 0.25, peso: 0.5 } }))!;
    const r = desenhosDaTravessia(sc, ocupacao(), MODELO, 'mm-papel').entidades;
    expect(textos(r)).toContain('CABO: [PREENCHER]');
    for (const s of [...textos(r), ...t]) expect(s).not.toMatch(/[—–]/);
  });

  it('em metro 1:1000 a vertical é 5/3 da horizontal e o cabo tem 3 unidades por metro quando cabe', () => {
    const r = desenhosDaTravessia(c, ocupacao(), { corte: [0, 0, 1000, 1000] }, 'metro-1:1000').entidades;
    const cabo = r.find((e) => e.t === 'linha' && e.camada === 'SOP_TRAV_CABO');
    if (!cabo || cabo.t !== 'linha') throw new Error('sem cabo');
    const xs = cabo.pts.map((p) => p[0]);
    expect((Math.max(...xs) - Math.min(...xs)) / 14).toBeCloseTo(3, 6);
  });
});

describe('perfil e projeção', () => {
  const c = corteDaTravessia(entrada())!;
  it('perfil: legenda com o número exigido, vão, suportes, flecha e linha azul', () => {
    const r = desenhosDaTravessia(c, ocupacao(), { perfil: MODELO.perfil }, 'mm-papel').entidades;
    const t = textos(r);
    expect(t).toContain('DISTÂNCIA DE SEGURANÇA DE 7 M,');
    expect(t).toContain('CONFORME NBR 5422');
    expect(t).toContain('L = 14,00 m');
    expect(t.some((s) => s.startsWith('FLECHA f = 0,25 m'))).toBe(true);
    expect(t).toContain('ALTURA DO SUPORTE = 9,85 m');
    expect(r.filter((e) => e.t === 'linha' && e.camada === 'SOP_TRAV_SEGURANCA').length).toBe(1);
    const np = corteDaTravessia(entrada({ pavimentada: false }))!;
    expect(textos(desenhosDaTravessia(np, ocupacao(), { perfil: MODELO.perfil }, 'mm-papel').entidades)).toContain('DISTÂNCIA DE SEGURANÇA DE 9 M,');
  });

  it('projeção a 85 graus: 85° e 95°; sem ângulo, nenhum texto de ângulo', () => {
    const d = 14 / Math.tan((85 * Math.PI) / 180);
    const c85 = corteDaTravessia(entrada({ o: ocupacao(85), postes: dois(d) }))!;
    expect(Math.abs(c85.L * Math.sin((85 * Math.PI) / 180) - 14)).toBeLessThan(0.01);
    const t = textos(desenhosDaTravessia(c85, ocupacao(85), { projecao: MODELO.projecao }, 'mm-papel').entidades);
    expect(t).toContain('85°');
    expect(t).toContain('95°');
    const tn = textos(desenhosDaTravessia(c, ocupacao(null), { projecao: MODELO.projecao }, 'mm-papel').entidades);
    expect(tn.filter((s) => s.includes('°'))).toEqual([]);
  });

  it('projeção: cotas de faixa e pista, diâmetro do cabo e ponto mais baixo; sem cabo não sai o diâmetro', () => {
    const t = textos(desenhosDaTravessia(c, ocupacao(), { projecao: MODELO.projecao }, 'mm-papel').entidades);
    expect(t.filter((s) => s === 'FD = 20,00 m').length).toBe(2);
    expect(t).toContain('LP = 6,00 m');
    expect(t).toContain(`Ø ${c.cabo!.diametroMm.toFixed(2).replace('.', ',')} mm`);
    expect(t).toContain('PONTO MAIS BAIXO');
    const sc = corteDaTravessia(entrada({ cabo: null, manual: { flecha: 0.25, peso: 0.5 } }))!;
    const ts = textos(desenhosDaTravessia(sc, ocupacao(), { projecao: MODELO.projecao }, 'mm-papel').entidades);
    expect(ts.some((s) => s.startsWith('Ø'))).toBe(false);
  });

  it('projeção: limites e eixo nas camadas certas', () => {
    const r = desenhosDaTravessia(c, ocupacao(), { projecao: MODELO.projecao }, 'mm-papel').entidades;
    expect(r.filter((e) => e.t === 'linha' && e.camada === 'SOP_TRAV_LIMITE').length).toBe(2);
    expect(r.filter((e) => e.t === 'linha' && e.camada === 'SOP_TRAV_EIXO').length).toBe(1);
  });
});

describe('lado de cada poste nos desenhos', () => {
  const c = corteDaTravessia(entrada())!;
  const corteDe = (cc = c) => desenhosDaTravessia(cc, ocupacao(), { corte: MODELO.corte }, 'mm-papel').entidades;
  const xTexto = (es: EntidadeNova[], t: string): number => {
    const e = es.find((x) => x.t === 'texto' && x.texto === t);
    if (!e || e.t !== 'texto') throw new Error('sem o texto ' + t);
    return e.ponto[0];
  };
  const yTexto = (es: EntidadeNova[], t: string): number => {
    const e = es.find((x) => x.t === 'texto' && x.texto === t);
    if (!e || e.t !== 'texto') throw new Error('sem o texto ' + t);
    return e.ponto[1];
  };

  it('corte: P1 à esquerda do eixo e P2 à direita; A1 e B1 à esquerda, A2 e B2 à direita', () => {
    const es = corteDe();
    const eixoX = (es.find((e) => e.t === 'linha' && e.camada === 'SOP_TRAV_EIXO') as Extract<EntidadeNova, { t: 'linha' }>).pts[0][0];
    const postes = es.filter((e): e is Extract<EntidadeNova, { t: 'linha' }> => e.t === 'linha' && e.camada === 'SOP_TRAV_DESENHO' && !!e.fechada && e.pts.length === 4)
      .map((e) => (Math.min(...e.pts.map((p) => p[0])) + Math.max(...e.pts.map((p) => p[0]))) / 2).sort((a, b) => a - b);
    expect(postes.length).toBe(2);
    expect(postes[0]).toBeLessThan(eixoX);
    expect(postes[1]).toBeGreaterThan(eixoX);
    const nomes = es.filter((e) => e.t === 'texto' && e.texto.startsWith('POSTE P'));
    const nx = (n: string) => (nomes.find((e) => e.t === 'texto' && e.texto.startsWith('POSTE ' + n)) as Extract<EntidadeNova, { t: 'texto' }>).ponto[0];
    expect(nx('P1')).toBeLessThan(eixoX);
    expect(nx('P2')).toBeGreaterThan(eixoX);
    expect(nx('P1')).toBeLessThan(nx('P2'));
    expect(xTexto(es, 'A1 = 11,00 m')).toBeLessThan(eixoX);
    expect(xTexto(es, 'A2 = 15,00 m')).toBeGreaterThan(eixoX);
    expect(xTexto(es, 'A1 = 11,00 m')).toBeLessThan(xTexto(es, 'A2 = 15,00 m'));
    expect(xTexto(es, 'B1 = 6,00 m')).toBeLessThan(xTexto(es, 'B2 = 2,00 m'));
    expect(xTexto(es, 'B1 = 6,00 m')).toBeLessThan(eixoX);
    expect(xTexto(es, 'B2 = 2,00 m')).toBeGreaterThan(eixoX);
  });

  it('trocar a ordem dos postes na entrada dá o mesmo desenho', () => {
    const inv = corteDaTravessia(entrada({ postes: [...dois()].reverse() }))!;
    expect(corteDe(inv)).toEqual(corteDe());
    const proj = (cc: typeof c) => desenhosDaTravessia(cc, ocupacao(), { projecao: MODELO.projecao, perfil: MODELO.perfil }, 'mm-papel').entidades;
    expect(proj(inv)).toEqual(proj(c));
  });

  it('projeção a 85 graus: P1 embaixo (y menor) e P2 em cima; 85° à direita de 95° (o agudo fica do lado do sentido do km)', () => {
    const d = 14 / Math.tan((85 * Math.PI) / 180);
    const c85 = corteDaTravessia(entrada({ o: ocupacao(85), postes: dois(d) }))!;
    const es = desenhosDaTravessia(c85, ocupacao(85), { projecao: MODELO.projecao }, 'mm-papel').entidades;
    expect(yTexto(es, 'P1')).toBeLessThan(yTexto(es, 'P2'));
    expect(xTexto(es, 'P1')).toBeLessThan(xTexto(es, 'P2'));
    expect(xTexto(es, '85°')).toBeGreaterThan(xTexto(es, '95°'));
  });
});

// Textos sem se cruzar (T5b): a conferência no ZWCAD mostrou textos fora dos quadros e uns sobre os outros.
// Exceções (texto | camada da linha) que são de propósito: nenhuma. As chamadas de cota que passam por baixo de um texto ganham
// um vão em volta dele (como a máscara de texto das cotas do CAD), então não há linha cortando texto.
const EXCECOES_TEXTO_LINHA: string[] = [];
describe('corte AA: B2 fora das linhas de chamada', () => {
  it('nenhuma linha de cota passa (nem chega a menos de 0,45 mm) pela caixa do texto B2, que tem a vírgula descendo da base', () => {
    for (const cc of [corteDaTravessia(entrada())!, corteDaTravessia(entrada({ plataforma: 6.02, postes: dois(0, 6.11, 1.87, 6.02) }))!]) {
      for (const [u, caixa] of [['mm-papel', MODELO.corte], ['metro-1:1000', METRO.corte]] as const) {
        const es = desenhosDaTravessia(cc, ocupacao(), { corte: caixa }, u).entidades;
        const t = es.find((e) => e.t === 'texto' && e.texto.startsWith('B2 = '))!;
        const b = limitesDaEntidade(t);
        for (const e of es) {
          if (e.t !== 'linha' || e.camada !== 'SOP_TRAV_COTA') continue;
          for (let i = 0; i + 1 < e.pts.length; i++) {
            const [p, q] = e.pts.slice(i, i + 2);
            const x0 = Math.min(p[0], q[0]), x1 = Math.max(p[0], q[0]), y0 = Math.min(p[1], q[1]), y1 = Math.max(p[1], q[1]);
            expect(x1 < b[0] - 0.05 || x0 > b[2] + 0.05 || y1 < b[1] - 0.45 || y0 > b[3] + 0.45, `${u} linha ${p}-${q}`).toBe(true);
          }
        }
      }
    }
  });
});

describe('desenhosDaTravessia: textos sem cruzar', () => {
  const dAng = (g: number): number => 14 / Math.tan((g * Math.PI) / 180);
  const casos: [string, CorteTravessia, OcupacaoSop][] = [
    ['sintético', corteDaTravessia(entrada())!, ocupacao()],
    ['caso do brief', corteDaTravessia(entrada({ plataforma: 6.02, postes: dois(0, 6.11, 1.87, 6.02) }))!, ocupacao()],
    ['85 graus', corteDaTravessia(entrada({ o: ocupacao(85), postes: dois(dAng(85)) }))!, ocupacao(85)],
    ['60 graus', corteDaTravessia(entrada({ o: ocupacao(60), postes: dois(Math.sqrt((14 / Math.sin(Math.PI / 3)) ** 2 - 14 ** 2)) }))!, ocupacao(60)],
    ['sem ângulo', corteDaTravessia(entrada())!, ocupacao(null)],
    ['MT (CAA 4)', corteDaTravessia(entrada({ cabo: caboTravessia('CAA 4') }))!, ocupacao()],
    ['sem cabo', corteDaTravessia(entrada({ cabo: null, manual: { flecha: 0.25, peso: 0.5 } }))!, ocupacao()],
    ['não pavimentada, cotas informadas', corteDaTravessia(entrada({ pavimentada: false, cotas: { postes: [1, 1.5], pista: 0.5 } }))!, ocupacao()],
    ['postes longe (B1 12, B2 9)', corteDaTravessia(entrada({ postes: dois(0, 12, 9) }))!, ocupacao()],
  ];
  for (const [nome, caixas] of [['mm-papel', MODELO], ['metro-1:1000', METRO]] as const) {
    for (const [rotuloCaso, caso, oc] of casos) {
      for (const f of FIGURAS) {
        const es = desenhosDaTravessia(caso, oc, { [f]: caixas[f] }, nome).entidades;
        it(`${f} em ${nome} (${rotuloCaso}): dentro da caixa, nenhum par de textos se cruza`, () => {
          dentro(es, caixas[f]);
          expect(textosCruzados(es, true)).toEqual([]);
        });
        it(`${f} em ${nome} (${rotuloCaso}): nenhum texto cruza linha, fora da lista de exceções`, () => {
          expect(textosSobreLinhas(es, true).filter((x) => !EXCECOES_TEXTO_LINHA.includes(x.split(' | caixa')[0]))).toEqual([]);
        });
      }
    }
  }
});
