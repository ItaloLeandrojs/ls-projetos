// Ajuda dos testes de desenho da travessia: acha textos que se cruzam entre si ou que cruzam linhas (com a mesma estimativa de
// caixa que o desenho usa). Usado pelo teste público (caso sintético) e pelo privado (obra-travessia).
import type { Caixa } from '../src/nucleo/caso.ts';
import type { EntidadeNova } from '../src/nucleo/dxf-acrescentar.ts';
import { limitesDaEntidade } from '../src/nucleo/sop-travessia-desenho.ts';
import type { Pt } from '../src/nucleo/tipos.ts';

const FOLGA = 0.05; // a caixa é encolhida disto antes de testar (encostar não conta)

const encolher = (b: Caixa): Caixa => [b[0] + FOLGA, b[1] + FOLGA, b[2] - FOLGA, b[3] - FOLGA];
const eTexto = (e: EntidadeNova): boolean => e.t !== 'linha';
const rotulo = (e: EntidadeNova): string => (e.t === 'texto' ? e.texto : e.t === 'mtexto' ? e.linhas[0] : 'linha');

function caixasSeCruzam(a: Caixa, b: Caixa): boolean {
  return a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
}

/** Segmento (p, q) cruza o interior da caixa (Liang-Barsky). */
export function segmentoCruzaCaixa(p: Pt, q: Pt, c: Caixa): boolean {
  let t0 = 0, t1 = 1;
  const dx = q[0] - p[0], dy = q[1] - p[1];
  for (const [pp, qq] of [[-dx, p[0] - c[0]], [dx, c[2] - p[0]], [-dy, p[1] - c[1]], [dy, c[3] - p[1]]] as const) {
    if (pp === 0) { if (qq <= 0) return false; continue; }
    const r = qq / pp;
    if (pp < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; }
  }
  return t0 < t1;
}

/** Pares de textos com as caixas se cruzando. */
export function textosCruzados(es: EntidadeNova[], detalhe = false): string[] {
  const ts = es.filter(eTexto).map((e) => ({ e, b: encolher(limitesDaEntidade(e)) }));
  const r: string[] = [];
  for (let i = 0; i < ts.length; i++) for (let j = i + 1; j < ts.length; j++) {
    if (caixasSeCruzam(ts[i].b, ts[j].b)) r.push(`${rotulo(ts[i].e)} x ${rotulo(ts[j].e)}` + (detalhe ? ` | ${ts[i].b.map((v) => v.toFixed(1))} | ${ts[j].b.map((v) => v.toFixed(1))}` : ''));
  }
  return r;
}

/** Textos cujas caixas são cruzadas por um segmento de linha ou polilinha; "texto | camada" de cada um. */
export function textosSobreLinhas(es: EntidadeNova[], detalhe = false): string[] {
  const r: string[] = [];
  const linhas = es.filter((e): e is Extract<EntidadeNova, { t: 'linha' }> => e.t === 'linha');
  for (const e of es.filter(eTexto)) {
    const b = encolher(limitesDaEntidade(e));
    for (const l of linhas) {
      const n = l.pts.length;
      let cruza = false;
      for (let i = 0; i + 1 < n + (l.fechada ? 1 : 0) && !cruza; i++) cruza = segmentoCruzaCaixa(l.pts[i], l.pts[(i + 1) % n], b);
      if (cruza) { r.push(`${rotulo(e)} | ${l.camada}` + (detalhe ? ` | caixa ${b.map((v) => v.toFixed(1))} | linha ${l.pts.slice(0, 3).map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ')}` : '')); break; }
    }
  }
  return r;
}

/** Entidades que saem da caixa: texto pela caixa estimada, linha pelos vértices e pela espessura. Vazio = tudo dentro. */
export function foraDaCaixa(es: EntidadeNova[], c: Caixa): string[] {
  const r: string[] = [];
  for (const e of es) {
    const b = limitesDaEntidade(e);
    const pts = e.t === 'linha' ? e.pts : [];
    if (b[0] < c[0] - 1e-6 || b[1] < c[1] - 1e-6 || b[2] > c[2] + 1e-6 || b[3] > c[3] + 1e-6 || pts.some(([x, y]) => x < c[0] || x > c[2] || y < c[1] || y > c[3])) r.push(rotulo(e));
  }
  return r;
}
