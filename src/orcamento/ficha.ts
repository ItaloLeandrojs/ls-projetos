// A ficha da obra, tirada da nota ou do DXF, para comparar orçamentos.
import type { DxfGeo } from '../nucleo/dxf.ts';
import { metrosDoVao, semSugestao } from '../nucleo/rede.ts';
import type { Rede, TipoRede } from '../nucleo/tipos.ts';
import type { ItemNota, NotaOrcamento } from './nota.ts';

export type Classe = 'MT' | 'BT' | 'MT+BT' | 'nenhuma';
export interface Ficha {
  classe: Classe;
  outraClasse: Classe | null;     // "também aceita": poste novo de altura que sugere a outra rede
  trafo: boolean | null;          // null = não dá para saber
  kva: number | null;
  fases: 1 | 2 | 3 | null;
  ligacao: 1 | 2 | 3 | null;      // fases pedidas pelo cliente (só o DXF diz); não separa as notas
  estruturas: Record<string, number>; // novas, nome curto: 'MB3', 'N3.3', 'S2C'; vazio na obra nova = o desenho não diz
  postesNovos: Record<string, number>; // chave normalizada '300/9', '150/10.5'
  postesRetirados: number;
  metrosMT: number | null;        // null = desconhecido
  metrosBT: number | null;
  temRetirada: boolean;
  cidade?: string | null;         // do carimbo do DXF; decide a mão de obra A ou B
}

// Classe pela estrutura (Italo, 21/12/2026). Comparação sem acento e em maiúsculas; BT é testado antes (SPTR, SPALÇA).
const ESTRUTURA_BT = /^(S[1-4]|SPALCA|SPLACO|ATER-SP|SPCXDT)/;
const ESTRUTURA_MT = /^(N[1-4]|B|M|CAA|TR|SPTR)/;
const ESTRUTURA_TRAFO = /^(SP)?TR/;
const MATERIAL_TRAFO = /^TT\s*\d/;
const KVA_MATERIAL = /^TT\s*(\d+(?:[.,]\d+)?)/;
const KVA_ESTRUTURA = /^(?:SP)?TR\s*(\d+(?:[.,]\d+)?)/;
// Cabo de BT em metros no material (Italo, 21/12/2026; códigos da conversão de cabos do site Fechamento).
const CABOS_BT = ['330993', '330994', '330757', '330786'];
// Cabo de MT no material: código de 6 dígitos começando com 310.
const CABO_MT = /^310\d{3}(?!\d)/;
// Poste novo desta altura para cima sugere MT, abaixo sugere BT: não define a classe, só abre a MT+BT.
// Trafo novo é MT; só vira MT+BT com extensão de BT: a S2B e a SPCXDT do próprio trafo não contam (Italo, 22/12/2026).
const ALTURA_POSTE_MT = 10;
// item de retirada escrito no próprio nome: "RET ...", "RETIRADA ...", "RETIRAA ..."
const NOME_RETIRADO = /^(RET |RETIRA)/;
// Como a nota mostra a fase ainda não foi dito (21/12/2026): preencher com nome do item → fases.
const FASES_NA_NOTA: Record<string, 1 | 2 | 3> = {};

const POSTE = /^(?:\(\d\)\s*)?(\d{3,4})\/(\d{1,2}(?:[.,]\d)?)(?!\d)/;
const POSTE_NOVO_DXF = /^\(1\)\s*\d{3,4}\/\d{1,2}([.,]\d)?/;
const POSTE_RETIRADO_DXF = /^\(3\)\s*\d{3,4}\/\d{1,2}([.,]\d)?/;
const TEXTO_NOVO = /^\(1\)/;
const KVA_DXF = /(\d+(?:[.,]\d+)?)\s*KVA/i;
// TR45, TR-45, TR 45, SPTR45, TRAFO 45, TRAFO
const TRAFO_DXF = /(?<![A-Z])(?:SP)?TR(?:AFO(?![A-Z])|\s*-?\s*\d)/i;
const TR_DXF = /(?<![A-Z])(?:SP)?TR(?:AFO)?\s*-?\s*(\d+(?:[.,]\d+)?)/i;
// dígito de fase da etiqueta (1) de cabo: P2AN004, 2AN004; o X de "2xAM050T" é quantidade de cabo, não conta
const FASE_DXF = /^(?:\(1\)|\/1\/)\s*[A-Z]?([123])(?![xX])[A-Z]{1,3}\d{3}/;

// 'LIGAÇÃO TRIFÁSICO', 'LIGAÇÃO NOVA MONOFÁSICA'
const LIGACAO_DXF = /LIGACAO\s+(?:NOVA\s+)?(MONO|BI|TRI)FASIC/;
const FASES_LIGACAO = { MONO: 1, BI: 2, TRI: 3 } as const;
// Nome da estrutura sem o cabo (CAA1/0), sem o sufixo (_S) e sem a quantidade; trafo e acessórios ficam fora.
const ESTRUTURA = /^(?:(\d)X)?((?:MB|M|N|B)[1-4](?:\.[1-4])?(?:C(?![A-Z]))?|S[1-4][A-Z])(?![0-9])/;
const EXISTENTE = /_E$/;

