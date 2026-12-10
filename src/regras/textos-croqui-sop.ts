// Textos do croqui de ocupação da SOP (T5 da fase 2), na forma dos 3 croquis enviados em 2026 (paralelismo, travessia e
// transversal). As marcas {{NOME}} ficam no modelo do croqui que o projetista guarda no navegador (decisão F2-1); {chaves}
// são trocadas em src/nucleo/sop-croqui.ts. O que o site não sabe sai [PREENCHER] e vai em amarelo.
import type { TipoAtendimento } from '../nucleo/obra.ts';
import type { TipoOcupacao } from '../nucleo/sop.ts';

/** As marcas do modelo do croqui (Tarefa 0): cada uma é o texto inteiro de um TEXT ou MTEXT do modelo, como {{TITULO}}. */
export const MARCAS_CROQUI = [
  'TITULO', 'SOLICITANTE', 'LOCALIDADE', 'COORD_UC', 'PROJ', 'DES', 'QT_POSTES', 'CLIENTES', 'CSI_ANT', 'QT_TRAFOS', 'POTENCIA',
  'CSI_POST', 'DIST_ORLA', 'RAMO', 'REFERENCIA', 'SUB_ALIM', 'OS', 'DATA', 'EXT_MT', 'EXT_BT', 'DESCRICAO_1', 'DESCRICAO_2',
  'INTERESSADO', 'MUNICIPIO', 'BAIRRO', 'ENDERECO', 'LEG_POSTE_NOVO', 'LEG_NOVO_TXT', 'LEG_POSTE_EXIST', 'LEG_REDE', 'LEG_EXT',
  'LEG_EIXO', 'LEG_FAIXA', 'LEG_FD', 'LEG_PLATAFORMA', 'TAB_RODOVIA', 'TAB_LONG', 'TAB_TRANSV',
] as const;
export type MarcaCroqui = (typeof MARCAS_CROQUI)[number];

/** O que cada marca é, para os avisos (a marca entre parênteses é o que ele procura no ZWCAD). */
export const ROTULO_MARCA: Record<MarcaCroqui, string> = {
  TITULO: 'título', SOLICITANTE: 'cliente da relação de clientes', LOCALIDADE: 'localidade do cliente', COORD_UC: 'coordenada da UC',
  PROJ: 'projetista (PROJ)', DES: 'desenhista (DES)', QT_POSTES: 'quantidade de postes', CLIENTES: 'clientes novos',
  CSI_ANT: 'CSI anterior', QT_TRAFOS: 'quantidade de trafos', POTENCIA: 'potência instalada', CSI_POST: 'CSI posterior',
  DIST_ORLA: 'distância da obra à orla', RAMO: 'ramo de atividade da UC', REFERENCIA: 'referência', SUB_ALIM: 'subestação e alimentador',
  OS: 'número da OS', DATA: 'data', EXT_MT: 'extensão MT', EXT_BT: 'extensão BT', DESCRICAO_1: 'descrição da obra',
  DESCRICAO_2: 'descrição da obra (2ª linha)', INTERESSADO: 'interessado', MUNICIPIO: 'município', BAIRRO: 'bairro', ENDERECO: 'endereço',
  LEG_POSTE_NOVO: 'nome do poste novo na legenda', LEG_NOVO_TXT: 'texto do poste novo na legenda', LEG_POSTE_EXIST: 'nome do poste existente na legenda',
  LEG_REDE: 'rede na legenda', LEG_EXT: 'extensão na legenda', LEG_EIXO: 'eixo na legenda', LEG_FAIXA: 'faixa de domínio na legenda',
  LEG_FD: 'largura da faixa na legenda', LEG_PLATAFORMA: 'largura da plataforma na legenda', TAB_RODOVIA: 'rodovia da tabela',
  TAB_LONG: 'extensão longitudinal da tabela', TAB_TRANSV: 'extensão transversal da tabela',
};

export const PREENCHER_CROQUI = '[PREENCHER]';

/** Título: nome da ocupação como no KML e nos croquis enviados. */
export const OCUPACAO_TITULO: Record<TipoOcupacao, string> = {
  paralelismo: 'PARALELISMO 01', travessia: 'TRAVESSIA 01', transversal: 'OCUPAÇÃO 01 (DERIVAÇÃO {tensao})',
};

