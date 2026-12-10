// Regras da faixa de domínio da SOP (rodovias estaduais do Ceará). Fontes no desenho de 03/12/2026:
// WorkShop Enel CE + procedimento Enel "Elaboração Processo Documental SOP" Rev 02 (26/03/2025) e NT 01.1 da SOP.
import type { TipoOcupacao } from '../nucleo/sop.ts';

// metros de CADA lado do eixo, pela SITUAÇÃO do trecho na malha (P10); a SOP pode confirmar outro valor por e-mail
export const LARGURA_SOP = { simples: 20, dupla: 30 } as const;
// CE-085: 35 m no lado norte e 25 m no lado sul (P10)
export const LARGURA_CE085 = { norte: 35, sul: 25 } as const;
// metros: km da tabela antiga (KM DAS BR E CE) mais longe que isso do km da malha SOP 2025 vira amarelo (P9)
export const DIVERGENCIA_KM = 50;
// metros: poste a menos disso da plataforma é vermelho (NT 01.1 item 6.1)
export const DIST_MIN_PLATAFORMA = 3;
// metros: poste no paralelismo a mais disso do limite da faixa (a cerca) pede justificativa no memorial (NT 01.1)
export const DIST_MAX_CERCA = 1.5;
// metros: altura mínima da rede sobre o terreno natural da faixa (NT 01.1)
export const ALTURA_MIN_TERRENO = 5;
// metros: altura mínima da flecha sobre a pista na travessia (NT 01.1): 7 na rodovia pavimentada, 9 na não pavimentada
export const ALTURA_TRAVESSIA = { pavimentada: 7, naoPavimentada: 9 } as const;

// TIPO_PAV da malha SOP 2025: pavimentada, revestimento primário (RP) = não pavimentada; INT (interditada), vazio ou outro = não se sabe
export const PAV_PAVIMENTADA: readonly string[] = ['AAUF', 'AAUQ', 'CBUQ', 'CCP', 'POL', 'TSD', 'TSS'];
export const PAV_NAO_PAVIMENTADA: readonly string[] = ['RP'];
/** A rodovia é pavimentada no trecho? true/false pelo código da malha; null quando o código não diz (o memorial põe [PREENCHER]). */
export function pavimentadaDaMalha(codigo: string): boolean | null {
  const c = codigo.trim().toUpperCase();
  if (PAV_PAVIMENTADA.includes(c)) return true;
  if (PAV_NAO_PAVIMENTADA.includes(c)) return false;
  return null;
}

export const TEXTO_TIPO: Record<TipoOcupacao, string> = {
  paralelismo: 'Paralelismo (ocupação longitudinal), sem travessia',
  travessia: 'Travessia',
  transversal: 'Ocupação transversal, sem travessia',
};
// campo de ocupação do shapefile da SOP
export const OCUPACAO_SHP: Record<TipoOcupacao, string> = {
  paralelismo: 'LONGITUDINAL',
  travessia: 'TRANSVERSAL',
  transversal: 'TRANSVERSAL',
};
// coluna J (tipo de ocupação) do quadro de distribuição: como nos quadros dos 3 processos enviados em 2026
// (o shapefile da travessia enviada diz TRANSVERSAL, o quadro dela diz TRAVESSIA)
export const QUADRO_TIPO: Record<TipoOcupacao, string> = {
  paralelismo: 'LONGITUDINAL',
  travessia: 'TRAVESSIA',
  transversal: 'TRANSVERSAL (SEM TRAVESSIA)',
};

// e-mail da consulta prévia dos limites da faixa de domínio (modelo da obra-travessia); {chaves} são trocadas em sop-kml.ts
export const EMAIL_SOP = 'faixadedominio@sop.ce.gov.br';
export const EMAIL_CONSULTA_ASSUNTO = 'Solicitação Prévia Limites Largura Faixa de Domínio {rodovia}: Trecho {kmIni}km (inicial) até {kmFim}km (final)';
export const EMAIL_CONSULTA_CORPO = `Prezados, bom dia!

Sou {projetista}, trabalho na empresa {empresa}, prestadora de serviços de elaboração de projetos da Enel Distribuição Ceará. Tomamos conhecimento que, para alguns trechos específicos das rodovias estaduais, pode ocorrer variação no limite da largura das faixas de domínio. Face ao exposto, objetivando a obtenção de AUTORIZAÇÃO E TERMO DE PERMISSÃO DE USO ESPECIAL DA FAIXA DE DOMÍNIO, necessitamos da informação prévia acerca dos limites da largura da faixa de domínio para o trecho/marco quilométrico abaixo:

{rodovia}: Trecho {kmIni}km (inicial) até {kmFim}km (final) - {ocupacao} - Coordenadas em UTM: {coordenadas} (SIRGAS 2000, fuso 24S), município de {municipio} - CE.

Pedimos também confirmar o marco quilométrico {doMarco} nas coordenadas acima.

Atenciosamente,
{projetista}
{empresa}
{contato}`;

