// Detalhamento da travessia da SOP pelo modelo guardado (T5 da fase 3, decisão F3-1): o projetista guarda no navegador, uma vez,
// a prancha dele com marcas {{NOME}} no lugar dos textos da obra e três quadros vazios (LWPOLYLINE fechada na camada SOP_QUADRO
// com a marca {{QUADRO_...}} dentro, no canto de cima à esquerda). Para cada obra o site troca as marcas (em ENTITIES e em BLOCKS,
// onde mora a aba de sinalização), apaga a marca do quadro e desenha dentro dele a figura da travessia (sop-travessia-desenho).
// Como no croqui, o modelo não é regravado: só as marcas trocadas e as entidades novas (acrescentarAoDxf) mudam.
import type { Aviso } from './tipos.ts';
import type { Caixa } from './caso.ts';
import type { DadosObra } from './obra.ts';
import { acrescentarAoDxf, type ParDxf } from './dxf-acrescentar.ts';
import { entidade, gravarTroca, trocarMarcas, valoresDoCroqui, type ExtraCroqui } from './sop-croqui.ts';
import { kmTexto, numBr, type OcupacaoSop, type PosteSop } from './sop.ts';
import type { CorteTravessia } from './sop-travessia.ts';
import { desenhosDaTravessia } from './sop-travessia-desenho.ts';
import { ROTULO_MARCA } from '../regras/textos-croqui-sop.ts';
import {
  AVISOS_DETALHAMENTO as A, CAMADA_QUADRO, MARCAS_CARIMBO, MARCAS_DETALHAMENTO, PREENCHER_DETALHAMENTO as P, QUADROS_DETALHAMENTO,
  ROTULO_DETALHAMENTO, TEXTOS_DETALHAMENTO_SOP as T, type MarcaDetalhamento, type QuadroDetalhamento,
} from '../regras/textos-detalhamento-sop.ts';

export { MARCAS_DETALHAMENTO };

/** <OS>_CAD_DETALHAMENTO_TRAVESSIA.dxf */
export const nomeDoDetalhamento = (os: string): string => `${os}_CAD_DETALHAMENTO_TRAVESSIA.dxf`;

const troca = (t: string, v: Record<string, string>): string => t.replace(/\{(\w+)\}/g, (m, k: string) => (k in v ? v[k] : m));
const numCurto = (n: number): string => String(Math.round(n * 100) / 100).replace('.', ',');
/** Material na forma curta da tabela (a célula cabe uns 15 caracteres). */
export function materialCurto(material: string): string {
  const m = material.toLocaleUpperCase('pt-BR');
  if (m.includes('MULTIPLEXADO')) return 'ALUMÍNIO';
  if (m.includes('(CAA)') || m.includes('ALMA DE AÇO')) return 'ALUMÍNIO CAA';
  if (m.includes('ZINCADO')) return 'AÇO ZINCADO';
  if (m.startsWith('COBRE')) return 'COBRE';
  return m;
}
const milhar = (n: number): string => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/**
 * Valor de cada uma das 46 marcas do detalhamento. O carimbo é o do croqui (valoresDoCroqui); a prancha leva o cabo do catálogo,
 * o vão real e a tração da conta (F3-5) e a legenda da distância de segurança (S3). O que o site não sabe sai [PREENCHER].
 */
