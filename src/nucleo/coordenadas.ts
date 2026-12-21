// Coordenada → Google Earth: lê linhas coladas (nome, E e N em UTM 24 Sul) e escreve um KML com um alfinete por ponto.
// A busca do Google Earth erra com UTM, vírgula e sinal; o KML já leva lon/lat em graus, com sinal certo.
import { deUtm } from './utm.ts';

export type PontoLido = { linha: number; nome: string; e: number; n: number };
export type ErroLinha = { linha: number; texto: string; motivo: string };

// faixa do Ceará no fuso 24 Sul
const E_MIN = 100000;
const E_MAX = 900000;
const N_MIN = 9000000;
const N_MAX = 9800000;

export const MOTIVO = {
  soE: 'Achei só o E, falta o N.',
  soN: 'Achei só o N, falta o E.',
  graus: 'Parece coordenada em graus. Aqui é só UTM (E e N em metros).',
  fora: 'Coordenada fora do Ceará no fuso 24 Sul. Confira se é UTM.',
  varias: 'Mais de uma coordenada nesta linha. Ponha um ponto por linha.',
} as const;

// milhar brasileiro (9.612.345,67) | milhar americano (9,612,345.67) | simples (456789,12 ou 456789.12)
const NUMERO = /(?<br>-?\d{1,3}(?:\.\d{3})+(?!\d)(?:,\d+)?)|(?<us>-?\d{1,3}(?:,\d{3})+(?!\d)(?:\.\d+)?)|(?<simples>-?\d+(?:[.,]\d+)?)/g;
// rótulos que não são nome: X =, Y =, Z = 0.0000, E:, N:
const ROTULO = /\b[XYZEN]\s*[=:]\s*(?:-?[\d.,]+)?/g;

type Num = { valor: number; ini: number; fim: number; fracao: boolean };

function numeros(linha: string): Num[] {
  return [...linha.matchAll(NUMERO)].map((m) => {
    const g = m.groups!;
    const t = g.br !== undefined ? g.br.replace(/\./g, '').replace(',', '.')
      : g.us !== undefined ? g.us.replace(/,/g, '')
        : g.simples.replace(',', '.');
    return { valor: Number(t), fracao: t.includes('.'), ini: m.index!, fim: m.index! + m[0].length };
  });
}

const ehE = (v: number) => v >= E_MIN && v <= E_MAX;
const ehN = (v: number) => v >= N_MIN && v <= N_MAX;

function pareceGraus(ns: Num[]): boolean {
  const lat = ns.some((x) => x.fracao && Math.abs(x.valor) <= 10);
  const lon = ns.some((x) => x.fracao && Math.abs(x.valor) >= 34 && Math.abs(x.valor) <= 45);
  return lat && lon;
}

function nomeDaLinha(linha: string, tirar: Num[]): string {
  let s = linha;
  for (const x of [...tirar].sort((a, b) => b.ini - a.ini)) s = s.slice(0, x.ini) + ' ' + s.slice(x.fim);
  return s.replace(ROTULO, ' ').replace(/[\t;|]+/g, ' ').replace(/\s+/g, ' ').replace(/^[\s,;:=-]+|[\s,;:=-]+$/g, '');
}

export function lerCoordenadas(texto: string): { pontos: PontoLido[]; erros: ErroLinha[] } {
  const pontos: PontoLido[] = [];
  const erros: ErroLinha[] = [];
  texto.split(/\r?\n/).forEach((bruta, i) => {
    const linha = bruta.trim();
    if (!/\d/.test(linha)) return; // vazia ou cabeçalho (Nome E N)
    const ns = numeros(linha);
    const es = ns.filter((x) => ehE(x.valor));
    const nn = ns.filter((x) => ehN(x.valor));
    const erro = (motivo: string) => erros.push({ linha: i + 1, texto: linha, motivo });
    if (es.length > 1 || nn.length > 1) return erro(MOTIVO.varias);
    if (es.length === 1 && nn.length === 1) {
      const nome = nomeDaLinha(linha, [es[0], nn[0]]) || `Ponto ${pontos.length + 1}`;
      pontos.push({ linha: i + 1, nome, e: es[0].valor, n: nn[0].valor });
      return;
    }
    if (es.length === 1) return erro(MOTIVO.soE);
    if (nn.length === 1) return erro(MOTIVO.soN);
    erro(pareceGraus(ns) ? MOTIVO.graus : MOTIVO.fora);
  });
  return { pontos, erros };
}

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** KML com um alfinete por ponto e a vista inicial já aproximada nos pontos. */
export function kmlDeCoordenadas(pontos: PontoLido[]): string {
  const es = pontos.map((p) => p.e);
  const nn = pontos.map((p) => p.n);
  const [eMin, eMax, nMin, nMax] = [Math.min(...es), Math.max(...es), Math.min(...nn), Math.max(...nn)];
  const [lonC, latC] = deUtm([(eMin + eMax) / 2, (nMin + nMax) / 2]);
  const alcance = Math.max(600, Math.round(Math.max(eMax - eMin, nMax - nMin) * 2.5));
  const marcas = pontos.map((p) => {
    const [lon, lat] = deUtm([p.e, p.n]);
    return `<Placemark><name>${esc(p.nome)}</name><Point><coordinates>${lon.toFixed(8)},${lat.toFixed(8)},0</coordinates></Point></Placemark>`;
  });
  const vista = `<LookAt><longitude>${lonC.toFixed(8)}</longitude><latitude>${latC.toFixed(8)}</latitude><altitude>0</altitude><heading>0</heading><tilt>0</tilt><range>${alcance}</range><altitudeMode>relativeToGround</altitudeMode></LookAt>`;
  const titulo = nomeArquivoKml(pontos).replace(/\.kml$/, '');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>${esc(titulo)}</name>${vista}\n${marcas.join('\n')}\n</Document></kml>\n`;
}

/** 1 ponto: o nome dele (P33.kml); vários: coordenadas-N-pontos.kml. */
export function nomeArquivoKml(pontos: PontoLido[]): string {
  if (pontos.length !== 1) return `coordenadas-${pontos.length}-pontos.kml`;
  const limpo = pontos[0].nome.replace(/[\\/:*?"<>|]/g, '').replace(/[\s.]+$/, '').trim();
  return `${limpo || 'coordenada'}.kml`;
}
