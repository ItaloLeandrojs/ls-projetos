// Croqui de ocupação da SOP (T5 da fase 2, decisão F2-1): o projetista guarda no navegador, uma vez, um croqui já aceito
// pela SOP com marcas {{NOME}} no lugar dos textos da obra (o modelo). Para cada obra o site troca as marcas pelos
// valores do caso, aponta a foto do Google Earth (<OS>_CROQUI_FOTO.jpg, caminho relativo, o mesmo nome do jpg do zip) e
// marca o LIMITS na moldura. Como no CAD geral (T2), o modelo não é regravado: só os valores trocados mudam, o resto do
// arquivo passa byte a byte. Os números são os da fase 1 (km da malha, metros da ocupação, kmTexto, numBr).
import type { Aviso, Pt, Rede } from './tipos.ts';
import type { TextoDxf } from './dxf.ts';
import { metrosDaRede, postesNovos, type DadosObra } from './obra.ts';
import { kmTexto, numBr, type OcupacaoSop, type PosteSop } from './sop.ts';
import { lerPares, type ParDxf } from './dxf-acrescentar.ts';
import { escapar } from './planta-dxf.ts';
import { LARGURA_SOP } from '../regras/sop.ts';
import {
  AVISOS_CROQUI as A, DESCRICAO_CROQUI, LARGURA_DESCRICAO, MARCAS_CROQUI, OCUPACAO_TITULO, PREENCHER_CROQUI as P, ROTULO_MARCA,
  TEXTOS_CROQUI_SOP as T, type MarcaCroqui,
} from '../regras/textos-croqui-sop.ts';

export { MARCAS_CROQUI };

/** <OS>_CAD_OCUPAÇÃO.dxf (o DWG do zip leva o mesmo nome). */
export const nomeDoCroqui = (os: string): string => `${os}_CAD_OCUPAÇÃO.dxf`;
/** Nome relativo da foto que o DXF do croqui aponta, o mesmo do jpg no zip. */
export const nomeDaFotoDoCroqui = (os: string): string => `${os}_CROQUI_FOTO.jpg`;

/** PROJ e DES do carimbo do DXF da obra; null = não achou. */
export interface CarimboDxf { proj: string | null; des: string | null }

/** O que o croqui precisa além da ocupação e dos dados da obra. */
export interface ExtraCroqui {
  data: string;                 // dd/mm/aaaa, como vai no carimbo
  uc: Pt | null;                // ponto da UC (UTM)
  cabo: string;                 // código do cabo da ocupação (caboDaOcupacao); '' = não se sabe
  plataforma: number | null;    // largura da plataforma digitada (m)
  distOrla: string;             // "318 km ZONA A.", como vai no carimbo
  rede: Rede | null;            // a rede da obra inteira: extensões MT e BT e quantidade de postes novos
  carimbo: CarimboDxf | null;   // carimboDoDxf do DXF da obra
}

/** Foto do croqui: o nome que o DXF aponta e o tamanho em pixels (lerImagem). */
export interface FotoCroqui { nome: string; largura: number; altura: number }

// ---------- carimbo do DXF da obra ----------

const RE_PROJ = /^PROJ\s*:\s*(.*)$/i;
const RE_DES = /^(?:DESENHO|DES)\s*:\s*(.*)$/i;
// unidades do desenho: o carimbo das obras enviadas tem texto de 1,8 e o nome fica 10 a 15 à direita do rótulo
const CARIMBO_DX = 40;
const CARIMBO_DY = 1.5;
const textoDe = (t: TextoDxf): string => t.linhas.join(' ').trim();

