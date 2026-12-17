import { describe, expect, it } from 'vitest';
import type { Pt, Rede } from '../src/nucleo/tipos.ts';
import { BORDA_CURTA, poligonoDoRio, sugerirMargem, temOutrosTrechos, type MargemRio } from '../src/nucleo/margem.ts';
import { faixaDoRio } from '../src/regras/faixas.ts';
import { G } from '../src/nucleo/geom.ts';

// tudo inventado, em metros, perto de (500000, 9500000)
const X = 500000;
const Y = 9500000;
const pt = (x: number, y: number): Pt => [X + x, Y + y];
const rede = (...linhas: Pt[][]): Rede => ({
  origem: 'dxf', postes: [],
  vaos: linhas.map((pts, i) => ({ id: `v${i}`, pts, camada: 'C', tipo: 'MT', situacao: 'novo', motivo: '' })),
});
const CAIXA: [number, number, number, number] = [X - 500, Y - 500, X + 500, Y + 500];
const RETO = [pt(0, -300), pt(0, 300)];
const REDE = rede([pt(60, 0), pt(60, 100)]);
const xs = (m: MargemRio): number[] => m.borda.map((p) => p[0] - X);

describe('faixaDoRio', () => {
  it.each([[9, 30], [10, 50], [15, 50], [50, 50], [51, 100], [200, 100], [201, 200], [600, 200], [601, 500]])('rio de %i m: faixa de %i m', (rio, faixa) => {
    expect(faixaDoRio(rio)).toBe(faixa);
  });
});

describe('sugerirMargem', () => {
  it('rio reto: a borda fica a meia largura do meio, do lado da rede, e o polígono cobre o rio todo', () => {
    const m = sugerirMargem([RETO], 15, REDE, CAIXA)!;
    expect(m.ajustada).toBe(false);
    expect(m.larguraRio).toBe(15);
    expect(m.borda.length).toBeGreaterThanOrEqual(BORDA_CURTA);
    for (const x of xs(m)) expect(x).toBeCloseTo(7.5, 2);
    const env = G.envelope(G.poligono(poligonoDoRio(m)![0]));
    expect(env[0] - X).toBeCloseTo(-7.5, 2);
    expect(env[2] - X).toBeCloseTo(7.5, 2);
  });

  it('vale também com o rio desenhado no outro sentido e com a rede do outro lado', () => {
    for (const linha of [RETO, [...RETO].reverse()]) {
      for (const lado of [60, -60]) {
        const m = sugerirMargem([linha], 15, rede([pt(lado, 0), pt(lado, 100)]), CAIXA)!;
        for (const x of xs(m)) expect(x).toBeCloseTo(Math.sign(lado) * 7.5, 2);
        const env = G.envelope(G.poligono(poligonoDoRio(m)![0]));
        expect([env[0] - X, env[2] - X].map((v) => Math.round(v * 10) / 10)).toEqual([-7.5, 7.5]);
      }
    }
  });

  it('sem a largura do rio: a borda é a linha da fonte e não há polígono', () => {
    const m = sugerirMargem([RETO], null, REDE, CAIXA)!;
    for (const x of xs(m)) expect(x).toBeCloseTo(0, 2);
    expect(poligonoDoRio(m)).toBeNull();
  });

  it('rio que cruza a rede ainda tem sugestão', () => {
    const m = sugerirMargem([RETO], 15, rede([pt(-50, 0), pt(80, 0)]), CAIXA)!;
    expect(m).not.toBeNull();
    for (const x of xs(m)) expect(Math.abs(x)).toBeCloseTo(7.5, 2);
    expect(poligonoDoRio(m)).not.toBeNull();
  });

  it('várias linhas: vale a mais próxima da rede', () => {
    const m = sugerirMargem([[pt(-90, -300), pt(-90, 300)], RETO], 10, REDE, CAIXA)!;
    for (const x of xs(m)) expect(x).toBeCloseTo(5, 2);
  });

  it('linhas que se emendam viram uma borda só, e o rio longo é cortado perto da rede', () => {
    const m = sugerirMargem([[pt(0, -9000), pt(0, 10)], [pt(0, 10), pt(0, 9000)]], 10, REDE, CAIXA)!;
    const ys = m.borda.map((p) => p[1] - Y);
    expect(Math.min(...ys)).toBeCloseTo(-600, 1);
    expect(Math.max(...ys)).toBeCloseTo(600, 1);
  });

  it('afluente que encosta no rio: a margem segue o rio principal inteiro, em qualquer ordem das linhas', () => {
    const paralela = rede([pt(40, -300), pt(40, 300)]);
    const rio = [pt(0, -900), pt(0, 100), pt(0, 900)];
    for (const afluente of [[pt(0, 100), pt(-60, 160), pt(-200, 200)], [pt(-200, 200), pt(-60, 160), pt(0, 100)]]) {
      for (const linhas of [[rio, afluente], [afluente, rio], [afluente, rio.slice(0, 2), rio.slice(1)]]) {
        const ys = sugerirMargem(linhas, 10, paralela, CAIXA)!.borda.map((p) => p[1] - Y);
        expect(Math.min(...ys)).toBeCloseTo(-600, 1);
        expect(Math.max(...ys)).toBeCloseTo(600, 1);
        expect(temOutrosTrechos(linhas, paralela, CAIXA)).toBe(true);
      }
    }
  });

  it('dois trechos quase à mesma distância: vale o que acompanha mais a rede', () => {
    const paralela = rede([pt(40, -300), pt(40, 300)]);
    const curto = [pt(79, -300), pt(200, -300)]; // só a ponta chega perto da rede, 1 m mais perto que o rio
    for (const linhas of [[curto, RETO], [RETO, curto]]) {
      for (const x of xs(sugerirMargem(linhas, 10, paralela, CAIXA)!)) expect(x).toBeCloseTo(5, 2);
    }
  });

  it('rio com curva: todo ponto da borda fica a meia largura do meio, sem laço', () => {
    const curva: Pt[] = Array.from({ length: 41 }, (_, i) => pt(30 * Math.sin(i / 4), i * 10 - 200));
    const m = sugerirMargem([curva], 15, REDE, CAIXA)!;
    for (const p of m.borda) {
      const d = G.distancia(G.ponto(p), G.linha(curva));
      expect(d).toBeGreaterThan(7.5 - 2.1); // 2 m é a folga da simplificação
      expect(d).toBeLessThan(7.5 + 4);
    }
    expect(poligonoDoRio(m)).not.toBeNull();
  });

  it('sem linha, ou com a linha fora da caixa, não há sugestão', () => {
    expect(sugerirMargem([], 15, REDE, CAIXA)).toBeNull();
    expect(sugerirMargem([[pt(5000, 0), pt(5000, 100)]], 15, REDE, CAIXA)).toBeNull();
  });
});