export function valoresDoDetalhamento(
  os: string, o: OcupacaoSop, postes: PosteSop[], dados: DadosObra, c: CorteTravessia, extra: ExtraCroqui,
): Record<MarcaDetalhamento, string> {
  const croqui = valoresDoCroqui(os, o, postes, dados, extra);
  const v = {} as Record<MarcaDetalhamento, string>;
  for (const k of MARCAS_CARIMBO) v[k] = croqui[k as keyof typeof croqui];

  const uc = extra.uc;
  v.COORD_UC_X = uc ? String(Math.round(uc[0])).padStart(7, '0') : P.ucCoordenada;
  v.COORD_UC_Y = uc ? String(Math.round(uc[1])) : P.ucCoordenada;

  v.TITULO_TRAVESSIA = T.titulo;
  v.TRECHO = troca(T.trecho, { kmIni: kmTexto(o.trecho.kmIni), kmFim: kmTexto(o.trecho.kmFim) });
  v.LOCAL = troca(T.local, { rodovia: o.rodovia, km: kmTexto(o.kmIni) });
  v.TENSAO_NOMINAL = T.tensaoNominal[o.tensao];
  v.FASES = T.fases;

  const cabo = c.cabo;
  v.CABO = cabo ? cabo.codigo : P.cabo;
  v.COND_CODIGO = cabo ? cabo.codigo : P.cabo;
  v.COND_MATERIAL = cabo ? materialCurto(cabo.material) : P.cabo;
  v.COND_FORMACAO = cabo ? cabo.formacao : P.cabo;
  v.COND_SECAO = cabo ? cabo.secao : P.cabo;
  v.COND_DIAMETRO = cabo ? `${numCurto(cabo.diametroMm)}mm` : P.cabo;
  v.COND_RUPTURA = cabo && cabo.rupturaKgf !== undefined ? `${milhar(cabo.rupturaKgf)}kgf` : P.ruptura;
  v.COND_PESO = cabo ? `${numBr(cabo.pesoKgM)}kg/m` : P.cabo;

  v.VAO = troca(T.vao, { vao: numBr(c.L) });
  v.TRACAO = `${c.cat.tracaoKgf}kgf`;
  v.LEG_SEGURANCA = troca(T.legSeguranca, { exigido: String(c.exigido) });
  v.RODOVIA = o.rodovia;
  v.SIN_REDE = T.sinRede[o.tensao];
  v.SIN_LEG_REDE = T.sinLegRede[o.tensao];
  return v;
}

const marcasTexto = (ns: string[]): string => ns.map((n) => `{{${n}}}`).join(', ');

/** Troca as marcas (as dos quadros viram vazio); null quando o modelo não é DXF ou não tem nenhuma marca. */
function trocarComQuadros(modelo: Uint8Array, valores: Record<string, string>): NonNullable<ReturnType<typeof trocarMarcas>> | null {
  const comQuadros: Record<string, string> = { ...valores };
  for (const q of QUADROS_DETALHAMENTO) comQuadros[q] = '';
  const t = trocarMarcas(modelo, comQuadros);
  return !t || (t.achadas.size === 0 && t.desconhecidas.size === 0) ? null : t;
}

/** Avisos amarelos das marcas: as que faltam no modelo (só entre `marcas`), as que o site não conhece e as que saíram [PREENCHER]. */
function avisosDasMarcas(t: NonNullable<ReturnType<typeof trocarMarcas>>, valores: Record<string, string>, marcas: readonly MarcaDetalhamento[]): Aviso[] {
  const avisos: Aviso[] = [];
  const faltam = marcas.filter((n) => !t.achadas.has(n) && !t.desconhecidas.has(n));
  if (faltam.length) avisos.push({ nivel: 'amarelo', codigo: 'DETALHAMENTO_MARCA', texto: troca(A.marca.texto, { marcas: marcasTexto(faltam) }), comoCorrigir: A.marca.como });
  if (t.desconhecidas.size) {
    avisos.push({ nivel: 'amarelo', codigo: 'DETALHAMENTO_MARCA_DESCONHECIDA', texto: troca(A.desconhecida.texto, { marcas: marcasTexto([...t.desconhecidas]) }), comoCorrigir: A.desconhecida.como });
  }
  const vazias = marcas.filter((n) => t.achadas.has(n) && (valores[n] ?? '').includes('[PREENCHER'));
  if (vazias.length) {
    const campos = vazias.map((n) => ROTULO_DETALHAMENTO[n] ?? (n in ROTULO_MARCA ? ROTULO_MARCA[n as keyof typeof ROTULO_MARCA] : n)).join(', ');
    avisos.push({ nivel: 'amarelo', codigo: 'DETALHAMENTO_PREENCHER', texto: troca(A.preencher.texto, { campos }), comoCorrigir: A.preencher.como });
  }
  return avisos;
}

const FIGURA: Record<QuadroDetalhamento, 'perfil' | 'projecao' | 'corte'> = { QUADRO_PERFIL: 'perfil', QUADRO_PROJECAO: 'projecao', QUADRO_CORTE: 'corte' };
const RE_QUADRO = /\{\{(QUADRO_[A-Z]+)\}\}/;

