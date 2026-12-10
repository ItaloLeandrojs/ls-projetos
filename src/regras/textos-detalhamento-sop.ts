// Textos do detalhamento da travessia da SOP (T5 da fase 3, decisão F3-1): o projetista guarda no navegador a prancha dele
// com marcas {{NOME}} no lugar dos textos da obra e três quadros vazios. {chaves} são trocadas em src/nucleo/sop-detalhamento.ts.
// O que o site não sabe sai [PREENCHER] e vai em amarelo.

/** As 46 marcas do modelo do detalhamento (Tarefa 0), na ordem: carimbo (as do croqui), aba, prancha e sinalização. */
export const MARCAS_DETALHAMENTO = [
  'OS', 'DATA', 'SUB_ALIM', 'EXT_MT', 'EXT_BT', 'CLIENTES', 'QT_POSTES', 'QT_TRAFOS', 'POTENCIA', 'CSI_ANT', 'CSI_POST', 'DIST_ORLA',
  'PROJ', 'DES', 'INTERESSADO', 'MUNICIPIO', 'BAIRRO', 'ENDERECO', 'RAMO', 'REFERENCIA', 'DESCRICAO_1', 'DESCRICAO_2', 'SOLICITANTE',
  'LOCALIDADE', 'COORD_UC',
  'COORD_UC_X', 'COORD_UC_Y',
  'TITULO_TRAVESSIA', 'TRECHO', 'LOCAL', 'TENSAO_NOMINAL', 'FASES', 'CABO', 'COND_MATERIAL', 'COND_CODIGO', 'COND_FORMACAO', 'COND_SECAO',
  'COND_DIAMETRO', 'COND_RUPTURA', 'COND_PESO', 'VAO', 'TRACAO', 'LEG_SEGURANCA',
  'RODOVIA', 'SIN_REDE', 'SIN_LEG_REDE',
] as const;
export type MarcaDetalhamento = (typeof MARCAS_DETALHAMENTO)[number];

/** As marcas do carimbo, iguais às do croqui (os valores vêm de valoresDoCroqui). */
export const MARCAS_CARIMBO = MARCAS_DETALHAMENTO.slice(0, 25);

/** Marca de cada quadro (fora das 46): o texto fica dentro da LWPOLYLINE da camada SOP_QUADRO, no canto de cima à esquerda. */
export const QUADROS_DETALHAMENTO = ['QUADRO_PERFIL', 'QUADRO_PROJECAO', 'QUADRO_CORTE'] as const;
export type QuadroDetalhamento = (typeof QUADROS_DETALHAMENTO)[number];
export const CAMADA_QUADRO = 'SOP_QUADRO';

export const PREENCHER_DETALHAMENTO = {
  ucCoordenada: '[PREENCHER: coordenada da UC]',
  ruptura: '[PREENCHER: ruptura do cabo]',
  cabo: '[PREENCHER: cabo da travessia]',
} as const;

export const TEXTOS_DETALHAMENTO_SOP = {
  titulo: 'TRAVESSIA 01',
  trecho: 'TRECHO -> {kmIni} - {kmFim}',
  local: 'LOCAL {rodovia}: {km} KM',
  tensaoNominal: { BT: '380/220V', MT: '13,8kV' },
  fases: '3',
  legSeguranca: 'REPRESENTAÇÃO DA DISTÂNCIA DE SEGURANÇA DE {exigido}M, CONFORME NBR 5422',
  sinRede: { BT: 'LINHA DE DISTRIBUIÇÃO DE BAIXA TENSÃO', MT: 'LINHA DE DISTRIBUIÇÃO DE MÉDIA TENSÃO' },
  sinLegRede: { BT: 'BT NOVA', MT: 'MT NOVA' },
  vao: '{vao} metros',
} as const;

/** Rótulo de cada marca que sai [PREENCHER], para o aviso. */
export const ROTULO_DETALHAMENTO: Partial<Record<MarcaDetalhamento, string>> = {
  COORD_UC_X: 'coordenada X da UC', COORD_UC_Y: 'coordenada Y da UC', CABO: 'cabo', COND_MATERIAL: 'material do cabo', COND_CODIGO: 'código do cabo',
  COND_FORMACAO: 'formação do cabo', COND_SECAO: 'seção do cabo', COND_DIAMETRO: 'diâmetro do cabo', COND_RUPTURA: 'ruptura do cabo', COND_PESO: 'peso do cabo',
};

export const AVISOS_DETALHAMENTO = {
  modelo: {
    texto: 'O modelo do detalhamento não tem nenhuma marca {{...}}: parece uma prancha de obra, não o modelo. Solte o modelo com marcas, não uma prancha de obra.',
    como: 'Abra a prancha no ZWCAD, troque cada texto da obra pela marca (por exemplo {{OS}}, {{COND_PESO}}), salve como DXF e solte de novo.',
  },
  marca: {
    texto: 'O modelo do detalhamento não tem {marcas}: esse texto não foi preenchido na prancha.',
    como: 'Escreva o texto no ZWCAD, ou acrescente a marca no modelo e solte o modelo de novo.',
  },
  desconhecida: {
    texto: 'O modelo do detalhamento tem {marcas}, que o site não conhece: o texto ficou como está no modelo.',
    como: 'Confira o nome da marca no modelo (letras maiúsculas, como {{OS}}) ou troque o texto no ZWCAD.',
  },
  preencher: {
    texto: 'O detalhamento saiu com [PREENCHER] em: {campos}.',
    como: 'Preencha os dados da obra e escolha o cabo no site e baixe de novo, ou troque o texto no ZWCAD.',
  },
  quadro: {
    texto: 'O modelo do detalhamento não tem o quadro {quadros} (retângulo na camada SOP_QUADRO com a marca dentro): a figura dele não foi desenhada.',
    como: 'No ZWCAD, desenhe o retângulo na camada SOP_QUADRO, escreva a marca dentro dele, no canto de cima à esquerda, salve o modelo como DXF e solte de novo.',
  },
} as const;