export const TEXTOS_CROQUI_SOP = {
  titulo: 'MAPA DE OCUPAÇÃO - {ocupacao} - {rodovia} - {km}',
  kmTrecho: 'KM {kmIni} A {kmFim}',
  kmPonto: 'KM {km}',
  refParalelismo: 'PARALELISMO DE REDE {rede} NA {rodovia}, KM {kmIni} A {kmFim}, LADO {lado}.',
  refTravessia: 'TRAVESSIA 01 DE REDE {rede} NA {rodovia}, KM {km}.',
  refTransversal: 'DERIVAÇÃO DE REDE {rede}{aPartir}, NA FAIXA DA {rodovia}, KM {kmIni} A {kmFim}, SEM TRAVESSIA.',
  aPartir: ' A PARTIR DO {poste}',
  ligacao: { mono: 'LIGAÇÃO MONOFÁSICA.', tri: 'LIGAÇÃO TRIFÁSICA.' },
  rede: 'REDE {rede}',
  legExt: 'EXT. DA REDE {tensao} = {metros} M',
  legExtTransversal: 'EXT. REDE {tensao} NA FAIXA = {metros} M',
  legEixo: 'EIXO DA {rodovia}',
  legFaixa: 'FAIXA DE DOMÍNIO DA {rodovia}{pista}',
  pistaSimples: ' (PISTA SIMPLES)',
  pistaDupla: ' (PISTA DUPLA)',
  legFdIgual: '{largura} M DE CADA LADO DO EIXO (TOTAL {total} M)',
  legFdLados: '{esquerdo} M NO LADO ESQUERDO E {direito} M NO LADO DIREITO (TOTAL {total} M)',
  legPlataforma: 'LARGURA DA PLATAFORMA = {plataforma}',
  posteNovo: 'POSTE A IMPLANTAR',
  posteTroca: 'POSTE A SUBSTITUIR',
  semPoste: '-',
  semPosteNovo: 'SEM POSTE NOVO',
  zonaRural: 'ZONA RURAL',
} as const;

/** Descrição da obra em duas linhas (o campo do carimbo é estreito), pelo tipo de atendimento e pela rede da ocupação. */
export const DESCRICAO_CROQUI: Partial<Record<TipoAtendimento, Record<'BT' | 'MT', [string, string]>>> = {
  'ligacao-b': {
    BT: ['EXTENSÃO DE REDE SECUNDÁRIA PARA ATENDIM.', 'A NOVA UNIDADE CONSUMIDORA DO GRUPO B'],
    MT: ['EXTENSÃO DE MT PARA ATENDER NOVA', 'LIGAÇÃO DE BT COM CARGA ATÉ 50 KW'],
  },
  'ligacao-a': {
    BT: ['EXTENSÃO DE MT PARA ATENDER NOVA', 'UNIDADE CONSUMIDORA DO GRUPO A'],
    MT: ['EXTENSÃO DE MT PARA ATENDER NOVA', 'UNIDADE CONSUMIDORA DO GRUPO A'],
  },
  extensao: { BT: ['EXTENSÃO DE REDE SECUNDÁRIA', ''], MT: ['EXTENSÃO DE REDE PRIMÁRIA', ''] },
  melhoria: { BT: ['MELHORIA DE REDE SECUNDÁRIA', ''], MT: ['MELHORIA DE REDE PRIMÁRIA', ''] },
};
/** Caracteres da 1ª linha da descrição quando ela vem do texto digitado (o resto vai na 2ª). */
export const LARGURA_DESCRICAO = 42;

export const AVISOS_CROQUI = {
  modelo: {
    texto: 'O modelo do croqui não tem nenhuma marca {{...}}: parece um croqui de obra, não o modelo. Solte o modelo com marcas, não um croqui de obra.',
    como: 'Abra o croqui no ZWCAD, troque cada texto da obra pela marca (por exemplo {{TITULO}}, {{OS}}), salve como DXF e solte de novo.',
  },
  naoDxf: {
    texto: 'O arquivo do modelo do croqui não é um DXF que o site consiga ler.',
    como: 'No ZWCAD, salve o modelo como DXF (2013 ou mais novo) e solte de novo.',
  },
  marca: {
    texto: 'O modelo do croqui não tem {marcas}: esse texto não foi preenchido no croqui.',
    como: 'Escreva o texto no ZWCAD, ou acrescente a marca no modelo e solte o modelo de novo.',
  },
  desconhecida: {
    texto: 'O modelo do croqui tem {marcas}, que o site não conhece: o texto ficou como está no modelo.',
    como: 'Confira o nome da marca no modelo (letras maiúsculas, como {{TITULO}}) ou troque o texto no ZWCAD.',
  },
  repetida: {
    texto: 'O modelo do croqui tem {marcas} mais de uma vez: todas saíram com o mesmo valor.',
    como: 'Confira no ZWCAD se o texto repetido é mesmo o mesmo; se uma delas era outra marca, corrija o modelo e solte de novo.',
  },
  preencher: {
    texto: 'O croqui saiu com [PREENCHER] em: {campos}.',
    como: 'Preencha os dados da obra no site e baixe de novo, ou troque o texto no ZWCAD.',
  },
  semFoto: {
    texto: 'O croqui ainda está sem a foto: o DXF aponta {foto}. Tire o print do Google Earth com o KML e solte aqui.',
    como: 'Baixe o KML da foto, abra no Google Earth, tire o print da área e solte o JPG aqui (o site dá o nome {foto} a ele).',
  },
  semImagem: {
    texto: 'O modelo do croqui não tem a imagem da foto (IMAGE com o seu IMAGEDEF): o croqui sai sem foto.',
    como: 'No ZWCAD, anexe uma imagem qualquer no lugar da foto (IMAGEATTACH), salve o modelo como DXF e solte de novo.',
  },
  limites: {
    texto: 'O modelo do croqui não tem a extensão da moldura ($EXTMIN e $EXTMAX) nem o LIMITS marcado: o PDF pode sair vazio.',
    como: 'No ZWCAD, use o comando LIMITS nos cantos da moldura antes de plotar.',
  },
} as const;
