// Lê a nota de orçamento (.txt) em estrutura, material e mão de obra.

export type Secao = 'estrutura' | 'material' | 'maoDeObra';
export interface ItemNota { nome: string; qtd: number; codigo: string | null; retirada: boolean }
export interface NotaOrcamento {
  arquivo: string;                 // nome do .txt
  numero: string | null;           // 10 dígitos de ORÇAMENTO:/OS:, sem espaço
  cabecalho: string[];             // linhas antes da 1ª seção (só para mostrar)
  itens: Record<Secao, ItemNota[]>;
  lida: boolean;                   // false = sem seção ESTRUTURA com itens
  naoLidas: string[];              // linhas de dentro das seções que não viraram item
}

// Texto sem espaço, sem acento e em minúsculas, para comparar títulos.
const norm = (c: string): string => c.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '').toLowerCase();

// título no singular ou plural
const TITULOS: [RegExp, Secao][] = [[/^estruturas?$/, 'estrutura'], [/^materia(l|is)$/, 'material'], [/^(mao|maos)deobras?$/, 'maoDeObra']];

// Título só vale com a linha inteira, tirando o enfeite em volta; linha com número não é título.
function titulo(n: string): Secao | undefined {
  if (/\d/.test(n)) return undefined;
  const miolo = n.replace(/^[^a-z]+|[^a-z]+$/g, '');
  return TITULOS.find(([re]) => re.test(miolo))?.[1];
}

// Com código, o nome é o menor possível; sem código, é guloso: o separador é o último antes da quantidade.
// Código tem 6 dígitos ou mais.
const COM_CODIGO = /^(.*?\S)\s*[-=]\s*(\d+(?:,\d+)?)(?:\s*-\s*|\s+)(\d{6,})$/;
const SEM_CODIGO = /^(.*\S)\s*[-=]\s*(\d+(?:,\d+)?)$/;
// sem traço só vale com OK ou KO no fim: "S2B 1 OK"
const SEM_TRACO = /^(\S+)\s+(\d+(?:,\d+)?)\s+(?:OK|KO)$/i;

function lerItem(linha: string, retirada: boolean): ItemNota | null {
  const t = linha.replace(/\s+(OK|KO)$/i, '');
  const m = COM_CODIGO.exec(t) ?? SEM_CODIGO.exec(t) ?? SEM_TRACO.exec(linha);
  if (!m) return null;
  return { nome: m[1], qtd: parseFloat(m[2].replace(',', '.')), codigo: m[3] ?? null, retirada };
}

export function lerNota(texto: string, arquivo: string): NotaOrcamento {
  const itens: Record<Secao, ItemNota[]> = { estrutura: [], material: [], maoDeObra: [] };
  const cabecalho: string[] = [];
  const naoLidas: string[] = [];
  // tira o markdown (negrito e "\_") antes de tudo
  const limpo = texto.replace(/\*\*/g, '').replace(/\\_/g, '_');
  let secao: Secao | null = null;
  let retirada = false;
  for (const bruta of limpo.split(/\r\n|\r|\n/)) {
    const linha = bruta.trim();
    const n = norm(linha);
    if (n === '' || /^\/+$/.test(n)) continue;
    const nova = titulo(n);
    if (nova) {
      secao = nova;
      retirada = false;
      continue;
    }
    if (n.startsWith('servico:') || n.startsWith('centrodeedicao:')) secao = null;
    if (secao === null) cabecalho.push(linha);
    else if (/^(retirada[:=-]*|ret[:=]+)$/.test(n)) retirada = true;
    else {
      const item = lerItem(linha, retirada);
      if (item) itens[secao].push(item);
      else naoLidas.push(linha);
    }
  }
  const numero = /(?<!\p{L})(?:OR[ÇC]AMENTO|OS):\s*(\d{10})/iu.exec(limpo)?.[1] ?? null;
  return { arquivo, numero, cabecalho, itens, lida: itens.estrutura.length > 0, naoLidas };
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
