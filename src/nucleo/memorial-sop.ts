// Memorial descritivo da SOP (T4 da fase 2), montado como Documento para o gravador de .docx do site, com as seções dos 3
// memoriais enviados: capa com o interessado (Enel), 1 dados da obra, 2 responsável, 3 objetivo, 4 localização (figuras
// 1 a 3), 5 informações da interferência (com a justificativa técnica em amarelo), 6 faixa de segurança, 7 características
// da obra (rede, postes, quadro, relação dos postes, unidades e materiais do GOM), 8 fotos da região, fecho e assinatura.
// Os números são os da fase 1 (metrosDosDocumentos, kmTexto, distBordo, distLimite, area): os mesmos do CAD geral, da
// relação e do quadro. O que o site não sabe sai [PREENCHER: ...] (ou [COLAR DO GOM]) em amarelo, nunca um zero.
import type { Pt } from './tipos.ts';
import type { Bloco, Documento, Texto } from './docx.ts';
import type { DadosObra, Empresa, Imagem, Responsavel } from './obra.ts';
import type { ItemGom } from './gom.ts';
import { kmTexto, metrosDosDocumentos, numBr, type OcupacaoSop, type PosteSop, type TipoOcupacao } from './sop.ts';
import { frasePoste } from './sop-kml.ts';
import type { CorteTravessia } from './sop-travessia.ts';
import { cabecalhoDoMemorial, campo, fechoEAssinatura, lista, marcar, mesAno, ou, par, preencher, secao, troca } from './memorial.ts';
import { FAIXA } from '../regras/faixas.ts';
import { ALTURA_MIN_TERRENO, ALTURA_TRAVESSIA, DIST_MAX_CERCA, DIST_MIN_PLATAFORMA, OCUPACAO_CAD, QUADRO_TIPO } from '../regras/sop.ts';
import { TEXTOS_MEMORIAL as TM } from '../regras/textos-memorial.ts';
import {
  CARACTERISTICAS_OCUPACAO, ESTADO_JUSTIFICATIVA, GRUPO_OCUPACAO, INTERESSADO_SOP, ITEM_OCUPACAO, TEXTOS_MEMORIAL_SOP as T, TIPO_CAPA,
} from '../regras/textos-memorial-sop.ts';

export interface EntradaMemorialSop {
  os: string; o: OcupacaoSop; postes: PosteSop[]; dados: DadosObra; empresa: Empresa; rt: Responsavel;
  uc: Pt | null;                    // ponto da UC (UTM); null = [PREENCHER]
  cabo: string;                     // código do cabo da ocupação (caboDaOcupacao); '' = não se sabe
  plataforma: number | null;        // largura da plataforma digitada (m)
  pavimentada: boolean | null;      // a rodovia no trecho (TIPO_PAV da malha, confirmado na tela)
  data: Date;                       // só mês e ano vão para o texto
  assinar: boolean;                 // false = há vermelho: sem imagem e com a nota de não assinado (como o memorial ambiental)
  figuras: Record<number, Imagem>;  // por número da figura (1 a 3; 4 = catenária da travessia, fase 3)
  fotos: Imagem[];                  // fotos da região, na ordem em que foram soltas
  /** obra em zona urbana (Italo, 18/12): as fotos anexadas na seção Zona urbana saem na seção 8, numeradas e com legenda */
  urbana?: { imagem: Imagem; legenda: string }[] | null;
  corte?: CorteTravessia | null;    // corte AA da travessia (fase 3); sem ele, ou sem cabo, flecha e dados do condutor ficam [PREENCHER]
}

/** <OS>_MEMORIAL_DESCRITIVO_<PARALELISMO|TRAVESSIA>.docx (a transversal enviada saiu como PARALELISMO). */
export const nomeDoMemorialSop = (os: string, tipo: TipoOcupacao): string => `${os}_MEMORIAL_DESCRITIVO_${OCUPACAO_CAD[tipo]}.docx`;