describe('poligonoDoRio', () => {
  const margem = (borda: Pt[], larguraRio: number | null = 15, lado: 1 | -1 = 1): MargemRio => ({ borda, larguraRio, lado, ajustada: true });

  it('borda em oito não lança: nada ou só polígonos válidos', () => {
    const oito = margem([pt(0, 0), pt(100, 100), pt(100, 0), pt(0, 100)]);
    expect(() => poligonoDoRio(oito)).not.toThrow();
    for (const an of poligonoDoRio(oito) ?? []) expect(G.valido(G.poligono(an))).toBe(true);
    expect(poligonoDoRio(oito)).toBeNull(); // a tela pede para ajustar: polígono pela metade seria conta errada
  });

  it.each([1, -1] as const)('curva fechada (raio menor que a largura), lado %i: o rio encosta na borda inteira', (lado) => {
    const borda: Pt[] = [pt(0, 100), pt(0, 10), pt(3, 3), pt(10, 0), pt(17, 3), pt(20, 10), pt(20, 100)];
    const r = poligonoDoRio(margem(borda, 40, lado));
    expect(r).not.toBeNull();
    const g = G.uniao(r!.map((an) => G.poligono(an)));
    for (let f = 0; f <= 1; f += 0.02) expect(G.distancia(g, G.ponto(G.noMeio(borda, f)))).toBeLessThan(0.05);
  });

  it('borda com menos de 2 pontos, ou com os pontos no mesmo lugar, não tem polígono', () => {
    expect(poligonoDoRio(margem([pt(0, 0)]))).toBeNull();
    expect(poligonoDoRio(margem([pt(0, 0), pt(0, 0)]))).toBeNull();
  });
});