function valorAoLado(textos: TextoDxf[], rotulo: TextoDxf): string | null {
  let melhor: string | null = null, dm = Infinity;
  for (const u of textos) {
    if (u === rotulo) continue;
    const s = textoDe(u);
    if (s === '' || /:\s*$/.test(s)) continue;
    const dx = u.ponto[0] - rotulo.ponto[0], dy = Math.abs(u.ponto[1] - rotulo.ponto[1]);
    if (dx > 0 && dx <= CARIMBO_DX && dy <= CARIMBO_DY && dx < dm) { melhor = s; dm = dx; }
  }
  return melhor;
}

function doCarimbo(textos: TextoDxf[], re: RegExp): string | null {
  const votos = new Map<string, number>();
  for (const t of textos) {
    const m = re.exec(textoDe(t));
    if (!m) continue;
    const v = m[1].trim() || valorAoLado(textos, t);
    if (v) votos.set(v, (votos.get(v) ?? 0) + 1);
  }
  // mais de um carimbo no modelo: o nome que mais aparece (empate: o primeiro)
  return [...votos].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
}

/** PROJ e DES do carimbo do DXF da obra (os textos do espaço do modelo): o texto à direita de "PROJ:" e de "DESENHO:"/"DES:". */
export function carimboDoDxf(textos: TextoDxf[]): CarimboDxf {
  return { proj: doCarimbo(textos, RE_PROJ), des: doCarimbo(textos, RE_DES) };
}

// ---------- valores das marcas ----------

const troca = (t: string, v: Record<string, string>): string => t.replace(/\{(\w+)\}/g, (m, k: string) => (k in v ? v[k] : m));
const maiusculo = (s: string): string => s.trim().toLocaleUpperCase('pt-BR');
const ou = (s: string): string => (s.trim() ? maiusculo(s) : P);
const dois = (n: number): string => String(n).padStart(2, '0');
// número sem zeros sobrando, com vírgula: 20, 6,5 (larguras da faixa)
const numCurto = (n: number): string => String(Math.round(n * 100) / 100).replace('.', ',');
const semUf = (s: string): string => s.trim().replace(/\s*[-/]\s*CE$/i, '').trim();

// CSI anterior (a fonte) e posterior (a carga), como o campo C.S.I. dos dados da obra costuma vir ("fonte XX0001; carga
// XX0002", exemplo inventado); um código só vale para os dois (a UC fica no mesmo transformador)
const RE_CSI = /\b[A-Z]{2,3}\d{3,5}\b/gi;
function csis(texto: string): [string, string] {
  const fonte = /(?:fonte|anterior)\s*:?\s*([A-Z]{2,3}\d{3,5})\b/i.exec(texto)?.[1];
  const carga = /(?:carga|posterior)\s*:?\s*([A-Z]{2,3}\d{3,5})\b/i.exec(texto)?.[1];
  if (fonte || carga) return [fonte ? fonte.toUpperCase() : P, carga ? carga.toUpperCase() : P];
  const todos = texto.match(RE_CSI) ?? [];
  return todos.length === 1 ? [todos[0].toUpperCase(), todos[0].toUpperCase()] : [P, P];
}

// transformadores novos: os do GOM (materiais a instalar com kVA na descrição); sem o GOM, ou com o GOM sem nenhum
// material lido, [PREENCHER] (nunca um zero inventado)
function trafos(d: DadosObra): [string, string] {
  if (!d.gom || d.gom.materiais.length === 0) return [P, P];
  let n = 0, kva = 0;
  for (const i of d.gom.materiais) {
    if (i.apartado !== 1 || !/TRANSFORMADOR/i.test(i.descricao)) continue;
    const m = /(\d+(?:[.,]\d+)?)\s*KVA/i.exec(i.descricao);
    if (!m) continue;
    n += i.quantidade;
    kva += Number(m[1].replace(',', '.')) * i.quantidade;
  }
  return [dois(n), kva > 0 ? `${numCurto(kva)}KVA` : '00'];
}

