// @vitest-environment happy-dom
import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { avisosFaixa, type Malha } from '../src/nucleo/faixa.ts';
import type { Pt, Rede } from '../src/nucleo/tipos.ts';
import { abrirZip, montarZip } from '../src/nucleo/zip.ts';
import type { Retrato } from '../src/tela/estado.ts';
import { guardadosVazios, guardarSop, lerGuardadosSop, type ArmazemSop, type GuardadosSop } from '../src/tela/guardados-sop.ts';
import { criarPainelSop, type DepsPainelSop } from '../src/tela/painel-sop.ts';
import { abrirXlsx, lerCelulas } from '../src/nucleo/xlsx.ts';
import { planilhaInventada } from './ajuda/planilha-inventada.ts';
import { nomeDaFotoDoCroqui, nomeDoCroqui } from '../src/nucleo/sop-croqui.ts';
import { textoDoDocx } from '../src/nucleo/docx.ts';

// tudo inventado: rodovia reta no eixo X, de x=0 a x=3000, km 10 a 13; rede BT paralela a 8 m do eixo
const OS = '0000000999';
const malhaSop = (comKm = true): Malha => ({
  tipo: 'SOP', nome: 'SOP.kml',
  linhas: comKm
    ? [{ nome: 'CE-999', pts: [[0, 0], [2000, 0]], trecho: { kmIni: 10, kmFim: 12, situacao: 'SIMPLES', pavimento: 'PAV' } },
      { nome: 'CE-999', pts: [[2000, 0], [3000, 0]], trecho: { kmIni: 12, kmFim: 13, situacao: 'SIMPLES', pavimento: 'PAV' } }]
    : [{ nome: 'CE-999', pts: [[0, 0], [3000, 0]] }],
});
const poste = (id: string, ponto: Pt) => ({ id, ponto, numero: id, novo: true, coordEscrita: null, etiqueta: null });
const REDE: Rede = {
  origem: 'dxf',
  vaos: [{ id: 'v1', pts: [[263, 8], [324, 8]], camada: 'BT', tipo: 'BT', situacao: 'novo', motivo: '' }],
  postes: [poste('P1', [263, 8]), poste('P2', [324, 8])],
};

function retrato(o: { malha?: Malha; semFaixa?: boolean; rede?: Rede } = {}): Retrato {
  const malha = o.malha ?? malhaSop();
  const rede = o.rede ?? REDE;
  return {
    rede, malhas: [malha], avisosFaixa: o.semFaixa ? [] : avisosFaixa(rede, [malhaSop()]),
    projeto: { nome: 'obra.dxf', os: OS, detalhe: '' },
  } as unknown as Retrato;
}

