// A situação de cada documento do kit (redesign, parte 5): lógica pura, sem DOM. A tela só desenha estas linhas.
import type { ArquivoSolto, Papel } from '../nucleo/kit.ts';
import type { ItemConferencia } from '../nucleo/conferir.ts';
import { OBRIGATORIOS_KIT, TEXTOS_KIT } from '../regras/textos-memorial.ts';

export type SituacaoEntrega = 'falta' | 'recebido' | 'pare' | 'confira' | 'conferido' | 'no-kit';
export interface LinhaEntrega { papel: Papel; nome: string; obrigatorio: boolean; arquivos: string[]; situacao: SituacaoEntrega; repetido: boolean }

/** Os 9 documentos que travam o kit, na ordem em que aparecem na lista. */
export const OBRIGATORIOS: Papel[] = ['memorial-pdf', 'art', 'cvt', 'cad-dwg', 'cad-pdf', 'planta-dwg', 'planta-pdf', 'planilha-xlsm', 'planilha-pdf'];

// papéis fora de OBRIGATORIOS_KIT: só aparecem com arquivo solto
const NOMES_EXTRAS: Partial<Record<Papel, string>> = { 'memorial-docx': 'Memorial em Word', 'planta-imagem': 'Imagem da planta' };
// o memorial vem em PDF e é o que o órgão lê; o DOCX só entra na conferência pelo texto
const CODIGOS_DO_MEMORIAL = new Set([
  'MEMORIAL_DOCX', 'MEMORIAL_TEXTO', 'AREA_A_MAIS', 'AREA_FALTA', 'ARVORE', 'CEP', 'CONTRADICAO', 'COORD', 'DIGITACAO', 'HA_TRECHO', 'MARCA',
  'METROS', 'MUNICIPIO', 'NAO_TEM', 'OS', 'POSTE', 'PROXIMA', 'RT', 'SEM_CASO', 'TOTAL', 'TRECHO_ILEGIVEL',
]);
// os papéis que a conferência olha de verdade; para os outros, estar no kit é o máximo que se sabe
const CONFEREM = new Set<Papel>(['memorial-pdf', 'planilha-xlsm', 'planta-pdf']);
// mais de um arquivo é normal nestes (cada ART e cada documento de regularidade mantém o nome; a planta usa uma imagem por folha)
export const VARIOS_OK = new Set<Papel>(['art', 'planta-imagem', 'regularidade']);

const nomeDoPapel = (p: Papel): string => NOMES_EXTRAS[p] ?? OBRIGATORIOS_KIT[p as keyof typeof OBRIGATORIOS_KIT].nome;
const PREFIXO_FALTA = TEXTOS_KIT.falta.replace('{nome}', '');

/** A qual documento um item da conferência pertence; null = item geral (KML, SHP, DXF, KIT, "tudo no kit"...). */
export function papelDoItem(i: ItemConferencia): Papel | null {
  const c = i.codigo;
  if (c === 'DOCUMENTOS') {
    if (!i.titulo.startsWith(PREFIXO_FALTA)) return null;
    const nome = i.titulo.slice(PREFIXO_FALTA.length);
    return (Object.keys(OBRIGATORIOS_KIT) as Papel[]).find((p) => nomeDoPapel(p) === nome) ?? null;
  }
  if (c === 'PLANTA_IMAGEM' || c === 'PLANTA_IMAGEM_SEM_MARCA') return 'planta-dwg';
  if (c.startsWith('PLANTA_')) return 'planta-pdf';
  if (c === 'PLANILHA' || c.startsWith('PLANILHA_')) return 'planilha-xlsm';
  if (CODIGOS_DO_MEMORIAL.has(c)) return 'memorial-pdf';
  return null;
}

function situacaoDe(papel: Papel, temArquivo: boolean, conferencia: ItemConferencia[] | null): SituacaoEntrega {
  if (!temArquivo) return 'falta';
  // item KIT: o kit nem chegou a ser montado, então nada foi conferido
  if (!conferencia || conferencia.some((i) => i.codigo === 'KIT')) return 'recebido';
  const dele = conferencia.filter((i) => papelDoItem(i) === papel);
  if (dele.some((i) => i.nivel === 'vermelho')) return 'pare';
  if (dele.some((i) => i.nivel === 'amarelo')) return 'confira';
  return CONFEREM.has(papel) && dele.some((i) => i.nivel === 'verde') ? 'conferido' : 'no-kit';
}

export function linhasDaEntrega(soltos: ArquivoSolto[], conferencia: ItemConferencia[] | null, ctx: { temPoda: boolean; ucEmArea: boolean }): LinhaEntrega[] {
  const nomesDe = (p: Papel): string[] => soltos.filter((s) => s.papel === p).map((s) => s.nome);
  const papeis: { papel: Papel; obrigatorio: boolean }[] = OBRIGATORIOS.map((papel) => ({ papel, obrigatorio: true }));
  const extras: [Papel, boolean][] = [['memorial-docx', false], ['planta-imagem', false], ['poda', ctx.temPoda], ['regularidade', ctx.ucEmArea]];
  for (const [papel, pedido] of extras) if (pedido || nomesDe(papel).length > 0) papeis.push({ papel, obrigatorio: false });
  return papeis.map(({ papel, obrigatorio }) => {
    const arquivos = nomesDe(papel);
    return { papel, nome: nomeDoPapel(papel), obrigatorio, arquivos, situacao: situacaoDe(papel, arquivos.length > 0, conferencia), repetido: arquivos.length > 1 && !VARIOS_OK.has(papel) };
  });
}