// descrição em duas linhas: o texto digitado (cortado numa palavra) ou o padrão do tipo de atendimento
function descricao(d: DadosObra, tensao: 'BT' | 'MT'): [string, string] {
  const t = maiusculo(d.finalidade.texto);
  if (t) {
    if (t.length <= LARGURA_DESCRICAO) return [t, ''];
    const corte = t.lastIndexOf(' ', LARGURA_DESCRICAO);
    const k = corte > 0 ? corte : LARGURA_DESCRICAO;
    return [t.slice(0, k).trim(), t.slice(k).trim()];
  }
  const padrao = d.finalidade.tipo ? DESCRICAO_CROQUI[d.finalidade.tipo]?.[tensao] : undefined;
  return padrao ? [...padrao] : [P, ''];
}

/**
 * Valor de cada marca do croqui (MARCAS_CROQUI), como nos croquis enviados. O km é o da malha e os metros os da
 * ocupação (fase 1). PROJ e DES vêm do carimbo do DXF da obra (extra.carimbo). O que o site não sabe sai [PREENCHER]
 * (preencherCroqui avisa em amarelo), nunca um zero inventado.
 */
export function valoresDoCroqui(os: string, o: OcupacaoSop, postes: PosteSop[], dados: DadosObra, extra: ExtraCroqui): Record<string, string> {
  const d = dados;
  const ki = kmTexto(o.kmIni), kf = kmTexto(o.kmFim);
  const km = o.tipo === 'travessia' ? troca(T.kmPonto, { km: ki }) : troca(T.kmTrecho, { kmIni: ki, kmFim: kf });
  const cabo = extra.cabo.trim();
  const rede = `${o.tensao}${cabo ? ` (${cabo})` : ''}`;
  const metros = numBr(o.metros);
  const novo = postes.find((p) => p.estado !== 'EXISTENTE');
  const existente = postes.find((p) => p.estado === 'EXISTENTE');

  const fases = d.finalidade.fases;
  const ligacao = fases ? ` ${T.ligacao[fases]}` : '';
  const referencia = o.tipo === 'travessia' ? troca(T.refTravessia, { rede, rodovia: o.rodovia, km: ki })
    : o.tipo === 'transversal'
      ? troca(T.refTransversal, { rede, rodovia: o.rodovia, kmIni: ki, kmFim: kf, aPartir: existente ? troca(T.aPartir, { poste: existente.nome }) : '' })
      : troca(T.refParalelismo, { rede, rodovia: o.rodovia, kmIni: ki, kmFim: kf, lado: maiusculo(o.lado) });

  const [esq, dir] = o.larguras;
  const pista = esq === dir && esq === LARGURA_SOP.simples ? T.pistaSimples : esq === dir && esq === LARGURA_SOP.dupla ? T.pistaDupla : '';
  const fd = esq === dir ? troca(T.legFdIgual, { largura: numCurto(esq), total: numCurto(esq + dir) })
    : troca(T.legFdLados, { esquerdo: numCurto(esq), direito: numCurto(dir), total: numCurto(esq + dir) });

  // obra inteira: extensões (a rede conjugada conta nas duas) e postes novos
  const m = extra.rede ? metrosDaRede(extra.rede) : null;
  const somaDigitada = d.rede.postes.reduce((s, p) => s + p.quantidade, 0);
  const novosNaFaixa = postes.filter((p) => p.estado !== 'EXISTENTE').length;
  const qtPostes = extra.rede ? dois(postesNovos(extra.rede)) : somaDigitada > 0 ? dois(somaDigitada) : novosNaFaixa > 0 ? dois(novosNaFaixa) : P;

  const sed = d.obra.sed.trim().toUpperCase().replace(/\s+/g, '');
  const alim = d.obra.alimentador.trim().toUpperCase().replace(/\s+/g, '');
  const [csiAnt, csiPost] = csis(d.obra.csi);
  const [qtTrafos, potencia] = trafos(d);
  const [desc1, desc2] = descricao(d, o.tensao);
  const municipio = semUf(d.obra.municipio);

  const v: Record<MarcaCroqui, string> = {
    TITULO: troca(T.titulo, { ocupacao: troca(OCUPACAO_TITULO[o.tipo], { tensao: o.tensao }), rodovia: o.rodovia, km }),
    SOLICITANTE: ou(d.interessado.nome),
    LOCALIDADE: ou(d.obra.endereco),
    COORD_UC: extra.uc ? `(${String(Math.round(extra.uc[0])).padStart(7, '0')},${Math.round(extra.uc[1])})` : P,
    PROJ: extra.carimbo?.proj?.trim() || P,
    DES: extra.carimbo?.des?.trim() || P,
    QT_POSTES: qtPostes,
    CLIENTES: extra.uc ? '01' : P,
    CSI_ANT: csiAnt,
    QT_TRAFOS: qtTrafos,
    POTENCIA: potencia,
    CSI_POST: csiPost,
    DIST_ORLA: extra.distOrla.trim() || P,
    RAMO: d.obra.zona ?? P,
    REFERENCIA: referencia + ligacao,
    SUB_ALIM: sed || alim ? (alim.startsWith(sed) ? alim : sed + alim) : P,
    OS: os,
    DATA: extra.data.trim() || P,
    EXT_MT: m ? `${Math.round(m.MT + m.CONJ)}m` : P,
    EXT_BT: m ? `${Math.round(m.BT + m.CONJ)}m` : P,
    DESCRICAO_1: desc1,
    DESCRICAO_2: desc2,
    INTERESSADO: ou(d.interessado.nome),
    MUNICIPIO: municipio ? `${maiusculo(municipio)} - CE` : P,
    BAIRRO: d.interessado.bairro.trim() ? maiusculo(d.interessado.bairro) : d.obra.zona === 'RURAL' ? T.zonaRural : P,
    ENDERECO: ou(d.obra.endereco),
    LEG_POSTE_NOVO: novo?.nome ?? T.semPoste,
    LEG_NOVO_TXT: !novo ? T.semPosteNovo : novo.estado === 'TROCA' ? T.posteTroca : T.posteNovo,
    LEG_POSTE_EXIST: existente?.nome ?? T.semPoste,
    LEG_REDE: troca(T.rede, { rede }),
    LEG_EXT: troca(o.tipo === 'transversal' ? T.legExtTransversal : T.legExt, { tensao: o.tensao, metros }),
    LEG_EIXO: troca(T.legEixo, { rodovia: o.rodovia }),
    LEG_FAIXA: troca(T.legFaixa, { rodovia: o.rodovia, pista }),
    LEG_FD: fd,
    LEG_PLATAFORMA: troca(T.legPlataforma, { plataforma: extra.plataforma === null ? P : `${numBr(extra.plataforma)} M` }),
    TAB_RODOVIA: o.rodovia,
    TAB_LONG: o.tipo === 'paralelismo' ? metros : '0',
    TAB_TRANSV: o.tipo === 'paralelismo' ? '0' : metros,
  };
  return v;
}