const NOME_TENSAO = { BT: 'baixa tensão', MT: 'média tensão' } as const;
// número sem zeros sobrando, com vírgula: 20, 6, 6,5 (larguras da faixa e da plataforma)
const numCurto = (n: number): string => String(Math.round(n * 100) / 100).replace('.', ',');
const coordenada = (p: Pt): string => `${Math.round(p[0])}, ${Math.round(p[1])}`;
const qtd = (n: number): string => n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const negrito = (s: string): Bloco => ({ t: 'paragrafo', textos: [{ texto: s, negrito: true }] });
// justificativa técnica (F2-4): o parágrafo inteiro em amarelo, as marcas inclusive
const amarelo = (s: string): Bloco => ({ t: 'paragrafo', textos: [{ texto: s, amarelo: true }] });
const celula = (s: string): Texto[] => marcar(s);
const milhar = (n: number): string => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
// o corte só preenche o memorial quando traz o cabo (sem ele a tração e os dados do condutor não existem)
const corteComCabo = (e: EntradaMemorialSop): CorteTravessia | null => (e.corte && e.corte.cabo ? e.corte : null);
// sem flecha (vão fora da tabela, cabo sem dados) a altura do corte vem da corda reta e não vale como número do projeto
const corteComFlecha = (e: EntradaMemorialSop): CorteTravessia | null => {
  const c = corteComCabo(e);
  return c && c.cat.flecha > 0 ? c : null;
};
const arred2 = (n: number): number => Math.round(n * 100) / 100;
const maiusculo = (s: string): string => s.trim().toLocaleUpperCase('pt-BR');
// município sem a UF do fim ("Cidade Exemplo - CE", "Cidade Exemplo/CE" = "Cidade Exemplo"): as frases já põem " - CE"
const semUf = (s: string): string => s.trim().replace(/\s*[-/]\s*CE$/i, '').trim();
const comUf = (s: string): string => `${semUf(s)} - CE`;

// altura e daN do poste pelo tipo escrito na situação ("A IMPLANTAR 600/12 (substitui 300/9)" = 600 daN, 12 m)
function tipoDoPoste(p: PosteSop): { daN: number; altura: number } | null {
  const m = /(\d+)\/(\d+(?:[.,]\d+)?)/.exec(p.situacao);
  return m ? { daN: Number(m[1]), altura: Number(m[2].replace(',', '.')) } : null;
}

/** Menor distância ao bordo dos postes dentro da faixa; null se algum deles não tem a distância (ou não há poste dentro). */
function menorAoBordo(postes: PosteSop[]): PosteSop | null {
  const dentro = postes.filter((p) => !p.fora);
  if (dentro.length === 0 || dentro.some((p) => p.distBordo === null)) return null;
  return dentro.reduce((a, b) => (b.distBordo! < a.distBordo! ? b : a));
}

function textoCabo(e: EntradaMemorialSop): string {
  const nome = (e.o.tensao === 'BT' ? e.dados.rede.caboBT : e.dados.rede.caboMT).trim();
  const codigo = e.cabo.trim();
  if (codigo && nome) return `${codigo} (${nome})`;
  return codigo || nome || T.caboVazio;
}

// alturas dos postes da faixa (pelo tipo escrito); sem nenhuma, as dos postes da rede digitados nos dados da obra
function alturasDosPostes(e: EntradaMemorialSop): string {
  let alturas = e.postes.map(tipoDoPoste).filter((x) => x !== null).map((x) => x.altura);
  if (alturas.length === 0) alturas = e.dados.rede.postes.filter((p) => p.quantidade > 0).map((p) => p.altura);
  const unicas = [...new Set(alturas)].sort((a, b) => a - b).map(numCurto);
  return unicas.length ? lista(unicas) : T.alturaVazia;
}

function capa(e: EntradaMemorialSop, municipio: string): Bloco[] {
  const o = e.o;
  const onde = o.tipo === 'travessia' ? troca(T.capaKm, { km: kmTexto(o.kmIni) })
    : troca(T.capaKms, { kmIni: kmTexto(o.kmIni), kmFim: kmTexto(o.kmFim), tipo: TIPO_CAPA[o.tipo] });
  return [
    { t: 'titulo', textos: marcar(troca(T.titulo, { tensao: maiusculo(NOME_TENSAO[o.tensao]) }), true) },
    { t: 'paragrafo', centro: true, textos: marcar(troca(T.capa, { rodovia: o.rodovia, trechoIni: kmTexto(o.trecho.kmIni), trechoFim: kmTexto(o.trecho.kmFim), onde, municipio })) },
    secao(T.secaoInteressado),
    campo('Interessado', INTERESSADO_SOP.nome, ''),
    campo('Endereço', INTERESSADO_SOP.endereco, ''),
    campo('Bairro', INTERESSADO_SOP.bairro, ''),
    campo('Cidade', INTERESSADO_SOP.cidade, ''),
    { t: 'paragrafo', centro: true, textos: [{ texto: maiusculo(mesAno(e.data)) }] },
  ];
}

