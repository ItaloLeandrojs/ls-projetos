// Textos do guia da primeira vez de cada fase (aprovados pelo Italo antes de publicar).
import type { Fase } from '../tela/fases.ts';

export const TEXTOS_GUIA: Record<Fase, { titulo: string; texto: string[] }> = {
  obra: {
    titulo: 'Fase 1: a obra',
    texto: [
      'Aqui entra o projeto da obra: o DXF ou o KML da rede, do mesmo jeito que sai do CAD.',
      'O site lê os postes e os vãos e pinta a rede nova por tipo (MT, BT ou conjugada). Confira se cada vão novo ficou com o tipo certo: é a partir dessa rede que se mede o que passa por área protegida.',
      'Se a obra tem poda ou supressão de árvores, marque as árvores na aba Árvores. Elas entram no memorial e na planta.',
    ],
  },
  caso: {
    titulo: 'Fase 2: o caso',
    texto: [
      'Com a rede pronta, o site cruza o traçado com o mapa de áreas protegidas do Ceará (APP, unidade de conservação, terra indígena, quilombola, assentamento) e com as faixas de domínio das rodovias e da ferrovia.',
      'O resultado é o caso da obra: que órgão analisa, que documentos o kit precisa e quantos metros de rede passam em cada área.',
      'Os avisos "Pare" precisam ser resolvidos antes de baixar os documentos. Os avisos "Confira" pedem só uma olhada sua. Depois, preencha as abas UC e Dados da obra.',
    ],
  },
  documentos: {
    titulo: 'Fase 3: os documentos',
    texto: [
      'Cada aba entrega uma parte do processo. Baixar: o memorial descritivo, a planilha padrão, o KML e o SHP da rede e as figuras para o Google Earth (com o atalho Abrir no Google Earth). Figuras: as imagens que entram no memorial. Planta: a planta da obra. SOP: os documentos da travessia ou do paralelismo, quando o processo SOP está marcado ou a rede toca a faixa de uma rodovia estadual.',
      'O memorial é baixado duas vezes. A primeira, na aba Baixar, sai sem as figuras. Depois de conferir as imagens na aba Figuras, baixe de novo: a segunda vez já leva as figuras.',
      'O que estiver marcado [PREENCHER] no Word é o que o site não tem como saber: complete antes de enviar.',
    ],
  },
  kit: {
    titulo: 'Fase 4: o kit',
    texto: [
      'Na aba Montar, a lista mostra os documentos que o órgão exige e o que ainda falta. Solte tudo junto em cima, ou cada arquivo na linha dele. O KML e o SHP o site já põe sozinho.',
      'Depois de conferir, "Pare" trava o baixar e "Confira" pede só uma olhada sua. "Conferido" quer dizer que o site leu o documento e não achou erro. "No kit" quer dizer que o arquivo está lá, mas o site não lê o conteúdo: confira você.',
      'A aba Conferir um zip serve para um kit que já está pronto, até o montado por outra pessoa.',
    ],
  },
};