// ---------- preencher o modelo ----------

// qualquer {{...}} sem chave nem barra dentro: em maiúsculas é a marca; outro texto (minúscula, espaço) é marca que o
// site não conhece e sai com aviso, nunca calada
const RE_MARCA = /\\?\{\\?\{([^{}\\]*?)\\?\}\\?\}/g;
const MAX_PEDACO = 250; // caracteres (bytes) por código 1 ou 3 do MTEXT

const deLatin1 = (b: Uint8Array): string => {
  let s = '';
  for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode(...b.subarray(i, i + 32768));
  return s;
};
const paraLatin1 = (s: string): Uint8Array => {
  const b = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
  return b;
};

/** Valor como vai no arquivo: MTEXT com \ { } escapados; UTF-8 (byte a byte) do AC1021 em diante, \U+XXXX antes. */
function codificar(v: string, utf8: boolean, mtexto: boolean): string {
  let s = mtexto ? v.replace(/[\\{}]/g, (c) => `\\${c}`) : v;
  s = s.replace(/\r?\n/g, mtexto ? '\\P' : ' ');
  return utf8 ? deLatin1(new TextEncoder().encode(s)) : escapar(s);
}

/** Pedaços de até 250 bytes, sem cortar um \U+XXXX, um escape do MTEXT ou um caractere UTF-8 no meio. */
function pedacos(bruto: string): string[] {
  const r: string[] = [];
  let atual = '';
  for (const t of bruto.match(/\\U\+[0-9A-Fa-f]{4}|\\[\s\S]|[\xc0-\xff][\x80-\xbf]*|[\s\S]/g) ?? []) {
    if (atual.length + t.length > MAX_PEDACO) { r.push(atual); atual = ''; }
    atual += t;
  }
  r.push(atual);
  return r;
}

