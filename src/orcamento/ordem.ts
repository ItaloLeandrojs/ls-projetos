// Ordena as notas pela ficha da obra nova e diz o motivo de cada uma.
import type { Ficha } from './ficha.ts';
import type { NotaOrcamento } from './nota.ts';

export interface Candidato { nota: NotaOrcamento; ficha: Ficha }
export interface Resultado extends Candidato { mesmoTipo: boolean; distancia: number; motivo: string }

// Conferidos nas notas reais em 21/12/2026. poste e retirada: pontos; metros e kva: passo que vale 1 ponto;
// desconhecido: pontos quando só um lado diz os metros (acima de 0) ou a nota tem trafo e a obra nova não diz.
export const PESOS = { poste: 3, metros: 50, kva: 30, retirada: 1, desconhecido: 0.5 };

const difere = <T>(a: T | null, b: T | null): boolean => a !== null && b !== null && a !== b;
const chaves = (a: Ficha, b: Ficha): string[] => [...new Set([...Object.keys(a.postesNovos), ...Object.keys(b.postesNovos)])]
  .sort((x, y) => x.localeCompare(y, 'pt-BR', { numeric: true }));

const mesmaClasse = (nova: Ficha, nota: Ficha): boolean => nota.classe === nova.classe || nota.classe === nova.outraClasse;

// classe 'nenhuma' na obra nova = classe desconhecida, não separa
export function mesmoTipo(nova: Ficha, nota: Ficha): boolean {
  return (nova.classe === 'nenhuma' || mesmaClasse(nova, nota))
    && !difere(nova.trafo, nota.trafo)
    && !difere(nova.fases, nota.fases);
}

function distancia(nova: Ficha, f: Ficha): number {
  const passos = (a: number | null, b: number | null, passo: number) => (a === null || b === null ? 0 : Math.abs(a - b) / passo);
  const metros = (a: number | null, b: number | null) =>
    ((a === null) !== (b === null) && (a ?? b)! > 0 ? PESOS.desconhecido : passos(a, b, PESOS.metros));
  const postes = chaves(nova, f).reduce((s, k) => s + Math.abs((nova.postesNovos[k] ?? 0) - (f.postesNovos[k] ?? 0)), 0);
  return PESOS.poste * postes
    + metros(nova.metrosBT, f.metrosBT)
    + metros(nova.metrosMT, f.metrosMT)
    + (nova.trafo === null && f.trafo ? PESOS.desconhecido : 0)
    + passos(nova.kva, f.kva, PESOS.kva)
    + (nova.temRetirada === f.temRetirada ? 0 : PESOS.retirada);
}

export function motivo(f: Ficha, nova: Ficha): string {
  // outraClasse só existe na obra nova: na linha dela saem as duas
  const classe = f.classe === 'nenhuma' ? 'sem rede nova' : f.outraClasse ? `${f.classe} ou ${f.outraClasse}` : f.classe;
  const outraClasse = nova.classe !== 'nenhuma' && !mesmaClasse(nova, f);
  const partes: string[] = [outraClasse ? `tipo diferente: ${classe}` : classe];

  const trafo = (kva: number | null) => (kva === null ? 'com trafo' : `com trafo ${String(kva).replace('.', ',')} kVA`);
  if (f.trafo) {
    let daNova = '';
    if (nova.trafo === false) daNova = ' (nova: sem trafo)';
    else if (nova.trafo && difere(f.kva, nova.kva)) daNova = ` (nova: ${String(nova.kva).replace('.', ',')} kVA)`;
    partes.push(trafo(f.kva) + daNova);
  } else if (f.trafo === false && nova.trafo) partes.push(`sem trafo (nova: ${trafo(nova.kva)})`);

  if (f.fases !== null) {
    partes.push(`${f.fases} ${f.fases === 1 ? 'fase' : 'fases'}` + (difere(f.fases, nova.fases) ? ` (nova: ${nova.fases})` : ''));
  }

  for (const k of chaves(f, nova)) {
    const tem = f.postesNovos[k] ?? 0, daNova = nova.postesNovos[k] ?? 0;
    const nome = k.replace('.', ',');
    if (tem) partes.push(`${tem} ${tem === 1 ? 'poste' : 'postes'} ${nome}` + (tem === daNova ? '' : ` (nova: ${daNova})`));
    else if (daNova) partes.push(`sem poste ${nome} (nova: ${daNova})`);
  }

  // compara já arredondado, para não mostrar "(nova: 90 m)" ao lado de 90 m
  for (const [tipo, v, outro] of [['MT', f.metrosMT, nova.metrosMT], ['BT', f.metrosBT, nova.metrosBT]] as const) {
    if (v === null) continue;
    const m = Math.round(v), daNova = outro === null ? null : Math.round(outro);
    if (m === 0 && !daNova) continue;
    partes.push(`${m} m de cabo ${tipo}` + (difere(m, daNova) ? ` (nova: ${daNova} m)` : ''));
  }

  if (f.temRetirada) partes.push('com retirada' + (nova.temRetirada ? '' : ' (nova: sem retirada)'));
  else if (nova.temRetirada) partes.push('sem retirada (nova: com retirada)');

  return partes.join(', ');
}

export function ordenar(nova: Ficha, candidatos: Candidato[]): Resultado[] {
  return candidatos
    .map((c) => ({ ...c, mesmoTipo: mesmoTipo(nova, c.ficha), distancia: distancia(nova, c.ficha), motivo: motivo(c.ficha, nova) }))
    .sort((a, b) => Number(b.mesmoTipo) - Number(a.mesmoTipo)
      || a.distancia - b.distancia
      || a.nota.arquivo.localeCompare(b.nota.arquivo));
}