// 5: o parágrafo descritivo da ocupação (com os metros, os km e os postes)
function descricao(e: EntradaMemorialSop): string {
  const o = e.o;
  const tensao = NOME_TENSAO[o.tensao];
  const menor = menorAoBordo(e.postes);
  const min = menor ? numBr(menor.distBordo!) : T.distanciaVazia;
  if (o.tipo === 'travessia') {
    const c = corteComFlecha(e);
    return troca(T.descTravessia, { tensao, metros: numBr(c ? c.L : metrosDosDocumentos(o)), flecha: c ? numBr(c.hPista) : T.flecha });
  }
  if (o.tipo === 'transversal') {
    return troca(T.descTransversal, {
      derivacao: numBr(metrosDosDocumentos(o)), metros: numBr(o.metros), tensao, lado: o.lado, kmIni: kmTexto(o.kmIni), kmFim: kmTexto(o.kmFim), min,
    });
  }
  return troca(T.descParalelismo, {
    metros: numBr(metrosDosDocumentos(o)), tensao, lado: o.lado, kmIni: kmTexto(o.kmIni), kmFim: kmTexto(o.kmFim),
    pIni: e.postes[0]?.nome ?? T.posteVazio, pFim: e.postes[e.postes.length - 1]?.nome ?? T.posteVazio, min,
  });
}

// 5: justificativa técnica, toda em amarelo (F2-4): a regra, cada poste com a distância ao bordo e ao limite, o motivo
function justificativa(e: EntradaMemorialSop): Bloco[] {
  const o = e.o;
  const v = { min: numBr(DIST_MIN_PLATAFORMA), cerca: numBr(DIST_MAX_CERCA) };
  const nt = { paralelismo: T.ntParalelismo, travessia: T.ntTravessia, transversal: T.ntTransversal }[o.tipo];
  const postes = e.postes.map((p) => troca(p.fora ? T.posteFora : T.posteDentro, {
    nome: p.nome, estado: ESTADO_JUSTIFICATIVA[p.estado], bordo: p.distBordo === null ? T.distanciaVazia : numBr(p.distBordo), limite: numBr(p.distLimite),
  }));
  return [
    { t: 'paragrafo', textos: [{ texto: T.justificativa, negrito: true, amarelo: true }] },
    amarelo(troca(nt, v)),
    ...(postes.length ? [amarelo(postes.join(' '))] : []),
    amarelo(troca(T.motivo[o.tipo], v)),
  ];
}

