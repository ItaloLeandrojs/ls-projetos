// Mão de obra A ou B, como no Fechamento: a letra vem da cidade da obra e cada serviço tem um código por letra.
// Os códigos não ficam no site (repositório público): vêm da tabela que está na pasta das notas.
import { titulo } from './nota.ts';

export type Letra = 'A' | 'B';
/** código de qualquer letra → os dois códigos do mesmo serviço */
export type TabelaAB = Map<string, Record<Letra, string>>;

const CIDADES_A = ['CRATO', 'JUAZEIRO', 'JUAZEIRO DO NORTE', 'BARBALHA'];

const normal = (c: string): string =>
  c.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z]+/g, ' ').trim();

/** Crato, Juazeiro do Norte e Barbalha são A; as outras, B; sem cidade, null. */
export function letraDaCidade(cidade: string | null | undefined): Letra | null {
  const c = normal(cidade ?? '').replace(/ (CE|CEARA)$/, '');
  if (!c) return null;
  return CIDADES_A.includes(c) ? 'A' : 'B';
}

/** Lê a tabela da pasta ("serviço;código A;código B;descrição"); null se o texto não é a tabela. */
export function lerTabelaAB(texto: string): TabelaAB | null {
  const [titulo = '', ...linhas] = texto.split(/\r\n|\r|\n/);
  if (!normal(titulo).startsWith('TABELA MAO DE OBRA A B')) return null;
  const tabela: TabelaAB = new Map();
  for (const l of linhas) {
    const [, a, b] = l.split(';').map((x) => x.trim());
    if (!/^\d{6,}$/.test(a ?? '') || !/^\d{6,}$/.test(b ?? '')) continue;
    const par = { A: a, B: b };
    tabela.set(a, par);
    tabela.set(b, par);
  }
  return tabela;
}

/**
 * Troca os códigos da parte MÃO DE OBRA pelos da letra, direto no texto: o que a pessoa já alterou fica.
 * `semPar`: linhas com código que a tabela não tem (ficam como estão).
 */
export function textoComLetra(texto: string, letra: Letra, tabela: TabelaAB): { texto: string; semPar: string[] } {
  const semPar: string[] = [];
  let naMaoDeObra = false;
  const linhas = texto.split('\n').map((l) => {
    const secao = titulo(l.trim());
    if (secao) naMaoDeObra = secao === 'maoDeObra';
    if (!naMaoDeObra) return l;
    return l.replace(/\d{6,}/g, (codigo) => {
      const par = tabela.get(codigo);
      if (!par) semPar.push(l.trim());
      return par ? par[letra] : codigo;
    });
  });
  return { texto: linhas.join('\n'), semPar };
}
