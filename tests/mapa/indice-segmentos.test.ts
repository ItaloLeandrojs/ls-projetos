// A busca pela grade tem de dar exatamente o encaixe da busca em todos os segmentos (também em empate).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { carregarBase, type Buscar } from '../../src/mapa/nucleo/base';
import { encaixar, encaixarTodos } from '../../src/mapa/nucleo/indice-segmentos';
import type { Aresta, Pt } from '../../src/mapa/nucleo/tipos';

const buscarDoDisco: Buscar = async (c) => JSON.parse(readFileSync(join(process.cwd(), 'public', 'base', c), 'utf8'));

// gerador fixo (os mesmos pontos sempre)
function sorteio(semente: number) {
  let s = semente >>> 0;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 2 ** 32);
}

const igual = (p: Pt, arestas: Aresta[]) => {
  const novo = encaixar(p, arestas), velho = encaixarTodos(p, arestas);
  expect(novo?.aresta.id).toBe(velho?.aresta.id);
  expect(novo?.ao).toBe(velho?.ao);
  expect(novo?.q).toEqual(velho?.q);
  expect(novo?.dist).toBe(velho?.dist);
};

test('base do Cariri: 5000 pontos (dentro, na borda e bem longe) dão o mesmo encaixe da busca completa', async () => {
  const [x, y] = [465187, 9202433]; // Juazeiro do Norte (UTM 24S), sintético
  const base = await carregarBase({ x0: x - 40000, y0: y - 40000, x1: x + 40000, y1: y + 40000 }, buscarDoDisco, 20000);
  expect(base.arestas.length).toBeGreaterThan(1000);
  const r = sorteio(7);
  for (let i = 0; i < 5000; i++) {
    const longe = i % 10 === 0 ? 300000 : 70000;
    igual([x + (r() - 0.5) * 2 * longe, y + (r() - 0.5) * 2 * longe], base.arestas);
  }
  // em cima dos nós e no meio dos segmentos (distância 0, muitos empates entre arestas que se tocam)
  for (const a of base.arestas.slice(0, 800)) {
    igual(a.pts[0], base.arestas);
    const [p, q] = [a.pts[0], a.pts[1]];
    igual([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], base.arestas);
  }
}, 120000);

test('empate exato: vence a primeira aresta da lista, como na busca completa', () => {
  const linha = (id: number, y: number): Aresta => ({ id, a: id * 10, b: id * 10 + 1, ref: '', classe: 'tertiary', m: 100, pts: [[0, y], [100, y]] });
  const arestas = Array.from({ length: 100 }, (_, i) => linha(i, i % 2 === 0 ? 10 : -10)); // pares em cima, ímpares em baixo
  const e = encaixar([50, 0], arestas)!;
  expect(e.aresta.id).toBe(0);
  igual([50, 0], arestas);
  igual([50, 0], [...arestas].reverse());
});

test('lista vazia: null', () => {
  expect(encaixar([0, 0], [])).toBeNull();
  const vazias = Array.from({ length: 70 }, (_, i): Aresta => ({ id: i, a: 0, b: 0, ref: '', classe: 'tertiary', m: 0, pts: [[i, i]] }));
  expect(encaixar([0, 0], vazias)).toBeNull();
  expect(encaixarTodos([0, 0], vazias)).toBeNull();
});

test('ponto inválido (NaN ou Infinity) dá o mesmo da busca completa e não trava', () => {
  const arestas = Array.from({ length: 100 }, (_, i): Aresta => ({ id: i, a: 2 * i, b: 2 * i + 1, ref: '', classe: 'tertiary', m: 10, pts: [[i * 10, 0], [i * 10 + 5, 5]] }));
  for (const p of [[NaN, 0], [0, NaN], [Infinity, 0], [0, -Infinity]] as Pt[]) {
    expect(encaixar(p, arestas)).toEqual(encaixarTodos(p, arestas));
  }
});