function interferencia(e: EntradaMemorialSop, municipio: string): Bloco[] {
  const o = e.o;
  const b: Bloco[] = [secao(T.secaoInterferencia)];
  b.push(campo('ASSUNTO', troca(T.assunto, { rodovia: o.rodovia, municipio }), ''));
  b.push(campo('INTERESSADO', INTERESSADO_SOP.nome, ''));
  b.push(campo('RODOVIA', o.rodovia, ''));
  b.push(campo('TRECHO', troca(T.trecho, { kmIni: kmTexto(o.trecho.kmIni), kmFim: kmTexto(o.trecho.kmFim) }), ''));
  b.push(negrito(GRUPO_OCUPACAO[o.tipo]));
  b.push(par(o.tipo === 'travessia'
    ? troca(T.itemKm, { nome: ITEM_OCUPACAO.travessia, km: kmTexto(o.kmIni) })
    : troca(T.itemKms, { nome: ITEM_OCUPACAO[o.tipo], kmIni: kmTexto(o.kmIni), kmFim: kmTexto(o.kmFim), lado: o.lado })));

  // faixa no trecho: larguras[0] = esquerdo (decrescente), larguras[1] = direito (crescente)
  const onde = o.tipo === 'travessia' ? troca(T.capaKm, { km: kmTexto(o.kmIni) }) : troca(T.ondeKms, { kmIni: kmTexto(o.kmIni), kmFim: kmTexto(o.kmFim) });
  b.push(campo(T.faixaRotulo, troca(T.faixa, {
    onde, direito: numCurto(o.larguras[1]), esquerdo: numCurto(o.larguras[0]), total: numCurto(o.larguras[0] + o.larguras[1]),
    pavimento: e.pavimentada === null ? T.pavimentoVazio : e.pavimentada ? T.pavimentada : T.naoPavimentada,
    plataforma: e.plataforma === null ? T.plataformaVazia : numCurto(e.plataforma),
  }), ''));

  // características gerais
  const nomeCabo = (o.tensao === 'BT' ? e.dados.rede.caboBT : e.dados.rede.caboMT);
  const fases = /(\d)\s*x\s*\d/i.exec(nomeCabo)?.[1] ?? T.fasesVazias;
  b.push(negrito(CARACTERISTICAS_OCUPACAO[o.tipo]));
  const linha = (rotulo: string, valor: string): Texto[][] => [[{ texto: rotulo }], celula(valor)];
  b.push({
    t: 'tabela', cabecalho: [...T.caracteristicasCabecalho],
    linhas: [
      linha('Tensão nominal', T.tensaoNominal[o.tensao]), linha('Frequência', T.frequencia), linha('Nº de fases', fases),
      linha('Nº de circuitos', '1'), linha('Nº de cabos por fase', '1'), linha('Cabo condutor', textoCabo(e)),
      linha('Material das estruturas', T.materialEstruturas), linha('Padrão de estruturas', T.padraoEstruturas),
    ],
  });

  b.push(negrito(ITEM_OCUPACAO[o.tipo]));
  b.push(par(descricao(e)));
  if (o.tipo === 'travessia') {
    // catenária e dados do condutor: a fase 3 preenche
    b.push({ t: 'figura', numero: 4, legenda: T.figuraCatenaria, imagem: e.figuras[4] ?? null });
    b.push(negrito(T.condutorTitulo));
    const c = corteComCabo(e);
    const k = c?.cabo;
    const v = {
      cabo: e.cabo.trim() || T.caboVazio, metros: numBr(c ? c.L : metrosDosDocumentos(o)), ...T.condutorVazio,
      ...(c && k ? {
        material: k.material, formacao: k.formacao, secao: k.secao, diametro: `${numCurto(k.diametroMm)} mm`,
        ...(k.rupturaKgf !== undefined ? { ruptura: `${milhar(k.rupturaKgf)} kgf` } : {}),
        peso: `${numBr(k.pesoKgM)} kg/m`, tracao: c.cat.tracaoKgf > 0 && c.cat.flecha > 0 ? `${c.cat.tracaoKgf} kgf` : T.tracaoVazia,
      } : {}),
    };
    b.push({ t: 'tabela', cabecalho: [...T.condutorCabecalho], linhas: T.condutor.map(([r, x]) => linha(r, troca(x, v))) });
  }
  b.push(par(redesExistentes(o)));
  b.push(...justificativa(e));
  return b;
}

/** Rede existente na faixa (Enel/DNIT, e-mail de 17/12): metros de MT e BT, lado e km; sem nenhuma, a frase de que não há. */
export function redesExistentes(o: OcupacaoSop): string {
  const x = o.existentes;
  if (!x) return T.semRedeExistente;
  const partes = (['MT', 'BT'] as const).filter((t) => x[t] > 0).map((t) => troca(T.redeExistenteParte, { metros: numBr(x[t]), tensao: t }));
  const kmIni = kmTexto(x.kmIni), kmFim = kmTexto(x.kmFim);
  return troca(T.redeExistente, {
    redes: partes.join(' e '),
    lado: x.lado === 'ambos' ? T.redeExistenteAmbos : troca(T.redeExistenteLado, { lado: x.lado }),
    km: kmIni === kmFim ? troca(T.redeExistenteKm, { km: kmIni }) : troca(T.redeExistenteKms, { kmIni, kmFim }),
  });
}

