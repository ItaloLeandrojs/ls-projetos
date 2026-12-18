// Zip do processo documental da SOP: um zip até 15 MB, ou dois (só PDF e editáveis) acima disso, e a conferência dos obrigatórios.
import { montarZip, type ArquivoZip } from './zip.ts';
import { semAcento } from './areas.ts';
import type { ItemConferencia } from './conferir.ts';
import type { Nivel } from './tipos.ts';
import { kmTexto, metrosDosDocumentos, numBr, type OcupacaoSop } from './sop.ts';
import { nomeDaFotoDoCroqui } from './sop-croqui.ts';
import { normalizar, type ConteudoPdf } from './pdf-texto.ts';

export type PapelSop =
  | 'art' | 'memorial-pdf' | 'memorial-docx' | 'cad-geral-dwg' | 'cad-geral-pdf' | 'croqui-pdf' | 'ocupacao-dwg'
  | 'ocupacao-jpg' | 'detalhamento-dwg' | 'detalhamento-pdf' | 'sinalizacao-pdf' | 'planilha-pdf';

/** Um zip só até 15 MB (15 × 1.048.576 bytes). */
export const LIMITE_ZIP = 15 * 1048576;
/** Croqui em PDF com menos que isto é PDF vazio (provável LIMITS errado no CAD). */
export const MIN_CROQUI = 20 * 1024;

const extensao = (nome: string): string => /\.([^./\\]+)$/.exec(nome)?.[1].toLowerCase() ?? '';

/** Papel do arquivo pelo nome (sem caixa nem acento); null quando o nome não diz. */
export function reconhecerSop(nome: string): PapelSop | null {
  const ext = extensao(nome);
  const n = semAcento(nome);
  const tem = (p: string): boolean => n.includes(p);
  const pdf = ext === 'pdf', dwg = ext === 'dwg', jpg = ext === 'jpg' || ext === 'jpeg';
  if (tem('MEMORIAL')) return pdf ? 'memorial-pdf' : ext === 'docx' ? 'memorial-docx' : null;
  if (tem('CAD') && tem('GERAL')) return dwg ? 'cad-geral-dwg' : pdf ? 'cad-geral-pdf' : null;
  if (tem('CROQUI') && pdf) return 'croqui-pdf';
  // o croqui do site sai <OS>_CAD_OCUPAÇÃO.dxf; o PDF que o ZWCAD plota dele tem o mesmo nome
  if (tem('OCUPA') && pdf) return 'croqui-pdf';
  if (tem('OCUPA')) return dwg ? 'ocupacao-dwg' : jpg ? 'ocupacao-jpg' : null;
  // a sinalização do paralelismo não tem DETALHAMENTO no nome (Enel, e-mail de 17/12)
  if (tem('SINALIZ')) return pdf ? 'sinalizacao-pdf' : null;
  if (tem('DETALHAMENTO')) return dwg ? 'detalhamento-dwg' : pdf ? 'detalhamento-pdf' : null;
  if (pdf && /(^|[^A-Z])ART([^A-Z]|$)/.test(n)) return 'art';
  if (tem('PLANILHA') && pdf) return 'planilha-pdf';
  // R10: as fotos do croqui enviadas não têm nome padrão ('<OS>_1.jpg', '2.jpg', 'PARALELISMO 2.jpg'): todo JPG solto é ela
  if (jpg) return 'ocupacao-jpg';
  return null;
}

/** "2026-12-03" vira "03.12.2026"; qualquer outro formato passa como veio. */
const dataTexto = (data: string): string => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(data.trim());
  return m ? `${m[3]}.${m[2]}.${m[1]}` : data.trim();
};

/** Nome da pasta (e do zip): SOB <OS>_PROCESSO DOCUMENTAL SOP_ATUAL DD.MM.AAAA. data em AAAA-MM-DD. */
export function nomeDaPastaSop(os: string, data: string): string {
  return `SOB ${os}_PROCESSO DOCUMENTAL SOP_ATUAL ${dataTexto(data)}`;
}

export interface SoltoSop { nome: string; bytes: Uint8Array; papel: PapelSop | null }

/**
 * Monta o(s) zip(s). Os arquivos ficam dentro de uma pasta com o nome do zip (mesmo padrão dos outros zips do site).
 * Soma dos arquivos até LIMITE_ZIP: um zip só. Acima: `<pasta>_PDF.zip` só com os .pdf e `<pasta>_EDITAVEIS.zip` com o resto.
 * Arquivo solto com o mesmo caminho de um gerado vence (a ART solta vale mais que a guardada); nada se repete.
 */