const ehReal = (s: string): boolean => /^\s*-?\d+(\.\d+)?([eE][-+]?\d+)?\s*$/.test(s);
const fmt = (v: number): string => (Number.isInteger(v) && Math.abs(v) < 1e15 ? `${v}.0` : String(v));

/** Pares de uma entidade: do código 0 dela (índice k em p) até o próximo código 0. */
export function entidade(p: ParDxf[], k: number): ParDxf[] {
  const r: ParDxf[] = [];
  for (let j = k + 1; j < p.length && p[j].codigo !== 0; j++) r.push(p[j]);
  return r;
}

/** Valor de um par $VAR do HEADER: os pares 10 e 20 depois dele. */
function variavel(p: ParDxf[], nome: string): { x: ParDxf; y: ParDxf } | null {
  const k = p.findIndex((q) => q.codigo === 9 && q.valor.trim() === nome);
  if (k < 0) return null;
  const x = p[k + 1], y = p[k + 2];
  return x?.codigo === 10 && y?.codigo === 20 ? { x, y } : null;
}

/** Resultado da troca de marcas: as linhas do original, o que entra no lugar de cada uma e as marcas achadas. */
export interface TrocaDeMarcas {
  linhas: string[]; eol: string; p: ParDxf[]; utf8: boolean;
  /** novas[i] = linhas que entram no lugar da linha i ([] apaga) */
  novas: Map<number, string[]>;
  achadas: Set<string>; desconhecidas: Set<string>;
  /** marca do site: quantas vezes o modelo tem */
  vezes: Map<string, number>;
}

/**
 * Troca cada {{MARCA}} dos TEXT e MTEXT (códigos 1 e 3, em ENTITIES e em BLOCKS) pelo valor dela. Não grava nada: devolve
 * as linhas e o que entra no lugar (gravarTroca monta os bytes). null = o arquivo não é um DXF que o site leia.
 */