function seguranca(e: EntradaMemorialSop): Bloco[] {
  const o = e.o;
  const tensao = NOME_TENSAO[o.tensao];
  const min = numBr(DIST_MIN_PLATAFORMA);
  const terreno = String(ALTURA_MIN_TERRENO);
  let frase: string;
  if (o.tipo === 'travessia') {
    const pav = e.pavimentada;
    const c = corteComFlecha(e);
    const exigido = pav === null ? (c ? c.exigido : ALTURA_TRAVESSIA.naoPavimentada) : pav ? ALTURA_TRAVESSIA.pavimentada : ALTURA_TRAVESSIA.naoPavimentada;
    const v = {
      flecha: c ? numBr(c.hPista) : T.flecha, alturaTerreno: c ? numBr(c.hTerreno) : T.alturaTerreno,
      pavimento: pav === null ? T.pavimentoVazio : pav ? T.pavimentada : T.naoPavimentada,
      altura: pav === null ? T.alturaTravessiaVazia : String(exigido), exigido: String(exigido), terreno,
    };
    // "foi respeitado" só quando o menor número (2 casas, como na tela) cumpre o mínimo; sem corte vale a frase de hoje, com [PREENCHER]
    const pistaCumpre = !c || arred2(c.hPista) >= exigido;
    const terrenoCumpre = !c || arred2(c.hTerreno) >= ALTURA_MIN_TERRENO;
    frase = `${troca(pistaCumpre ? T.segTravessiaPista : T.segTravessiaNaoCumpre, v)} ${troca(terrenoCumpre ? T.segTravessiaTerreno : T.segTravessiaTerrenoNaoCumpre, v)}`;
  } else {
    const menor = menorAoBordo(e.postes);
    const cumpre = !menor ? T.cumpreVazio
      : troca(menor.distBordo! < DIST_MIN_PLATAFORMA ? T.naoCumpre : T.cumpre, { dist: numBr(menor.distBordo!), nome: menor.nome, min });
    frase = troca(o.tipo === 'paralelismo' ? T.segParalelismo : T.segTransversal, { min, cumpre, terreno, tensao, altura: alturasDosPostes(e) });
  }
  return [
    secao(T.secaoSeguranca),
    par(frase),
    par(troca(T.servidao, { mt: String(FAIXA.MT), bt: String(FAIXA.BT) })),
    par(troca(T.area, { metros: numBr(o.metros), faixa: String(FAIXA[o.tensao]), tensao, area: numBr(o.area) })),
  ];
}

// 7.1: os postes a implantar e os existentes, e o tipo dos novos (altura e daN)
function postesDaObra(e: EntradaMemorialSop): Bloco[] {
  const novos = e.postes.filter((p) => p.estado !== 'EXISTENTE');
  const existentes = e.postes.filter((p) => p.estado === 'EXISTENTE').map((p) => p.nome);
  // troca: com todos os novos em troca, a frase vale para eles; senão diz quais substituem ("o P3 em substituição a ...")
  const trocas = novos.filter((p) => p.estado === 'TROCA').map((p) => p.nome);
  const textoTroca = trocas.length === 0 ? '' : trocas.length === novos.length
    ? (novos.length === 1 ? T.troca : T.trocas)
    : troca(trocas.length === 1 ? T.trocaDe : T.trocasDe, { nomes: lista(trocas) });
  let frase = novos.length
    ? troca(T.implantacao, { n: `${novos.length} ${novos.length === 1 ? 'poste' : 'postes'}`, nomes: lista(novos.map((p) => p.nome)), troca: textoTroca })
    : T.semImplantacao;
  if (existentes.length) frase += troca(existentes.length === 1 ? T.existente : T.existentes, { nomes: lista(existentes) });
  const b: Bloco[] = [];
  const rede = troca({ paralelismo: T.redeParalelismo, travessia: T.redeTravessia, transversal: T.redeTransversal }[e.o.tipo], {
    metros: numBr(e.o.tipo === 'transversal' ? e.o.metros : metrosDosDocumentos(e.o)), derivacao: numBr(metrosDosDocumentos(e.o)),
    tensao: NOME_TENSAO[e.o.tensao], cabo: textoCabo(e), rodovia: e.o.rodovia,
  });
  b.push(par(`${rede} ${frase}.`));
  // tipo dos novos: o escrito na situação; sem ele, o único tipo digitado nos dados da obra; senão [PREENCHER]
  const digitados = e.dados.rede.postes.filter((p) => p.quantidade > 0);
  const grupos = new Map<string, { tipo: { daN: number; altura: number } | null; nomes: string[] }>();
  for (const p of novos) {
    const tipo = tipoDoPoste(p) ?? (digitados.length === 1 ? { daN: digitados[0].daN, altura: digitados[0].altura } : null);
    const chave = tipo ? `${tipo.daN}/${tipo.altura}` : '?';
    const g = grupos.get(chave) ?? { tipo, nomes: [] };
    g.nomes.push(p.nome);
    grupos.set(chave, g);
  }
  for (const { tipo, nomes } of grupos.values()) {
    b.push(par(troca(T.tipoPoste, {
      rotulo: nomes.length === 1 ? 'Poste a implantar' : 'Postes a implantar', nomes: lista(nomes),
      altura: tipo ? numCurto(tipo.altura) : T.alturaPosteVazia, daN: tipo ? String(tipo.daN) : T.daNVazio,
    })));
  }
  return b;
}

