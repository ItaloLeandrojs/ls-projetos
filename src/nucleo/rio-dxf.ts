// O rio desenhado no CAD: linhas nas camadas com nome de rio, riacho ou córrego, também em SPLINE e dentro de bloco.
// Leitor separado do dxf.ts (que não lê SPLINE nem o conteúdo de bloco) para não mudar a leitura da rede.
import type { Pt } from './tipos.ts';
import { semAcento } from './areas.ts';
import { decodificar } from './dxf.ts';

const RE_RIO = /\b(RIO|RIOS|RIACHO|RIACHOS|CORREGO)\d*\b/;
const RE_TEM_RIO = /(?<![A-ZÀ-Ú])(RIO|RIACHO|C[OÓ]RREGO)/i;
const MAX_NIVEIS = 2; // bloco dentro de bloco
const PASSOS = 8; // pontos por trecho da SPLINE

// o sublinhado separa palavras no nome da camada (EIXO_RIO_01)
const camadaDeRio = (nome: string): boolean => RE_RIO.test(semAcento(nome).replace(/_/g, ' '));

// só o que o rio usa: um DXF real passa de 100 MB, e guardar tudo estoura a memória
const TIPOS = new Set(['LINE', 'LWPOLYLINE', 'POLYLINE', 'VERTEX', 'SPLINE', 'INSERT']);
const CODIGOS = new Set([2, 8, 10, 11, 20, 21, 40, 41, 42, 50, 67, 70, 71]);

interface Ent { tipo: string; pares: [number, string][]; vertices: Ent[] }
interface Bloco { base: Pt; ents: Ent[] }

const num = (e: Ent, codigo: number, padrao: number): number => {
  const v = Number(e.pares.find(([c]) => c === codigo)?.[1]);
  return Number.isFinite(v) ? v : padrao;
};
const nums = (e: Ent, codigo: number): number[] => e.pares.filter(([c]) => c === codigo).map(([, v]) => Number(v));
const str = (e: Ent, codigo: number): string => (e.pares.find(([c]) => c === codigo)?.[1] ?? '').trim();
const pontos = (e: Ent, cx: number): Pt[] => {
  const ys = nums(e, cx + 10);
  return nums(e, cx).map((x, i): Pt => [x, ys[i]]);
};

function lerEntidades(texto: string): { blocos: Map<string, Bloco>; ents: Ent[] } {
  const L = texto.split(/\r?\n/);
  const blocos = new Map<string, Bloco>();
  const ents: Ent[] = [];
  let secao = '';
  let cabeca: Ent | null = null; // registro BLOCK
  let destino: Ent[] | null = null;
  let atual: Ent | null = null;
  let poli: Ent | null = null;
  for (let i = 0; i + 1 < L.length; i += 2) {
    const codigo = Number(L[i]);
    if (codigo !== 0) { if (atual && CODIGOS.has(codigo)) atual.pares.push([codigo, L[i + 1]]); continue; }
    const tipo = L[i + 1].trim();
    if (cabeca && atual === cabeca) {
      // o cabeçalho do bloco acabou: daqui até o ENDBLK é o conteúdo
      destino = [];
      blocos.set(str(cabeca, 2).toUpperCase(), { base: [num(cabeca, 10, 0), num(cabeca, 20, 0)], ents: destino });
      cabeca = null;
    }
    // linha que não está em camada de rio (nem na 0, que herda a da inserção) não fica guardada
    if (atual && destino && atual === destino[destino.length - 1] && atual.tipo !== 'INSERT' && str(atual, 8) !== '0' && !camadaDeRio(str(atual, 8))) {
      destino.pop();
      poli = null;
    }
    atual = null;
    if (tipo === 'SECTION') { secao = (L[i + 3] ?? '').trim(); destino = secao === 'ENTITIES' ? ents : null; poli = null; continue; }
    if (tipo === 'ENDSEC' || tipo === 'ENDBLK') { destino = null; poli = null; continue; }
    const nova: Ent = { tipo, pares: [], vertices: [] };
    if (secao === 'BLOCKS' && tipo === 'BLOCK') { cabeca = nova; atual = nova; poli = null; continue; }
    if (!destino || !TIPOS.has(tipo)) { if (tipo === 'SEQEND') poli = null; continue; }
    atual = nova;
    if (tipo === 'VERTEX') { poli?.vertices.push(nova); continue; }
    poli = tipo === 'POLYLINE' ? nova : null;
    destino.push(nova);
  }
  return { blocos, ents };
}

