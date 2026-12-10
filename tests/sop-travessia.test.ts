import { describe, expect, it } from 'vitest';
import { amarracaoProposta, corteComVermelho, corteDaTravessia, corteSemVermelho, type EntradaTravessia } from '../src/nucleo/sop-travessia.ts';
import type { OcupacaoSop, PosteSop, RotuloPoste } from '../src/nucleo/sop.ts';
import type { Poste, Pt, Rede, Vao } from '../src/nucleo/tipos.ts';
import { caboTravessia } from '../src/regras/cabos-travessia.ts';

// Caso sintético, nada de obra real: rodovia reta sobre o eixo x (km cresce para +x), esquerda = +y, faixa 20 + 20, pista 6,
// P1 (esquerdo) a 6 m do bordo, P2 (direito) a 2 m, cabo AM035T.
const eixo: Pt[] = [[-100, 0], [100, 0]];
const poste = (id: string, ponto: Pt): Poste => ({ id, ponto, numero: null, novo: true, coordEscrita: null, etiqueta: null });
const posteSop = (id: string, nome: string, ponto: Pt, lado: PosteSop['lado'], distBordo: number | null): PosteSop => ({
  poste: poste(id, ponto), nome, situacao: 'A IMPLANTAR', lado, distBordo, estado: 'A IMPLANTAR', fora: false, distLimite: 0,
});
function ocupacao(angulo: number | null = 90): OcupacaoSop {
  return {
    rodovia: 'CE-000', lado: 'esquerdo', kmIni: 1, kmFim: 1, tipo: 'travessia', tensao: 'BT', metros: 14, area: 0, largura: 20, fonteLargura: 'malha',
    angulo, eixo, limites: [[], []], larguras: [20, 20], vaos: [], avisos: [], trecho: { kmIni: 0, kmFim: 2, situacao: 'PAV', pavimento: 'CBUQ' },
    medida: 'malha SOP', pista: null,
  };
}
// deslocamento: metros que P2 anda ao longo da rodovia (ângulo diferente de 90 graus)
const dois = (desloca = 0): PosteSop[] => [
  posteSop('a', 'P1', [0, 9], 'esquerdo', 6),
  posteSop('b', 'P2', [desloca, -5], 'direito', 2),
];
const base = (extra: Partial<EntradaTravessia> = {}): EntradaTravessia => ({
  o: ocupacao(), postes: dois(), plataforma: 6, pavimentada: true, cabo: caboTravessia('AM035T'),
  amarracao: { P1: 9.85, P2: 8.65 }, ...extra,
});
const codigos = (c: ReturnType<typeof corteDaTravessia>) => c!.avisos.map((a) => [a.codigo, a.nivel]);