function tabelasGom(e: EntradaMemorialSop): Bloco[] {
  const gom = e.dados.gom;
  const colar = (n: number): Texto[][][] => [[[{ texto: TM.colarGom, amarelo: true }], ...Array.from({ length: n - 1 }, () => [])]];
  const linhas = (itens: ItemGom[], comUnidade: boolean): Texto[][][] => itens.map((i) => [
    [{ texto: i.codigo }], [{ texto: i.descricao }], [{ texto: qtd(i.quantidade) }], ...(comUnidade ? [[{ texto: i.unidade ?? '' }]] : []),
  ]);
  const b: Bloco[] = [];
  const parte = (titulo: string, cabecalho: readonly string[], itens: ItemGom[] | undefined, comUnidade: boolean) => {
    b.push(negrito(titulo));
    if (!itens) { b.push({ t: 'tabela', cabecalho: [...cabecalho], linhas: colar(cabecalho.length) }); return; }
    const instalar = itens.filter((i) => i.apartado === 1);
    const retirar = itens.filter((i) => i.apartado === 3);
    b.push({ t: 'tabela', cabecalho: [...cabecalho], linhas: instalar.length ? linhas(instalar, comUnidade) : [[[{ texto: TM.semItensGom }]]] });
    if (retirar.length) {
      b.push(negrito(T.aRetirar));
      b.push({ t: 'tabela', cabecalho: [...cabecalho], linhas: linhas(retirar, comUnidade) });
    }
  };
  parte(T.sub72, T.unidadesCabecalho, gom?.estruturas, false);
  parte(T.sub73, T.materiaisCabecalho, gom?.materiais, true);
  return b;
}

function caracteristicas(e: EntradaMemorialSop): Bloco[] {
  const o = e.o;
  const b: Bloco[] = [secao(T.secaoCaracteristicas), negrito(T.sub71), ...postesDaObra(e)];
  // quadro: do primeiro ao último poste, com os metros da ocupação (como o quadro de distribuição da fase 1)
  b.push(negrito(T.quadroTitulo));
  const a = e.postes[0], z = e.postes[e.postes.length - 1];
  b.push({
    t: 'tabela', cabecalho: [...T.quadroCabecalho],
    linhas: [[o.rodovia, a?.nome ?? T.posteVazio, a ? coordenada(a.poste.ponto) : T.posteVazio, z?.nome ?? T.posteVazio, z ? coordenada(z.poste.ponto) : T.posteVazio,
      `${numBr(o.metros)} m`, T.tipoRede[o.tensao], QUADRO_TIPO[o.tipo]].map(celula)],
  });
  b.push(negrito(T.relacaoTitulo));
  b.push({
    t: 'tabela', cabecalho: [...T.relacaoCabecalho],
    linhas: e.postes.map((p) => [p.nome, frasePoste(p.situacao), p.lado === 'direito' ? 'Direito' : 'Esquerdo', coordenada(p.poste.ponto),
      p.distBordo === null ? T.semDistancia : `${numBr(p.distBordo)} m`].map(celula)),
  });
  b.push(...tabelasGom(e));
  return b;
}

