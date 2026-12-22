// Lê a nota de orçamento (.txt) em estrutura, material e mão de obra.

export type Secao = 'estrutura' | 'material' | 'maoDeObra';
export interface ItemNota { nome: string; qtd: number; codigo: string | null; retirada: boolean }
export interface NotaOrcamento {
  arquivo: string;                 // nome do .txt
  numero: string | null;           // 10 dígitos de ORÇAMENTO:/OS:, sem espaço
  cabecalho: string[];             // linhas antes da 1ª seção (só para mostrar)
  itens: Record<Secao, ItemNota[]>;
  lida: boolean;                   // false = sem seção ESTRUTURA com itens
}

// Texto sem espaço, sem acento e em minúsculas, para comparar títulos.
const norm = (c: string): string => c.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '').toLowerCase();

const TITULOS: Record<string, Secao> = { estrutura: 'estrutura', material: 'material', maodeobra: 'maoDeObra' };

// O nome é guloso: o separador é o último que deixa quantidade válida. Código tem 6 dígitos ou mais.
const COM_CODIGO = /^(.*?\S)\s*[-=]\s*(\d+(?:,\d+)?)(?:\s*-\s*|\s+)(\d{6,})$/;
const SEM_CODIGO = /^(.*\S)\s*[-=]\s*(\d+(?:,\d+)?)$/;

function lerItem(linha: string, retirada: boolean): ItemNota | null {
  const t = linha.replace(/\s+(OK|KO)$/i, '');
  const m = COM_CODIGO.exec(t) ?? SEM_CODIGO.exec(t);
  if (!m) return null;
  return { nome: m[1], qtd: parseFloat(m[2].replace(',', '.')), codigo: m[3] ?? null, retirada };
}

export function lerNota(texto: string, arquivo: string): NotaOrcamento {
  const itens: Record<Secao, ItemNota[]> = { estrutura: [], material: [], maoDeObra: [] };
  const cabecalho: string[] = [];
  let secao: Secao | null = null;
  let retirada = false;
  for (const bruta of texto.split(/\r\n|\r|\n/)) {
    const linha = bruta.trim();
    const n = norm(linha);
    if (n === '' || /^\/+$/.test(n)) continue;
    const titulo = TITULOS[n.replace(/:$/, '')];
    if (titulo) {
      secao = titulo;
      retirada = false;
      continue;
    }
    if (n.startsWith('servico:') || n.startsWith('centrodeedicao:')) secao = null;
    if (secao === null) cabecalho.push(linha);
    else if (/^retirada[:-]*$/.test(n)) retirada = true;
    else {
      const item = lerItem(linha, retirada);
      if (item) itens[secao].push(item);
    }
  }
  const numero = /(?:OR[ÇC]AMENTO|\bOS):\s*(\d{10})/i.exec(texto)?.[1] ?? null;
  return { arquivo, numero, cabecalho, itens, lida: itens.estrutura.length > 0 };
}

export function textoParaCopiar(itens: ItemNota[]): string {
  const linha = (i: ItemNota) =>
    [i.nome, String(i.qtd).replace('.', ','), ...(i.codigo ? [i.codigo] : [])].join(' - ');
  const retirados = itens.filter((i) => i.retirada).map(linha);
  return [
    ...itens.filter((i) => !i.retirada).map(linha),
    ...(retirados.length ? ['RETIRADA:', ...retirados] : []),
  ].join('\n');
}