// ponto da B-spline no parâmetro t, dentro do trecho [nos[k], nos[k+1]]
function deBoor(k: number, t: number, grau: number, nos: number[], controle: Pt[], pesos: number[]): Pt {
  const d = Array.from({ length: grau + 1 }, (_, j) => {
    const i = j + k - grau;
    return [controle[i][0] * pesos[i], controle[i][1] * pesos[i], pesos[i]];
  });
  for (let r = 1; r <= grau; r++) {
    for (let j = grau; j >= r; j--) {
      const a = nos[j + k - grau];
      const vao = nos[j + 1 + k - r] - a;
      const f = vao === 0 ? 0 : (t - a) / vao;
      d[j] = d[j].map((v, c) => (1 - f) * d[j - 1][c] + f * v);
    }
  }
  return [d[grau][0] / d[grau][2], d[grau][1] / d[grau][2]];
}

function pontosDaSpline(e: Ent): Pt[] {
  const ajuste = pontos(e, 11);
  if (ajuste.length >= 2) return ajuste;
  const controle = pontos(e, 10);
  const grau = num(e, 71, 3);
  const nos = nums(e, 40);
  if (controle.length <= grau || nos.length < controle.length + grau + 1) return controle;
  const escritos = nums(e, 41);
  const pesos = escritos.length === controle.length ? escritos : controle.map(() => 1);
  const out: Pt[] = [deBoor(grau, nos[grau], grau, nos, controle, pesos)];
  for (let k = grau; k < controle.length; k++) {
    if (nos[k + 1] <= nos[k]) continue;
    for (let s = 1; s <= PASSOS; s++) out.push(deBoor(k, nos[k] + ((nos[k + 1] - nos[k]) * s) / PASSOS, grau, nos, controle, pesos));
  }
  return out;
}

function pontosDe(e: Ent): Pt[] {
  const fecha = (p: Pt[]): Pt[] => ((num(e, 70, 0) & 1) === 1 && p.length > 1 ? [...p, p[0]] : p);
  switch (e.tipo) {
    case 'LINE': return [[num(e, 10, NaN), num(e, 20, NaN)], [num(e, 11, NaN), num(e, 21, NaN)]];
    case 'LWPOLYLINE': return fecha(pontos(e, 10));
    // vértice com 16 no código 70 é ponto de controle da curva suavizada, não é ponto dela
    case 'POLYLINE': return fecha(e.vertices.filter((v) => (num(v, 70, 0) & 16) === 0).map((v): Pt => [num(v, 10, NaN), num(v, 20, NaN)]));
    case 'SPLINE': return pontosDaSpline(e);
    default: return [];
  }
}

/** As linhas de rio do desenho, em UTM. Nada achado: lista vazia. */
export function acharRiosDxf(bytes: Uint8Array): Pt[][] {
  const { texto } = decodificar(bytes);
  if (!RE_TEM_RIO.test(texto)) return []; // a maioria dos desenhos: não gasta segundos lendo de novo um DXF de 100 MB
  const { blocos, ents } = lerEntidades(texto);
  const out: Pt[][] = [];
  const andar = (lista: Ent[], herdada: string | null, nivel: number, mapa: (p: Pt) => Pt): void => {
    for (const e of lista) {
      if (num(e, 67, 0) === 1) continue; // folha de impressão
      const propria = str(e, 8);
      const camada = propria === '0' && herdada !== null ? herdada : propria;
      if (e.tipo === 'INSERT') {
        const b = blocos.get(str(e, 2).toUpperCase());
        if (!b || nivel >= MAX_NIVEIS) continue;
        const [sx, sy] = [num(e, 41, 1), num(e, 42, 1)];
        const giro = (num(e, 50, 0) * Math.PI) / 180;
        const [cos, sen] = [Math.cos(giro), Math.sin(giro)];
        const [ix, iy] = [num(e, 10, 0), num(e, 20, 0)];
        andar(b.ents, camada, nivel + 1, ([x, y]) => {
          const [lx, ly] = [(x - b.base[0]) * sx, (y - b.base[1]) * sy];
          return mapa([ix + lx * cos - ly * sen, iy + lx * sen + ly * cos]);
        });
        continue;
      }
      if (!camadaDeRio(camada)) continue;
      const pts = pontosDe(e).map(mapa);
      if (pts.length >= 2 && pts.every((p) => Number.isFinite(p[0]) && Number.isFinite(p[1]))) out.push(pts);
    }
  };
  andar(ents, null, 0, (p) => p);
  return out;
}
