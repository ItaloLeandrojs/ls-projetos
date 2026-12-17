// Sugestão de aterramento (orientação do Italo, 17/12/2026): todo CAD traz, ao lado, uma cópia do desenho pela metade do
// tamanho. Não é obra: os postes e vãos dela ficam fora da leitura. Nome de bloco e título variam de um CAD para outro; a
// marca é o texto com metade da letra e um gêmeo de texto igual no tamanho normal. Cada par dá o deslocamento da cópia
// (p' = 0,5 p + t). Só vale quando textos diferentes concordam e algum símbolo ou linha cai no lugar previsto; sem isso,
// nada é descartado.
import type { BlocoDxf, CotaDxf, DxfGeo, LinhaDxf, SetaDxf, TextoDxf } from './dxf.ts';
import type { Pt } from './tipos.ts';

const ESCALA = 0.5;
const TOL_ALTURA = 0.02; // razão entre as letras: 0,48 a 0,52
const TOL_CONCORDA = 1; // m: deslocamentos de dois pares
const TOL_LUGAR = 0.5; // m: símbolo ou vértice até o lugar previsto (nos DXFs reais, até 0,08 m)
const RAIO_TEXTO_MOVIDO = 10; // m: texto da cópia arrastado à mão (nos DXFs reais, até 6,1 m)
const MAX_PARES = 20_000; // texto repetido demais ("M" numa obra grande) não ajuda a achar a cópia

export interface Copia {
  textos: Set<TextoDxf>; blocos: Set<BlocoDxf>; linhas: Set<LinhaDxf>; cotas: Set<CotaDxf>; setas: Set<SetaDxf>;
  /** a letra é do tamanho da letra da cópia */
  letraDaCopia: (t: TextoDxf) => boolean;
}

const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const copiado = (p: Pt, t: Pt): Pt => [p[0] * ESCALA + t[0], p[1] * ESCALA + t[1]];
const chaveTexto = (t: TextoDxf) => t.linhas.join('\n').replace(/[^\S\n]+/g, ' ').trim();

interface Par { texto: string; copia: TextoDxf; t: Pt }

function paresDeTexto(d: DxfGeo): Par[] {
  const iguais = new Map<string, TextoDxf[]>();
  for (const t of d.textos) {
    const k = chaveTexto(t);
    if (!k || !t.altura) continue;
    const l = iguais.get(k);
    if (l) l.push(t); else iguais.set(k, [t]);
  }
  const r: Par[] = [];
  for (const [texto, l] of iguais) {
    if (l.length < 2 || l.length * l.length > MAX_PARES) continue;
    for (const copia of l) for (const normal of l) {
      if (Math.abs(copia.altura! / normal.altura! - ESCALA) > TOL_ALTURA) continue;
      r.push({ texto, copia, t: [copia.ponto[0] - normal.ponto[0] * ESCALA, copia.ponto[1] - normal.ponto[1] * ESCALA] });
    }
  }
  return r;
}

// deslocamentos em que pelo menos dois textos diferentes concordam, do mais votado para o menos
function deslocamentos(pares: Par[]): Pt[] {
  const votos = pares
    .map((p) => pares.filter((q) => dist(p.t, q.t) <= TOL_CONCORDA))
    .map((l) => ({ l, n: new Set(l.map((q) => q.texto)).size }))
    .filter((v) => v.n >= 2)
    .sort((a, b) => b.n - a.n);
  const r: Pt[] = [];
  for (const { l } of votos) {
    const t: Pt = [l.reduce((s, q) => s + q.t[0], 0) / l.length, l.reduce((s, q) => s + q.t[1], 0) / l.length];
    if (!r.some((x) => dist(x, t) <= 2 * TOL_CONCORDA)) r.push(t);
  }
  return r;
}

// dos itens, os que são cópia de outro: mesma chave e todos os pontos no lugar previsto
function copias<T>(itens: T[], ts: Pt[], chave: (x: T) => string, pontos: (x: T) => Pt[]): { achadas: Set<T>; porT: number[] } {
  const c = 2 * TOL_LUGAR;
  const celulas = new Map<string, T[]>();
  for (const x of itens) {
    const p = pontos(x)[0];
    const k = `${Math.floor(p[0] / c)},${Math.floor(p[1] / c)},${chave(x)}`;
    const l = celulas.get(k);
    if (l) l.push(x); else celulas.set(k, [x]);
  }
  const achadas = new Set<T>();
  const porT = ts.map((t) => {
    let n = 0;
    for (const normal of itens) {
      const previsto = pontos(normal).map((p) => copiado(p, t));
      if (dist(previsto[0], pontos(normal)[0]) <= 2 * TOL_LUGAR) continue; // a cópia cairia em cima do próprio original
      const cx = Math.floor(previsto[0][0] / c), cy = Math.floor(previsto[0][1] / c);
      for (let x = cx - 1; x <= cx + 1; x++) for (let y = cy - 1; y <= cy + 1; y++) {
        for (const q of celulas.get(`${x},${y},${chave(normal)}`) ?? []) {
          const ps = pontos(q);
          if (q !== normal && ps.length === previsto.length && ps.every((p, i) => dist(p, previsto[i]) <= TOL_LUGAR)) { achadas.add(q); n++; }
        }
      }
    }
    return n;
  });
  return { achadas, porT };
}

const prontas = new WeakMap<DxfGeo, Copia>();

/** O que no desenho é da sugestão de aterramento. A conta fica guardada por DXF aberto. */
export function copiaDaSugestao(d: DxfGeo): Copia {
  const pronta = prontas.get(d);
  if (pronta) return pronta;
  const pares = paresDeTexto(d);
  const doBloco = (b: BlocoDxf) => [b.ponto], daLinha = (l: LinhaDxf) => l.pts;
  const linhas = d.linhas.filter((l) => l.pts.length > 0);
  const candidatos = deslocamentos(pares);
  const nb = copias(d.blocos, candidatos, (b) => b.nome, doBloco).porT;
  const nl = copias(linhas, candidatos, (l) => l.camada, daLinha).porT;
  const ts = candidatos.filter((_, i) => nb[i] + nl[i] > 0);
  const textos = new Set(pares.filter((p) => ts.some((t) => dist(t, p.t) <= RAIO_TEXTO_MOVIDO)).map((p) => p.copia));
  const letras = [...new Set([...textos].map((t) => t.altura!))];
  const r: Copia = {
    textos,
    blocos: copias(d.blocos, ts, (b) => b.nome, doBloco).achadas,
    linhas: copias(linhas, ts, (l) => l.camada, daLinha).achadas,
    cotas: copias(d.cotas, ts, (c) => c.estilo, (c) => [c.p1, c.p2]).achadas,
    setas: copias(d.setas ?? [], ts, () => '', (s) => [s.ponta, s.cauda]).achadas,
    letraDaCopia: (t) => t.altura !== undefined && letras.some((h) => Math.abs(t.altura! / h - 1) <= TOL_ALTURA),
  };
  prontas.set(d, r);
  return r;
}