const norm = (s: string): string => s.normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toUpperCase();
const numero = (s: string): number => parseFloat(s.replace(',', '.'));
const classeDe = (mt: boolean, bt: boolean): Classe => (mt && bt ? 'MT+BT' : mt ? 'MT' : bt ? 'BT' : 'nenhuma');
// o valor quando todos concordam; nenhum ou discordância = desconhecido
const unico = <T>(v: T[]): T | null => (new Set(v).size === 1 ? v[0] : null);
const somar = (itens: ItemNota[]): number => itens.reduce((s, i) => s + i.qtd, 0);

export function chavePoste(s: string): string | null {
  const m = POSTE.exec(s.trim());
  return m ? `${m[1]}/${m[2].replace(',', '.')}` : null;
}

function contarEstruturas(itens: [nome: string, qtd: number][]): Record<string, number> {
  const r: Record<string, number> = {};
  for (const [nome, qtd] of itens) {
    const m = EXISTENTE.test(norm(nome)) ? null : ESTRUTURA.exec(norm(nome));
    if (m) r[m[2]] = (r[m[2]] ?? 0) + qtd * Number(m[1] ?? 1);
  }
  return r;
}

const retirado = (i: ItemNota): boolean => i.retirada || NOME_RETIRADO.test(norm(i.nome));
const caboDeBT = (i: ItemNota): boolean => CABOS_BT.includes(i.nome) || CABOS_BT.includes(i.codigo ?? '');
const caboDeMT = (i: ItemNota): boolean => CABO_MT.test(norm(i.nome).replace(/^APARTADO 8\s*-\s*/, '')) || CABO_MT.test(i.codigo ?? '');

// metros de cabo pela mão de obra (CABO MT, CABO BT, CABO); o cabo sem tipo segue o material e depois a classe
function metrosDaNota(maoDeObra: ItemNota[], material: ItemNota[], classe: Classe): Pick<Ficha, 'metrosMT' | 'metrosBT'> {
  const cabos = maoDeObra.filter((i) => /^CABO\b/.test(norm(i.nome)));
  const materialBT = material.filter(caboDeBT);
  if (!cabos.length) return { metrosMT: null, metrosBT: materialBT.length ? somar(materialBT) : null }; // MT no material é kg
  const semTipo = cabos.filter((i) => /^CABO(\s*[-=]?\s*\d{6,})?$/.test(norm(i.nome)));
  const tipoDoResto = materialBT.length ? 'BT' : material.some(caboDeMT) ? 'MT' : classe;
  const metros = (tipo: 'MT' | 'BT') => {
    const l = [...cabos.filter((i) => new RegExp(`^CABO\\s*${tipo}\\b`).test(norm(i.nome))), ...(tipoDoResto === tipo ? semTipo : [])];
    return l.length ? somar(l) : null;
  };
  return { metrosMT: metros('MT'), metrosBT: metros('BT') };
}

export function fichaDaNota(n: NotaOrcamento): Ficha {
  const fica = (l: ItemNota[]) => l.filter((i) => !retirado(i));
  const estrutura = fica(n.itens.estrutura), material = fica(n.itens.material), maoDeObra = fica(n.itens.maoDeObra);

  const trafo = estrutura.some((i) => ESTRUTURA_TRAFO.test(norm(i.nome))) || material.some((i) => MATERIAL_TRAFO.test(norm(i.nome)));
  let mt = trafo, bt = false;
  for (const i of estrutura) {
    const nome = norm(i.nome);
    // com trafo, estrutura de BT não prova extensão: quem prova é poste ou cabo de BT
    if (ESTRUTURA_BT.test(nome)) bt ||= !trafo;
    else if (ESTRUTURA_MT.test(nome)) mt = true;
  }
  for (const i of maoDeObra) {
    if (norm(i.nome) === 'POSTE MT') mt = true;
    if (norm(i.nome) === 'POSTE BT') bt = true;
  }

  // cabo novo também diz a classe
  const nomeia = (re: RegExp) => [...maoDeObra, ...material].some((i) => re.test(norm(i.nome)));
  if (nomeia(/^CABO\s*MT\b/) || material.some(caboDeMT)) mt = true;
  if (nomeia(/^CABO\s*BT\b/) || material.some(caboDeBT)) bt = true;

  const kva = [
    ...material.map((i) => KVA_MATERIAL.exec(norm(i.nome))),
    ...estrutura.map((i) => KVA_ESTRUTURA.exec(norm(i.nome))),
  ].find((m) => m !== null);

  const postesNovos: Record<string, number> = {};
  for (const i of material) {
    const k = chavePoste(i.nome);
    if (k) postesNovos[k] = (postesNovos[k] ?? 0) + i.qtd;
  }

  const classe = classeDe(mt, bt);
  const postesFora = n.itens.material.filter((i) => retirado(i) && chavePoste(norm(i.nome).replace(/^RET\S*\s+(DE\s+)?(POSTE\s+)?/, '')) !== null);

  return {
    classe,
    outraClasse: null,
    trafo,
    kva: kva ? numero(kva[1]) : null,
    fases: unico(estrutura.flatMap((i) => FASES_NA_NOTA[norm(i.nome)] ?? [])),
    ligacao: null,
    estruturas: contarEstruturas(estrutura.map((i) => [i.nome, i.qtd])),
    postesNovos,
    postesRetirados: somar(postesFora),
    ...metrosDaNota(maoDeObra, material, classe),
    temRetirada: Object.values(n.itens).flat().some(retirado),
  };
}

