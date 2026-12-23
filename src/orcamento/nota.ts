// Lê a nota de orçamento (.txt) em estrutura, material e mão de obra.

export type Secao = 'estrutura' | 'material' | 'maoDeObra';
export interface ItemNota { nome: string; qtd: number; codigo: string | null; retirada: boolean }
export interface NotaOrcamento {
  arquivo: string;                 // nome do .txt
  numero: string | null;           // 10 dígitos de ORÇAMENTO:/OS:, sem espaço
  valoracao: string | null;        // 10 dígitos de VALORAÇÃO: (a que serve de cópia)
  cidade: string | null;           // linha CIDADE:
  cabecalho: string[];             // linhas antes da 1ª seção (só para mostrar)
  itens: Record<Secao, ItemNota[]>;
  lida: boolean;                   // false = sem seção ESTRUTURA com itens
  naoLidas: string[];              // linhas de dentro das seções que não viraram item
}

// Texto sem espaço, sem acento e em minúsculas, para comparar títulos.
const semAcento = (c: string): string => c.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const norm = (c: string): string => semAcento(c).replace(/\s+/g, '');

// título no singular ou plural
const TITULOS: [RegExp, Secao][] = [[/^estruturas?$/, 'estrutura'], [/^materia(l|is)$/, 'material'], [/^(mao|maos)deobras?$/, 'maoDeObra']];

// com complemento, só terminado em ':' ("ESTRUTURA MT:")
const COM_COMPLEMENTO: [RegExp, Secao][] = [[/^estruturas?\b.*:$/, 'estrutura'], [/^materia(l|is)\b.*:$/, 'material'], [/^(mao|maos) ?de ?obras?\b.*:$/, 'maoDeObra']];

// Título só vale com a linha inteira, tirando o enfeite em volta; linha com número não é título.
export function titulo(linha: string): Secao | undefined {
  if (/\d/.test(linha)) return undefined;
  const miolo = norm(linha).replace(/^[^a-z]+|[^a-z]+$/g, '');
  const comEspacos = semAcento(linha).replace(/^[^a-z]+/, '');
  return (TITULOS.find(([re]) => re.test(miolo)) ?? COM_COMPLEMENTO.find(([re]) => re.test(comEspacos)))?.[1];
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
  let comecou = false; // já passou pela 1ª seção
  for (const bruta of limpo.split(/\r\n|\r|\n/)) {
    const linha = bruta.trim();
    const n = norm(linha);
    if (n === '' || /^\/+$/.test(n)) continue;
    const nova = titulo(linha);
    if (nova) {
      comecou = true;
      secao = nova;
      retirada = n.includes('retirad'); // "MATERIAL RETIRADO:" já abre retirando
      continue;
    }
    const encerra = n.startsWith('servico:') || n.startsWith('centrodeedicao:');
    if (encerra) secao = null;
    if (secao === null) {
      cabecalho.push(linha);
      // item perdido depois de SERVIÇO: aparece também nas não entendidas
      if (comecou && !encerra && lerItem(linha, false)) naoLidas.push(linha);
    } else if (/^ret[:=]+$/.test(n) || (!/\d/.test(n) && /^[^a-z]*retirad/.test(n))) retirada = true;
    else {
      const item = lerItem(linha, retirada);
      if (item) itens[secao].push(item);
      else naoLidas.push(linha);
    }
  }
  const numero = /(?<!\p{L})(?:OR[ÇC]AMENTO|OS):\s*(\d{10})/iu.exec(limpo)?.[1] ?? null;
  const valoracao = /^\s*VALORA[ÇC][ÃA]O[^\d\n]*(\d{10})\s*$/imu.exec(limpo)?.[1] ?? null;
  const cidade = /^[ \t]*CIDADE:[ \t]*(\S.*?)[ \t]*$/imu.exec(limpo)?.[1] ?? null;
  return { arquivo, numero, valoracao, cidade, cabecalho, itens, lida: itens.estrutura.length > 0, naoLidas };
}

/** A nota inteira, como no bloco de notas: uma parte embaixo da outra. Parte vazia fica só com o título. */
export function textoDaNota(itens: Record<Secao, ItemNota[]>): string {
  const partes: [string, Secao][] = [['ESTRUTURA:', 'estrutura'], ['MATERIAL:', 'material'], ['MÃO DE OBRA:', 'maoDeObra']];
  return partes.map(([t, s]) => [t, textoParaCopiar(itens[s])].filter(Boolean).join('\n')).join('\n\n');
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