// Word modelo mínimo com os parágrafos que o requerimento troca (como em tests/requerimento.test.ts)
const ROT = '<w:rPr><w:rFonts w:ascii="Arial"/></w:rPr>';
const CAM = '<w:rPr><w:b/><w:u w:val="single"/></w:rPr>';
const r = (t: string): string => `<w:r>${ROT}<w:t xml:space="preserve">${t}</w:t></w:r>`;
const c = (t: string): string => `<w:r>${CAM}<w:t xml:space="preserve">${t}</w:t></w:r>`;
const p = (...runs: string[]): string => `<w:p>${runs.join('')}</w:p>`;
function docxModelo(): Uint8Array {
  const corpo = [
    p(r('Fortaleza,'), r(' '), c('1'), c(' '), r('de'), c(' '), c('Janeiro'), c(' '), r('de 2000')),
    p(r('A empresa: '), c('EMPRESA EXEMPLO'), r(' vem solicitar a autorização para implantação'), r(' de '),
      c('REDE '), c('BAIXA '), c('TENSÃO'), r(' na faixa de domínio da rodovia CE-'), c('111'), r(' no Município:'),
      c(' '), c('ANTIGO '), r('no KM '), r('1.000'), r('.')),
    p(r('Observação:'), c(' '), c('Ampliação de rede em baixa tensão em anexo - Travessia')),
    p(r('Telefone:'), c(' '), c('0000-0000'), c(' '), r('E-mail:'), r(' '), c('antigo@exemplo.invalid')),
    p(r('Dados do projetista: '), c('NOME ANTIGO')),
    p(r('Telefone'), r(': '), c('0000-0000'), c(' '), r(' '), r('E-mail'), r(': '), c('antigo@exemplo.invalid')),
  ].join('');
  const doc = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${corpo}<w:sectPr/></w:body></w:document>`;
  return montarZip([
    { caminho: '[Content_Types].xml', bytes: new TextEncoder().encode('<Types/>') },
    { caminho: 'word/document.xml', bytes: new TextEncoder().encode(doc) },
  ]);
}

const ART = { nome: 'ART_CONTRATO.pdf', bytes: new TextEncoder().encode('%PDF-1.4 art') };
const PROJETISTA = { nome: 'FULANO EXEMPLO', telefone: '(85) 0000-0000', email: 'fulano@exemplo.invalid' };
const tudoGuardado = (): GuardadosSop => ({ ...guardadosVazios(), art: ART, requerimento: { nome: 'req.docx', bytes: docxModelo() }, projetista: PROJETISTA });
const lerModelos = async () => ({
  relacao: new Uint8Array(readFileSync('public/modelos/sop-relacao-postes.xlsx')),
  quadro: new Uint8Array(readFileSync('public/modelos/sop-quadro.xlsx')),
});

let guardados: [string, unknown][];
let baixados: { nome: string; bytes: Uint8Array }[];

function montar(o: { guardados?: GuardadosSop; r?: Retrato; deps?: Partial<DepsPainelSop> } = {}) {
  const painel = criarPainelSop({
    estado: { ler: () => o.r ?? retrato() },
    guardados: o.guardados ?? guardadosVazios(),
    aoGuardar: async (k, v) => { guardados.push([k, v]); },
    baixar: (nome, bytes) => { baixados.push({ nome, bytes }); },
    obra: () => ({ municipio: 'EXEMPLO', regional: 'SUL', empresa: 'EMPRESA EXEMPLO' }),
    lerModelos,
    hoje: () => '2026-12-03',
    ...o.deps,
  });
  // como na tela: o painel da SOP é o conteúdo da aba SOP (tabpanel > nó fixo > section.sop), nunca fora dela
  const aba = document.createElement('div');
  aba.setAttribute('role', 'tabpanel');
  aba.id = 'painel-sop';
  const host = document.createElement('div');
  host.className = 'sop-aba';
  host.append(painel.el);
  aba.append(host);
  document.body.replaceChildren(aba);
  painel.atualizar();
  return painel;
}
const el = () => document.body;
const botaoZip = () => el().querySelector<HTMLButtonElement>('button[data-foco="sop:baixar"]')!;
const campo = (rotulo: string) => el().querySelector<HTMLInputElement>(`input[aria-label="${rotulo}"]`)!;
function digitar(entrada: HTMLInputElement, valor: string) {
  entrada.value = valor;
  entrada.dispatchEvent(new Event('change', { bubbles: true }));
}
function escolherArquivos(entrada: HTMLInputElement, arquivos: { nome: string; bytes: Uint8Array }[]) {
  Object.defineProperty(entrada, 'files', { value: arquivos.map((a) => new File([a.bytes as BlobPart], a.nome)), configurable: true });
  entrada.dispatchEvent(new Event('change', { bubbles: true }));
}
// os obrigatórios da conferência (paralelismo): memorial, CAD geral em DWG e PDF e o croqui com desenho (20 KB ou mais)
const OBRIGATORIOS = [
  { nome: 'MEMORIAL DESCRITIVO.pdf', bytes: new Uint8Array(10) },
  { nome: 'CAD GERAL.dwg', bytes: new Uint8Array(10) },
  { nome: 'CAD GERAL.pdf', bytes: new Uint8Array(10) },
  { nome: 'CROQUI DE LOCALIZAÇÃO.pdf', bytes: new Uint8Array(25 * 1024) },
  { nome: 'DETALHAMENTO SINALIZAÇÃO.pdf', bytes: new Uint8Array(10) }, // vermelho sem ela em todo tipo (Enel, 17/12)
];
const soltarObrigatorios = () => escolherArquivos(campo('Escolher os arquivos do processo da SOP'), OBRIGATORIOS);
const esperar = async () => { for (let i = 0; i < 20; i++) await new Promise((res) => setTimeout(res, 0)); };
const celulaDoPoste = (nome: string) => el().querySelector(`tr[data-poste="${nome}"] td.dist`)!;

beforeEach(() => { guardados = []; baixados = []; });

describe('painel da SOP', () => {
  it('só aparece com aviso FAIXA_DOMINIO da SOP', () => {
    montar({ r: retrato({ semFaixa: true }) });
    expect(el().textContent).not.toContain('CE-999');
    expect(el().querySelector<HTMLElement>('[data-sop]')!.hidden).toBe(true);
  });

  it('mostra rodovia, km e tipo da ocupação', () => {
    montar();
    const t = el().textContent!;
    expect(t).toContain('CE-999');
    expect(t).toContain('10.263');
    expect(t).toContain('Paralelismo');
    expect(t).toContain('esquerdo');
  });

  it('obra só de poste novo: fala da dispensa da Enel, e não que a rede passa longe da faixa', () => {
    const p = montar({ r: retrato({ rede: { ...REDE, vaos: [], postes: [poste('P1', [263, 8])] } }) });
    expect(el().querySelector<HTMLElement>('[data-sop]')!.hidden).toBe(false);
    const t = el().textContent!;
    expect(t).toContain('só tem poste novo');
    expect(t).toContain('a Enel dispensa o processo da SOP');
    expect(t).toContain('Se for travessia ou se o traçado mudar, confirme com a Enel antes.');
    expect(t).not.toContain('ainda não monta');
    expect(t).not.toContain('não entra na faixa');
    expect(p.legenda()).toBe('só poste novo');
  });

  it('malha SOP sem km: mostra o aviso amarelo', () => {
    montar({ r: retrato({ malha: malhaSop(false) }) });
    expect(el().textContent).toContain('SOP_MALHA_SEM_KM');
    expect(botaoZip().disabled).toBe(true);
  });

  it('sem ART guardada o botão fica desligado e diz o que falta', () => {
    montar();
    expect(botaoZip().disabled).toBe(true);
    expect(el().textContent).toContain('Falta a ART');
    expect(el().textContent).toContain('Falta o requerimento modelo');
  });

  it('soltar a ART guarda no navegador', async () => {
    montar();
    escolherArquivos(campo('Escolher o PDF da ART'), [ART]);
    await esperar();
    expect(guardados.map(([k]) => k)).toEqual(['art']);
    expect((guardados[0][1] as { nome: string }).nome).toBe('ART_CONTRATO.pdf');
    expect(el().textContent).toContain('ART_CONTRATO.pdf');
    expect(el().textContent).not.toContain('Falta a ART');
  });

  it('largura da plataforma: sem ela não há distância; 6 m recalcula', () => {
    montar();
    expect(el().textContent).toContain('informe a largura da plataforma');
    expect(celulaDoPoste('P1').textContent).toBe('');
    digitar(campo('Largura da plataforma da CE-999, em metros'), '6');
    expect(celulaDoPoste('P1').textContent).toBe('5,00 m');
    expect(el().textContent).not.toContain('informe a largura da plataforma');
    for (const ruim of ['0', '-2', '', 'abc']) {
      digitar(campo('Largura da plataforma da CE-999, em metros'), ruim);
      expect(celulaDoPoste('P1').textContent, ruim).toBe('');
      expect(el().textContent).toContain('informe a largura da plataforma');
    }
  });

  it('sem DXF com a pista: mostra que mediu pela malha SOP e o amarelo SOP_PISTA_PELA_MALHA', () => {
    montar();
    expect(el().querySelector('[data-medida]')!.textContent).toMatch(/^malha SOP/);
    expect(el().textContent).toContain('SOP_PISTA_PELA_MALHA');
  });

  it('DXF com a pista na camada Rodoviária: mede pela pista do CAD, sem pedir a plataforma', () => {
    // bordos em y = -1,5 e y = 4,5: os postes (y = 8) ficam a 3,50 m do bordo de cima
    const linha = (y: number) => ({ camada: 'Rodoviária', cor: null, pts: [[0, y], [600, y]] as Pt[] });
    const dxf = { versao: 'AC1027', linhas: [linha(-1.5), linha(4.5)], blocos: [], textos: [], cotas: [] };
    montar({ deps: { dxf: () => dxf } });
    expect(el().querySelector('[data-medida]')!.textContent).toMatch(/^pista do CAD/);
    expect(el().textContent).not.toContain('SOP_PISTA_PELA_MALHA');
    expect(el().querySelector('input[aria-label="Largura da plataforma da CE-999, em metros"]')).toBeNull();
    expect(el().textContent).not.toContain('informe a largura da plataforma');
    expect(celulaDoPoste('P1').textContent).toBe('3,50 m');
  });

  it('poste a menos de 3 m do bordo fica vermelho', () => {
    montar();
    digitar(campo('Largura da plataforma da CE-999, em metros'), '12');
    expect(celulaDoPoste('P1').textContent).toBe('2,00 m');
    expect(celulaDoPoste('P1').classList.contains('vermelho-txt')).toBe(true);
    expect(el().textContent).toContain('SOP_POSTE_PERTO');
  });

  it('e-mail de consulta: sem o nome do projetista mostra o erro; com ele, o assunto', () => {
    montar();
    expect(el().textContent).toContain('Preencha o nome do projetista');
    montar({ guardados: tudoGuardado() });
    expect(el().textContent).toContain('Solicitação Prévia Limites Largura Faixa de Domínio CE-999');
    expect(el().textContent).toContain('faixadedominio@sop.ce.gov.br');
  });

  it('projetista digitado é guardado', () => {
    montar();
    digitar(campo('Nome do projetista'), 'FULANO EXEMPLO');
    expect(guardados).toEqual([['projetista', { nome: 'FULANO EXEMPLO', telefone: '', email: '' }]]);
  });

  it('validador da regional da obra é guardado', () => {
    montar();
    digitar(campo('Validador da regional SUL'), 'FULANO EXEMPLO');
    expect(guardados).toEqual([['validadores', { SUL: 'FULANO EXEMPLO' }]]);
  });

  it('data inválida: mensagem e botão desligado', async () => {
    montar({ guardados: tudoGuardado() });
    soltarObrigatorios();
    await esperar();
    expect(botaoZip().disabled).toBe(false);
    digitar(campo('Data do processo'), '2026-13-40');
    // a data fica na seção Arquivos e zip: quem lê a falta noutro lugar sabe aonde ir (rodapé da aba e botões dos Desenhos)
    const faltas = [...el().querySelectorAll('*')].filter((e) => e.children.length === 0 && e.textContent!.includes('Data inválida')).map((e) => e.textContent!);
    expect(faltas.length).toBeGreaterThan(1);
    for (const t of faltas) expect(t).toMatch(/Data inválida: escolha a data do processo em Arquivos e zip\.(?!\.)/);
    expect(el().textContent).toContain('Vale para a rodovia escolhida em Arquivos e zip. O que o site não sabe');
    expect(el().textContent).not.toContain('escolhida acima');
    expect(botaoZip().disabled).toBe(true);
  });

  it('arquivos soltos: papel reconhecido e conferência', async () => {
    montar({ guardados: tudoGuardado() });
    escolherArquivos(campo('Escolher os arquivos do processo da SOP'), [
      { nome: 'CROQUI DE LOCALIZAÇÃO.pdf', bytes: new Uint8Array(100) },
      { nome: 'MEMORIAL DESCRITIVO.pdf', bytes: new Uint8Array(10) },
    ]);
    await esperar();
    const t = el().textContent!;
    expect(t).toContain('CROQUI DE LOCALIZAÇÃO.pdf');
    expect(t).toContain('croqui de localização (PDF)');
    expect(t).toContain('O croqui em PDF está vazio');
    expect(t).toContain('Falta o CAD geral em DWG');
    expect(t).not.toContain('Falta o memorial em PDF');
  });

  it('com tudo guardado, baixa o zip da SOP com os documentos gerados', async () => {
    montar({ guardados: tudoGuardado() });
    soltarObrigatorios();
    await esperar();
    digitar(campo('Largura da plataforma da CE-999, em metros'), '6');
    botaoZip().click();
    await esperar();
    expect(baixados).toHaveLength(1);
    expect(baixados[0].nome.endsWith('SOP_ATUAL 03.12.2026.zip')).toBe(true);
    const caminhos = abrirZip(baixados[0].bytes).map((a) => a.caminho.split('/').slice(1).join('/'));
    expect(caminhos).toEqual(expect.arrayContaining([
      `1.REQUERIMENTO SOP_PROJETO ENEL_SOB ${OS}.docx`, `${OS}_ART_CONTRATUAL.pdf`, `${OS}_RELAÇÃO DOS POSTES.xlsx`,
      `${OS}_QUADRO DE DISTRIBUIÇÃO DE REDE.xlsx`, `KML OS ${OS}.kml`, `SHAPEFILE/${OS}_REDE.shp`, `SHAPEFILE/${OS}_REDE.dbf`,
    ]));
  });

  it('ART solta na hora vence a guardada', async () => {
    montar({ guardados: tudoGuardado() });
    escolherArquivos(campo('Escolher os arquivos do processo da SOP'), [...OBRIGATORIOS, { nome: 'ART NOVA.pdf', bytes: new TextEncoder().encode('art solta') }]);
    await esperar();
    botaoZip().click();
    await esperar();
    const arq = abrirZip(baixados[0].bytes).filter((a) => a.caminho.includes('ART'));
    expect(arq).toHaveLength(1);
    expect(new TextDecoder().decode(arq[0].bytes)).toBe('art solta');
  });

  it('sem o nome do projetista o botão fica desligado (R8)', () => {
    montar({ guardados: { ...tudoGuardado(), projetista: null } });
    expect(botaoZip().disabled).toBe(true);
    expect(el().textContent).toContain('Falta o nome do projetista');
    montar({ guardados: { ...tudoGuardado(), projetista: { nome: '  ', telefone: '', email: '' } } });
    expect(botaoZip().disabled).toBe(true);
  });

  it('sem a Rev.08 modelo: amarelo antes e depois de baixar', async () => {
    montar({ guardados: tudoGuardado() });
    soltarObrigatorios();
    await esperar();
    expect(el().textContent).toContain('A Planilha Rev.08 não entrou no zip: guarde a Planilha Rev.08 modelo');
    botaoZip().click();
    await esperar();
    expect(baixados).toHaveLength(1);
    expect([...el().querySelectorAll('.aviso.amarelo')].some((x) => x.textContent!.includes('SOP_SEM_PLANILHA'))).toBe(true);
    expect(el().textContent).toContain('A Planilha Rev.08 não entrou no zip: guarde a Planilha Rev.08 modelo');
  });

  it('trocar de OS limpa soltos, plataforma, correções e o resultado do zip', async () => {
    let r = retrato();
    const painel = montar({ guardados: tudoGuardado(), deps: { estado: { ler: () => r } } });
    soltarObrigatorios();
    await esperar();
    digitar(campo('Largura da plataforma da CE-999, em metros'), '6');
    digitar(campo('km da tabela antiga da CE-999'), '11.5');
    botaoZip().click();
    await esperar();
    expect(el().textContent).toContain('MEMORIAL DESCRITIVO.pdf');
    expect(el().textContent).toContain('SOP_KM_DIVERGE');
    expect(el().textContent).toContain('Baixei');
    r = { ...retrato(), projeto: { nome: 'outra.dxf', os: '0000000998', detalhe: '' } } as Retrato;
    painel.atualizar();
    const t = el().textContent!;
    expect(t).not.toContain('MEMORIAL DESCRITIVO.pdf');
    expect(t).not.toContain('SOP_KM_DIVERGE');
    expect(t).not.toContain('Baixei');
    expect(campo('Largura da plataforma da CE-999, em metros').value).toBe('');
    expect(t).toContain('informe a largura da plataforma');
  });

  it('item vermelho da conferência desliga o botão e diz o motivo perto dele (D3)', async () => {
    montar({ guardados: tudoGuardado() });
    expect(botaoZip().disabled).toBe(true);
    const motivo = el().querySelector('[data-bloqueio]')!;
    expect(motivo.textContent).toContain('O zip não sai enquanto houver item vermelho');
    expect(motivo.textContent).toContain('Falta o memorial em PDF');
    soltarObrigatorios();
    await esperar();
    expect(botaoZip().disabled).toBe(false);
    expect(el().querySelector('[data-bloqueio]')).toBeNull();
  });

  it('o poste a menos de 3 m (vermelho SOP_POSTE_PERTO) não desliga o botão', async () => {
    montar({ guardados: tudoGuardado() });
    soltarObrigatorios();
    await esperar();
    digitar(campo('Largura da plataforma da CE-999, em metros'), '12');
    expect(el().textContent).toContain('SOP_POSTE_PERTO');
    expect(botaoZip().disabled).toBe(false);
  });

  it('editáveis: a Rev.08 e os gerados entram na soma; passou de 15 MB, vermelho e botão desligado', async () => {
    const grande = { nome: 'Rev08.xlsm', bytes: new Uint8Array(15 * 1048576) };
    montar({ guardados: { ...tudoGuardado(), planilhaRev08: grande } });
    soltarObrigatorios();
    await esperar();
    expect(el().textContent).toContain('Os arquivos editáveis passam de 15 MB sozinhos');
    expect(botaoZip().disabled).toBe(true);
  });

  it('sem postes nas pontas dos vãos: botão desligado com o motivo', async () => {
    montar({ guardados: tudoGuardado(), r: retrato({ rede: { ...REDE, postes: [] } }) });
    soltarObrigatorios();
    await esperar();
    expect(botaoZip().disabled).toBe(true);
    expect(el().textContent).toContain('Falta poste nas pontas dos vãos da ocupação');
  });

  it('trocar de OS enquanto o zip é montado: o zip da OS antiga não baixa nem diz "Baixei"', async () => {
    let r = retrato();
    let solta: () => void = () => {};
    const devagar = () => new Promise<Awaited<ReturnType<typeof lerModelos>>>((res) => { solta = () => void lerModelos().then(res); });
    const painel = montar({ guardados: tudoGuardado(), deps: { estado: { ler: () => r }, lerModelos: devagar } });
    soltarObrigatorios();
    await esperar();
    botaoZip().click();
    await esperar();
    r = { ...retrato(), projeto: { nome: 'outra.dxf', os: '0000000998', detalhe: '' } } as Retrato;
    painel.atualizar();
    solta();
    await esperar();
    expect(baixados).toHaveLength(0);
    expect(el().textContent).not.toContain('Baixei');
    expect(el().textContent).not.toContain('0000000999');
  });

  it('rede perto (até 35 m) mas fora da faixa da SOP (20 m): diz que não há ocupação para pedir', () => {
    const longe: Rede = { ...REDE, vaos: [{ ...REDE.vaos[0], pts: [[263, 28], [324, 28]] }], postes: [poste('P1', [263, 28]), poste('P2', [324, 28])] };
    montar({ r: retrato({ rede: longe }) });
    const t = el().textContent!;
    expect(t).not.toContain('O site não achou a ocupação');
    expect(t).toContain('A rede passa perto da rodovia (até 35 m do eixo)');
    expect(t).toContain('não há ocupação para pedir');
  });

  it('o cartão explica que os metros são só os de dentro da faixa da SOP', () => {
    montar();
    expect(el().textContent).toContain('o aviso da faixa na fase Caso conta até 35 m do eixo');
  });
});

// T13: defeitos da tela achados no teste com as 3 obras (03/12) e a correção dos postes
describe('painel da SOP: T13', () => {
  it('município do KMZ (o cinza do passo 5b) vale como município: não pede o município', () => {
    const r = { ...retrato(), caso: { municipio: 'CIDADE EXEMPLO' } } as unknown as Retrato;
    montar({ r, guardados: tudoGuardado(), deps: { obra: () => ({ municipio: '', regional: 'SUL', empresa: 'EMPRESA EXEMPLO' }) } });
    expect(el().textContent).not.toContain('Falta o município');
    expect(el().querySelector('textarea')!.textContent).toContain('município de CIDADE EXEMPLO - CE');
  });
  it('sem município nos dados nem no KMZ, continua pedindo', () => {
    montar({ deps: { obra: () => ({ municipio: '', regional: 'SUL', empresa: 'EMPRESA EXEMPLO' }) } });
    expect(el().textContent).toContain('Falta o município');
  });
  it('Rev.08 guardada já assinada: vermelho e botão desligado antes do zip', async () => {
    const assinada = { nome: 'Rev08.xlsm', bytes: planilhaInventada({ linhaCabecalho: 4, assinaturaAntiga: true }) };
    montar({ guardados: { ...tudoGuardado(), planilhaRev08: assinada } });
    soltarObrigatorios();
    await esperar();
    expect(botaoZip().disabled).toBe(true);
    expect(el().querySelector('[data-bloqueio]')!.textContent).toContain('já tem uma imagem de assinatura');
    expect(baixados).toEqual([]);
  });
  it('Rev.08 guardada em branco não trava', async () => {
    const branca = { nome: 'Rev08.xlsm', bytes: planilhaInventada({ linhaCabecalho: 4 }) };
    montar({ guardados: { ...tudoGuardado(), planilhaRev08: branca } });
    soltarObrigatorios();
    await esperar();
    expect(botaoZip().disabled).toBe(false);
  });
  it('JPG solto com qualquer nome é a foto do croqui (não fica amarelo "não reconhecido")', async () => {
    montar();
    escolherArquivos(campo('Escolher os arquivos do processo da SOP'), [{ nome: '2.jpg', bytes: new Uint8Array(10) }, { nome: 'OBRA 2.JPEG', bytes: new Uint8Array(10) }]);
    await esperar();
    const t = el().querySelector('.soltos-sop')!.textContent!;
    expect(t).not.toContain('não reconhecido');
    expect(t.match(/foto do croqui \(JPG\)/g)).toHaveLength(2);
  });
  it('a Rev.08 recebe os metros da ocupação (dentro da faixa), não os da obra', async () => {
    const pedidos: unknown[] = [];
    montar({
      guardados: { ...tudoGuardado(), planilhaRev08: { nome: 'Rev08.xlsm', bytes: new Uint8Array(10) } },
      deps: { planilhaRev08: (_m, _v, metros) => { pedidos.push(metros); return { nome: 'x.xlsm', bytes: new Uint8Array(1), avisos: [] }; } },
    });
    soltarObrigatorios();
    await esperar();
    botaoZip().click();
    await esperar();
    expect(pedidos).toEqual([{ BT: 61, MT: 0, CONJ: 0 }]);
  });
  it('nome digitado igual ao de outro poste: amarelo na tela (M3)', () => {
    montar({ guardados: tudoGuardado() });
    expect(el().textContent).not.toContain('está em mais de um poste');
    digitar(campo('Nome do poste P2'), 'P1');
    expect(el().textContent).toContain('o nome P1 está em mais de um poste');
  });
  it('o projetista corrige o nome e a situação de cada poste; vale para a relação do zip', async () => {
    montar({ guardados: tudoGuardado() });
    digitar(campo('Nome do poste P1'), 'P0');
    expect(el().querySelector('tr[data-poste="P0"]')).not.toBeNull();
    const sel = el().querySelector<HTMLSelectElement>('select[aria-label="Situação do poste P2"]')!;
    sel.value = 'TROCA';
    sel.dispatchEvent(new Event('change', { bubbles: true }));
    expect(el().querySelector('tr[data-poste="P2"]')!.textContent).toContain('A IMPLANTAR (substitui o existente)');
    soltarObrigatorios();
    await esperar();
    botaoZip().click();
    await esperar();
    const zip = abrirZip(baixados[0].bytes);
    const rel = zip.find((a) => a.caminho.endsWith('RELAÇÃO DOS POSTES.xlsx'))!;
    const xlsx = abrirXlsx(rel.bytes);
    const c = lerCelulas(xlsx, xlsx.abas[0].nome);
    expect([c.get('A3'), c.get('A4'), c.get('B4')]).toEqual(['P0', 'P2', 'A IMPLANTAR (substitui o existente)']);
  });
  it('rótulo do poste no DXF (coordenada escrita) dá a situação do poste', () => {
    const dxf = { versao: 'AC1027', linhas: [], blocos: [], cotas: [], textos: [{ camada: 'DESCRICAOPROJETADA', linhas: ['(3)300/9', '(1)600/12', '263,8'], ponto: [263, 60] as Pt, cor: null }] };
    montar({ deps: { dxf: () => dxf } });
    expect(el().querySelector('tr[data-poste="P1"]')!.textContent).toContain('A IMPLANTAR 600/12 (substitui 300/9)');
  });
  it('trocar de OS apaga as correções dos postes', () => {
    let os = OS;
    const r = () => ({ ...retrato(), projeto: { nome: 'obra.dxf', os, detalhe: '' } }) as unknown as Retrato;
    const painel = criarPainelSop({ estado: { ler: r }, guardados: guardadosVazios(), aoGuardar: async () => {}, baixar: () => {}, hoje: () => '2026-12-03' });
    document.body.replaceChildren(painel.el);
    painel.atualizar();
    digitar(campo('Nome do poste P1'), 'P0');
    expect(el().querySelector('tr[data-poste="P0"]')).not.toBeNull();
    os = '0000000998';
    painel.atualizar();
    expect(el().querySelector('tr[data-poste="P0"]')).toBeNull();
  });
});

describe('desenhos e memorial da SOP', () => {
  const g = (c: number, v: string | number) => `${String(c).padStart(3, ' ')}\r\n${v}\r\n`;
  const bin = (t: string) => Uint8Array.from(t, (ch) => ch.charCodeAt(0));
  const dxfMinimo = () =>
    g(0, 'SECTION') + g(2, 'HEADER') + g(9, '$ACADVER') + g(1, 'AC1015') + g(9, '$HANDSEED') + g(5, '100') + g(0, 'ENDSEC')
    + g(0, 'SECTION') + g(2, 'TABLES')
    + g(0, 'TABLE') + g(2, 'LTYPE') + g(5, '2') + g(330, '0') + g(100, 'AcDbSymbolTable') + g(70, 1)
    + g(0, 'LTYPE') + g(5, '26') + g(330, '2') + g(100, 'AcDbSymbolTableRecord') + g(100, 'AcDbLinetypeTableRecord') + g(2, 'Continuous') + g(70, 0) + g(0, 'ENDTAB')
    + g(0, 'TABLE') + g(2, 'LAYER') + g(5, '1') + g(330, '0') + g(100, 'AcDbSymbolTable') + g(70, 1)
    + g(0, 'LAYER') + g(5, '30') + g(330, '1') + g(100, 'AcDbSymbolTableRecord') + g(100, 'AcDbLayerTableRecord') + g(2, '0') + g(70, 0) + g(62, 7) + g(6, 'Continuous') + g(0, 'ENDTAB')
    + g(0, 'TABLE') + g(2, 'BLOCK_RECORD') + g(5, '9') + g(330, '0') + g(100, 'AcDbSymbolTable') + g(70, 1)
    + g(0, 'BLOCK_RECORD') + g(5, '17') + g(330, '9') + g(100, 'AcDbSymbolTableRecord') + g(100, 'AcDbBlockTableRecord') + g(2, '*Model_Space') + g(0, 'ENDTAB') + g(0, 'ENDSEC')
    + g(0, 'SECTION') + g(2, 'ENTITIES') + g(0, 'LINE') + g(5, '50') + g(330, '17') + g(8, '0') + g(10, 1) + g(20, 2) + g(0, 'ENDSEC') + g(0, 'EOF');
  // modelo de croqui mínimo: um TEXT com {{OS}}
  const modeloCroqui = () => bin(
    g(0, 'SECTION') + g(2, 'HEADER') + g(9, '$ACADVER') + g(1, 'AC1015') + g(9, '$EXTMIN') + g(10, 0) + g(20, 0) + g(30, 0)
    + g(9, '$EXTMAX') + g(10, 420) + g(20, 297) + g(30, 0) + g(9, '$LIMMIN') + g(10, 0) + g(20, 0) + g(9, '$LIMMAX') + g(10, 12) + g(20, 9)
    + g(9, '$HANDSEED') + g(5, 'FFF') + g(0, 'ENDSEC')
    + g(0, 'SECTION') + g(2, 'ENTITIES')
    + g(0, 'TEXT') + g(5, '100') + g(330, '1F') + g(100, 'AcDbEntity') + g(8, '0') + g(100, 'AcDbText') + g(10, 1) + g(20, 2) + g(30, 0) + g(40, 1.5) + g(1, '{{OS}}') + g(100, 'AcDbText')
    + g(0, 'IMAGE') + g(5, 'A0') + g(330, '1F') + g(100, 'AcDbEntity') + g(8, 'FOTO') + g(100, 'AcDbRasterImage') + g(90, 0)
    + g(10, 10) + g(20, 10) + g(30, 0) + g(11, 1) + g(21, 0) + g(31, 0) + g(12, 0) + g(22, 1) + g(32, 0) + g(13, 100) + g(23, 50) + g(340, 'A1') + g(70, 7)
    + g(280, 0) + g(281, 50) + g(282, 50) + g(283, 0) + g(360, 'A2') + g(71, 1) + g(91, 2) + g(14, -0.5) + g(24, -0.5) + g(14, 99.5) + g(24, 49.5) + g(290, 0)
    + g(0, 'ENDSEC') + g(0, 'SECTION') + g(2, 'OBJECTS')
    + g(0, 'IMAGEDEF') + g(5, 'A1') + g(330, 'C') + g(100, 'AcDbRasterImageDef') + g(90, 0) + g(1, 'foto-antiga.jpg') + g(10, 100) + g(20, 50)
    + g(11, 0.26) + g(21, 0.26) + g(280, 1) + g(281, 5)
    + g(0, 'ENDSEC') + g(0, 'EOF'));
  // JPEG e PNG mínimos que o lerImagem entende (só o cabeçalho com o tamanho)
  const jpeg = (largura = 200, altura = 100): Uint8Array =>
    new Uint8Array([0xff, 0xd8, 0xff, 0xc0, 0, 17, 8, altura >> 8, altura & 255, largura >> 8, largura & 255, 3, 1, 0x22, 0, 2, 0x11, 1, 3, 0x11, 1, 0xff, 0xd9]);
  const png = (largura = 40, altura = 20): Uint8Array => {
    const b = new Uint8Array(33);
    b.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 0x49, 0x48, 0x44, 0x52]);
    new DataView(b.buffer).setUint32(16, largura); new DataView(b.buffer).setUint32(20, altura);
    return b;
  };
  const botao = (foco: string) => el().querySelector<HTMLButtonElement>(`button[data-foco="${foco}"]`)!;
  const entrada = (rotulo: string) => el().querySelector<HTMLInputElement>(`input[aria-label="${rotulo}"]`)!;
  const GRUPO = () => el().querySelector<HTMLElement>('[data-desenhos]')!;
  const comDxf = { dxfBytes: () => dxfMinimo() === '' ? null : bin(dxfMinimo()) };
  const ROT_MODELO = 'Escolher o modelo do croqui (DXF)';
  const ROT_JPG = 'Escolher o JPG do croqui';
  const ROT_IMAGENS = 'Escolher as figuras e as fotos da região';

  it('o grupo vem depois das medidas e antes dos guardados, na ordem CAD geral, croqui, memorial', () => {
    montar({ deps: comDxf });
    const t = GRUPO().textContent!;
    expect(t.indexOf('CAD geral')).toBeGreaterThanOrEqual(0);
    expect(t.indexOf('CAD geral')).toBeLessThan(t.indexOf('Croqui'));
    expect(t.indexOf('Croqui')).toBeLessThan(t.indexOf('Memorial'));
    const todo = el().textContent!;
    expect(todo.indexOf('Desenhos e memorial')).toBeGreaterThan(todo.indexOf('Medida'));
    expect(todo.indexOf('Desenhos e memorial')).toBeLessThan(todo.indexOf('Guardado neste computador'));
  });

  it('sem modelo do croqui o botão do croqui fica desligado com "Falta o modelo do croqui"', () => {
    montar({ deps: comDxf });
    expect(botao('sop:croqui-baixar').disabled).toBe(true);
    expect(GRUPO().textContent).toContain('Falta o modelo do croqui');
  });

  it('soltar um .dxf no campo do modelo guarda o croqui', async () => {
    montar();
    escolherArquivos(entrada(ROT_MODELO), [{ nome: 'modelo.dxf', bytes: modeloCroqui() }]);
    await esperar();
    expect(guardados.map(([k]) => k)).toEqual(['croqui']);
    expect((guardados[0][1] as { nome: string }).nome).toBe('modelo.dxf');
    expect(GRUPO().textContent).toContain('modelo.dxf');
    expect(GRUPO().textContent).not.toContain('Falta o modelo do croqui');
  });

  it('sem DXF aberto o CAD geral fica desligado com o motivo', () => {
    montar();
    expect(botao('sop:cad-geral').disabled).toBe(true);
    expect(GRUPO().textContent).toContain('Falta o DXF do projeto (fase Obra, aba Projeto)');
  });

  it('CAD geral baixa <OS>_CAD_GERAL_PARALELISMO.dxf com o desenho acrescentado ao DXF aberto', async () => {
    montar({ deps: comDxf });
    expect(botao('sop:cad-geral').disabled).toBe(false);
    botao('sop:cad-geral').click();
    await esperar();
    expect(baixados).toHaveLength(1);
    expect(baixados[0].nome).toBe(`${OS}_CAD_GERAL_PARALELISMO.dxf`);
    const texto = new TextDecoder('latin1').decode(baixados[0].bytes);
    expect(texto).toContain('FAIXA_DOMINIO');
    expect(GRUPO().textContent).toContain('ZWCAD');
  });

  it('CAD geral com aviso vermelho (DXF antigo) não baixa e mostra o aviso', async () => {
    const antigo = bin(dxfMinimo().replace('AC1015', 'AC1009'));
    montar({ deps: { dxfBytes: () => antigo } });
    botao('sop:cad-geral').click();
    await esperar();
    expect(baixados).toEqual([]);
    expect(GRUPO().querySelector('.aviso.vermelho')).not.toBeNull();
  });

  it('croqui com modelo e JPG baixa <OS>_CROQUI.zip com o DXF e a foto lado a lado', async () => {
    montar({ guardados: { ...guardadosVazios(), croqui: { nome: 'modelo.dxf', bytes: modeloCroqui() } } });
    escolherArquivos(entrada(ROT_JPG), [{ nome: 'print qualquer.jpg', bytes: jpeg() }]);
    await esperar();
    expect(botao('sop:croqui-baixar').disabled).toBe(false);
    botao('sop:croqui-baixar').click();
    await esperar();
    expect(baixados).toHaveLength(1);
    expect(baixados[0].nome).toBe(`${OS}_CROQUI.zip`);
    const zip = abrirZip(baixados[0].bytes);
    expect(zip.map((a) => a.caminho).sort()).toEqual([nomeDaFotoDoCroqui(OS), nomeDoCroqui(OS)].sort());
    expect(new TextDecoder('latin1').decode(zip.find((a) => a.caminho === nomeDoCroqui(OS))!.bytes)).toContain(OS);
    expect(GRUPO().textContent).toContain('ZWCAD');
  });

  it('croqui sem foto baixa só o DXF no zip e avisa em amarelo', async () => {
    montar({ guardados: { ...guardadosVazios(), croqui: { nome: 'modelo.dxf', bytes: modeloCroqui() } } });
    expect(botao('sop:croqui-baixar').disabled).toBe(false);
    botao('sop:croqui-baixar').click();
    await esperar();
    expect(abrirZip(baixados[0].bytes).map((a) => a.caminho)).toEqual([nomeDoCroqui(OS)]);
    expect([...GRUPO().querySelectorAll('.aviso.amarelo')].some((x) => x.textContent!.includes('CROQUI_SEM_FOTO'))).toBe(true);
  });

  it('o KML da foto baixa <OS>_CROQUI_FOTO.kml', async () => {
    montar();
    botao('sop:croqui-kml').click();
    await esperar();
    expect(baixados[0].nome).toBe(`${OS}_CROQUI_FOTO.kml`);
    expect(new TextDecoder().decode(baixados[0].bytes)).toContain('<LookAt>');
    expect(GRUPO().textContent).toContain('Salvar imagem');
  });

  it('JPG novo no campo do croqui tira o anterior (o zip do processo usa um só)', async () => {
    montar();
    escolherArquivos(entrada(ROT_JPG), [{ nome: 'primeiro.jpg', bytes: jpeg() }]);
    await esperar();
    escolherArquivos(entrada(ROT_JPG), [{ nome: 'segundo.jpg', bytes: jpeg() }]);
    await esperar();
    const lista = el().querySelector('.soltos-sop')!.textContent!;
    expect(lista).toContain('segundo.jpg');
    expect(lista).not.toContain('primeiro.jpg');
  });

  it('memorial baixa <OS>_MEMORIAL_DESCRITIVO_PARALELISMO.docx', async () => {
    montar();
    botao('sop:memorial-baixar').click();
    await esperar();
    expect(baixados).toHaveLength(1);
    expect(baixados[0].nome).toBe(`${OS}_MEMORIAL_DESCRITIVO_PARALELISMO.docx`);
    const zip = abrirZip(baixados[0].bytes);
    expect(zip.some((a) => a.caminho === 'word/document.xml')).toBe(true);
    expect(GRUPO().textContent).toContain('[PREENCHER');
  });

  it('memorial sai assinado mesmo faltando os PDFs do processo (só vermelho da obra tira a assinatura)', async () => {
    montar();
    expect(GRUPO().textContent).not.toContain('o memorial sai sem a assinatura');
    botao('sop:memorial-baixar').click();
    await esperar();
    const xml = new TextDecoder().decode(abrirZip(baixados[0].bytes).find((a) => a.caminho === 'word/document.xml')!.bytes);
    expect(xml).not.toContain('Documento não assinado');
    expect(xml).toContain('Guarde a imagem da assinatura');
  });

  it('o KMZ das figuras baixa <OS> FIGURAS SOP.kmz', async () => {
    montar();
    botao('sop:memorial-kmz').click();
    await esperar();
    expect(baixados[0].nome).toBe(`${OS} FIGURAS SOP.kmz`);
    expect(abrirZip(baixados[0].bytes).map((a) => a.caminho)).toEqual(['doc.kml']);
  });

  it('imagens: número 1 a 3 no nome é a figura; as outras são fotos da região; ilegível fica amarelo com o nome', async () => {
    montar();
    escolherArquivos(entrada(ROT_IMAGENS), [
      { nome: 'figura 2.png', bytes: png() }, { nome: 'telhado.jpg', bytes: jpeg() }, { nome: 'quebrada.jpg', bytes: new Uint8Array([1, 2, 3]) },
    ]);
    await esperar();
    const t = GRUPO().textContent!;
    expect(t).toMatch(/figura 2\.png\s*figura 2/);
    expect(t).toMatch(/telhado\.jpg\s*foto da região/);
    expect([...GRUPO().querySelectorAll('.amarelo-txt')].some((x) => x.textContent!.includes('quebrada.jpg'))).toBe(true);
    const tirar = GRUPO().querySelector<HTMLButtonElement>('button[aria-label="tirar telhado.jpg"]')!;
    tirar.click();
    expect(GRUPO().textContent).not.toContain('telhado.jpg');
  });

  it('pavimentada: select sim, não e não sei; vem da malha (PAV da malha de teste = não sei); a escolha vale para o memorial', async () => {
    montar();
    const sel = el().querySelector<HTMLSelectElement>('select[aria-label="Rodovia pavimentada?"]')!;
    expect([...sel.options].map((x) => x.textContent)).toEqual(['sim', 'não', 'não sei']);
    expect(sel.value).toBe('nao-sei');
    sel.value = 'sim';
    sel.dispatchEvent(new Event('change', { bubbles: true }));
    expect(el().querySelector<HTMLSelectElement>('select[aria-label="Rodovia pavimentada?"]')!.value).toBe('sim');
  });

  it('pavimentada vem da malha quando o código é conhecido', () => {
    const malha: Malha = {
      tipo: 'SOP', nome: 'SOP.kml',
      linhas: [{ nome: 'CE-999', pts: [[0, 0], [2000, 0]], trecho: { kmIni: 10, kmFim: 12, situacao: 'SIMPLES', pavimento: 'RP' } },
        { nome: 'CE-999', pts: [[2000, 0], [3000, 0]], trecho: { kmIni: 12, kmFim: 13, situacao: 'SIMPLES', pavimento: 'RP' } }],
    };
    montar({ r: retrato({ malha }) });
    expect(el().querySelector<HTMLSelectElement>('select[aria-label="Rodovia pavimentada?"]')!.value).toBe('nao');
  });

  it('sem OS ou sem ocupação os botões ficam desligados com o motivo', () => {
    const semOs = { ...retrato(), projeto: { nome: 'obra.dxf', os: null, detalhe: '' } } as unknown as Retrato;
    montar({ r: semOs, deps: comDxf });
    for (const f of ['sop:cad-geral', 'sop:croqui-kml', 'sop:croqui-baixar', 'sop:memorial-kmz', 'sop:memorial-baixar']) expect(botao(f).disabled).toBe(true);
    expect(GRUPO().textContent).toContain('Falta a OS do projeto');
  });

  // ---------- travessia (fase 3, T8) ----------
  const POSTE_TRAV = (id: string, ponto: Pt) => poste(id, ponto);
  const redeTrav = (etiqueta = 'AM035T30'): Rede => ({
    origem: 'dxf',
    vaos: [{ id: 'v1', pts: [[500, 15], [500, -15]], camada: 'BT', tipo: 'BT', situacao: 'novo', motivo: `etiqueta (1)${etiqueta}` }],
    postes: [POSTE_TRAV('P1', [500, 15]), POSTE_TRAV('P2', [500, -15])],
  });
  const montarTrav = (o: { etiqueta?: string; guardados?: GuardadosSop; deps?: Partial<DepsPainelSop>; plataforma?: string | null } = {}) => {
    const painel = montar({ r: retrato({ rede: redeTrav(o.etiqueta) }), guardados: o.guardados, deps: o.deps });
    if (o.plataforma !== null) digitar(campo('Largura da plataforma da CE-999, em metros'), o.plataforma ?? '6');
    return painel;
  };
  const BLOCO = () => el().querySelector<HTMLElement>('[data-travessia]');
  const RESULTADO = () => el().querySelector<HTMLElement>('[data-travessia-resultado]')?.textContent ?? '';
  const NUM = (k: string) => el().querySelector<HTMLElement>(`[data-travessia-resultado] [data-res="${k}"] .num`)?.textContent ?? '';
  const hMostrado = (): number => Number(NUM('h').replace(',', '.'));
  const ROT_MODELO_DET = 'Escolher o modelo do detalhamento (DXF)';
  // modelo mínimo do detalhamento: marca {{OS}} e os três quadros
  const modeloDetalhamento = (): Uint8Array => {
    const quadros: Record<string, [number, number, number, number]> = { QUADRO_PERFIL: [10, 100, 90, 180], QUADRO_PROJECAO: [100, 100, 190, 180], QUADRO_CORTE: [200, 100, 300, 180] };
    const txt = (camada: string, x: number, y: number, t: string) =>
      g(0, 'TEXT') + g(5, 'AAA') + g(330, '1F') + g(100, 'AcDbEntity') + g(8, camada) + g(100, 'AcDbText') + g(10, x) + g(20, y) + g(30, 0) + g(40, 2.5) + g(1, t) + g(100, 'AcDbText');
    const quadro = (c: [number, number, number, number]) =>
      g(0, 'LWPOLYLINE') + g(5, 'BBB') + g(330, '1F') + g(100, 'AcDbEntity') + g(8, 'SOP_QUADRO') + g(100, 'AcDbPolyline') + g(90, 4) + g(70, 1)
      + g(10, c[0]) + g(20, c[1]) + g(10, c[2]) + g(20, c[1]) + g(10, c[2]) + g(20, c[3]) + g(10, c[0]) + g(20, c[3]);
    let s = g(0, 'SECTION') + g(2, 'HEADER') + g(9, '$ACADVER') + g(1, 'AC1024') + g(9, '$DWGCODEPAGE') + g(3, 'ANSI_1252') + g(9, '$HANDSEED') + g(5, 'FFF') + g(0, 'ENDSEC');
    s += g(0, 'SECTION') + g(2, 'TABLES')
      + g(0, 'TABLE') + g(2, 'LTYPE') + g(5, '2') + g(330, '0') + g(100, 'AcDbSymbolTable') + g(70, 1)
      + g(0, 'LTYPE') + g(5, '26') + g(330, '2') + g(100, 'AcDbSymbolTableRecord') + g(100, 'AcDbLinetypeTableRecord') + g(2, 'Continuous') + g(70, 0) + g(0, 'ENDTAB')
      + g(0, 'TABLE') + g(2, 'LAYER') + g(5, '1') + g(330, '0') + g(100, 'AcDbSymbolTable') + g(70, 2);
    for (const [i, n] of ['0', 'SOP_QUADRO'].entries()) {
      s += g(0, 'LAYER') + g(5, (0x30 + i).toString(16)) + g(330, '1') + g(100, 'AcDbSymbolTableRecord') + g(100, 'AcDbLayerTableRecord') + g(2, n) + g(70, 0) + g(62, 7) + g(6, 'Continuous');
    }
    s += g(0, 'ENDTAB')
      + g(0, 'TABLE') + g(2, 'BLOCK_RECORD') + g(5, '9') + g(330, '0') + g(100, 'AcDbSymbolTable') + g(70, 1)
      + g(0, 'BLOCK_RECORD') + g(5, '17') + g(330, '9') + g(100, 'AcDbSymbolTableRecord') + g(100, 'AcDbBlockTableRecord') + g(2, '*Model_Space') + g(0, 'ENDTAB') + g(0, 'ENDSEC');
    s += g(0, 'SECTION') + g(2, 'ENTITIES') + txt('0', 400, 30, '{{OS}}');
    for (const [n, c] of Object.entries(quadros)) s += quadro(c) + txt('SOP_QUADRO', c[0] + 2, c[3] - 4, `{{${n}}}`);
    s += g(0, 'ENDSEC') + g(0, 'EOF');
    return bin(s);
  };
  const comModeloDet = (): GuardadosSop => ({ ...guardadosVazios(), detalhamento: { nome: 'modelo-det.dxf', bytes: modeloDetalhamento() } });

  it('travessia: a seção Travessia vem antes da seção Desenhos e memorial; no paralelismo não há bloco nem botão do detalhamento', () => {
    montar({ deps: comDxf });
    expect(BLOCO()).toBeNull();
    expect(botao('sop:detalhamento-baixar')).toBeNull();
    expect(GRUPO().textContent).not.toContain('Travessia');
    montarTrav();
    expect(BLOCO()).not.toBeNull();
    // o bloco saiu do grupo e ganhou a própria seção (D4-2): fica logo antes dos Desenhos e memorial
    expect(GRUPO().querySelector('[data-travessia]')).toBeNull();
    expect(BLOCO()!.compareDocumentPosition(GRUPO()) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(BLOCO()!.closest('details')!.dataset.secao).toBe('travessia');
  });

  it('travessia sem modelo guardado: o botão do detalhamento fica desligado com "Falta o modelo do detalhamento"', () => {
    montarTrav();
    expect(botao('sop:detalhamento-baixar').disabled).toBe(true);
    expect(BLOCO()!.textContent).toContain('Falta o modelo do detalhamento');
  });

  it('travessia sem a largura da pista: avisa que faltam os postes ou a pista, e os campos do cabo continuam', () => {
    montarTrav({ plataforma: null });
    expect(BLOCO()!.textContent).toContain('Para o corte da travessia faltam os postes dos dois lados da rodovia ou a largura da pista.');
    expect(BLOCO()!.textContent).toContain('AM035T');
    expect(el().querySelector('[data-travessia-resultado]')).toBeNull();
  });

  it('o resultado mostra flecha, tração, H, menor altura no terreno e ângulo; a ajuda da amarração diz que é proposta', () => {
    montarTrav();
    const r = RESULTADO();
    expect(NUM('flecha')).toBe('0,67');
    expect(el().querySelector('[data-res="flecha"] .rot')!.textContent).toMatch(/^Flecha \(.+\)$/);
    expect(NUM('tracao')).toMatch(/^\d+$/);
    expect(el().querySelector('[data-res="tracao"] .un')!.textContent).toBe('kgf');
    expect(NUM('h')).toMatch(/^[\d,]+$/);
    expect(r).toContain('(mínimo 9,00 m)');
    expect(r).toMatch(/menor altura no terreno [\d,]+ m, ângulo 90 graus\./);
    expect(BLOCO()!.textContent).toContain('proposta do site, confira');
    expect(entrada('Altura do poste P1 (m)').value).toBe('12,00');
    expect(entrada('Amarração do cabo no poste P1 (m)').value).toBe('9,85');
  });

  it('mudar a amarração de um poste muda o H mostrado, e apagar o campo volta à proposta', () => {
    montarTrav();
    const antes = hMostrado();
    digitar(entrada('Amarração do cabo no poste P1 (m)'), '10,85');
    digitar(entrada('Amarração do cabo no poste P2 (m)'), '10,85');
    const depois = hMostrado();
    expect(depois).toBeGreaterThan(antes);
    expect(depois).toBeCloseTo(antes + 1, 1);
    expect(entrada('Amarração do cabo no poste P1 (m)').value).toBe('10,85');
    digitar(entrada('Amarração do cabo no poste P1 (m)'), '');
    digitar(entrada('Amarração do cabo no poste P2 (m)'), '');
    expect(hMostrado()).toBe(antes);
  });

  it('resultados em [data-travessia-resultado] com H, flecha e tração em elementos separados', () => {
    montarTrav();
    const caixa = el().querySelector<HTMLElement>('[data-travessia-resultado]')!;
    for (const k of ['h', 'flecha', 'tracao']) {
      const item = caixa.querySelector<HTMLElement>(`[data-res="${k}"]`)!;
      expect(item).not.toBeNull();
      expect(item.querySelector('.num')!.textContent!.length).toBeGreaterThan(0);
    }
    expect(caixa.querySelectorAll('.num').length).toBe(3);
  });

  it('digitar a altura de um poste refaz o desenho e o foco fica no campo', () => {
    montarTrav();
    const svg = () => el().querySelector<SVGSVGElement>('[data-travessia] svg[role="img"]')!;
    expect(svg()).not.toBeNull();
    const antes = svg().getAttribute('aria-label');
    const antigo = svg();
    const campoAltura = entrada('Altura do poste P1 (m)');
    campoAltura.focus();
    expect(document.activeElement).toBe(campoAltura);
    digitar(campoAltura, '14');
    const novo = entrada('Altura do poste P1 (m)');
    expect(document.activeElement).toBe(novo);
    expect(novo.value).toBe('14');
    expect(svg()).not.toBe(antigo);
    expect(svg().getAttribute('aria-label')).toMatch(/^Corte da travessia: vão /);
    // a amarração proposta sobe com o poste: o H muda e o desenho acompanha
    expect(svg().getAttribute('aria-label')).not.toBe(antes);
  });

  it('as cotas do terreno entram no corte só quando digitadas', () => {
    montarTrav();
    expect(BLOCO()!.textContent).toContain('Sem cotas, tudo plano em 0,00.');
    const antes = hMostrado();
    digitar(entrada('Cota da pista (m)'), '2');
    expect(hMostrado()).toBeCloseTo(antes - 2, 1);
  });

  it('cabo desconhecido: mostra o amarelo e os campos Peso, Ruptura e Flecha; a flecha digitada é a do resultado', () => {
    montarTrav({ etiqueta: 'XYZ123' });
    expect(BLOCO()!.textContent).toContain('O site não conhece o cabo XYZ123: digite peso, ruptura e flecha');
    digitar(entrada('Peso (kg/m)'), '0,7');
    digitar(entrada('Ruptura (kgf)'), '1500');
    digitar(entrada('Flecha (m)'), '0,5');
    expect(NUM('flecha')).toBe('0,50');
    expect(el().querySelector('[data-res="flecha"] .rot')!.textContent).toBe('Flecha (flecha informada)');
  });

  it('cabo conhecido: mostra material, formação e peso e não pede peso nem ruptura', () => {
    montarTrav();
    expect(BLOCO()!.textContent).toContain('AM035T');
    expect(BLOCO()!.textContent).toContain('3x35');
    expect(el().querySelector('input[aria-label="Peso (kg/m)"]')).toBeNull();
    expect(el().querySelector('input[aria-label="Flecha (m)"]')).toBeNull();
  });

  it('ajuda da flecha: vão fora da tabela fala que a tabela não vale; vão dentro (flecha digitada antes) diz que veio da tabela a 50 °C e pode ser trocada', () => {
    // vão de 80 m na BT (a tabela vai até 60 m) e depois de 30 m, na mesma rodovia
    const redeVao = (y: number, etiqueta: string): Rede => ({
      origem: 'dxf',
      vaos: [{ id: 'v1', pts: [[500, y], [500, -y]], camada: 'BT', tipo: 'BT', situacao: 'novo', motivo: `etiqueta (1)${etiqueta}` }],
      postes: [POSTE_TRAV('P1', [500, y]), POSTE_TRAV('P2', [500, -y])],
    });
    const estado = { r: retrato({ rede: redeVao(40, 'AM035T') }) };
    const painel = montar(estado);
    digitar(campo('Largura da plataforma da CE-999, em metros'), '6');
    expect(BLOCO()!.textContent).toContain('A flecha da tabela não vale para este vão');
    digitar(entrada('Flecha (m)'), '2');
    expect(BLOCO()!.textContent).toContain('A flecha da tabela não vale para este vão');
    estado.r = retrato({ rede: redeVao(15, 'AM035T') });
    painel.atualizar();
    expect(entrada('Flecha (m)').value).toBe('2');
    expect(BLOCO()!.textContent).not.toContain('A flecha da tabela não vale');
    expect(BLOCO()!.textContent).toContain('Em branco vale a flecha da tabela da norma a 50 °C; digite outra para trocá-la.');
  });

  it('soltar um .dxf no campo do modelo do detalhamento guarda com a chave detalhamento', async () => {
    montarTrav();
    escolherArquivos(entrada(ROT_MODELO_DET), [{ nome: 'modelo-det.dxf', bytes: modeloDetalhamento() }]);
    await esperar();
    expect(guardados.map(([k]) => k)).toEqual(['detalhamento']);
    expect((guardados[0][1] as { nome: string }).nome).toBe('modelo-det.dxf');
    expect(BLOCO()!.textContent).toContain('modelo-det.dxf');
  });

  it('com modelo e data válida o botão baixa <OS>_CAD_DETALHAMENTO_TRAVESSIA.dxf', async () => {
    montarTrav({ guardados: comModeloDet() });
    expect(botao('sop:detalhamento-baixar').disabled).toBe(false);
    expect(BLOCO()!.textContent).toContain(`plote o modelo em ${OS}_CAD_DETALHAMENTO_TRAVESSIA.pdf e a aba SINALIZAÇÃO 01 em ${OS}_CAD_DETALHAMENTO_SINALIZAÇÃO.pdf.`);
    botao('sop:detalhamento-baixar').click();
    await esperar();
    expect(baixados.map((b) => b.nome)).toEqual([`${OS}_CAD_DETALHAMENTO_TRAVESSIA.dxf`]);
    expect(new TextDecoder('latin1').decode(baixados[0].bytes)).toContain(OS);
  });

  it('corte com vermelho: o botão do detalhamento fica desligado e manda corrigir o vermelho', () => {
    montarTrav({ guardados: comModeloDet() });
    digitar(entrada('Amarração do cabo no poste P1 (m)'), '5');
    digitar(entrada('Amarração do cabo no poste P2 (m)'), '5');
    expect(botao('sop:detalhamento-baixar').disabled).toBe(true);
    expect(BLOCO()!.textContent).toContain('Corrija o vermelho da travessia acima');
    expect(BLOCO()!.textContent).toContain('SOP_ALTURA_PISTA');
  });

  it('paralelismo: o grupo tem a Sinalização com o modelo do detalhamento; sem ele o botão fica desligado; na travessia não há', () => {
    montar();
    expect(GRUPO().textContent).toContain('Sinalização');
    expect(botao('sop:sinalizacao-baixar').disabled).toBe(true);
    expect(GRUPO().textContent).toContain('Falta o modelo do detalhamento');
    montarTrav({ guardados: comModeloDet() });
    expect(botao('sop:sinalizacao-baixar')).toBeNull();
  });

  it('paralelismo com o modelo: baixa <OS>_CAD_SINALIZACAO.dxf com as marcas trocadas e manda plotar a aba', async () => {
    montar({ guardados: comModeloDet() });
    expect(GRUPO().textContent).toContain(`plote só a aba SINALIZAÇÃO 01 em ${OS}_CAD_SINALIZAÇÃO.pdf`);
    botao('sop:sinalizacao-baixar').click();
    await esperar();
    expect(baixados.map((b) => b.nome)).toEqual([`${OS}_CAD_SINALIZACAO.dxf`]);
    const t = new TextDecoder('latin1').decode(baixados[0].bytes);
    expect(t).toContain(OS);
    expect(t).not.toContain('{{');
  });

  it('zona urbana: a caixinha abre o campo das fotos; a legenda digitada sai no memorial, seção 8', async () => {
    montar();
    const sec = () => el().querySelector<HTMLElement>('[data-secao="urbana"]')!;
    expect(sec().textContent).toContain('Obra em zona urbana');
    expect(entrada('Escolher as fotos da zona urbana')).toBeNull();
    const caixa = el().querySelector<HTMLInputElement>('input[data-foco="sop:urbana"]')!;
    caixa.checked = true;
    caixa.dispatchEvent(new Event('change'));
    escolherArquivos(entrada('Escolher as fotos da zona urbana'), [{ nome: 'rua.png', bytes: png() }, { nome: 'esquina.png', bytes: png() }]);
    await esperar();
    expect(sec().querySelector('summary')!.textContent).toContain('2 fotos');
    digitar(entrada('Legenda da foto rua.png'), 'Rua em frente à UC');
    botao('sop:memorial-baixar').click();
    await esperar();
    const t = textoDoDocx(baixados[0].bytes);
    expect(t).toContain('A obra está em zona urbana. Abaixo, seguem as fotos da região da obra.');
    expect(t).toMatch(/Figura \d+: Rua em frente à UC\nFigura \d+: Foto da região 2/);
  });

  // clique perdido: a pessoa digita num campo e clica direto num botão (o change vem entre o mousedown e o mouseup)
  const cliqueRapido = async (campoEl: HTMLInputElement, valor: string, botaoEl: HTMLElement, pressionado = true) => {
    const ev = (tipo: string, alvo: EventTarget) => alvo.dispatchEvent(new Event(tipo, { bubbles: true, cancelable: true }));
    if (pressionado) { ev('pointerdown', botaoEl); ev('mousedown', botaoEl); }
    campoEl.value = valor;
    ev('change', campoEl);
    const noDocumentoNoUp = botaoEl.isConnected;
    if (pressionado) { ev('pointerup', botaoEl); ev('mouseup', botaoEl); }
    const noDocumentoNoClick = botaoEl.isConnected;
    botaoEl.click();
    return { noDocumentoNoUp, noDocumentoNoClick };
  };

  it('clique logo depois de digitar: o botão antigo ainda existe no click, baixa com o valor novo e o painel é redesenhado uma vez depois', async () => {
    montarTrav({ deps: comDxf });
    digitar(entrada('Amarração do cabo no poste P1 (m)'), '5');
    digitar(entrada('Amarração do cabo no poste P1 (m)'), '');
    expect(GRUPO().textContent).toContain('e o corte AA da travessia');
    const antigo = botao('sop:cad-geral');
    // amarração do P2 de 9,85 para 5: sai vermelho, e o botão antigo foi desenhado com o corte sem vermelho
    const r = await cliqueRapido(entrada('Amarração do cabo no poste P2 (m)'), '5', antigo);
    expect(r.noDocumentoNoClick).toBe(true);
    await esperar();
    // o corte com vermelho (cabo a 5 m nos dois postes) tira o corte AA: só o valor novo explica isso
    expect(baixados).toHaveLength(1);
    expect(new TextDecoder('latin1').decode(baixados[0].bytes)).not.toContain('CORTE AA');
    // depois do click o painel foi redesenhado com o valor novo
    await new Promise((res) => setTimeout(res, 5));
    expect(botao('sop:cad-geral')).not.toBe(antigo);
    expect(entrada('Amarração do cabo no poste P2 (m)').value).toBe('5');
    expect(GRUPO().textContent).not.toContain('e o corte AA da travessia');
  });

  it('clique logo depois de digitar um valor que dá vermelho: o botão antigo do detalhamento não baixa a prancha', async () => {
    montarTrav({ guardados: comModeloDet() });
    const antigo = botao('sop:detalhamento-baixar');
    expect(antigo.disabled).toBe(false);
    // P2 a 5 m: cabo abaixo do mínimo; o botão antigo foi desenhado quando o corte ainda não tinha vermelho
    const r = await cliqueRapido(entrada('Amarração do cabo no poste P2 (m)'), '5', antigo);
    expect(r.noDocumentoNoClick).toBe(true);
    await esperar();
    expect(baixados).toHaveLength(0);
    await new Promise((res) => setTimeout(res, 5));
    expect(botao('sop:detalhamento-baixar').disabled).toBe(true);
  });

  it('o painel é redesenhado uma só vez depois do clique, mesmo com vários campos mudados com o botão pressionado', async () => {
    let leituras = 0;
    const base = retrato({ rede: redeTrav() });
    const painel = montarTrav({ deps: { ...comDxf, estado: { ler: () => { leituras++; return base; } } } });
    leituras = 0;
    painel.atualizar();
    const porDesenho = leituras; // quantas leituras do estado um redesenho faz
    leituras = 0;
    const antigo = botao('sop:cad-geral');
    const p1 = entrada('Amarração do cabo no poste P1 (m)');
    const p2 = entrada('Amarração do cabo no poste P2 (m)');
    antigo.dispatchEvent(new Event('mousedown', { bubbles: true }));
    p1.value = '7'; p1.dispatchEvent(new Event('change', { bubbles: true }));
    p2.value = '7'; p2.dispatchEvent(new Event('change', { bubbles: true }));
    expect(leituras).toBe(0);
    expect(botao('sop:cad-geral')).toBe(antigo);
    document.dispatchEvent(new Event('mouseup'));
    expect(leituras).toBe(0);
    await new Promise((res) => setTimeout(res, 5));
    expect(leituras).toBe(porDesenho);
    expect(botao('sop:cad-geral')).not.toBe(antigo);
    expect(entrada('Amarração do cabo no poste P1 (m)').value).toBe('7');
    expect(entrada('Amarração do cabo no poste P2 (m)').value).toBe('7');
  });

  it('change sem botão pressionado continua redesenhando na hora', () => {
    montarTrav({ deps: comDxf });
    const antigo = botao('sop:cad-geral');
    digitar(entrada('Amarração do cabo no poste P2 (m)'), '8,65');
    expect(antigo.isConnected).toBe(false);
    expect(entrada('Amarração do cabo no poste P2 (m)').value).toBe('8,65');
  });

  it('o CAD geral da travessia traz o corte AA; o do paralelismo não', async () => {
    montarTrav({ deps: comDxf });
    botao('sop:cad-geral').click();
    await esperar();
    expect(baixados[0].nome).toBe(`${OS}_CAD_GERAL_TRAVESSIA.dxf`);
    expect(new TextDecoder('latin1').decode(baixados[0].bytes)).toContain('CORTE AA - TRAVESSIA 01 - PERPENDICULAR');
    baixados = [];
    montar({ deps: comDxf });
    botao('sop:cad-geral').click();
    await esperar();
    expect(new TextDecoder('latin1').decode(baixados[0].bytes)).not.toContain('CORTE AA');
  });

  it('corte com vermelho (cabo a 5 m): o CAD geral sai sem o corte AA e o texto da ajuda não promete o corte', async () => {
    montarTrav({ deps: comDxf });
    digitar(entrada('Amarração do cabo no poste P1 (m)'), '5');
    digitar(entrada('Amarração do cabo no poste P2 (m)'), '5');
    expect(GRUPO().textContent).not.toContain('e o corte AA da travessia');
    botao('sop:cad-geral').click();
    await esperar();
    expect(baixados[0].nome).toBe(`${OS}_CAD_GERAL_TRAVESSIA.dxf`);
    expect(new TextDecoder('latin1').decode(baixados[0].bytes)).not.toContain('CORTE AA');
  });

  it('cabo desconhecido sem digitar a flecha (vermelho SOP_CABO_SEM_DADOS): o CAD geral sai sem o corte AA; digitando, o corte entra', async () => {
    montarTrav({ etiqueta: 'XYZ123', deps: comDxf });
    botao('sop:cad-geral').click();
    await esperar();
    expect(new TextDecoder('latin1').decode(baixados[0].bytes)).not.toContain('CORTE AA');
    baixados = [];
    digitar(entrada('Peso (kg/m)'), '0,7');
    digitar(entrada('Ruptura (kgf)'), '1500');
    digitar(entrada('Flecha (m)'), '0,5');
    botao('sop:cad-geral').click();
    await esperar();
    expect(new TextDecoder('latin1').decode(baixados[0].bytes)).toContain('CORTE AA - TRAVESSIA 01 - PERPENDICULAR');
  });

  it('memorial da travessia com corte vermelho: "não foi respeitado" e sem a assinatura do RT', async () => {
    montarTrav();
    digitar(entrada('Amarração do cabo no poste P1 (m)'), '5');
    digitar(entrada('Amarração do cabo no poste P2 (m)'), '5');
    expect(GRUPO().textContent).toContain('o memorial sai sem a assinatura');
    botao('sop:memorial-baixar').click();
    await esperar();
    const docx = baixados[0].bytes;
    expect(textoDoDocx(docx)).toContain('o que não foi respeitado: a menor distância é de');
    expect(textoDoDocx(docx)).not.toContain('o que foi respeitado em todo o projeto: a menor distância');
    const xml = new TextDecoder().decode(abrirZip(docx).find((a) => a.caminho === 'word/document.xml')!.bytes);
    expect(xml).toContain('Documento não assinado');
    expect(xml).not.toContain('Guarde a imagem da assinatura');
  });

  it('memorial da travessia com corte limpo: "foi respeitado", com os números do corte, e assinado', async () => {
    montarTrav();
    const h = NUM('h');
    botao('sop:memorial-baixar').click();
    await esperar();
    const t = textoDoDocx(baixados[0].bytes);
    expect(t).toContain(`o que foi respeitado em todo o projeto: a menor distância é de ${h} metros.`);
    expect(t).not.toContain('não foi respeitado');
    const xml = new TextDecoder().decode(abrirZip(baixados[0].bytes).find((a) => a.caminho === 'word/document.xml')!.bytes);
    expect(xml).not.toContain('Documento não assinado');
  });

  it('PDF do detalhamento solto sem H = mostra o amarelo SOP_DETALHAMENTO_DIFERENTE', async () => {
    montarTrav({ deps: { lerConteudoPdf: async () => ({ texto: 'detalhamento de outra obra sem a altura', temFoto: false }) } });
    escolherArquivos(campo('Escolher os arquivos do processo da SOP'), [{ nome: `${OS} CAD DETALHAMENTO TRAVESSIA.pdf`, bytes: new Uint8Array(25 * 1024) }]);
    await esperar();
    // a conferência mostra o título e o porquê do amarelo SOP_DETALHAMENTO_DIFERENTE (o código não vai na tela)
    expect(el().textContent).toContain(`O detalhamento ${OS} CAD DETALHAMENTO TRAVESSIA.pdf não bate com o caso`);
    expect(el().textContent).toContain('O texto do PDF não traz o H =');
  });

  it('PDF do detalhamento com o vão da prancha (L do corte) não dá amarelo, mesmo com a rede passando da faixa', async () => {
    // postes a 25 m do eixo de cada lado: vão de 50 m; dentro da faixa de 20 m a rede mede 40 m
    const rede: Rede = {
      origem: 'dxf',
      vaos: [{ id: 'v1', pts: [[500, 25], [500, -25]], camada: 'BT', tipo: 'BT', situacao: 'novo', motivo: 'etiqueta (1)AM035T50' }],
      postes: [POSTE_TRAV('P1', [500, 25]), POSTE_TRAV('P2', [500, -25])],
    };
    const lerConteudoPdf = async () => ({ texto: 'H = 9,00 m  L = 50,00 m', temFoto: false });
    montar({ r: retrato({ rede }), deps: { lerConteudoPdf } });
    digitar(campo('Largura da plataforma da CE-999, em metros'), '6');
    escolherArquivos(campo('Escolher os arquivos do processo da SOP'), [{ nome: `${OS} CAD DETALHAMENTO TRAVESSIA.pdf`, bytes: new Uint8Array(25 * 1024) }]);
    await esperar();
    expect(el().textContent).not.toContain('não bate com o caso');
  });

  // ---------- aba SOP e seções que abrem (Parte 4, Tarefa 3) ----------
  const secoes = () => [...el().querySelectorAll<HTMLDetailsElement>('details.secao-sop')];
  const secao = (id: string) => el().querySelector<HTMLDetailsElement>(`details.secao-sop[data-secao="${id}"]`)!;
  const abertas = () => secoes().filter((d) => d.hasAttribute('open')).map((d) => d.dataset.secao);

  it('aba SOP só existe com o processo marcado ou com a faixa', () => {
    expect(montar({ r: retrato({ semFaixa: true }) }).existe()).toBe(false);
    expect(montar({ r: retrato({ semFaixa: true }), deps: { processoMarcado: () => true } }).existe()).toBe(true);
    const comFaixa = montar();
    expect(comFaixa.existe()).toBe(true);
    expect(comFaixa.legenda()).toBe('1 rodovia');
  });

  it('SOP marcada sem faixa: a aba diz "A rede não toca a faixa da SOP: não há ocupação para pedir."', () => {
    const p = montar({ r: retrato({ semFaixa: true }), deps: { processoMarcado: () => true } });
    expect(p.el.hidden).toBe(false);
    expect(p.el.textContent).toBe('A rede não toca a faixa da SOP: não há ocupação para pedir.');
    expect(secoes()).toHaveLength(0);
    expect(p.legenda()).toBe('a rede não toca a faixa');
  });

  it('SOP marcada sem a malha SOP carregada: pede a malha em Bases do computador', () => {
    const semMalha = { ...retrato({ semFaixa: true }), malhas: [] } as unknown as Retrato;
    const p = montar({ r: semMalha, deps: { processoMarcado: () => true } });
    expect(p.el.textContent).toBe('Carregue a malha SOP em Bases do computador para ver a ocupação.');
    expect(secoes()).toHaveLength(0);
  });

  it('sete seções na ordem do D4-2 e a Zona urbana; a Travessia só com ocupação de travessia', () => {
    montar();
    expect(secoes().map((d) => d.dataset.secao)).toEqual(['rodovia', 'email', 'urbana', 'desenhos', 'guardado', 'arquivos']);
    montarTrav();
    expect(secoes().map((d) => d.dataset.secao)).toEqual(['rodovia', 'email', 'travessia', 'urbana', 'desenhos', 'guardado', 'arquivos']);
    expect(secoes().map((d) => d.querySelector('summary')!.firstElementChild!.firstChild!.textContent)).toEqual([
      'Rodovia e postes', 'E-mail de consulta', 'Travessia', 'Zona urbana', 'Desenhos e memorial', 'Guardado neste computador', 'Arquivos e zip']);
    expect(el().querySelector('h2.titulo-sop')).toBeNull();
  });

  it('sem a ART guardada, abre sozinha a seção Guardado neste computador', () => {
    montar();
    expect(abertas()).toEqual(['guardado']);
  });

  it('com tudo guardado e sem plataforma digitada, abre sozinha a Rodovia e postes', () => {
    montar({ guardados: tudoGuardado() });
    expect(abertas()).toEqual(['rodovia']);
  });

  it('o estado aberto e fechado fica na tela e sobrevive ao redesenho', () => {
    const p = montar({ guardados: tudoGuardado() });
    const abrirFechar = (id: string, abrir: boolean) => { const d = secao(id); d.open = abrir; d.dispatchEvent(new Event('toggle')); };
    abrirFechar('desenhos', true);
    abrirFechar('rodovia', false);
    p.atualizar();
    expect(abertas()).toEqual(['desenhos']);
    digitar(campo('Largura da plataforma da CE-999, em metros'), '6');
    expect(abertas()).toEqual(['desenhos']);
  });

  it('o botão Baixar zip da SOP e a linha do que trava ficam fora das seções, mesmo com tudo fechado', () => {
    montarTrav({ guardados: comModeloDet() });
    for (const d of secoes()) { d.open = false; d.dispatchEvent(new Event('toggle')); }
    digitar(entrada('Amarração do cabo no poste P1 (m)'), '5');
    digitar(entrada('Amarração do cabo no poste P2 (m)'), '5');
    expect(botaoZip().closest('details')).toBeNull();
    const linha = el().querySelector<HTMLElement>('[data-bloqueio]')!;
    expect(linha.textContent).toContain('O zip não sai enquanto houver item vermelho');
    expect(linha.closest('details')).toBeNull();
    // o vermelho da travessia abre a seção sozinho, depois de a pessoa a ter fechado
    expect(secao('travessia').hasAttribute('open')).toBe(true);
  });

  it('digitar a largura da faixa e clicar direto em "copiar" o e-mail gera o clique, com o painel dentro da aba', async () => {
    const escrito = vi.fn(async (_t: string) => {});
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: escrito }, configurable: true });
    montar({ guardados: tudoGuardado() });
    const copiar = [...el().querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent === 'copiar')!;
    const r = await cliqueRapido(campo('Largura da faixa da CE-999, em metros'), '25', copiar);
    expect(r.noDocumentoNoClick).toBe(true);
    await esperar();
    expect(escrito).toHaveBeenCalledTimes(1);
    expect(escrito.mock.calls[0][0]).toContain('CE-999');
    await new Promise((res) => setTimeout(res, 5));
    expect(el().textContent).toContain('Copiado.');
    expect(campo('Largura da faixa da CE-999, em metros').value).toBe('25');
  });

  // o painel passou de 340 para 440 px de propósito na Parte 1 do redesign
  it('440 px: o CSS do grupo limita a largura e quebra botões e nomes; nenhum elemento novo tem largura fixa acima de 440 px', () => {
    const css = readFileSync('src/tela/estilo.css', 'utf8');
    const regra = (seletor: string): string => new RegExp(`${seletor.replace(/[.[\]]/g, '\\$&')}[^{]*\\{([^}]*)\\}`).exec(css)?.[1] ?? '';
    expect(regra('.sop .desenhos')).toMatch(/max-width:\s*100%/);
    expect(regra('.sop .desenhos .botao')).toMatch(/white-space:\s*normal/);
    expect(regra('.sop .desenhos code')).toMatch(/overflow-wrap:\s*anywhere/);
    montarTrav({ guardados: { ...comModeloDet(), croqui: { nome: 'modelo-com-nome-muito-comprido-para-testar.dxf', bytes: modeloCroqui() } }, deps: comDxf });
    expect(BLOCO()).not.toBeNull();
    for (const x of [...GRUPO().querySelectorAll<HTMLElement>('[style]'), ...BLOCO()!.querySelectorAll<HTMLElement>('[style]')]) {
      const m = /(?:^|[;\s])(?:min-|max-)?width:\s*(\d+)px/.exec(x.getAttribute('style') ?? '');
      if (m) expect(Number(m[1])).toBeLessThanOrEqual(440);
    }
  });
});

describe('guardados da SOP', () => {
  it('grava, lê de volta e null apaga', async () => {
    const m = new Map<string, unknown>();
    const a: ArmazemSop = { ler: async (k) => m.get(k), gravar: async (k, v) => { m.set(k, v); }, apagar: async (k) => { m.delete(k); } };
    await guardarSop('art', ART, a);
    await guardarSop('validadores', { SUL: 'FULANO EXEMPLO' }, a);
    expect([...m.keys()].sort()).toEqual(['sop-art', 'sop-validadores']);
    const g = await lerGuardadosSop(a);
    expect(g.art?.nome).toBe('ART_CONTRATO.pdf');
    expect(g.validadores).toEqual({ SUL: 'FULANO EXEMPLO' });
    expect(g.projetista).toBeNull();
    await guardarSop('art', null, a);
    expect((await lerGuardadosSop(a)).art).toBeNull();
  });
});
