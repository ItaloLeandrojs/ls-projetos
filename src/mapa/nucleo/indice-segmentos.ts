// Índice dos segmentos de uma lista de arestas numa grade, para achar a aresta mais perto de um ponto sem testar
// todos os segmentos. A resposta é exatamente a da busca de todos os segmentos (encaixarTodos): o mesmo segmento,
// e em empate de distância vence o primeiro na ordem das arestas e dos pontos.
import type { Aresta, Pt } from './tipos.ts';

export interface Encaixe { aresta: Aresta; ao: number; q: Pt; dist: number } // ao: metros de desenho desde a ponta a

const distancia = (p: Pt, q: Pt) => Math.hypot(q[0] - p[0], q[1] - p[1]);

function projetar(p: Pt, a: Pt, b: Pt): { t: number; q: Pt } {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const l2 = dx * dx + dy * dy;
  const t = l2 === 0 ? 0 : Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l2));
  return { t, q: [a[0] + t * dx, a[1] + t * dy] };
}

// a busca de sempre: todos os segmentos, vence o primeiro de menor distância
export function encaixarTodos(p: Pt, arestas: Aresta[]): Encaixe | null {
  let melhor: Encaixe | null = null;
  for (const aresta of arestas) {
    let ao = 0;
    for (let k = 1; k < aresta.pts.length; k++) {
      const { t, q } = projetar(p, aresta.pts[k - 1], aresta.pts[k]);
      const l = distancia(aresta.pts[k - 1], aresta.pts[k]);
      const dist = distancia(p, q);
      if (!melhor || dist < melhor.dist) melhor = { aresta, ao: ao + t * l, q, dist };
      ao += l;
    }
  }
  return melhor;
}

const LADO = 1000; // m: lado da célula da grade
const POUCAS = 64; // listas pequenas: a busca de sempre é mais barata que montar a grade
const FOLGA = 1; // m: a distância mínima de um anel é contada com esta folga (arredondamento)

interface Grade {
  x0: number; y0: number; nx: number; ny: number;
  celulas: Map<number, number[]>; // célula -> posições dos segmentos (na ordem)
  aresta: Int32Array; k: Int32Array; ao: Float64Array; // por posição: aresta, índice do ponto final, ao no início
}

const grades = new WeakMap<Aresta[], Grade>();

function montar(arestas: Aresta[]): Grade {
  let x0 = Infinity, y0 = Infinity;
  let total = 0;
  for (const a of arestas) {
    total += Math.max(0, a.pts.length - 1);
    for (const [x, y] of a.pts) {
      if (x < x0) x0 = x;
      if (y < y0) y0 = y;
    }
  }
  const aresta = new Int32Array(total), k = new Int32Array(total), ao = new Float64Array(total);
  const celulas = new Map<number, number[]>();
  let nx = 0, ny = 0;
  const pos: [number, number, number, number, number][] = [];
  let n = 0;
  arestas.forEach((a, i) => {
    let s = 0; // mesma soma da busca de sempre (ao += l, na ordem)
    for (let j = 1; j < a.pts.length; j++) {
      aresta[n] = i; k[n] = j; ao[n] = s;
      const [ax, ay] = a.pts[j - 1], [bx, by] = a.pts[j];
      const c0 = Math.floor((Math.min(ax, bx) - x0) / LADO), c1 = Math.floor((Math.max(ax, bx) - x0) / LADO);
      const r0 = Math.floor((Math.min(ay, by) - y0) / LADO), r1 = Math.floor((Math.max(ay, by) - y0) / LADO);
      pos.push([n, c0, c1, r0, r1]);
      nx = Math.max(nx, c1 + 1); ny = Math.max(ny, r1 + 1);
      s += distancia(a.pts[j - 1], a.pts[j]);
      n++;
    }
  });
  for (const [m, c0, c1, r0, r1] of pos) {
    for (let r = r0; r <= r1; r++) {
      for (let c = c0; c <= c1; c++) {
        const id = r * nx + c;
        const l = celulas.get(id);
        if (l) l.push(m);
        else celulas.set(id, [m]);
      }
    }
  }
  return { x0, y0, nx, ny, celulas, aresta, k, ao };
}

// aresta mais perto de p; null sem segmento nenhum
export function encaixar(p: Pt, arestas: Aresta[]): Encaixe | null {
  // listas pequenas, ou ponto inválido (NaN/Infinity vindo do arquivo): a busca de sempre, com o mesmo resultado
  if (arestas.length < POUCAS || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) return encaixarTodos(p, arestas);
  let g = grades.get(arestas);
  if (!g) {
    g = montar(arestas);
    grades.set(arestas, g);
  }
  if (g.aresta.length === 0) return null;
  const pc = Math.floor((p[0] - g.x0) / LADO), pr = Math.floor((p[1] - g.y0) / LADO);
  // anéis em volta da célula do ponto; cada anel r fica a pelo menos (r - 1) × LADO do ponto
  const rMax = Math.max(pc, g.nx - 1 - pc, pr, g.ny - 1 - pr, 0);
  let melhor = -1, melhorDist = Infinity, melhorT = 0, melhorQ: Pt = [0, 0];
  const testar = (m: number) => {
    const a = arestas[g!.aresta[m]], j = g!.k[m];
    const { t, q } = projetar(p, a.pts[j - 1], a.pts[j]);
    const dist = distancia(p, q);
    if (dist < melhorDist || (dist === melhorDist && m < melhor)) {
      melhor = m; melhorDist = dist; melhorT = t; melhorQ = q;
    }
  };
  for (let r = 0; r <= rMax; r++) {
    if (melhor >= 0 && (r - 1) * LADO - FOLGA > melhorDist) break;
    for (let row = pr - r; row <= pr + r; row++) {
      if (row < 0 || row >= g.ny) continue;
      const borda = row === pr - r || row === pr + r;
      for (let col = pc - r; col <= pc + r; col += borda ? 1 : 2 * r || 1) {
        if (col < 0 || col >= g.nx) continue;
        const l = g.celulas.get(row * g.nx + col);
        if (l) for (const m of l) testar(m);
      }
    }
  }
  const a = arestas[g.aresta[melhor]], j = g.k[melhor];
  const l = distancia(a.pts[j - 1], a.pts[j]);
  return { aresta: a, ao: g.ao[melhor] + melhorT * l, q: melhorQ, dist: melhorDist };
}