export function montarZipSop(e: { os: string; data: string; gerados: ArquivoZip[]; soltos: SoltoSop[] }): { nome: string; bytes: Uint8Array }[] {
  const pasta = nomeDaPastaSop(e.os, e.data);
  const porCaminho = new Map<string, ArquivoZip>();
  const poe = (caminho: string, bytes: Uint8Array, vence: boolean): void => {
    const k = caminho.toLowerCase();
    if (porCaminho.has(k) && !vence) return;
    porCaminho.set(k, { caminho, bytes });
  };
  for (const g of e.gerados) poe(g.caminho, g.bytes, false);
  const soltosVistos = new Set<string>();
  // a foto do croqui: só o primeiro jpg solto (na ordem em que foram soltos) leva o nome padrão, porque o DXF do croqui
  // aponta uma foto só; os outros jpg mantêm o nome que têm
  const iFoto = e.soltos.findIndex((s) => s.papel === 'ocupacao-jpg');
  const soltos = e.soltos.map((s, i) => (i === iFoto ? { ...s, nome: nomeDaFotoDoCroqui(e.os) } : s));
  for (const s of soltos) {
    const k = s.nome.toLowerCase();
    if (soltosVistos.has(k)) continue; // dois soltos com o mesmo nome: fica o primeiro
    soltosVistos.add(k);
    poe(s.nome, s.bytes, true);
  }
  const todos = [...porCaminho.values()];
  const dentro = (lista: ArquivoZip[]): ArquivoZip[] => lista.map((a) => ({ caminho: `${pasta}/${a.caminho}`, bytes: a.bytes }));
  const soma = todos.reduce((s, a) => s + a.bytes.length, 0);
  if (soma <= LIMITE_ZIP) return [{ nome: `${pasta}.zip`, bytes: montarZip(dentro(todos)) }];
  const ePdf = (a: ArquivoZip): boolean => extensao(a.caminho) === 'pdf';
  return [
    { nome: `${pasta}_PDF.zip`, bytes: montarZip(dentro(todos.filter(ePdf))) },
    { nome: `${pasta}_EDITAVEIS.zip`, bytes: montarZip(dentro(todos.filter((a) => !ePdf(a)))) },
  ];
}

const item = (nivel: Nivel, codigo: string, titulo: string, porque: string, comoCorrigir: string): ItemConferencia =>
  ({ nivel, codigo, titulo, porque, comoCorrigir, arquivos: [] });

const OBRIGATORIOS: { papel: PapelSop; cod: string; nome: string; so?: OcupacaoSop['tipo'] }[] = [
  { papel: 'art', cod: 'SOP_FALTA_ART', nome: 'a ART (PDF)' },
  { papel: 'memorial-pdf', cod: 'SOP_FALTA_MEMORIAL', nome: 'o memorial em PDF' },
  { papel: 'cad-geral-dwg', cod: 'SOP_FALTA_CAD_GERAL_DWG', nome: 'o CAD geral em DWG' },
  { papel: 'cad-geral-pdf', cod: 'SOP_FALTA_CAD_GERAL_PDF', nome: 'o CAD geral em PDF' },
  { papel: 'croqui-pdf', cod: 'SOP_FALTA_CROQUI', nome: 'o croqui de localização em PDF' },
  { papel: 'detalhamento-dwg', cod: 'SOP_FALTA_DETALHAMENTO_DWG', nome: 'o detalhamento da travessia em DWG', so: 'travessia' },
  { papel: 'detalhamento-pdf', cod: 'SOP_FALTA_DETALHAMENTO_PDF', nome: 'o detalhamento da travessia em PDF', so: 'travessia' },
];

/**
 * Confere os arquivos do processo da SOP. soltos: nome e tamanho dos arquivos que o projetista soltou (o tamanho do croqui
 * vem daí). editaveisBytes: soma dos arquivos que iriam no zip de editáveis (vermelho se passar de LIMITE_ZIP sozinha).
 * vaoTravessia: o vão (c.L) do corte da travessia, que o PDF do detalhamento deve trazer; sem ele vale metrosDosDocumentos.
 */
