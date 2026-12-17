// Satélite no fundo do mapa (17/12/2026): quais quadros da Esri cobrem a tela e onde cada um cai em UTM.
// O quadro é quadrado na grade da internet (Web Mercator) e quase quadrado em UTM: uma matriz por quadro basta.
import type { Pt } from '../nucleo/tipos.ts';
import { deUtm, paraUtm } from '../nucleo/utm.ts';

/** `matriz`: leva o quadro de lado 1 ao SVG, em metros UTM com o y negado. */
export interface Quadro { z: number; x: number; y: number; url: string; matriz: [number, number, number, number, number, number] }

export const ZOOM_MAX = 18; // acima disso a Esri não tem imagem em parte do Ceará; o quadro só amplia
export const MAX_QUADROS = 80; // por tela
const SERVIDOR = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile';
const SEM_CINZA = '?blankTile=false'; // onde não há foto, a Esri responde erro em vez de um quadro cinza com cara de foto
const METROS_POR_PX = 156543.03392804097; // no Equador, no zoom 0, com quadro de 256 px
const LAT_MAX = 85.0511; // fim da grade
const GRAU = Math.PI / 180;

const lonDe = (x: number, n: number): number => (x / n) * 360 - 180;
const latDe = (y: number, n: number): number => Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / n))) / GRAU;
const xDe = (lon: number, n: number): number => ((lon + 180) / 360) * n;
const yDe = (lat: number, n: number): number => ((1 - Math.asinh(Math.tan(lat * GRAU)) / Math.PI) / 2) * n;

function quadro(z: number, x: number, y: number): Quadro {
  const n = 2 ** z;
  const canto = (u: number, v: number): Pt => { const [e, no] = paraUtm(lonDe(x + u, n), latDe(y + v, n)); return [e, -no]; };
  const [a, b, c, d] = [canto(0, 0), canto(1, 0), canto(0, 1), canto(1, 1)];
  // a média dos dois lados opostos: o erro se divide entre os quatro cantos
  const eixo = (k: 0 | 1): [number, number, number] => {
    const du = (b[k] - a[k] + d[k] - c[k]) / 2;
    const dv = (c[k] - a[k] + d[k] - b[k]) / 2;
    return [du, dv, (a[k] + b[k] + c[k] + d[k]) / 4 - du / 2 - dv / 2];
  };
  const [ax, cx, ex] = eixo(0);
  const [ay, cy, ey] = eixo(1);
  return { z, x, y, url: `${SERVIDOR}/${z}/${y}/${x}${SEM_CINZA}`, matriz: [ax, ay, cx, cy, ex, ey] };
}

/** O quadro do zoom anterior que cobre este; no zoom 0, nenhum. */
export const quadroAcima = ({ z, x, y }: Quadro): Quadro | null => (z > 0 ? quadro(z - 1, x >> 1, y >> 1) : null);

/** Os quadros que cobrem a caixa (UTM: x0, y0, x1, y1) numa tela dessa largura. */
export function quadrosVisiveis(caixa: [number, number, number, number], larguraPx: number): Quadro[] {
  const [x0, y0, x1, y1] = caixa;
  if (!caixa.every(Number.isFinite) || x1 <= x0 || y1 <= y0 || !(larguraPx > 0)) return [];
  // os lados da caixa são levemente curvos em latitude e longitude: o meio de cada lado também conta
  const [xm, ym] = [(x0 + x1) / 2, (y0 + y1) / 2];
  const cantos = ([[x0, y0], [xm, y0], [x1, y0], [x0, ym], [x1, ym], [x0, y1], [xm, y1], [x1, y1]] as Pt[]).map(deUtm);
  const lons = cantos.map((c) => Math.max(-180, Math.min(180, c[0])));
  const lats = cantos.map((c) => Math.max(-LAT_MAX, Math.min(LAT_MAX, c[1])));
  const [oeste, leste, sul, norte] = [Math.min(...lons), Math.max(...lons), Math.min(...lats), Math.max(...lats)];

  const ideal = Math.log2((METROS_POR_PX * Math.cos(((sul + norte) / 2) * GRAU)) / ((x1 - x0) / larguraPx));
  for (let z = Math.max(0, Math.min(ZOOM_MAX, Math.round(ideal))); z >= 0; z--) {
    const n = 2 ** z;
    const dentro = (v: number): number => Math.max(0, Math.min(n - 1, Math.floor(v)));
    const [i0, i1, j0, j1] = [dentro(xDe(oeste, n)), dentro(xDe(leste, n)), dentro(yDe(norte, n)), dentro(yDe(sul, n))];
    if ((i1 - i0 + 1) * (j1 - j0 + 1) > MAX_QUADROS) continue;
    const out: Quadro[] = [];
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) out.push(quadro(z, i, j));
    return out;
  }
  return [];
}