export function montarMemorialSop(e: EntradaMemorialSop): Documento {
  const d = e.dados;
  const o = e.o;
  const municipio = semUf(d.obra.municipio) ? maiusculo(semUf(d.obra.municipio)) : preencher('município');
  const tensao = NOME_TENSAO[o.tensao];
  const endereco = ou(d.obra.endereco, 'endereço da obra');
  const b: Bloco[] = [...capa(e, municipio)];

  // 1 e 2
  b.push(secao(T.secaoObra));
  b.push(campo('Solicitante', d.interessado.nome, 'solicitante'));
  b.push(campo('Endereço', d.obra.endereco, 'endereço da obra'));
  b.push(campo('Cidade', comUf(municipio), ''));
  b.push(campo('Subestação', d.obra.sed, 'subestação'));
  b.push(campo('Alimentador', d.obra.alimentador, 'alimentador'));
  b.push(campo('C.S.I', d.obra.csi, 'C.S.I.'));
  b.push(secao(T.secaoResponsavel));
  b.push(campo('Empresa', e.empresa.nome, 'empresa'));
  b.push(campo('CNPJ', e.empresa.cnpj, 'CNPJ'));
  b.push(campo('Responsável Técnico', e.rt.nome, 'responsável técnico'));
  b.push(campo('Registro Profissional', e.rt.registro, 'registro profissional'));
  b.push(campo('RNP', e.rt.rnp, 'RNP'));
  b.push(campo('Endereço da empresa', e.empresa.endereco, 'endereço da empresa'));
  b.push(campo('Cidade', semUf(e.empresa.municipio) ? comUf(e.empresa.municipio) : '', 'município da empresa'));
  b.push(campo('Telefone', e.empresa.telefone, 'telefone'));
  b.push(campo('Email', e.empresa.email, 'e-mail da empresa'));

  // 3 e 4
  b.push(secao(T.secaoObjetivo));
  b.push(par(troca(T.objetivo, { solicitante: ou(d.interessado.nome, 'solicitante'), endereco, municipio, tensao })));
  b.push(secao(T.secaoLocalizacao));
  b.push(par(troca(o.tipo === 'travessia' ? T.localNa : T.localMargens, { rodovia: o.rodovia, endereco, municipio })));
  b.push(par(e.uc ? troca(T.uc, { x: String(Math.round(e.uc[0])).padStart(7, '0'), y: String(Math.round(e.uc[1])) }) : T.ucVazia));
  b.push(par(T.figurasLocal));
  const figura = (numero: number, legenda: string): Bloco => ({ t: 'figura', numero, legenda, imagem: e.figuras[numero] ?? null });
  b.push(figura(1, T.figuraUc), figura(2, troca(T.figuraRede, { tensao })), figura(3, T.figuraVias));

  // 5 a 7
  b.push(...interferencia(e, municipio), ...seguranca(e), ...caracteristicas(e));

  // 8 fotos da região: na zona urbana, a frase e as fotos anexadas como figuras (numeradas depois da última figura do
  // memorial, com a legenda digitada); as fotos soltas sem número seguem duas por linha
  b.push(secao(T.secaoFotos));
  if (e.urbana) {
    b.push(par(T.urbanaIntro));
    let n = Math.max(0, ...b.flatMap((x) => (x.t === 'figura' ? [x.numero] : [])));
    e.urbana.forEach((f, i) => b.push({ t: 'figura', numero: ++n, legenda: f.legenda.trim() || troca(T.urbanaLegenda, { n: String(i + 1) }), imagem: f.imagem }));
    if (!e.urbana.length && !e.fotos.length) b.push(par(T.urbanaVazia));
  }
  if (e.fotos.length) b.push({ t: 'fotos', imagens: e.fotos });
  else if (!e.urbana) b.push(par(T.fotosVazias));

  // fecho e assinatura, os mesmos do memorial ambiental (com vermelho: sem a imagem e com a nota)
  b.push(...fechoEAssinatura(e.empresa, e.rt, e.data, e.assinar));
  return { cabecalho: cabecalhoDoMemorial(e.empresa), blocos: b };
}
