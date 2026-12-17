import { describe, expect, it } from 'vitest';
import { acharRiosDxf } from '../src/nucleo/rio-dxf.ts';

// desenho inventado, montado em texto
type Par = [number, string | number];
const X = 500000;
const Y = 9500000;
const texto = (pares: Par[]) => pares.map(([c, v]) => `${String(c).padStart(3)}\n${v}`).join('\n') + '\n';
const montar = (e: Par[], blocos: Par[] = []) => new TextEncoder().encode(texto([
  [0, 'SECTION'], [2, 'HEADER'], [9, '$ACADVER'], [1, 'AC1027'], [0, 'ENDSEC'],
  [0, 'SECTION'], [2, 'BLOCKS'], ...blocos, [0, 'ENDSEC'],
  [0, 'SECTION'], [2, 'ENTITIES'], ...e, [0, 'ENDSEC'], [0, 'EOF'],
]));
const poli = (camada: string, pts: [number, number][], mais: Par[] = []): Par[] => [
  [0, 'LWPOLYLINE'], [8, camada], ...mais, [90, pts.length], [70, 0], ...pts.flatMap(([x, y]): Par[] => [[10, x], [20, y]]),
];
const PTS: [number, number][] = [[X, Y], [X + 50, Y + 20], [X + 90, Y + 80]];
const bloco = (nome: string, e: Par[], base: [number, number] = [0, 0]): Par[] => [
  [0, 'BLOCK'], [8, '0'], [2, nome], [70, 0], [10, base[0]], [20, base[1]], [3, nome], ...e, [0, 'ENDBLK'], [8, '0'],
];
const insert = (nome: string, camada: string, x: number, y: number, mais: Par[] = []): Par[] => [
  [0, 'INSERT'], [8, camada], [2, nome], [10, x], [20, y], ...mais,
];

describe('acharRiosDxf', () => {
  it('polilinha na camada RIO: os mesmos pontos', () => {
    expect(acharRiosDxf(montar(poli('RIO', PTS)))).toEqual([PTS]);
  });

  it.each(['RIO', 'Rios', 'RIACHO 01', 'RIO2', 'CÓRREGO', 'MARGEM-RIO', 'EIXO_RIO_01'])('camada %s vale', (c) => {
    expect(acharRiosDxf(montar(poli(c, PTS)))).toHaveLength(1);
  });

  it.each(['PROPRIO', 'TERRITORIO', 'ESTRADA', 'RIOZINHO', '0'])('camada %s não é rio', (c) => {
    expect(acharRiosDxf(montar(poli(c, PTS)))).toEqual([]);
  });

  it('LINE e POLYLINE com VERTEX; a fechada volta ao começo', () => {
    const r = acharRiosDxf(montar([
      [0, 'LINE'], [8, 'RIO'], [10, X], [20, Y], [11, X + 10], [21, Y + 5],
      [0, 'POLYLINE'], [8, 'RIO'], [10, 0], [20, 0], [70, 1],
      ...PTS.flatMap(([x, y]): Par[] => [[0, 'VERTEX'], [8, 'RIO'], [10, x], [20, y]]), [0, 'SEQEND'], [8, 'RIO'],
    ]));
    expect(r).toEqual([[[X, Y], [X + 10, Y + 5]], [...PTS, PTS[0]]]);
  });

  it('SPLINE por pontos de controle: começa e termina nas pontas da curva e passa pelo meio certo', () => {
    // Bézier cúbica escrita como spline: no meio do caminho, (P0 + 3·P1 + 3·P2 + P3) / 8
    const c: [number, number][] = [[X, Y], [X + 10, Y + 80], [X + 90, Y + 80], [X + 100, Y]];
    const [r] = acharRiosDxf(montar([
      [0, 'SPLINE'], [8, 'RIACHO 01'], [70, 8], [71, 3], [72, 8], [73, 4], [74, 0],
      ...[0, 0, 0, 0, 1, 1, 1, 1].map((k): Par => [40, k]),
      ...c.flatMap(([x, y]): Par[] => [[10, x], [20, y], [30, 0]]),
    ]));
    expect(Math.hypot(r[0][0] - X, r[0][1] - Y)).toBeLessThan(0.5);
    expect(Math.hypot(r[r.length - 1][0] - X - 100, r[r.length - 1][1] - Y)).toBeLessThan(0.5);
    expect(r).toHaveLength(9);
    expect(r[4][0]).toBeCloseTo(X + 50, 6);
    expect(r[4][1]).toBeCloseTo(Y + 60, 6);
  });

  it('SPLINE com pontos de ajuste usa esses pontos', () => {
    expect(acharRiosDxf(montar([
      [0, 'SPLINE'], [8, 'RIO'], [70, 8], [71, 3], ...PTS.flatMap(([x, y]): Par[] => [[11, x], [21, y], [31, 0]]),
    ]))).toEqual([PTS]);
  });

  it('bloco com escala 2 e giro de 90°: o ponto local (10, 0) cai 20 m acima da inserção', () => {
    const b = bloco('R', [[0, 'LINE'], [8, 'RIO'], [10, 0], [20, 0], [11, 10], [21, 0]]);
    const [r] = acharRiosDxf(montar(insert('R', 'OUTRA', X, Y, [[41, 2], [42, 2], [50, 90]]), b));
    expect(r[0]).toEqual([X, Y]);
    expect(r[1][0]).toBeCloseTo(X, 6);
    expect(r[1][1]).toBeCloseTo(Y + 20, 6);
  });

  it('bloco com ponto de base: ele cai na inserção', () => {
    const b = bloco('R', [[0, 'LINE'], [8, 'RIO'], [10, 5], [20, 5], [11, 15], [21, 5]], [5, 5]);
    expect(acharRiosDxf(montar(insert('R', 'OUTRA', X, Y), b))).toEqual([[[X, Y], [X + 10, Y]]]);
  });

  it('dentro do bloco, a camada 0 herda a da inserção; outra camada não herda', () => {
    const b = bloco('R', [...poli('0', [[0, 0], [10, 0]]), ...poli('COTA', [[0, 0], [99, 0]])]);
    expect(acharRiosDxf(montar(insert('R', 'RIO', X, Y), b))).toEqual([[[X, Y], [X + 10, Y]]]);
    expect(acharRiosDxf(montar(insert('R', 'PLANTA', X, Y), b))).toEqual([]);
  });

  it('bloco dentro de bloco vale; bloco que chama a si mesmo não trava', () => {
    const b = [...bloco('D', poli('RIO', [[0, 0], [10, 0]])), ...bloco('F', insert('D', '0', 100, 0)), ...bloco('L', insert('L', 'RIO', 1, 1))];
    expect(acharRiosDxf(montar([...insert('F', '0', X, Y), ...insert('L', '0', X, Y)], b))).toEqual([[[X + 100, Y], [X + 110, Y]]]);
  });

  it('o que está na folha de impressão fica fora', () => {
    expect(acharRiosDxf(montar(poli('RIO', PTS, [[67, 1]])))).toEqual([]);
  });

  it('bloco que ninguém insere não conta; desenho sem rio dá lista vazia', () => {
    expect(acharRiosDxf(montar([], bloco('R', poli('RIO', PTS))))).toEqual([]);
  });
});