describe('corteDaTravessia: números do corte AA', () => {
  it('perpendicular: A1 = 11, A2 = 15, L = 14, flecha 0,25 e alturas nos bordos e na pista', () => {
    const c = corteDaTravessia(base())!;
    expect(c.B1).toBe(6); expect(c.LP).toBe(6); expect(c.B2).toBe(2);
    expect(c.A1).toBeCloseTo(11, 6);
    expect(c.A2).toBeCloseTo(15, 6);
    expect(c.FD).toEqual([20, 20]);
    expect(c.L).toBeCloseTo(14, 6);
    expect(c.cat.flecha).toBeCloseTo(0.25, 2);
    expect(c.sup).toEqual([9.85, 8.65]);
    expect(c.hBordo[0]).toBeCloseTo(9.08, 1);
    expect(Math.abs(c.hBordo[0] - 9.08)).toBeLessThanOrEqual(0.02);
    expect(Math.abs(c.hBordo[1] - 8.69)).toBeLessThanOrEqual(0.02);
    expect(Math.abs(c.hPista - 8.69)).toBeLessThanOrEqual(0.02);
    expect(c.xPista).toBeCloseTo(3, 1);
    expect(c.azul).toBeCloseTo(c.hPista - 7, 6);
    expect(codigos(c)).not.toContainEqual(['SOP_ALTURA_PISTA', 'vermelho']);
    expect(codigos(c)).toContainEqual(['SOP_ESTRUTURA', 'amarelo']);
  });

  it('ângulo de 60 graus: a projeção vale L·sen 60 e a flecha vem do vão real', () => {
    const desloca = Math.sqrt((14 / Math.sin(Math.PI / 3)) ** 2 - 14 ** 2);
    const c = corteDaTravessia(base({ o: ocupacao(60), postes: dois(desloca) }))!;
    expect(c.L).toBeGreaterThan(16);
    expect(Math.abs(c.B1 + c.LP + c.B2 - c.L * Math.sin(Math.PI / 3))).toBeLessThanOrEqual(0.01);
    const perp = corteDaTravessia(base())!;
    expect(c.cat.flecha).toBeGreaterThan(perp.cat.flecha);
    expect(c.cat.vao).toBeCloseTo(c.L, 6);
    expect(codigos(c).map((x) => x[0])).not.toContain('SOP_ANGULO');
  });

  it('ângulo fora de 60 a 90 dá amarelo SOP_ANGULO; ângulo nulo não dá aviso', () => {
    expect(codigos(corteDaTravessia(base({ o: ocupacao(45) }))!)).toContainEqual(['SOP_ANGULO', 'amarelo']);
    expect(codigos(corteDaTravessia(base({ o: ocupacao(null) }))!).map((x) => x[0])).not.toContain('SOP_ANGULO');
  });

  it('amarração baixa (6 m) dá vermelho SOP_ALTURA_PISTA', () => {
    const c = corteDaTravessia(base({ amarracao: { P1: 6, P2: 6 } }))!;
    expect(c.hPista).toBeLessThan(7);
    expect(codigos(c)).toContainEqual(['SOP_ALTURA_PISTA', 'vermelho']);
  });

  it('rodovia não pavimentada exige 9 m; pavimento não informado também (lado seguro)', () => {
    const np = corteDaTravessia(base({ pavimentada: false }))!;
    expect(codigos(np)).toContainEqual(['SOP_ALTURA_PISTA', 'vermelho']);
    expect(np.azul).toBeCloseTo(np.hPista - 9, 6);
    const sem = corteDaTravessia(base({ pavimentada: null }))!;
    expect(codigos(sem)).toContainEqual(['SOP_ALTURA_PISTA', 'vermelho']);
    expect(sem.avisos.find((a) => a.codigo === 'SOP_ALTURA_PISTA')!.texto).toContain('não foi informado');
  });

  it('trocar a ordem dos postes na entrada não troca A1 com A2', () => {
    const c = corteDaTravessia(base({ postes: [...dois()].reverse() }))!;
    expect(c.p1.nome).toBe('P1');
    expect(c.A1).toBeCloseTo(11, 6);
    expect(c.A2).toBeCloseTo(15, 6);
  });

  it('mais de um poste de um lado: vale o mais perto do eixo', () => {
    const extra = posteSop('c', 'P3', [0, 30], 'esquerdo', 27);
    const c = corteDaTravessia(base({ postes: [extra, ...dois()] }))!;
    expect(c.p1.nome).toBe('P1');
  });

  it('sem poste de um dos lados, sem largura da pista ou fora da travessia: null', () => {
    expect(corteDaTravessia(base({ postes: [dois()[0]] }))).toBeNull();
    expect(corteDaTravessia(base({ plataforma: null }))).toBeNull();
    expect(corteDaTravessia(base({ postes: [dois()[0], posteSop('b', 'P2', [0, -5], 'direito', null)] }))).toBeNull();
    expect(corteDaTravessia(base({ o: { ...ocupacao(), tipo: 'paralelismo' } }))).toBeNull();
  });

  it('pista do CAD: a largura vem dela, não da plataforma digitada', () => {
    const o = { ...ocupacao(), medida: 'pista do CAD' as const, pista: { bordos: [[], []] as [Pt[][], Pt[][]], eixo, largura: 5.94 } };
    const c = corteDaTravessia(base({ o, plataforma: 8 }))!;
    expect(c.LP).toBeCloseTo(5.94, 6);
  });

  it('sem cotas tudo é 0; com cotas o cabo e o terreno acompanham os pés dos postes', () => {
    const plano = corteDaTravessia(base())!;
    expect(plano.hTerreno).toBeGreaterThan(0);
    const alto = corteDaTravessia(base({ cotas: { postes: [10, 10], pista: 10 } }))!;
    expect(alto.hBordo[0]).toBeCloseTo(plano.hBordo[0], 6);
    expect(alto.hPista).toBeCloseTo(plano.hPista, 6);
    expect(alto.hTerreno).toBeCloseTo(plano.hTerreno, 6);
    expect(alto.azul).toBeCloseTo(plano.azul + 10, 6);
    // pista 1 m mais baixa que os pés dos postes: o cabo fica 1 m mais alto sobre a pista
    const fundo = corteDaTravessia(base({ cotas: { postes: [0, 0], pista: -1 } }))!;
    expect(fundo.hPista).toBeCloseTo(plano.hPista + 1, 6);
  });

  it('altura mínima sobre o terreno: SOP_ALTURA_TERRENO vermelho abaixo de 5 m', () => {
    // amarração de 4 m: o cabo passa a menos de 5 m do terreno perto do poste
    const c = corteDaTravessia(base({ amarracao: { P1: 4, P2: 4 } }))!;
    expect(c.hTerreno).toBeLessThan(5);
    expect(codigos(c)).toContainEqual(['SOP_ALTURA_TERRENO', 'vermelho']);
  });

  it('mínimo sobre a pista no meio dela, não só nas pontas', () => {
    // amarração baixa no P1 e alta no P2 com flecha grande à mão: o ponto mais baixo cai dentro da pista
    const c = corteDaTravessia(base({ amarracao: { P1: 9, P2: 9 }, manual: { flecha: 1, peso: 0.7 } }))!;
    expect(c.xPista).toBeGreaterThan(-3);
    expect(c.xPista).toBeLessThan(3);
    expect(c.hPista).toBeLessThan(Math.min(c.hBordo[0], c.hBordo[1]));
  });
});