/**
 * Caixa de cada quadro: o TEXT ou MTEXT com a marca {{QUADRO_...}} (ponto 10/20) e a menor LWPOLYLINE da camada SOP_QUADRO (sem
 * diferenciar maiúsculas) que o contém; caixa = mínimos e máximos dos vértices, nas coordenadas do arquivo.
 */
function acharQuadros(p: ParDxf[]): Partial<Record<QuadroDetalhamento, Caixa>> {
  const marcas: { nome: QuadroDetalhamento; x: number; y: number }[] = [];
  const polis: Caixa[] = [];
  for (let k = 0; k < p.length; k++) {
    if (p[k].codigo !== 0) continue;
    const tipo = p[k].valor.trim();
    if (tipo !== 'TEXT' && tipo !== 'MTEXT' && tipo !== 'LWPOLYLINE') continue;
    const e = entidade(p, k);
    if (tipo === 'LWPOLYLINE') {
      if (e.find((q) => q.codigo === 8)?.valor.trim().toLowerCase() !== CAMADA_QUADRO.toLowerCase()) continue;
      const xs = e.filter((q) => q.codigo === 10).map((q) => Number(q.valor)), ys = e.filter((q) => q.codigo === 20).map((q) => Number(q.valor));
      if (xs.length < 3 || xs.length !== ys.length || [...xs, ...ys].some((n) => !Number.isFinite(n))) continue;
      polis.push([Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]);
      continue;
    }
    const texto = e.filter((q) => q.codigo === 3 || q.codigo === 1).map((q) => q.valor).join('');
    const m = RE_QUADRO.exec(texto);
    if (!m || !(QUADROS_DETALHAMENTO as readonly string[]).includes(m[1])) continue;
    const x = Number(e.find((q) => q.codigo === 10)?.valor), y = Number(e.find((q) => q.codigo === 20)?.valor);
    if (Number.isFinite(x) && Number.isFinite(y)) marcas.push({ nome: m[1] as QuadroDetalhamento, x, y });
  }
  const r: Partial<Record<QuadroDetalhamento, Caixa>> = {};
  for (const m of marcas) {
    if (r[m.nome]) continue;
    const area = (b: Caixa): number => (b[2] - b[0]) * (b[3] - b[1]);
    const dentro = polis.filter((b) => m.x >= b[0] && m.x <= b[2] && m.y >= b[1] && m.y <= b[3]).sort((a, b) => area(a) - area(b));
    if (dentro[0]) r[m.nome] = dentro[0];
  }
  return r;
}

/**
 * Preenche o modelo do detalhamento: (a) acha os quadros, (b) troca as marcas (as 46 e a dos quadros, que vira vazio), (c) desenha
 * a travessia dentro de cada quadro achado e (d) acrescenta o desenho ao arquivo. Nenhuma outra linha muda. A OS do nome do
 * arquivo é valores.OS. Quadro que falta: amarelo e a figura dele não sai.
 */
export function preencherDetalhamento(
  modelo: Uint8Array, valores: Record<string, string>, c: CorteTravessia, o: OcupacaoSop,
): { nome: string; bytes: Uint8Array; avisos: Aviso[] } {
  const nome = nomeDoDetalhamento(valores.OS?.trim() || 'DETALHAMENTO');
  const intacto = (): { nome: string; bytes: Uint8Array; avisos: Aviso[] } =>
    ({ nome, bytes: modelo, avisos: [{ nivel: 'vermelho', codigo: 'DETALHAMENTO_MODELO', texto: A.modelo.texto, comoCorrigir: A.modelo.como }] });

  const t = trocarComQuadros(modelo, valores);
  if (!t) return intacto();

  const achados = acharQuadros(t.p);
  const avisos = avisosDasMarcas(t, valores, MARCAS_DETALHAMENTO);
  const semQuadro = QUADROS_DETALHAMENTO.filter((q) => !achados[q]);
  if (semQuadro.length) avisos.push({ nivel: 'amarelo', codigo: 'DETALHAMENTO_QUADRO', texto: troca(A.quadro.texto, { quadros: marcasTexto([...semQuadro]) }), comoCorrigir: A.quadro.como });

  const trocado = gravarTroca(t.linhas, t.novas, t.eol);
  const caixas: { perfil?: Caixa; projecao?: Caixa; corte?: Caixa } = {};
  for (const q of QUADROS_DETALHAMENTO) if (achados[q]) caixas[FIGURA[q]] = achados[q];
  const { camadas, entidades } = desenhosDaTravessia(c, o, caixas, 'mm-papel');
  if (entidades.length === 0) return { nome, bytes: trocado, avisos };
  const r = acrescentarAoDxf(trocado, camadas, entidades);
  return { nome, bytes: r.bytes, avisos: [...avisos, ...r.avisos] };
}