export function trocarMarcas(modelo: Uint8Array, valores: Record<string, string>): TrocaDeMarcas | null {
  const bruto = deLatin1(modelo);
  const eol = bruto.includes('\r\n') ? '\r\n' : '\n';
  const linhas = bruto.split(eol);
  const p = lerPares(linhas);

  const iv = p.findIndex((x) => x.codigo === 9 && x.valor.trim() === '$ACADVER');
  const versao = iv >= 0 && p[iv + 1] ? p[iv + 1].valor.trim() : '';
  if (!/^AC\d{4}$/.test(versao)) return null;
  const utf8 = versao >= 'AC1021';

  const novas = new Map<number, string[]>();
  const achadas = new Set<string>();
  const desconhecidas = new Set<string>();
  const vezes = new Map<string, number>();

  for (let k = 0; k < p.length; k++) {
    if (p[k].codigo !== 0) continue;
    const tipo = p[k].valor.trim();
    if (tipo !== 'TEXT' && tipo !== 'MTEXT') continue;
    const e = entidade(p, k);
    const um = e.find((q) => q.codigo === 1);
    if (!um) continue;
    const tres = tipo === 'MTEXT' ? e.filter((q) => q.codigo === 3 && q.i < um.i) : [];
    const antes = tres.map((q) => q.valor).join('') + um.valor;
    if (!antes.includes('{')) continue;
    const depois = antes.replace(RE_MARCA, (todo, m: string) => {
      if (!/^[A-Z0-9_]+$/.test(m) || !(m in valores)) { desconhecidas.add(m); return todo; }
      achadas.add(m);
      vezes.set(m, (vezes.get(m) ?? 0) + 1);
      return codificar(valores[m], utf8, tipo === 'MTEXT');
    });
    if (depois === antes) continue;
    for (const q of tres) { novas.set(q.i, []); novas.set(q.i + 1, []); }
    // MTEXT longo: os pedaços 3 entram antes da linha do código 1, que fica com o último ([3, pedaço, ..., 1, último])
    const ps = tipo === 'MTEXT' ? pedacos(depois) : [depois];
    const cod3 = linhas[um.i].replace(/1(\s*)$/, '3$1');
    novas.set(um.i + 1, [ps[ps.length - 1]]);
    if (ps.length > 1) novas.set(um.i, [...ps.slice(0, -1).flatMap((x) => [cod3, x]), linhas[um.i]]);
  }
  return { linhas, eol, p, utf8, novas, achadas, desconhecidas, vezes };
}

/** Bytes do arquivo com o que entra no lugar de cada linha (novas); o resto passa como está. */
export function gravarTroca(linhas: string[], novas: Map<number, string[]>, eol: string): Uint8Array {
  const saida: string[] = [];
  for (let i = 0; i < linhas.length; i++) {
    const t = novas.get(i);
    if (t) saida.push(...t);
    else saida.push(linhas[i]);
  }
  return paraLatin1(saida.join(eol));
}

/**
 * Preenche o modelo do croqui: troca cada {{MARCA}} dos TEXT e MTEXT (códigos 1 e 3) pelo valor dela, aponta o IMAGEDEF
 * da foto (o do 340 da IMAGE; as sobras de obras antigas ficam) para foto.nome (sem foto: <OS>_CROQUI_FOTO.jpg) e grava
 * $LIMMIN/$LIMMAX = a moldura ($EXTMIN/$EXTMAX do modelo), se o modelo ainda não tem o LIMITS marcado. Foto com outro
 * tamanho em pixels: o tamanho vai no IMAGEDEF e a IMAGE é refeita na caixa da foto antiga, na proporção, centralizada.
 * A OS do nome do arquivo é valores.OS. Nenhuma outra linha muda.
 */
