import { describe, expect, it } from 'vitest';
import { deUtm, paraUtm } from '../src/nucleo/utm.ts';
import type { Pt } from '../src/nucleo/tipos.ts';
import { MAX_QUADROS, quadroAcima, quadrosVisiveis, ZOOM_MAX, type Quadro } from '../src/tela/satelite.ts';

// lugar inventado
const CAIXA: [number, number, number, number] = [500000, 9500000, 500600, 9500400];
const GRAUS = 180 / Math.PI;
// canto (u, v) do quadro, pela conta da grade da internet (Web Mercator)
function canto(q: Quadro, u: number, v: number): Pt {
  const n = 2 ** q.z;
  return paraUtm(((q.x + u) / n) * 360 - 180, Math.atan(Math.sinh(Math.PI * (1 - (2 * (q.y + v)) / n))) * GRAUS);
}
// a matriz já vem com o y do SVG (norte para cima = negativo)
const pelaMatriz = ({ matriz: [a, b, c, d, e, f] }: Quadro, u: number, v: number): Pt => [a * u + c * v + e, -(b * u + d * v + f)];
const longe = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);

describe('quadros do satélite', () => {
  it('a matriz põe cada canto do quadro no lugar certo, com menos de 1 cm de erro', () => {
    for (const caixa of [CAIXA, [300000, 9200000, 300500, 9200300] as typeof CAIXA, [690000, 9690000, 690500, 9690300] as typeof CAIXA]) {
      const qs = quadrosVisiveis(caixa, 1200);
      expect(qs.length).toBeGreaterThan(0);
      for (const q of qs) {
        expect(q.z).toBe(18);
        for (const [u, v] of [[0, 0], [1, 0], [0, 1], [1, 1], [0.5, 0.5]]) expect(longe(canto(q, u, v), pelaMatriz(q, u, v))).toBeLessThan(0.01);
      }
    }
  });

  it('os quadros cobrem a caixa toda', () => {
    for (const largura of [300, 1200, 4000]) {
      const qs = quadrosVisiveis(CAIXA, largura);
      const tem = new Set(qs.map((q) => `${q.x}/${q.y}`));
      for (let i = 0; i <= 12; i++) {
        for (let j = 0; j <= 12; j++) {
          const [lon, lat] = deUtm([CAIXA[0] + (i / 12) * (CAIXA[2] - CAIXA[0]), CAIXA[1] + (j / 12) * (CAIXA[3] - CAIXA[1])]);
          const n = 2 ** qs[0].z;
          const x = Math.floor(((lon + 180) / 360) * n);
          const y = Math.floor(((1 - Math.asinh(Math.tan(lat / GRAUS)) / Math.PI) / 2) * n);
          expect(tem.has(`${x}/${y}`)).toBe(true);
        }
      }
    }
  });

  it('o zoom nunca passa de 18 e nunca são mais de 80 quadros', () => {
    expect(ZOOM_MAX).toBe(18);
    expect(MAX_QUADROS).toBe(80);
    for (const lado of [20, 200, 2000, 20000, 200000, 2000000]) {
      for (const px of [400, 1366, 3840, 20000]) {
        const qs = quadrosVisiveis([500000 - lado / 2, 9500000 - lado / 2, 500000 + lado / 2, 9500000 + lado / 2], px);
        expect(qs.length).toBeGreaterThan(0);
        expect(qs.length).toBeLessThanOrEqual(80);
        for (const q of qs) expect(q.z).toBeLessThanOrEqual(18);
      }
    }
  });

  it('o endereço só tem zoom, linha e coluna, no servidor da Esri, e pede erro no lugar do quadro cinza', () => {
    const [q] = quadrosVisiveis(CAIXA, 1200);
    expect(q.url).toBe(`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${q.z}/${q.y}/${q.x}?blankTile=false`);
  });

  it('o quadro de cima cobre o de baixo: um zoom a menos, no mesmo lugar', () => {
    for (const q of quadrosVisiveis(CAIXA, 1200)) {
      const p = quadroAcima(q)!;
      expect([p.z, p.x, p.y]).toEqual([q.z - 1, Math.floor(q.x / 2), Math.floor(q.y / 2)]);
      expect(longe(canto(q, 0, 0), pelaMatriz(p, (q.x % 2) / 2, (q.y % 2) / 2))).toBeLessThan(0.05);
    }
    let q: Quadro | null = quadrosVisiveis(CAIXA, 1200)[0];
    for (let z = q.z; z >= 0; z--) { expect(q!.z).toBe(z); q = quadroAcima(q!); }
    expect(q).toBeNull(); // acima do mundo inteiro não há nada
  });

  it('caixa sem tamanho não pede nada', () => {
    expect(quadrosVisiveis([0, 0, 0, 0], 1200)).toEqual([]);
    expect(quadrosVisiveis([NaN, 0, 10, 10], 1200)).toEqual([]);
  });
});
