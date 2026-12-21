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
    // caractere de controle colado (do AutoCAD, por exemplo) não cabe no XML do KML; a tabulação vira espaço
    const linha = bruta.replace(/\t/g, ' ').replace(CONTROLE, '').trim();
    if (!/\d/.test(linha)) return; // vazia ou cabeçalho (Nome E N)
    let r = lerLinha(linha);
    // CSV separado por vírgula (P1,456789,9612345): o "1,456789" virava 1,456789; tenta de novo com a vírgula como coluna
    if (typeof r === 'string' && linha.includes(',')) {
      const csv = lerLinha(linha.replace(/,/g, ';'));
      if (typeof csv !== 'string') r = csv;
    }
    if (typeof r === 'string') erros.push({ linha: i + 1, texto: bruta.trim(), motivo: r });
    else pontos.push({ linha: i + 1, nome: r.nome || `Ponto ${pontos.length + 1}`, e: r.e, n: r.n });
  });
  return { pontos, erros };
}

const CONTROLE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g;

/** Um ponto (nome pode vir vazio) ou o motivo do erro. */
function lerLinha(linha: string): { nome: string; e: number; n: number } | string {
  const ns = numeros(linha);
  const es = ns.filter((x) => ehE(x.valor));
  const nn = ns.filter((x) => ehN(x.valor));
  if (es.length > 1 || nn.length > 1) return MOTIVO.varias;
  if (es.length === 1 && nn.length === 1) return { nome: nomeDaLinha(linha, [es[0], nn[0]]), e: es[0].valor, n: nn[0].valor };
  if (es.length === 1) return MOTIVO.soE;
  if (nn.length === 1) return MOTIVO.soN;
  return pareceGraus(ns) ? MOTIVO.graus : MOTIVO.fora;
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

export type Campos = { nome: string; e: string; n: string };

/** Lê as linhas da tela (Ponto, E, N). A linha i da tela é a linha i + 1 nos erros. */
export function lerCampos(linhas: Campos[]): { pontos: PontoLido[]; erros: ErroLinha[] } {
  const pontos: PontoLido[] = [];
  const erros: ErroLinha[] = [];
  linhas.forEach((c, i) => {
    const nome = c.nome.trim();
    const e = c.e.trim();
    const n = c.n.trim();
    if (!nome && !e && !n) return;
    const r = lerCoordenadas(`${e} ${n}`);
    if (r.pontos.length === 1) {
      const p = r.pontos[0];
      pontos.push({ linha: i + 1, nome: nome || `Ponto ${pontos.length + 1}`, e: p.e, n: p.n });
      return;
    }
    const texto = `${nome} ${e} ${n}`.replace(/\s+/g, ' ').trim();
    const motivo = !e && !n ? 'Falta o E e o N.' : (r.erros[0]?.motivo ?? MOTIVO.fora);
    erros.push({ linha: i + 1, texto, motivo });
  });
  return { pontos, erros };
}

const virgula = (v: number) => String(v).replace('.', ',');

/** Texto colado (Excel, AutoCAD) vira linhas de campos Ponto, E, N. */
export function camposDeColagem(texto: string): Campos[] {
  const saida: Campos[] = [];
  for (const bruta of texto.split(/\r?\n/)) {
    const linha = bruta.trim();
    if (!linha) continue;
    const r = lerCoordenadas(linha);
    if (r.pontos.length === 1) {
      const p = r.pontos[0];
      const gerado = /^Ponto \d+$/.test(p.nome) && !linha.includes('Ponto');
      saida.push({ nome: gerado ? '' : p.nome, e: virgula(p.e), n: virgula(p.n) });
      continue;
    }
    const partes = linha.split(/\t|;/);
    if (partes.length >= 3) saida.push({ nome: partes[0].trim(), e: partes[1].trim(), n: partes[2].trim() });
    // 2 colunas: com letra na primeira é nome + E (P2, 552545,26); senão são E e N
    else if (partes.length === 2 && /[A-Za-zÀ-ú]/.test(partes[0])) saida.push({ nome: partes[0].trim(), e: partes[1].trim(), n: '' });
    else if (partes.length === 2) saida.push({ nome: '', e: partes[0].trim(), n: partes[1].trim() });
    else saida.push({ nome: '', e: linha, n: '' });
  }
  return saida;
}