export function preencherCroqui(modelo: Uint8Array, valores: Record<string, string>, foto: FotoCroqui | null): { nome: string; bytes: Uint8Array; avisos: Aviso[] } {
  const os = valores.OS?.trim() || 'CROQUI';
  const nome = nomeDoCroqui(os);
  const intacto = (a: Aviso): { nome: string; bytes: Uint8Array; avisos: Aviso[] } => ({ nome, bytes: modelo, avisos: [a] });
  const trocado = trocarMarcas(modelo, valores);
  if (!trocado) return intacto({ nivel: 'vermelho', codigo: 'CROQUI_MODELO', texto: A.naoDxf.texto, comoCorrigir: A.naoDxf.como });
  const { linhas, eol, p, utf8, novas, achadas, desconhecidas, vezes } = trocado;

  if (achadas.size === 0 && desconhecidas.size === 0) {
    return intacto({ nivel: 'vermelho', codigo: 'CROQUI_MODELO', texto: A.modelo.texto, comoCorrigir: A.modelo.como });
  }

  const avisos: Aviso[] = [];
  const marcas = (ns: string[]): string => ns.map((n) => `{{${n}}}`).join(', ');
  const faltam = MARCAS_CROQUI.filter((n) => !achadas.has(n) && !desconhecidas.has(n));
  if (faltam.length) {
    avisos.push({ nivel: 'amarelo', codigo: 'CROQUI_MARCA', texto: troca(A.marca.texto, { marcas: marcas(faltam) }), comoCorrigir: A.marca.como });
  }
  if (desconhecidas.size) {
    avisos.push({ nivel: 'amarelo', codigo: 'CROQUI_MARCA_DESCONHECIDA', texto: troca(A.desconhecida.texto, { marcas: marcas([...desconhecidas]) }), comoCorrigir: A.desconhecida.como });
  }
  const repetidas = [...vezes].filter(([, n]) => n > 1).map(([m]) => m);
  if (repetidas.length) {
    avisos.push({ nivel: 'amarelo', codigo: 'CROQUI_MARCA_REPETIDA', texto: troca(A.repetida.texto, { marcas: marcas(repetidas) }), comoCorrigir: A.repetida.como });
  }
  const vazias = [...achadas].filter((n) => valores[n].includes('[PREENCHER'));
  if (vazias.length) {
    const campos = vazias.map((n) => (n in ROTULO_MARCA ? ROTULO_MARCA[n as MarcaCroqui] : n)).join(', ');
    avisos.push({ nivel: 'amarelo', codigo: 'CROQUI_PREENCHER', texto: troca(A.preencher.texto, { campos }), comoCorrigir: A.preencher.como });
  }

  // foto: a primeira IMAGE da seção ENTITIES (não a de um bloco) e o IMAGEDEF do 340 dela
  const valor = (q: ParDxf, v: string): void => { novas.set(q.i + 1, [v]); };
  const secE = p.findIndex((q, k) => q.codigo === 0 && q.valor.trim() === 'SECTION' && p[k + 1]?.codigo === 2 && p[k + 1].valor.trim() === 'ENTITIES');
  let kImg = -1;
  for (let k = secE + 1; secE >= 0 && k < p.length && !(p[k].codigo === 0 && p[k].valor.trim() === 'ENDSEC'); k++) {
    if (p[k].codigo === 0 && p[k].valor.trim() === 'IMAGE') { kImg = k; break; }
  }
  const img = kImg >= 0 ? entidade(p, kImg) : [];
  const h340 = img.find((q) => q.codigo === 340)?.valor.trim() ?? '';
  let def: ParDxf[] = [];
  for (let k = 0; k < p.length && h340; k++) {
    if (p[k].codigo === 0 && p[k].valor.trim() === 'IMAGEDEF' && p[k + 1]?.codigo === 5 && p[k + 1].valor.trim() === h340) { def = entidade(p, k); break; }
  }
  const caminho = def.find((q) => q.codigo === 1);
  if (!caminho) {
    avisos.push({ nivel: 'amarelo', codigo: 'CROQUI_SEM_IMAGEM', texto: A.semImagem.texto, comoCorrigir: A.semImagem.como });
  } else {
    valor(caminho, codificar(foto?.nome ?? nomeDaFotoDoCroqui(os), utf8, false));
    if (!foto) {
      const f = nomeDaFotoDoCroqui(os);
      avisos.push({ nivel: 'amarelo', codigo: 'CROQUI_SEM_FOTO', texto: troca(A.semFoto.texto, { foto: f }), comoCorrigir: troca(A.semFoto.como, { foto: f }) });
    } else {
      refazerImagem(img, def, foto, valor);
    }
  }

  // LIMITS: o do modelo, se já foi marcado; senão a extensão da moldura
  const lmin = variavel(p, '$LIMMIN'), lmax = variavel(p, '$LIMMAX');
  const emin = variavel(p, '$EXTMIN'), emax = variavel(p, '$EXTMAX');
  const n = (q: ParDxf | undefined): number => (q && ehReal(q.valor) ? Number(q.valor) : NaN);
  const padrao = !!lmin && !!lmax && n(lmin.x) === 0 && n(lmin.y) === 0
    && ((n(lmax.x) === 12 && n(lmax.y) === 9) || (n(lmax.x) === 420 && n(lmax.y) === 297));
  const extOk = !!emin && !!emax && [emin.x, emin.y, emax.x, emax.y].every((q) => Number.isFinite(n(q)) && Math.abs(n(q)) < 1e19)
    && n(emax.x) > n(emin.x) && n(emax.y) > n(emin.y);
  if (lmin && lmax && padrao && extOk) {
    valor(lmin.x, emin!.x.valor); valor(lmin.y, emin!.y.valor);
    valor(lmax.x, emax!.x.valor); valor(lmax.y, emax!.y.valor);
  } else if (!lmin || !lmax || padrao) {
    avisos.push({ nivel: 'amarelo', codigo: 'CROQUI_LIMITES', texto: A.limites.texto, comoCorrigir: A.limites.como });
  }

  return { nome, bytes: gravarTroca(linhas, novas, eol), avisos };
}