export function conferirSop(
  papeis: PapelSop[], o: OcupacaoSop, soltos: { nome: string; tamanho: number }[], editaveisBytes?: number,
  conteudos?: Record<string, ConteudoPdf | null>, vaoTravessia?: number,
): ItemConferencia[] {
  const tem = new Set(papeis);
  const itens: ItemConferencia[] = [];
  for (const ob of OBRIGATORIOS) {
    if (ob.so && ob.so !== o.tipo) continue;
    if (tem.has(ob.papel)) continue;
    itens.push(item('vermelho', ob.cod, `Falta ${ob.nome}`, `O processo da SOP não é aceito sem ${ob.nome}.`, `Solte ${ob.nome} junto com os outros arquivos.`));
  }
  const croquis = soltos.filter((s) => reconhecerSop(s.nome) === 'croqui-pdf');
  if (croquis.length > 0 && Math.max(...croquis.map((s) => s.tamanho)) < MIN_CROQUI) {
    itens.push(item('vermelho', 'SOP_CROQUI_VAZIO', 'O croqui em PDF está vazio', 'O PDF do croqui tem menos de 20 KB, então quase certamente saiu sem desenho.',
      'PDF vazio: confira o LIMITS do desenho no CAD e gere o PDF de novo.'));
  }
  // Enel/DNIT (e-mail de 17/12, correção da paralelismo 3094): a sinalização vale para todo processo, não só a travessia
  if (!tem.has('sinalizacao-pdf')) {
    itens.push(item('vermelho', 'SOP_SEM_SINALIZACAO', 'Falta o detalhamento de sinalização em PDF', 'A SOP pede o projeto de sinalização da obra também no paralelismo e na ocupação sem travessia, não só na travessia.',
      'Solte o PDF do detalhamento de sinalização (com SINALIZAÇÃO no nome).'));
  }
  const temJpg = tem.has('ocupacao-jpg') || soltos.some((s) => ['jpg', 'jpeg'].includes(extensao(s.nome)));
  if (tem.has('ocupacao-dwg') && !temJpg) {
    itens.push(item('amarelo', 'SOP_SEM_FOTO_CROQUI', 'Falta a foto do croqui (.jpg)', 'A foto do croqui não fica dentro do DWG da ocupação (P5).',
      'A foto do croqui não fica dentro do DWG: mande o .jpg junto.'));
  }
  if (editaveisBytes !== undefined && editaveisBytes > LIMITE_ZIP) {
    itens.push(item('vermelho', 'SOP_EDITAVEIS_GRANDE', 'Os arquivos editáveis passam de 15 MB sozinhos', 'Mesmo separando os PDFs, o zip de editáveis passa do limite de 15 MB.',
      'Reduza o DWG (limpe o desenho com PURGE e salve de novo) ou divida o envio com a SOP.'));
  }
  if (conteudos) itens.push(...conferirConteudos(o, soltos, conteudos, vaoTravessia));
  return itens;
}

/** Números `123,45` do texto (ponto de milhar aceito), em metros. */
const numerosComVirgula = (t: string): number[] =>
  [...t.matchAll(/(?<![\d.,])\d{1,3}(?:\.\d{3})*,\d{2}(?!\d)|(?<![\d.,])\d+,\d{2}(?!\d)/g)].map((m) => Number(m[0].replace(/\./g, '').replace(',', '.')));
/** Números `10.462` (km com 3 casas), em milésimos. */
const kmsDoTexto = (t: string): number[] => [...t.matchAll(/(?<![\d.])\d{1,4}\.\d{3}(?![\d.]\d)/g)].map((m) => Math.round(Number(m[0]) * 1000));

const TOLERANCIA_KM = 1; // milésimo (1 m): o memorial à mão usa o km da tabela, o site o da malha
const TOLERANCIA_METROS = 0.05;

/** O que falta no texto do memorial: o km (um ou dois) e/ou os metros do caso. */
function faltaNoMemorial(texto: string, o: OcupacaoSop): { km: string[]; metros: boolean } {
  const t = normalizar(texto);
  const kms = kmsDoTexto(t);
  const kmsCaso = o.tipo === 'travessia' ? [o.kmIni] : [o.kmIni, o.kmFim];
  const km = kmsCaso.filter((k) => !kms.some((x) => Math.abs(x - Math.round(Number(kmTexto(k)) * 1000)) <= TOLERANCIA_KM)).map(kmTexto);
  const m = metrosDosDocumentos(o);
  return { km, metros: !numerosComVirgula(t).some((x) => Math.abs(x - m) <= TOLERANCIA_METROS + 1e-9) };
}

