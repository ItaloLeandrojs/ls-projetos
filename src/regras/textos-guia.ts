// Textos do guia da primeira vez de cada fase (aprovados pelo Italo antes de publicar).
import type { Fase } from '../tela/fases.ts';

export const TEXTOS_GUIA: Record<Fase, { titulo: string; texto: string[] }> = {
  obra: {
    titulo: 'Fase 1: a obra',
    texto: [
      'Aqui entra o projeto da obra: o DXF ou o KML da rede, do mesmo jeito que sai do CAD.',
      'O site lê os postes e os vãos e pinta a rede nova por tipo (MT, BT ou conjugada). Confira se cada vão novo ficou com o tipo certo: é a partir dessa rede que se mede o que passa por área protegida.',
      'Se a obra tem poda ou supressão de árvores, marque as árvores no passo Árvores. Elas entram no memorial e na planta.',
    ],
  },
  caso: {
    titulo: 'Fase 2: o caso',
    texto: [
      'Com a rede pronta, o site cruza o traçado com o mapa de áreas protegidas do Ceará (APP, unidade de conservação, terra indígena, quilombola, assentamento) e com as faixas de domínio das rodovias e da ferrovia.',
      'O resultado é o caso da obra: que órgão analisa, que documentos o kit precisa e quantos metros de rede passam em cada área.',
      'Os avisos "Pare" precisam ser resolvidos antes de baixar os documentos. Os avisos "Confira" pedem só uma olhada sua. Depois, preencha a UC do cliente e os dados da obra.',
    ],
  },
  documentos: {
    titulo: 'Fase 3: os documentos',
    texto: [
      'Aqui saem os arquivos do processo: memorial descritivo, planilha padrão de entrega, KML e SHP da rede, figuras e planta.',
      'O que estiver marcado [PREENCHER] no Word é o que o site não tem como saber: complete antes de enviar.',
      'Se a rede cruza ou acompanha uma rodovia estadual, aparece também o bloco da SOP, com os documentos da travessia ou do paralelismo.',
    ],
  },
  kit: {
    titulo: 'Fase 4: o kit',
    texto: [
      'Junte os arquivos baixados com os que vêm de fora (ART, CVT e o PDF do memorial já completo) e monte o zip do kit, com os nomes que o órgão espera.',
      'Antes de enviar, use "Conferir um zip" para o site procurar os erros que mais fazem um processo voltar: documento faltando, metros que não batem entre memorial, planilha e desenho, área cruzada que o memorial não cita, marca [PREENCHER] esquecida.',
      'O conferir também serve para um zip montado por outra pessoa.',
    ],
  },
};