/**
 * Foto nova com outro tamanho em pixels: grava o tamanho no IMAGEDEF (10, 20) e na IMAGE (13, 23), refaz os vetores u e v
 * (11-31, 12-32) para a foto caber na caixa da antiga (|u| x largura antiga por |v| x altura antiga) na proporção, e
 * centraliza (10, 20, 30); o recorte (14, 24, em pixels) passa para os pixels da foto nova.
 */
function refazerImagem(img: ParDxf[], def: ParDxf[], foto: FotoCroqui, valor: (q: ParDxf, v: string) => void): void {
  const um = (c: number, de: ParDxf[] = img): ParDxf | undefined => de.find((q) => q.codigo === c);
  const num = (c: number, de: ParDxf[] = img): number => { const q = um(c, de); return q && ehReal(q.valor) ? Number(q.valor) : NaN; };
  const w0 = num(13), h0 = num(23);
  const w = foto.largura, h = foto.altura;
  if (!(w > 0 && h > 0) || !(w0 > 0 && h0 > 0) || (w === w0 && h === h0)) return;
  const u: [number, number, number] = [num(11), num(21), num(31) || 0];
  const v: [number, number, number] = [num(12), num(22), num(32) || 0];
  const ins: [number, number, number] = [num(10), num(20), num(30) || 0];
  const lu = Math.hypot(...u), lv = Math.hypot(...v);
  if (!(lu > 0 && lv > 0) || ins.some((x) => !Number.isFinite(x))) return;
  const W = lu * w0, H = lv * h0;
  const s = Math.min(W / w, H / h);
  const du = (W - s * w) / 2, dv = (H - s * h) / 2;
  const nu = u.map((x) => (x / lu) * s), nv = v.map((x) => (x / lv) * s);
  const ni = ins.map((x, k) => x + (u[k] / lu) * du + (v[k] / lv) * dv);
  const grava = (c: number, x: number, de: ParDxf[] = img): void => { const q = um(c, de); if (q) valor(q, fmt(Math.round(x * 1e12) / 1e12)); };
  grava(10, ni[0]); grava(20, ni[1]); grava(30, ni[2]);
  grava(11, nu[0]); grava(21, nu[1]); grava(31, nu[2]);
  grava(12, nv[0]); grava(22, nv[1]); grava(32, nv[2]);
  grava(13, w); grava(23, h);
  for (const q of img) {
    if (q.codigo === 14 && ehReal(q.valor)) valor(q, fmt(Math.round(((Number(q.valor) + 0.5) * (w / w0) - 0.5) * 1e9) / 1e9));
    if (q.codigo === 24 && ehReal(q.valor)) valor(q, fmt(Math.round(((Number(q.valor) + 0.5) * (h / h0) - 0.5) * 1e9) / 1e9));
  }
  grava(10, w, def); grava(20, h, def);
}
