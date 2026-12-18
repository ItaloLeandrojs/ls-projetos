// Textos fixos do memorial descritivo da SOP (T4 da fase 2), copiados da forma das frases dos 3 memoriais enviados em
// 2026 (paralelismo, travessia e transversal). {chaves} são trocadas em src/nucleo/memorial-sop.ts. O que o site não
// sabe sai [PREENCHER: ...] e vai em amarelo. Os números (metros, km, distâncias, área) vêm do caso da fase 1.
import type { EstadoPoste, TipoOcupacao } from '../nucleo/sop.ts';

// o interessado do processo da SOP é sempre a Enel (desenho de 03/12/2026: "Sempre igual em todo processo")
export const INTERESSADO_SOP = {
  nome: 'ENEL DISTRIBUIÇÃO CEARÁ',
  endereco: 'Rua Padre Valdevino, 150',
  bairro: 'Joaquim Távora',
  cidade: 'Fortaleza - CE',
} as const;

export const TEXTOS_MEMORIAL_SOP = {
  // capa
  titulo: 'MEMORIAL DESCRITIVO PARA REDE DE DISTRIBUIÇÃO DE {tensao}',
  capa: 'Interferência na faixa de domínio da {rodovia}, trecho km {trechoIni} - {trechoFim}, {onde}, em {municipio} - CE',
  capaKms: 'do KM {kmIni} ao KM {kmFim} ({tipo})',
  capaKm: 'no KM {km}',
  ondeKms: 'do KM {kmIni} ao KM {kmFim}',
  secaoInteressado: 'DADOS DO INTERESSADO',

  // 1 a 4
  secaoObra: '1. DADOS DA OBRA',
  secaoResponsavel: '2. RESPONSÁVEL PELO PROJETO',
  secaoObjetivo: '3. OBJETIVO',
  objetivo: 'A obra tem como finalidade atender à solicitação de {solicitante}, {endereco}, {municipio} - CE, ao acesso à energia elétrica categorizado como direito social na constituição (artigo 6º/1988), com o objetivo de instalação de rede elétrica de {tensao}.',
  secaoLocalizacao: '4. LOCALIZAÇÃO',
  localMargens: 'A obra está localizada às margens da {rodovia}, {endereco}, no município de {municipio} - CE.',
  localNa: 'A obra está localizada na {rodovia}, {endereco}, no município de {municipio} - CE.',
  uc: 'A unidade consumidora (UC) se encontra nas seguintes coordenadas, X: {x} m E e Y: {y} m S, em UTM (SIRGAS 2000, fuso 24S).',
  ucVazia: 'A unidade consumidora (UC) se encontra nas seguintes coordenadas: [PREENCHER: coordenadas da UC], em UTM (SIRGAS 2000, fuso 24S).',
  figurasLocal: 'Abaixo, seguem as imagens de localização do solicitante, da rede a ser instalada e das vias existentes com os limites da faixa de domínio.',
  figuraUc: 'Localização da UC',
  figuraRede: 'Localização da rede projetada ({tensao})',
  figuraVias: 'Vias existentes e limites da faixa de domínio',
  figuraCatenaria: 'Catenária da travessia',

  // 5 informações da interferência
  secaoInterferencia: '5. INFORMAÇÕES SOBRE A SITUAÇÃO PARA TRAVESSIA/INTERVENÇÃO NA FAIXA DE DOMÍNIO',
  assunto: 'Interferência na faixa de domínio da {rodovia}, no município de {municipio} - CE',
  trecho: 'km {kmIni} - {kmFim}',
  itemKms: '• {nome} do km {kmIni} ao km {kmFim}, lado {lado} da rodovia (sentido crescente)',
  itemKm: '• {nome} km {km}',
  faixaRotulo: 'FAIXA DE DOMÍNIO NO TRECHO',
  faixa: 'A faixa de domínio no trecho onde o projeto interfere, {onde}, é de {direito}m no lado crescente da via (lado direito) e de {esquerdo}m no lado decrescente da via (lado esquerdo) totalizando {total}m de um lado a outro da rodovia. A rodovia é {pavimento}, com plataforma de {plataforma} metros.',
  pavimentada: 'pavimentada',
  naoPavimentada: 'não pavimentada',
  pavimentoVazio: '[PREENCHER: pavimentada ou não pavimentada]',
  plataformaVazia: '[PREENCHER: largura da plataforma]',
  caracteristicasCabecalho: ['', 'CARACTERÍSTICAS GERAIS'],
  tensaoNominal: { BT: '380/220 V', MT: '13,8 kV' },
  frequencia: '60 Hz em CA',
  fasesVazias: '[PREENCHER: nº de fases]',
  caboVazio: '[PREENCHER: cabo condutor]',
  materialEstruturas: 'Concreto armado',
  padraoEstruturas: 'Urbano',
  descParalelismo: 'A interferência se dará por uma ocupação longitudinal (paralelismo) na via, de forma aérea, com a instalação de {metros} metros de rede de {tensao} no lado {lado} da rodovia (sentido crescente), do km {kmIni} (poste {pIni}) ao km {kmFim} (poste {pFim}), dentro dos limites da faixa de domínio, com os postes a no mínimo {min} metros do bordo da pista. Este projeto não tem travessia da rodovia.',
  descTravessia: 'A interferência se dará por uma travessia na via (ocupação transversal), de forma aérea, para a passagem da rede de {tensao}. O vão entre postes na travessia é de {metros} metros e a distância mínima dos cabos à superfície da rodovia (flecha) ficará de {flecha} metros, respeitando os limites mínimos da faixa de segurança, conforme pode ser observado nas figuras a seguir:',
  descTransversal: 'A interferência se dará por uma ocupação aérea da faixa de domínio, sem travessia da rodovia, com a instalação de {derivacao} metros de rede de {tensao}, dos quais {metros} metros ficam dentro da faixa de domínio, no lado {lado} da rodovia (sentido crescente), do km {kmIni} ao km {kmFim}, com os postes dentro da faixa a no mínimo {min} metros do bordo da pista.',
  distanciaVazia: '[PREENCHER: distância ao bordo da pista]',
  posteVazio: '[PREENCHER: poste]',
  // travessia: dados do condutor (a fase 3 preenche pela tabela do cabo e a catenária)
  condutorTitulo: 'DADOS DO CONDUTOR E TRAMO DA TRAVESSIA/FAIXA DE DOMÍNIO:',
  condutorCabecalho: ['DADOS DO CONDUTOR E TRAMO DA TRAVESSIA', ''],
  condutor: [
    ['Material', '{material}'],
    ['Código', '{cabo}'],
    ['Formação', '{formacao}'],
    ['Seção nominal', '{secao}'],
    ['Diâmetro nominal', '{diametro}'],
    ['Tração de ruptura', '{ruptura}'],
    ['Peso', '{peso}'],
    ['Vão da travessia', '{metros} metros'],
    ['Tração mecânica no vão da travessia', '{tracao}'],
  ],
  // o que a tabela mostra quando não há corte com cabo (o site não sabe): [PREENCHER] em amarelo
  condutorVazio: {
    material: '[PREENCHER: material do condutor]', formacao: '[PREENCHER: formação do condutor]', secao: '[PREENCHER: seção nominal]',
    diametro: '[PREENCHER: diâmetro nominal]', ruptura: '[PREENCHER: tração de ruptura]', peso: '[PREENCHER: peso do condutor]',
    tracao: '[PREENCHER: tração mecânica no vão]',
  },
  flecha: '[PREENCHER: flecha da travessia]',
  alturaTerreno: '[PREENCHER: menor altura da rede sobre o terreno]',
  // justificativa técnica (F2-4): rascunho com os números, todo em amarelo, para o projetista completar o motivo
  justificativa: 'JUSTIFICATIVA TÉCNICA:',
  ntParalelismo: 'A NT 01.1 da SOP pede no mínimo {min} metros entre o poste e a plataforma da rodovia e, no paralelismo, a rede o mais próximo possível do limite da faixa de domínio (no máximo {cerca} metro da cerca limítrofe).',
  ntTravessia: 'A NT 01.1 da SOP pede no mínimo {min} metros entre o poste e a plataforma da rodovia e no máximo {cerca} metro entre o poste e a cerca limítrofe da faixa de domínio.',
  ntTransversal: 'A NT 01.1 da SOP pede no mínimo {min} metros entre o poste e a plataforma da rodovia.',
  posteDentro: 'O poste {nome} ({estado}) fica a {bordo} metros do bordo da pista e a {limite} metros do limite da faixa de domínio.',
  posteFora: 'O poste {nome} ({estado}) fica fora da faixa de domínio, a {bordo} metros do bordo da pista.',
  motivo: {
    paralelismo: '[PREENCHER: motivo da posição de cada poste, principalmente dos que ficam a mais de {cerca} metro do limite da faixa]',
    travessia: '[PREENCHER: motivo da travessia e da posição de cada poste]',
    transversal: '[PREENCHER: motivo da posição de cada poste e do caminho da rede dentro da faixa]',
  },

  // 6 faixa de segurança
  // rede existente na faixa (Enel/DNIT, e-mail de 17/12; texto aprovado pelo Italo em 18/12)
  redeExistente: 'Na faixa de domínio, no trecho da obra, há {redes}, {lado}, {km}.',
  redeExistenteParte: '{metros} metros de rede de {tensao} existente',
  redeExistenteLado: 'no lado {lado} da rodovia',
  redeExistenteAmbos: 'nos dois lados da rodovia',
  redeExistenteKms: 'do km {kmIni} ao km {kmFim}',
  redeExistenteKm: 'no km {km}',
  semRedeExistente: 'Não há rede de distribuição existente na faixa de domínio no trecho da obra.',
  secaoSeguranca: '6. FAIXA DE SEGURANÇA',
  segParalelismo: 'Conforme a Norma Técnica NT 01.1 da SOP-CE, na ocupação longitudinal os postes devem ficar a no mínimo {min} metros do bordo da plataforma da rodovia, {cumpre} Em relação ao terreno natural da faixa de domínio, a altura mínima exigida é de {terreno} metros; a rede de {tensao} fica fixada em postes de {altura} metros, acima dessa altura em todos os vãos.',
  segTransversal: 'Conforme a Norma Técnica NT 01.1 da SOP-CE, os postes dentro da faixa de domínio devem ficar a no mínimo {min} metros do bordo da plataforma da rodovia, {cumpre} Em relação ao terreno natural da faixa de domínio, a altura mínima exigida é de {terreno} metros; a rede de {tensao} fica fixada em postes de {altura} metros, acima dessa altura em todos os vãos.',
  cumpre: 'o que foi respeitado em todo o projeto: o menor afastamento é de {dist} metros, no poste {nome}.',
  naoCumpre: 'o que não foi respeitado: o poste {nome} fica a {dist} metros do bordo. [PREENCHER: afaste o poste para pelo menos {min} metros do bordo da pista]',
  cumpreVazio: 'o que foi respeitado em todo o projeto: o menor afastamento é de [PREENCHER: distância ao bordo da pista] metros.',
  alturaVazia: '[PREENCHER: altura dos postes]',
  // travessia: a frase da pista e a do terreno saem separadas; "respeitado" só quando o número do corte cumpre o mínimo
  segTravessiaPista: 'Conforme a Norma Técnica NT 01.1 da SOP-CE, a distância mínima contemplada entre a flecha da rede projetada e a superfície da rodovia {pavimento}, na condição de travessia, é de {altura} metros, o que foi respeitado em todo o projeto: a menor distância é de {flecha} metros.',
  segTravessiaNaoCumpre: 'Conforme a Norma Técnica NT 01.1 da SOP-CE, a distância mínima contemplada entre a flecha da rede projetada e a superfície da rodovia {pavimento}, na condição de travessia, é de {altura} metros, o que não foi respeitado: a menor distância é de {flecha} metros. [PREENCHER: suba a amarração ou troque o poste até a menor distância chegar a {exigido} metros]',
  segTravessiaTerreno: 'Em relação ao terreno natural da faixa de domínio, a altura mínima exigida é de {terreno} metros e a menor altura da rede projetada é de {alturaTerreno} metros.',
  segTravessiaTerrenoNaoCumpre: 'Em relação ao terreno natural da faixa de domínio, a altura mínima exigida é de {terreno} metros, o que não foi respeitado: a menor altura da rede projetada é de {alturaTerreno} metros. [PREENCHER: suba a amarração ou troque o poste até a menor altura chegar a {terreno} metros]',
  tracaoVazia: '[PREENCHER: tração mecânica em kgf]',
  alturaTravessiaVazia: '[PREENCHER: 7 (pavimentada) ou 9 (não pavimentada)]',
  servidao: 'Para projetos de Linhas de Distribuição de Média e/ou Baixa Tensão da Enel Ceará, a largura da faixa de servidão é {mt} metros para rede de Média Tensão e de {bt} metros para rede de baixa tensão, conforme Critérios de Projetos de Redes de Distribuição Aéreas de Média e Baixa Tensão - CNS-OMBR-MAT-19-0285-EDBR. Com isso podemos calcular a área de ocupação da faixa de domínio que é a extensão da rede projetada vezes a largura da faixa de servidão da rede.',
  area: 'Para esse projeto temos: {metros} metros de extensão de rede x {faixa} metros (largura da faixa de servidão para rede de {tensao}), totalizando {area} m² de área a ser ocupada dentro dos limites da faixa de domínio.',

  // 7 características da obra
  secaoCaracteristicas: '7. CARACTERÍSTICAS DA OBRA',
  sub71: '7.1 Rede de distribuição a ser implantada',
  redeParalelismo: 'O projeto inclui a utilização de {metros} metros de extensão de rede de {tensao} em cabo {cabo}, em paralelismo com a {rodovia}.',
  redeTravessia: 'O projeto inclui a utilização de {metros} metros de extensão de rede de {tensao} em cabo {cabo}, em travessia da {rodovia}.',
  redeTransversal: 'O projeto inclui a utilização de {derivacao} metros de rede de {tensao} em cabo {cabo}, dos quais {metros} metros ficam dentro da faixa de domínio da {rodovia}.',
  implantacao: 'Além disso, o projeto inclui a implantação de {n} ({nomes}){troca}',
  semImplantacao: 'O projeto não inclui a implantação de postes',
  troca: ', em substituição a poste existente',
  trocas: ', em substituição a postes existentes',
  trocaDe: ', o {nomes} em substituição a poste existente',
  trocasDe: ', os {nomes} em substituição a postes existentes',
  existentes: '; os postes {nomes} são existentes',
  existente: '; o poste {nomes} é existente',
  tipoPoste: '{rotulo} ({nomes}): {altura} metros de altura e {daN} daN de capacidade de carga.',
  alturaPosteVazia: '[PREENCHER: altura do poste]',
  daNVazio: '[PREENCHER: capacidade do poste]',
  quadroTitulo: 'QUADRO DE DISTRIBUIÇÃO DE REDE COM INDICAÇÃO DA TENSÃO DE DISTRIBUIÇÃO',
  quadroCabecalho: ['RODOVIA', 'DO POSTE', 'COORDENADAS', 'AO POSTE', 'COORDENADAS', 'EXTENSÃO', 'TIPO DE REDE', 'OCUPAÇÃO'],
  tipoRede: { BT: 'BAIXA TENSÃO', MT: 'MÉDIA TENSÃO' },
  relacaoTitulo: 'RELAÇÃO DOS POSTES',
  relacaoCabecalho: ['POSTE', 'SITUAÇÃO', 'LADO', 'COORDENADAS', 'DISTÂNCIA AO BORDO DA PISTA'],
  semDistancia: '[PREENCHER: distância]',
  sub72: '7.2 Relação de Unidades a Instalar/Retirar',
  unidadesCabecalho: ['UNIDADE', 'DESCRIÇÃO', 'QTDE.'],
  sub73: '7.3 Relação de Materiais a Instalar/Retirar',
  materiaisCabecalho: ['CÓDIGO', 'DESCRIÇÃO', 'QTDE.', 'UND.'],
  aRetirar: 'A retirar',

  // 8 fotos
  secaoFotos: '8. FOTOS DA REGIÃO',
  fotosVazias: '[PREENCHER: fotos da região]',
  // zona urbana (Italo, 18/12)
  urbanaIntro: 'A obra está em zona urbana. Abaixo, seguem as fotos da região da obra.',
  urbanaLegenda: 'Foto da região {n}',
  urbanaVazia: '[PREENCHER: anexe as fotos da zona urbana no site]',
} as const;