describe('amarracaoProposta (F3-4)', () => {
  const r12: RotuloPoste = { tipo: '600/12 N1' };
  it('600/12: BT sozinha 9,85; BT com MT 8,65; MT 10,00', () => {
    expect(amarracaoProposta(r12, false, 'BT')).toBeCloseTo(9.85, 6);
    expect(amarracaoProposta(r12, true, 'BT')).toBeCloseTo(8.65, 6);
    expect(amarracaoProposta(r12, false, 'MT')).toBeCloseTo(10, 6);
  });
  it('altura lida do número depois da barra (600/10,5)', () => {
    expect(amarracaoProposta({ tipo: '600/10,5 N1' }, false, 'BT')).toBeCloseTo(10.5 - (1.05 + 0.6) - 0.35, 6);
  });
  it('sem rótulo ou sem altura legível: 12 m', () => {
    expect(amarracaoProposta(undefined, false, 'BT')).toBeCloseTo(9.85, 6);
    expect(amarracaoProposta({}, false, 'BT')).toBeCloseTo(9.85, 6);
  });
});

describe('amarração proposta na entrada', () => {
  const vaoMT: Vao = { id: 'v1', pts: [[0, 9.5], [30, 9.5]], camada: 'X', tipo: 'MT', situacao: 'novo', motivo: '' };
  const rede: Rede = { origem: 'dxf', vaos: [vaoMT], postes: [] };
  const sem = (): EntradaTravessia => ({ ...base(), amarracao: undefined });

  it('sem rótulo: 12 m suposto e amarelo SOP_AMARRACAO_PROPOSTA que diz isso', () => {
    const c = corteDaTravessia(sem())!;
    expect(c.sup[0]).toBeCloseTo(9.85, 6);
    expect(c.poste).toEqual([12, 12]);
    expect(c.engaste[0]).toBeCloseTo(1.8, 6);
    const a = c.avisos.find((x) => x.codigo === 'SOP_AMARRACAO_PROPOSTA')!;
    expect(a.nivel).toBe('amarelo');
    expect(a.texto).toContain('P1');
    expect(a.texto).toContain('suposta');
  });

  it('com rótulos e MT perto de um poste: 9,85 no só BT e 8,65 no com MT; temMT por ponta a até 2 m', () => {
    const rotulos = new Map<string, RotuloPoste>([['a', { tipo: '600/12 N1' }], ['b', { tipo: '600/12 N1' }]]);
    // a MT termina a 0,5 m do P1 ('a' em [0, 9])
    const c = corteDaTravessia({ ...sem(), rotulos, rede })!;
    expect(c.sup).toEqual([8.65, 9.85]);
    const longe = corteDaTravessia({ ...sem(), rotulos, rede: { ...rede, vaos: [{ ...vaoMT, pts: [[0, 12], [30, 12]] }] } })!;
    expect(longe.sup).toEqual([9.85, 9.85]);
    expect(corteDaTravessia({ ...sem(), rotulos })!.sup).toEqual([9.85, 9.85]);
  });

  it('o digitado vale mais que a proposta e dispensa o aviso quando é de todos os postes', () => {
    const c = corteDaTravessia({ ...base(), alturaPoste: { P1: 11, P2: 11 } })!;
    expect(c.poste).toEqual([11, 11]);
    expect(c.avisos.map((x) => x.codigo)).not.toContain('SOP_AMARRACAO_PROPOSTA');
    const so1 = corteDaTravessia({ ...sem(), amarracao: { P1: 9 } })!;
    expect(so1.sup[0]).toBe(9);
    const a = so1.avisos.find((x) => x.codigo === 'SOP_AMARRACAO_PROPOSTA')!;
    expect(a.texto).toContain('P2');
    expect(a.texto).not.toContain('P1');
  });
});