// ---------- sinalização do paralelismo e da ocupação sem travessia (Enel/DNIT, e-mail de 17/12) ----------
// O mesmo modelo do detalhamento: o site preenche o carimbo e o desenho da sinalização e entrega o arquivo inteiro (Italo, 18/12).
// A folha da travessia continua no modelo, com as marcas dela vazias e sem figura nos quadros; o projetista plota só a aba
// SINALIZAÇÃO 01.

/** <OS>_CAD_SINALIZACAO.dxf */
export const nomeDaSinalizacao = (os: string): string => `${os}_CAD_SINALIZACAO.dxf`;

/** As marcas que só a folha da travessia usa: fora da travessia saem vazias. */
export const MARCAS_SO_TRAVESSIA: readonly MarcaDetalhamento[] = [
  'TITULO_TRAVESSIA', 'TRECHO', 'LOCAL', 'TENSAO_NOMINAL', 'FASES', 'CABO', 'COND_MATERIAL', 'COND_CODIGO', 'COND_FORMACAO', 'COND_SECAO',
  'COND_DIAMETRO', 'COND_RUPTURA', 'COND_PESO', 'VAO', 'TRACAO', 'LEG_SEGURANCA',
];
export const MARCAS_SINALIZACAO: readonly MarcaDetalhamento[] = MARCAS_DETALHAMENTO.filter((n) => !MARCAS_SO_TRAVESSIA.includes(n));

/** Valores da sinalização: o carimbo do croqui, a coordenada da UC e os textos do desenho; as marcas da travessia, vazias. */
export function valoresDaSinalizacao(
  os: string, o: OcupacaoSop, postes: PosteSop[], dados: DadosObra, extra: ExtraCroqui,
): Record<MarcaDetalhamento, string> {
  const croqui = valoresDoCroqui(os, o, postes, dados, extra);
  const v = {} as Record<MarcaDetalhamento, string>;
  for (const k of MARCAS_CARIMBO) v[k] = croqui[k as keyof typeof croqui];
  for (const k of MARCAS_SO_TRAVESSIA) v[k] = '';
  const uc = extra.uc;
  v.COORD_UC_X = uc ? String(Math.round(uc[0])).padStart(7, '0') : P.ucCoordenada;
  v.COORD_UC_Y = uc ? String(Math.round(uc[1])) : P.ucCoordenada;
  v.RODOVIA = o.rodovia;
  v.SIN_REDE = T.sinRede[o.tensao];
  v.SIN_LEG_REDE = T.sinLegRede[o.tensao];
  return v;
}

/** Preenche o modelo do detalhamento só com a sinalização: troca as marcas e não desenha nada nos quadros. */
export function preencherSinalizacao(modelo: Uint8Array, valores: Record<string, string>): { nome: string; bytes: Uint8Array; avisos: Aviso[] } {
  const nome = nomeDaSinalizacao(valores.OS?.trim() || 'SINALIZACAO');
  const t = trocarComQuadros(modelo, valores);
  if (!t) return { nome, bytes: modelo, avisos: [{ nivel: 'vermelho', codigo: 'DETALHAMENTO_MODELO', texto: A.modelo.texto, comoCorrigir: A.modelo.como }] };
  return { nome, bytes: gravarTroca(t.linhas, t.novas, t.eol), avisos: avisosDasMarcas(t, valores, MARCAS_SINALIZACAO) };
}