/** Conferência pelo conteúdo dos PDFs soltos (lido na tela). null = não deu para ler; sem a chave = ainda lendo (nada a dizer). */
function conferirConteudos(o: OcupacaoSop, soltos: { nome: string }[], conteudos: Record<string, ConteudoPdf | null>, vaoTravessia?: number): ItemConferencia[] {
  const itens: ItemConferencia[] = [];
  const doPapel = (papel: PapelSop) => soltos.filter((s) => reconhecerSop(s.nome) === papel && s.nome in conteudos);
  for (const papel of ['croqui-pdf', 'memorial-pdf', 'cad-geral-pdf'] as const) {
    for (const s of doPapel(papel)) {
      if (conteudos[s.nome] === null) {
        itens.push(item('amarelo', 'SOP_PDF_NAO_LIDO', `Não deu para ler o PDF ${s.nome}`, 'O site não conseguiu abrir este PDF para conferir o conteúdo.',
          'Confira o conteúdo do PDF por conta própria, ou gere o PDF de novo.'));
      }
    }
  }
  const croquis = doPapel('croqui-pdf').flatMap((s) => (conteudos[s.nome] ? [conteudos[s.nome]!] : []));
  if (croquis.length > 0 && croquis.every((c) => !c.temFoto)) {
    itens.push(item('vermelho', 'SOP_CROQUI_SEM_FOTO', 'O croqui em PDF está sem a foto', 'O PDF do croqui não tem nenhuma imagem grande (a foto ocupa boa parte da página): só aparecem logos ou nada, então a foto não entrou no desenho.',
      'Confira se o .jpg está na mesma pasta do DXF do croqui, abra o desenho no CAD e gere o PDF de novo.'));
  }
  for (const s of doPapel('memorial-pdf')) {
    const c = conteudos[s.nome];
    if (!c) continue;
    const f = faltaNoMemorial(c.texto, o);
    if (f.km.length === 0 && !f.metros) continue;
    const kmTxt = f.km.length > 0 ? `o km ${f.km.join(' e ')}` : '';
    const mTxt = f.metros ? `os ${numBr(metrosDosDocumentos(o))} metros` : '';
    const falta = f.km.length > 0 && f.metros ? 'o km e os metros' : f.km.length > 0 ? 'o km' : 'os metros';
    itens.push(item('amarelo', 'SOP_MEMORIAL_DIFERENTE', `O memorial ${s.nome} não bate com o caso`, `O texto do PDF não traz ${[kmTxt, mTxt].filter(Boolean).join(' nem ')} (faltou ${falta}).`,
      'Confira se este memorial é desta ocupação, ou gere o memorial do site.'));
  }
  for (const s of doPapel('detalhamento-pdf')) {
    const c = conteudos[s.nome];
    if (!c) continue;
    const t = normalizar(c.texto);
    // com o corte da travessia vale o vão desenhado na prancha (c.L); sem ele, os metros do caso como antes
    const m = vaoTravessia ?? metrosDosDocumentos(o);
    const temH = /\bH\s*=/.test(t);
    const temVao = numerosComVirgula(t).some((x) => Math.abs(x - m) <= TOLERANCIA_METROS + 1e-9);
    if (temH && temVao) continue;
    const faltou = [!temH ? 'o H =' : '', !temVao ? `o vão de ${numBr(m)} metros` : ''].filter(Boolean).join(' nem ');
    itens.push(item('amarelo', 'SOP_DETALHAMENTO_DIFERENTE', `O detalhamento ${s.nome} não bate com o caso`, `O texto do PDF não traz ${faltou}.`,
      'Confira se este detalhamento é desta travessia, ou gere o detalhamento do site.'));
  }
  for (const s of doPapel('cad-geral-pdf')) {
    const c = conteudos[s.nome];
    if (c && !semAcento(c.texto).includes('LIMITE DA FAIXA')) {
      itens.push(item('amarelo', 'SOP_CAD_GERAL_SEM_LIMITE', 'O CAD geral em PDF não mostra o limite da faixa', 'O texto LIMITE DA FAIXA não aparece no PDF do CAD geral.',
        'Confira se o limite da faixa de domínio está desenhado e identificado no CAD geral.'));
    }
  }
  return itens;
}