// por tipo de ocupação: o tipo na capa (a transversal enviada saiu como paralelismo), o título do grupo e o nome do item
export const TIPO_CAPA: Record<TipoOcupacao, string> = { paralelismo: 'paralelismo', travessia: 'travessia', transversal: 'paralelismo' };
export const GRUPO_OCUPACAO: Record<TipoOcupacao, string> = {
  paralelismo: 'PARALELISMO (OCUPAÇÃO LONGITUDINAL):', travessia: 'TRAVESSIA:', transversal: 'OCUPAÇÃO AÉREA (SEM TRAVESSIA):',
};
export const ITEM_OCUPACAO: Record<TipoOcupacao, string> = { paralelismo: 'PARALELISMO 01', travessia: 'TRAVESSIA 01', transversal: 'OCUPAÇÃO 01' };
export const CARACTERISTICAS_OCUPACAO: Record<TipoOcupacao, string> = {
  paralelismo: 'CARACTERÍSTICAS GERAIS DO PARALELISMO:', travessia: 'CARACTERÍSTICAS GERAIS DA TRAVESSIA:', transversal: 'CARACTERÍSTICAS GERAIS DA OCUPAÇÃO:',
};
export const ESTADO_JUSTIFICATIVA: Record<EstadoPoste, string> = { EXISTENTE: 'existente', 'A IMPLANTAR': 'novo', TROCA: 'novo, em substituição ao existente' };