describe('alturas comparadas arredondadas a 2 casas (revisão final, item 4)', () => {
  // flecha de 1 nm: o cabo fica a 6,999999999 m, que na tela e no documento é 7,00
  const nivel = (h: number, extra: Partial<EntradaTravessia> = {}) =>
    corteDaTravessia(base({ amarracao: { P1: h, P2: h }, manual: { flecha: 1e-9, peso: 0.7, ruptura: 1000 }, ...extra }))!;
  it('altura 6,99999999 contra 7 não dá vermelho; 6,99 dá', () => {
    const c = nivel(7);
    expect(c.hPista).toBeLessThan(7);
    expect(codigos(c)).not.toContainEqual(['SOP_ALTURA_PISTA', 'vermelho']);
    expect(codigos(nivel(6.99))).toContainEqual(['SOP_ALTURA_PISTA', 'vermelho']);
  });
  it('terreno: 4,999999999 contra 5 não dá vermelho; 4,99 dá', () => {
    const c = nivel(5);
    expect(c.hTerreno).toBeLessThan(5);
    expect(codigos(c)).not.toContainEqual(['SOP_ALTURA_TERRENO', 'vermelho']);
    expect(codigos(nivel(4.99))).toContainEqual(['SOP_ALTURA_TERRENO', 'vermelho']);
  });
});

describe('poste fora da faixa (revisão final, item 5)', () => {
  it('A1 negativo dá o amarelo SOP_POSTE_FORA_FAIXA com o nome do poste e o valor', () => {
    // faixa de 20 m de cada lado, pista de 6: P1 a 18 m do bordo fica a 20 - 3 - 18 = -1 m do limite
    const postes = [posteSop('a', 'P1', [0, 21], 'esquerdo', 18), posteSop('b', 'P2', [0, -5], 'direito', 2)];
    const c = corteDaTravessia(base({ postes }))!;
    expect(c.A1).toBeCloseTo(-1, 6);
    const a = c.avisos.find((x) => x.codigo === 'SOP_POSTE_FORA_FAIXA')!;
    expect(a.nivel).toBe('amarelo');
    expect(a.texto).toContain('P1');
    expect(a.texto).toContain('-1,00');
    expect(a.comoCorrigir).toContain('largura da faixa');
    expect(c.avisos.filter((x) => x.codigo === 'SOP_POSTE_FORA_FAIXA')).toHaveLength(1);
  });
  it('A2 negativo avisa do P2; os dois dentro da faixa não avisam', () => {
    const postes = [posteSop('a', 'P1', [0, 9], 'esquerdo', 6), posteSop('b', 'P2', [0, -25], 'direito', 20)];
    const c = corteDaTravessia(base({ postes }))!;
    expect(c.avisos.find((x) => x.codigo === 'SOP_POSTE_FORA_FAIXA')!.texto).toContain('P2');
    expect(codigos(corteDaTravessia(base())!).map((x) => x[0])).not.toContain('SOP_POSTE_FORA_FAIXA');
  });
});

describe('corteComVermelho e corteSemVermelho (revisão final, item 1)', () => {
  it('um ajudante só decide: vermelho no corte tira o corte do CAD geral', () => {
    const bom = corteDaTravessia(base())!;
    const ruim = corteDaTravessia(base({ amarracao: { P1: 6, P2: 6 } }))!;
    expect(corteComVermelho(bom)).toBe(false);
    expect(corteComVermelho(ruim)).toBe(true);
    expect(corteComVermelho(null)).toBe(false);
    expect(corteSemVermelho(bom)).toBe(bom);
    expect(corteSemVermelho(ruim)).toBeNull();
    expect(corteSemVermelho(null)).toBeNull();
  });
});
