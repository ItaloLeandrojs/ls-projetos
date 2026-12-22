// A ficha da obra, tirada da nota ou do DXF, para comparar orçamentos.
import type { DxfGeo } from '../nucleo/dxf.ts';
import { metrosDoVao, semSugestao } from '../nucleo/rede.ts';
import type { Rede, TipoRede } from '../nucleo/tipos.ts';
import type { ItemNota, NotaOrcamento } from './nota.ts';

export type Classe = 'MT' | 'BT' | 'MT+BT' | 'nenhuma';
export interface Ficha {
  classe: Classe;
  trafo: boolean | null;          // null = não dá para saber
  kva: number | null;
  fases: 1 | 2 | 3 | null;
  postesNovos: Record<string, number>; // chave normalizada '300/9', '150/10.5'
  postesRetirados: number;
  metrosMT: number | null;        // null = desconhecido
  metrosBT: number | null;
  temRetirada: boolean;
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
// Como a nota mostra a fase ainda não foi dito (21/12/2026): preencher com nome do item → fases.
const FASES_NA_NOTA: Record<string, 1 | 2 | 3> = {};

const POSTE = /^(?:\(\d\)\s*)?(\d{3,4})\/(\d{1,2}(?:[.,]\d)?)(?!\d)/;
const POSTE_NOVO_DXF = /^\(1\)\s*\d{3,4}\/\d{1,2}([.,]\d)?/;
const POSTE_RETIRADO_DXF = /^\(3\)\s*\d{3,4}\/\d{1,2}([.,]\d)?/;
const TEXTO_NOVO = /^\(1\)/;
const KVA_DXF = /(\d+(?:[.,]\d+)?)\s*KVA/i;
const TR_DXF = /TR(\d+(?:[.,]\d+)?)/i;
// dígito de fase da etiqueta (1) de cabo: P2AN004, 2AN004; o X de "2xAM050T" é quantidade de cabo, não conta
const FASE_DXF = /^(?:\(1\)|\/1\/)\s*[A-Z]?([123])(?![xX])[A-Z]{1,3}\d{3}/;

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

export function fichaDaNota(n: NotaOrcamento): Ficha {
  const fica = (l: ItemNota[]) => l.filter((i) => !i.retirada);
  const estrutura = fica(n.itens.estrutura), material = fica(n.itens.material), maoDeObra = fica(n.itens.maoDeObra);

  let mt = false, bt = false;
  for (const i of estrutura) {
    const nome = norm(i.nome);
    if (ESTRUTURA_BT.test(nome)) bt = true;
    else if (ESTRUTURA_MT.test(nome)) mt = true;
  }
  for (const i of maoDeObra) {
    if (norm(i.nome) === 'POSTE MT') mt = true;
    if (norm(i.nome) === 'POSTE BT') bt = true;
  }

  const trafo = estrutura.some((i) => ESTRUTURA_TRAFO.test(norm(i.nome))) || material.some((i) => MATERIAL_TRAFO.test(norm(i.nome)));
  const kva = [
    ...material.map((i) => KVA_MATERIAL.exec(norm(i.nome))),
    ...estrutura.map((i) => KVA_ESTRUTURA.exec(norm(i.nome))),
  ].find((m) => m !== null);

  const postesNovos: Record<string, number> = {};
  for (const i of material) {
    const k = chavePoste(i.nome);
    if (k) postesNovos[k] = (postesNovos[k] ?? 0) + i.qtd;
  }

  const cabo = maoDeObra.filter((i) => norm(i.nome) === 'CABO');
  const caboBT = cabo.length ? cabo : material.filter((i) => CABOS_BT.includes(i.nome) || CABOS_BT.includes(i.codigo ?? ''));
  const todos = Object.values(n.itens).flat();

  return {
    classe: classeDe(mt, bt),
    trafo,
    kva: kva ? numero(kva[1]) : null,
    fases: unico(estrutura.flatMap((i) => FASES_NA_NOTA[norm(i.nome)] ?? [])),
    postesNovos,
    postesRetirados: somar(n.itens.material.filter((i) => i.retirada && chavePoste(i.nome) !== null)),
    metrosMT: null, // as notas trazem o cabo de MT em kg
    metrosBT: caboBT.length ? somar(caboBT) : null,
    temRetirada: todos.some((i) => i.retirada),
  };
}

export function fichaDoDxf(d: DxfGeo, r: Rede): Ficha {
  const limpo = semSugestao(d); // a cópia da sugestão de aterramento repete textos e cotas
  const primeiras = limpo.textos.map((t) => (t.linhas[0] ?? '').trim());

  // CONJ é MT e BT no mesmo traçado: conta nas duas classes
  // a troca instala cabo novo e retira o velho: conta como nova (realocado e sem tipo ficam fora)
  const vaos = r.vaos.filter((v) => (v.situacao === 'novo' || v.situacao === 'troca') && v.tipo !== null);
  const doTipo = (t: TipoRede) => vaos.filter((v) => v.tipo === t || v.tipo === 'CONJ');
  const mt = doTipo('MT'), bt = doTipo('BT');
  const metros = (l: typeof vaos) => (l.length ? Math.round(l.reduce((s, v) => s + metrosDoVao(v), 0)) : null);

  const postesNovos: Record<string, number> = {};
  for (const t of primeiras) {
    const k = POSTE_NOVO_DXF.test(t) ? chavePoste(t) : null;
    if (k) postesNovos[k] = (postesNovos[k] ?? 0) + 1;
  }
  const postesRetirados = primeiras.filter((t) => POSTE_RETIRADO_DXF.test(t)).length;

  // só texto (1): o modelo traz kVA solto em todo DXF
  const trafos = limpo.textos.map((t) => t.linhas.join(' ').trim()).filter((t) => TEXTO_NOVO.test(t) && (/TR\d/i.test(t) || KVA_DXF.test(t)));
  const kva = trafos.map((t) => KVA_DXF.exec(t) ?? TR_DXF.exec(t)).find((m) => m !== null);

  const etiquetas = [...primeiras, ...limpo.cotas.map((c) => c.modelo.trim())];

  return {
    classe: classeDe(mt.length > 0, bt.length > 0),
    trafo: trafos.length ? true : null,
    kva: kva ? numero(kva[1]) : null,
    fases: unico(etiquetas.flatMap((t) => { const m = FASE_DXF.exec(t); return m ? [Number(m[1]) as 1 | 2 | 3] : []; })),
    postesNovos,
    postesRetirados,
    metrosMT: metros(mt),
    metrosBT: metros(bt),
    temRetirada: postesRetirados > 0 || vaos.some((v) => v.situacao === 'troca') || r.vaos.some((v) => v.situacao === 'retirado'),
  };
}