// shapefile da SOP como os .dbf dos 3 processos enviados em 2026 (T13): OS, RODOVIA, KM, TIPO, CABO, OCUPACAO e EXT_M.
// A travessia enviada usou REDE (com acento) no lugar de TIPO e escreveu as coordenadas dos postes (P1_UTM, P2_UTM);
// a paralelismo e a transversal usaram TIPO sem acento e não têm KM. Aqui vale um conjunto só (a confirmar com a SOP).
export const CAMPOS_SHP_SOP = [
  { nome: 'OS', tipo: 'C', tamanho: 12, decimais: 0 },
  { nome: 'RODOVIA', tipo: 'C', tamanho: 10, decimais: 0 },
  { nome: 'KM', tipo: 'C', tamanho: 20, decimais: 0 },
  { nome: 'TIPO', tipo: 'C', tamanho: 20, decimais: 0 },
  { nome: 'CABO', tipo: 'C', tamanho: 12, decimais: 0 },
  { nome: 'OCUPACAO', tipo: 'C', tamanho: 14, decimais: 0 },
  { nome: 'EXT_M', tipo: 'N', tamanho: 10, decimais: 2 },
] as const;
export const TIPO_SHP = { BT: 'BAIXA TENSAO', MT: 'MEDIA TENSAO' } as const;
// .prj dos shapefiles enviados: coordenadas em graus, SIRGAS 2000
export const PRJ_SIRGAS_GRAUS = 'GEOGCS["SIRGAS 2000",DATUM["Sistema_de_Referencia_Geocentrico_para_las_AmericaS_2000",SPHEROID["GRS 1980",6378137,298.257222101]],PRIMEM["Greenwich",0],UNIT["Degree",0.0174532925199433]]';

// CAD geral (T3 da fase 2): o que o site acrescenta ao DXF do projetista, como no CAD geral enviado da paralelismo
// (Rev 02, p. 3-5: limite em tracejado magenta, cotas em linha contínua vermelha). Camadas novas, se faltarem no DXF.
export const CAMADAS_CAD_SOP = {
  faixa: { nome: 'FAIXA_DOMINIO', cor: 6, tracejada: true },
  cota: { nome: 'COTA_FAIXA', cor: 1 },
  textos: { nome: 'SOP_TEXTOS', cor: 1 },
} as const;
// metros: altura dos textos (o CAD é em metros, escala 1/1000)
export const ALTURA_TEXTO_CAD = 1.5;
// textos fixos do CAD geral; {chaves} são trocadas em sop-cad.ts
export const TEXTOS_CAD_SOP = {
  eixo: 'EIXO DA RODOVIA',
  limite: 'LIMITE DA FAIXA DE DOMÍNIO',
  trecho: '{rodovia} {kmIni} - {kmFim}',
  inicio: 'INÍCIO DO PARALELISMO:',
  fim: 'FIM DO PARALELISMO:',
  travessia: 'TRAVESSIA 01',
  km: 'KM {km}',
  cota: '{valor}m',
  obs: 'OBS: ÁREA DE OCUPAÇÃO DA FAIXA DE DOMÍNIO = EXTENSÃO DA REDE x LARGURA DA FAIXA DE SERVIDÃO DA REDE {tensao} ({faixa} M).',
  area: 'A {tipo} = {metros} x {faixa} = {area} M²',
  relacao: 'RELAÇÃO DOS POSTES',
  colunas: ['POSTE', 'SITUAÇÃO', 'DIST. AO BORDO DA PISTA'],
  distancia: '{valor} m',
  semDistancia: '[PREENCHER]',
  minima: '*DISTÂNCIA MÍNIMA DE {min} METROS DO POSTE PARA O BORDO DA PISTA (NT 01.1 SOP)',
} as const;
// palavra da ocupação na OBS da área e no nome do arquivo: a transversal enviada saiu como PARALELISMO
export const OCUPACAO_CAD: Record<TipoOcupacao, string> = { paralelismo: 'PARALELISMO', travessia: 'TRAVESSIA', transversal: 'PARALELISMO' };

// °C: temperatura em que a flecha da travessia é lida na tabela da norma, BT e MT (suposição S4: condição mais desfavorável, última linha)
export const TEMP_PROJETO_CABO = 50;
// °C: temperatura da EDS (condição de todo dia, sem vento), onde se confere o limite de tração
export const TEMP_EDS = 25;
// fração da ruptura: a tração a 25 °C (EDS) acima disso vira amarelo (a planilha de tração usa 20%). A tração que vai à prancha e ao memorial é a do desenho (50 °C)
export const LIMITE_EDS = 0.2;

// graus: ângulo da travessia com o eixo da rodovia, de 60 a 90 (NT 01.1)
export const ANGULO_TRAVESSIA = { min: 60, max: 90 } as const;
// F3-4: altura da amarração do cabo no poste = altura do poste − engaste − desconto (m abaixo do topo)
export const DESCONTO_AMARRACAO = { btSozinha: 0.35, btComMt: 1.55, mt: 0.2 } as const; // o 0,20 da MT não foi medido (suposição)
// engaste = fração × altura do poste + fixo (1,80 m no poste de 12 m)
export const ENGASTE_POSTE = { fracao: 0.1, fixo: 0.6 } as const;
// m: altura do poste quando o rótulo não diz (a mais comum nas obras)
export const ALTURA_POSTE_SUPOSTA = 12;
// m: a ponta do vão de MT a até isso do poste conta como MT naquele poste
export const TOL_MT_NO_POSTE = 2;