export function fichaDoDxf(d: DxfGeo, r: Rede): Ficha {
  const limpo = semSugestao(d); // a cópia da sugestão de aterramento repete textos e cotas
  // rótulo de várias linhas: cada linha vale pelo prefixo dela ((1) novo, (3) retirado)
  const linhas = limpo.textos.flatMap((t) => t.linhas.map((l) => l.trim()));

  // CONJ é MT e BT no mesmo traçado: conta nas duas classes
  // a troca instala cabo novo e retira o velho: conta como nova (realocado e sem tipo ficam fora)
  const vaos = r.vaos.filter((v) => (v.situacao === 'novo' || v.situacao === 'troca') && v.tipo !== null);
  const doTipo = (t: TipoRede) => vaos.filter((v) => v.tipo === t || v.tipo === 'CONJ');
  const mt = doTipo('MT'), bt = doTipo('BT');
  // com algum vão, o tipo que não aparece vale 0 m; sem vão nenhum, não dá para saber
  const metros = (l: typeof vaos) => (vaos.length ? Math.round(l.reduce((s, v) => s + metrosDoVao(v), 0)) : null);

  const postesNovos: Record<string, number> = {};
  for (const t of linhas) {
    const k = POSTE_NOVO_DXF.test(t) ? chavePoste(t) : null;
    if (k) postesNovos[k] = (postesNovos[k] ?? 0) + 1;
  }
  const postesRetirados = linhas.filter((t) => POSTE_RETIRADO_DXF.test(t)).length;

  // só texto (1): o modelo traz kVA solto em todo DXF
  const trafos = linhas.filter((t) => TEXTO_NOVO.test(t) && (TRAFO_DXF.test(t) || KVA_DXF.test(t)));
  const kva = trafos.map((t) => KVA_DXF.exec(t) ?? TR_DXF.exec(t)).find((m) => m !== null);

  const etiquetas = [...linhas, ...limpo.cotas.flatMap((c) => c.modelo.split(/\\P/i).map((l) => l.trim()))];

  // cada marca (1), (2), (3) vale até a próxima: '(1)600/12 MB3 TR15', 'S2B (1)N3C'
  const novas = linhas.flatMap((l) => l.split(/(?=\(\d\))/)).filter((p) => TEXTO_NOVO.test(p));
  const estruturas = contarEstruturas(novas.flatMap((p) => p.replace(TEXTO_NOVO, '').split(/\s+|\^I/).map((n): [string, number] => [n, 1])));
  const ligacao = unico(linhas.flatMap((l) => {
    const m = LIGACAO_DXF.exec(norm(l));
    return m ? [FASES_LIGACAO[m[1] as keyof typeof FASES_LIGACAO]] : [];
  }));

  const comTrafo = trafos.length > 0;
  const classe = classeDe(mt.length > 0 || comTrafo, bt.length > 0);
  const alturas = Object.keys(postesNovos).map((k) => Number(k.split('/')[1]));
  const outraMTeBT = (classe === 'BT' && alturas.some((a) => a >= ALTURA_POSTE_MT))
    || (classe === 'MT' && alturas.some((a) => a < ALTURA_POSTE_MT));

  return {
    classe,
    outraClasse: outraMTeBT ? 'MT+BT' : null,
    trafo: trafos.length ? true : null,
    kva: kva ? numero(kva[1]) : null,
    fases: unico(etiquetas.flatMap((t) => { const m = FASE_DXF.exec(t); return m ? [Number(m[1]) as 1 | 2 | 3] : []; })),
    ligacao,
    estruturas,
    postesNovos,
    postesRetirados,
    metrosMT: metros(mt),
    metrosBT: metros(bt),
    temRetirada: postesRetirados > 0 || r.vaos.some((v) => v.situacao === 'troca' || v.situacao === 'retirado'),
  };
}
