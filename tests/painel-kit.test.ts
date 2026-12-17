// @vitest-environment happy-dom
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { criarEstado, type Armazem, type Estado } from '../src/tela/estado.ts';
import { criarEstadoKit, type EstadoKit } from '../src/tela/estado-kit.ts';
import { criarPainelKit } from '../src/tela/painel-kit.ts';
import { postesNovos, type Imagem, type Responsavel } from '../src/nucleo/obra.ts';
import type { AreaProtegida, BaseAreas } from '../src/nucleo/areas.ts';
import type { Pt } from '../src/nucleo/tipos.ts';
import { OBRIGATORIOS_KIT, TEXTOS_ESTADO_KIT } from '../src/regras/textos-memorial.ts';
import { lerItensNoNode, lerPdfNoNode, pdfDeTexto } from './ajuda/pdf-simples.ts';
import { planilhaInventada } from './ajuda/planilha-inventada.ts';
import { textoDoDocx } from '../src/nucleo/docx.ts';
import { abrirZip, montarZip } from '../src/nucleo/zip.ts';

// tudo inventado, perto de (500000, 9500000), como em tests/estado-kit.test.ts
const retangulo = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]];
const area = (id: number, nome: string, pasta: string[], x0: number, y0: number, x1: number, y1: number): AreaProtegida => ({
  id, nome, pasta, atributos: {}, poligonos: [[retangulo(x0, y0, x1, y1)]], linhas: [], caixa: [x0, y0, x1, y1],
});
const BASE: BaseAreas = {
  revisao: '1', data: '01/01/2024',
  areas: [area(1, 'UC Inventada', ['Unidade de Conservação Estadual', 'Uso Sustentável'], 500000, 9500000, 500200, 9500100)],
  municipios: [area(2, 'Cidade Teste', ['Municípios_CE'], 495000, 9495000, 505000, 9505000)],
};
const bytesDe = (t: string) => new TextEncoder().encode(t);
type Par = [number, string | number];
const texto = (pares: Par[]) => pares.map(([c, v]) => `${String(c).padStart(3)}\n${v}`).join('\n') + '\n';
const dxf = (e: Par[]) =>
  bytesDe(texto([[0, 'SECTION'], [2, 'HEADER'], [9, '$ACADVER'], [1, 'AC1027'], [0, 'ENDSEC'], [0, 'SECTION'], [2, 'ENTITIES'], ...e, [0, 'ENDSEC'], [0, 'EOF']]));
const lado = (a: Pt, b: Pt): Par[] => [[0, 'LINE'], [8, 'LINHAMT'], [10, a[0]], [20, a[1]], [11, b[0]], [21, b[1]]];
const etiqueta = (p: Pt): Par[] => [[0, 'TEXT'], [8, 'ETIQ'], [10, p[0]], [20, p[1] + 2], [1, '(1)2AN00438']];
const bloco = (nome: string, p: Pt): Par[] => [[0, 'INSERT'], [8, 'UC'], [2, nome], [10, p[0]], [20, p[1]]];
const obra = (extras: Par[] = []) => dxf([
  ...lado([500010, 9500050], [500050, 9500050]), ...etiqueta([500030, 9500050]),
  ...lado([500050, 9500050], [500110, 9500050]), ...etiqueta([500080, 9500050]),
  ...extras,
]);
const OS = '0000000001';
// PNG mínimo: assinatura e cabeçalho IHDR de 1 x 1
const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 0x49, 0x48, 0x44, 0x52, 0, 0, 0, 1, 0, 0, 0, 1, 8, 2, 0, 0, 0]);
const ASSINATURA: Imagem = { bytes: PNG, tipo: 'png', largura: 1, altura: 1 };
const RT: Responsavel = { nome: 'Beltrano Exemplo', registro: '000000', rnp: '0000000000', email: 'rt@exemplo.com', assinatura: ASSINATURA };

let raiz: HTMLElement;
let topo: HTMLElement;
let base: Estado;
let kit: EstadoKit;
let salvos: { nome: string; conteudo: Uint8Array | string }[];

function armazemEmMemoria(): Armazem {
  const dados = new Map<string, unknown>();
  return { guardar: async (k, v) => { dados.set(k, v); }, ler: async (k) => dados.get(k) };
}

let painelKit: ReturnType<typeof criarPainelKit>;
async function montar(arquivo: Uint8Array | null = obra(), armazem?: Armazem, mostrar?: (id: string) => boolean, abas?: () => boolean) {
  base = criarEstado({ lerAreas: async () => BASE, armazem });
  await base.carregarKmz(bytesDe('x'), 'Areas_Rev1.kmz');
  if (arquivo) await base.carregarProjeto(arquivo, 'obra.dxf', OS);
  kit = criarEstadoKit(base, { lerPdf: lerPdfNoNode, lerItensPdf: lerItensNoNode, armazem });
  painelKit = criarPainelKit(raiz, kit, base, { salvar: (nome, conteudo) => { salvos.push({ nome, conteudo }); }, topo, mostrar, abas });
}

const passo = (id: string) => raiz.querySelector<HTMLDetailsElement>(`details.passo[data-passo="${id}"]`)!;
function abrir(id: string) {
  if (!passo(id).hasAttribute('open')) passo(id).querySelector('summary')!.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  return passo(id);
}
const botao = (dentro: ParentNode, rotulo: string): HTMLButtonElement =>
  [...dentro.querySelectorAll('button')].find((b) => b.textContent === rotulo || b.getAttribute('aria-label') === rotulo) as HTMLButtonElement;
// um poste a mais do que a rede nova tem: o vermelho POSTES_NAO_BATEM
const postesErrados = () => {
  const n = postesNovos(base.ler().rede!);
  kit.mudarDados((d) => { d.rede.postes = [{ altura: 11, daN: 300, quantidade: n + 1 }]; });
};
const postesCertos = () => {
  const n = postesNovos(base.ler().rede!);
  kit.mudarDados((d) => { d.rede.postes = [{ altura: 11, daN: 300, quantidade: n }]; });
};
// o input de arquivo não deixa escrever em files: a propriedade é trocada, como faz o navegador ao escolher
function escolherArquivos(entrada: HTMLInputElement, arquivos: { nome: string; bytes: Uint8Array }[]) {
  Object.defineProperty(entrada, 'files', { value: arquivos.map((a) => new File([a.bytes as BlobPart], a.nome)), configurable: true });
  entrada.dispatchEvent(new Event('change', { bubbles: true }));
}
const esperar = async () => { for (let i = 0; i < 5; i++) await new Promise((r) => setTimeout(r, 0)); };
// espera uma conta assíncrona de verdade (o hash do projeto usa o crypto do sistema)
const ate = async (pronto: () => boolean) => { for (let i = 0; i < 200 && !pronto(); i++) await new Promise((r) => setTimeout(r, 10)); };

beforeEach(() => {
  document.body.innerHTML = '<header id="topo"></header><div id="passos"></div>';
  raiz = document.getElementById('passos')!;
  topo = document.getElementById('topo')!;
  salvos = [];
});

describe('painel da Parte 2: numeração e travas', () => {
  it('os passos 5a, 5b, 6a, 6b e 7 entram na numeração e o 8 é o conferir', async () => {
    await montar();
    expect([...raiz.querySelectorAll('details.passo')].map((d) => d.getAttribute('data-passo'))).toEqual(['1', '2', '3', '4', '5', '5a', '5b', '6', '6a', '6b', '7', '8']);
    expect(passo('8').textContent).toContain('Conferir um zip');
  });

  it('sem caso os passos 5a a 7 ficam travados; o 8 abre', async () => {
    await montar(null);
    for (const id of ['5a', '5b', '6', '6a', '6b', '7']) expect(passo(id).classList.contains('bloqueado')).toBe(true);
    expect(passo('6').querySelector('button')).toBeNull();
    expect(abrir('8').hasAttribute('open')).toBe(true);
  });

  it('do passo 5 em diante, "seguir" abre o próximo passo', async () => {
    await montar();
    botao(raiz, 'Rede confirmada, seguir').click();
    botao(raiz, 'Seguir para o caso').click();
    botao(raiz, 'Seguir para a UC').click();
    expect(passo('5a').hasAttribute('open')).toBe(true);
    botao(passo('5a'), 'Seguir para os dados da obra').click();
    expect(passo('5b').hasAttribute('open')).toBe(true);
    expect(passo('5a').classList.contains('feito')).toBe(true);
  });
});

describe('painel da Parte 2: 5b dados da obra', () => {
  it('o formulário mostra o CEP com o amarelo quando vazio, e o amarelo sai quando se digita', async () => {
    await montar();
    const p = abrir('5b');
    const cep = p.querySelector<HTMLInputElement>('input[data-foco="interessado.cep"]')!;
    expect(cep).not.toBeNull();
    expect(p.querySelector('label[for="interessado.cep"]')!.textContent).toBe('CEP');
    expect([...p.querySelectorAll('.aviso.amarelo')].some((a) => a.textContent!.includes('CEP_VAZIO'))).toBe(true);
    cep.value = '60000-000';
    cep.dispatchEvent(new Event('input', { bubbles: true }));
    expect(kit.ler().dados.interessado.cep).toBe('60000-000');
    expect(passo('5b').textContent).not.toContain('CEP_VAZIO');
    // o campo que a pessoa usa continua com o foco depois do redesenho
    expect(passo('5b').querySelector<HTMLInputElement>('input[data-foco="interessado.cep"]')!.value).toBe('60000-000');
  });

  it('postes que não batem: pílula vermelha na seção Rede e o vermelho no 5b', async () => {
    await montar();
    postesErrados();
    const p = abrir('5b');
    expect(p.textContent).toContain('POSTES_NAO_BATEM');
    expect(p.querySelector('.secao[data-secao="rede"] .pilula.verm')).not.toBeNull();
    postesCertos();
    expect(passo('5b').textContent).not.toContain('POSTES_NAO_BATEM');
  });

  it('empresa e RT ficam na última seção ("Guardado neste computador") e vão ao armazém', async () => {
    await montar(obra(), armazemEmMemoria());
    const p = abrir('5b');
    const secoes = [...p.querySelectorAll('.secao')];
    expect(secoes[secoes.length - 1].querySelector('summary')!.textContent).toContain('Guardado neste computador');
    const campo = (k: string) => p.querySelector<HTMLInputElement>(`input[data-foco="${k}"]`)!;
    campo('empresa.nome').value = 'Empresa Exemplo Ltda';
    campo('empresa.nome').dispatchEvent(new Event('input', { bubbles: true }));
    botao(passo('5b'), 'Guardar a empresa').click();
    await esperar();
    expect(kit.ler().empresa?.nome).toBe('Empresa Exemplo Ltda');
    expect(passo('5b').textContent).toContain('Empresa Exemplo Ltda');
  });
});

describe('painel da Parte 2: 5a UC do cliente', () => {
  it('bloco de UC perto da rede: confirmar mostra a coordenada do memorial', async () => {
    await montar(obra(bloco('UC A IMPLANTAR', [500060, 9500080])));
    const p = abrir('5a');
    expect(p.textContent).toContain('UC A IMPLANTAR');
    botao(p, 'Confirmar a UC 1').click();
    expect(kit.ler().uc?.ponto).toEqual([500060, 9500080]);
    expect(passo('5a').textContent).toContain('(0500060, 9500080)');
    expect(passo('5a').textContent).toContain('UC Inventada');
  });

  it('sem bloco: amarelo e "Marcar no mapa" liga e desliga o modo de clique', async () => {
    await montar();
    const p = abrir('5a');
    expect(p.textContent).toContain('UC_NAO_ACHADA');
    botao(p, 'Marcar no mapa').click();
    expect(kit.ler().escolhendoUc).toBe(true);
    expect(passo('5a').textContent).toContain('Clique no mapa onde fica a UC.');
    botao(passo('5a'), 'Cancelar o clique').click();
    expect(kit.ler().escolhendoUc).toBe(false);
  });
});

describe('painel da Parte 2: 6 baixar', () => {
  it('"Baixar memorial" fica desabilitado sem o caso pronto (árvore sem posição)', async () => {
    await montar();
    base.adicionarFotos([{ nome: 'arvore.jpg', bytes: new Uint8Array([0xff, 0xd8, 0xff, 0xd9]) }]);
    const p = abrir('6');
    expect(botao(p, 'Baixar o memorial em Word').disabled).toBe(true);
  });

  it('com vermelho no caso, aparece "não assinado: corrija os vermelhos"; sem vermelho, assinado', async () => {
    await montar();
    await kit.guardarRt(RT);
    postesErrados();
    let p = abrir('6');
    expect(p.textContent).toContain('não assinado: corrija os vermelhos');
    expect(p.querySelector('.pilula.verm')!.textContent).toBe('não assinado');
    postesCertos();
    p = passo('6');
    expect(p.textContent).not.toContain('não assinado: corrija os vermelhos');
    expect(p.querySelector('.pilula.ok')!.textContent).toBe('assinado');
    // vão novo sem tipo: vermelho no próprio caso
    base.marcarVao(base.ler().rede!.vaos[0].id, { tipo: null });
    expect(passo('6').textContent).toContain('não assinado: corrija os vermelhos');
  });

  it('baixa o memorial em Word com o nome do kit', async () => {
    await montar();
    botao(abrir('6'), 'Baixar o memorial em Word').click();
    expect(salvos.map((s) => s.nome)).toEqual([`${OS} MEMORIAL DESCRITIVO.docx`]);
  });
});

describe('painel da Parte 2: 6a figuras', () => {
  it('soltar "Figura 2.jpg" mostra "Figura 2 ← Figura 2.jpg"; o baixar trava até "Conferi"', async () => {
    await montar();
    const p = abrir('6a');
    escolherArquivos(p.querySelector<HTMLInputElement>('input[type="file"]')!, [{ nome: 'Figura 2.jpg', bytes: PNG }]);
    await esperar();
    expect(passo('6a').textContent).toContain('Figura 2 ← Figura 2.jpg');
    const baixar = () => botao(passo('6a'), 'Baixar o memorial com as figuras');
    expect(baixar().disabled).toBe(true);
    const conferi = () => passo('6a').querySelector<HTMLInputElement>('input[type="checkbox"][data-foco="conferi-figuras"]')!;
    conferi().checked = true;
    conferi().dispatchEvent(new Event('change', { bubbles: true }));
    expect(baixar().disabled).toBe(false);
    baixar().click();
    expect(salvos.map((s) => s.nome)).toEqual([`${OS} MEMORIAL DESCRITIVO.docx`]);
    // outra imagem: o "Conferi" volta a desmarcado
    escolherArquivos(passo('6a').querySelector<HTMLInputElement>('input[type="file"]')!, [{ nome: 'print.png', bytes: PNG }]);
    await esperar();
    expect(conferi().checked).toBe(false);
    expect(baixar().disabled).toBe(true);
  });
});

describe('painel da Parte 2: 7 montar o kit', () => {
  it('"Montar o kit" com vermelho mostra a lista e não baixa', async () => {
    await montar();
    postesCertos();
    const p = abrir('7');
    escolherArquivos(p.querySelector<HTMLInputElement>('input[type="file"]')!, [{ nome: 'ART contrato.pdf', bytes: new Uint8Array([1]) }]);
    await esperar();
    botao(passo('7'), 'Conferir e montar o kit').click();
    await esperar();
    expect(passo('7').querySelector('.item.vermelho')!.textContent).toContain(TEXTOS_ESTADO_KIT.semRegional);
    expect(salvos).toEqual([]);
    expect(botao(passo('7'), 'Baixar o kit').disabled).toBe(true);
  });

  it('arquivo sem papel fica no alto e trava; escolher o papel libera e atualiza o resumo do passo', async () => {
    await montar();
    const p = abrir('7');
    escolherArquivos(p.querySelector<HTMLInputElement>('input[type="file"]')!, [
      { nome: 'desenho final.dwg', bytes: new Uint8Array([1]) },
      { nome: 'ART contrato.pdf', bytes: new Uint8Array([1]) },
    ]);
    await esperar();
    const q = passo('7');
    expect(q.querySelector('.sem-papel')!.textContent).toContain('desenho final.dwg');
    // a ART reconhecida pelo nome já está na linha dela, sem seção "reconhecidos"
    expect(q.querySelector('.entrega[data-papel="art"]')!.textContent).toContain('ART contrato.pdf');
    expect(botao(q, 'Conferir e montar o kit').disabled).toBe(true);
    expect(q.querySelector('summary small')!.textContent).toBe('2 arquivos soltos · 1 sem papel');
    const sel = q.querySelector<HTMLSelectElement>('.sem-papel select')!;
    sel.value = 'cad-dwg';
    sel.dispatchEvent(new Event('change', { bubbles: true }));
    const r = passo('7');
    expect(kit.ler().soltos.find((s) => s.nome === 'desenho final.dwg')?.papel).toBe('cad-dwg');
    expect(botao(r, 'Conferir e montar o kit').disabled).toBe(false);
    expect(r.querySelector('summary small')!.textContent).toBe('2 arquivos soltos · 0 sem papel');
    expect(r.querySelector('.sem-papel')).toBeNull();
    expect(r.querySelector('.entrega[data-papel="cad-dwg"]')!.textContent).toContain('desenho final.dwg');
  });

  it('"tirar" tira do kit um arquivo solto por engano, com ou sem papel', async () => {
    await montar();
    const p = abrir('7');
    escolherArquivos(p.querySelector<HTMLInputElement>('input[type="file"]')!, [
      { nome: 'desenho final.dwg', bytes: new Uint8Array([1]) },
      { nome: 'ART contrato.pdf', bytes: new Uint8Array([1]) },
    ]);
    await esperar();
    const q = passo('7');
    q.querySelector<HTMLButtonElement>('button[aria-label="Tirar desenho final.dwg do kit"]')!.click();
    const r = passo('7');
    expect(kit.ler().soltos.map((s) => s.nome)).toEqual(['ART contrato.pdf']);
    expect(r.querySelector('.sem-papel')).toBeNull();
    expect(r.querySelector('summary small')!.textContent).toBe('1 arquivo solto · 0 sem papel');
    r.querySelector<HTMLButtonElement>('button[aria-label="Tirar ART contrato.pdf do kit"]')!.click();
    expect(kit.ler().soltos).toEqual([]);
  });
});

describe('painel da Parte 2: 7 lista de entrega', { timeout: 30000 }, () => {
  const linha = (papel: string) => passo('7').querySelector<HTMLElement>(`.entrega[data-papel="${papel}"]`)!;
  const arqs = (nomes: string[], b = 1) => nomes.map((nome) => ({ nome, bytes: new Uint8Array([b]) }));
  // solta na linha como o navegador: o evento drop leva os arquivos em dataTransfer
  const soltarNaLinha = async (papel: string, arquivos: { nome: string; bytes: Uint8Array }[]) => {
    const ev = new Event('drop', { bubbles: true, cancelable: true });
    Object.defineProperty(ev, 'dataTransfer', { value: { files: arquivos.map((a) => new File([a.bytes as BlobPart], a.nome)) } });
    linha(papel).dispatchEvent(ev);
    await esperar();
  };
  const soltarEmCima = async (arquivos: { nome: string; bytes: Uint8Array }[]) => {
    escolherArquivos(passo('7').querySelector<HTMLInputElement>('label.soltar input[type="file"]')!, arquivos);
    await esperar();
  };
  const nomesDe = (papel: string) => kit.ler().soltos.filter((s) => s.papel === papel).map((s) => s.nome);
  const erroDa = (papel: string) => linha(papel).querySelector('p.erro[role="alert"]')?.textContent ?? null;
  const montarHabilitado = () => !botao(passo('7'), 'Conferir e montar o kit').disabled;

  it('lista de entrega: 9 linhas em falta antes de soltar', async () => {
    await montar();
    abrir('7');
    const linhas = [...passo('7').querySelectorAll<HTMLElement>('.entrega[data-papel]')];
    expect(linhas.map((l) => l.getAttribute('data-papel'))).toEqual(['memorial-pdf', 'art', 'cvt', 'cad-dwg', 'cad-pdf', 'planta-dwg', 'planta-pdf', 'planilha-xlsm', 'planilha-pdf']);
    for (const l of linhas) {
      expect(l.querySelector('.pilula')!.textContent).toBe('falta');
      // antes de conferir, "falta" não grita em vermelho
      expect(l.querySelector('.pilula')!.classList.contains('verm')).toBe(false);
    }
    expect(linhas[0].querySelector('.nome')!.textContent).toBe(OBRIGATORIOS_KIT['memorial-pdf'].nome);
    expect(passo('7').textContent).toContain('KML e SHP · feitos pelo site');
    expect(passo('7').querySelector('.sem-papel')).toBeNull();
    expect(passo('7').textContent).not.toContain('Falta dizer o que é');
  });

  it('soltar na linha da CVT um PDF de nome qualquer já entra como CVT, sem perguntar', async () => {
    await montar();
    abrir('7');
    await soltarNaLinha('cvt', [{ nome: 'documento qualquer.pdf', bytes: new Uint8Array([7, 8, 9]) }]);
    const s = kit.ler().soltos;
    expect(s).toHaveLength(1);
    expect(s[0].papel).toBe('cvt');
    expect([...s[0].bytes]).toEqual([7, 8, 9]);
    expect(passo('7').querySelector('.sem-papel')).toBeNull();
    expect(linha('cvt').querySelector('.pilula')!.textContent).toBe('recebido');
    expect(linha('cvt').textContent).toContain('documento qualquer.pdf');
    expect(linha('cvt').textContent).toContain('vai como');
  });

  it('DWG na linha da ART é recusado e a ART de antes fica', async () => {
    await montar();
    abrir('7');
    await soltarNaLinha('art', [{ nome: 'ART contrato.pdf', bytes: new Uint8Array([1]) }]);
    await soltarNaLinha('art', [{ nome: 'desenho.dwg', bytes: new Uint8Array([2]) }]);
    expect(erroDa('art')).toBe('Aqui vai um arquivo .pdf. Este é .dwg.');
    expect(kit.ler().soltos.map((s) => s.nome)).toEqual(['ART contrato.pdf']);
    expect(nomesDe('art')).toEqual(['ART contrato.pdf']);
  });

  it('arquivo sem extensão na linha: o aviso diz que não tem', async () => {
    await montar();
    abrir('7');
    await soltarNaLinha('cvt', [{ nome: 'cvt', bytes: new Uint8Array([1]) }]);
    expect(erroDa('cvt')).toBe('Aqui vai um arquivo .pdf. Este não tem extensão.');
    expect(kit.ler().soltos).toEqual([]);
  });

  it('a linha da imagem da planta aceita png, jpg, jpeg, tif e tiff', async () => {
    await montar();
    abrir('7');
    // a linha só existe com imagem solta: entra pelo nome (PLANTA no nome) e depois outras
    await soltarEmCima(arqs(['PLANTA folha 1.png']));
    await soltarNaLinha('planta-imagem', arqs(['folha 2.jpg', 'folha 3.jpeg', 'folha 4.tif', 'folha 5.TIFF']));
    expect(nomesDe('planta-imagem').sort()).toEqual(['PLANTA folha 1.png', 'folha 2.jpg', 'folha 3.jpeg', 'folha 4.tif', 'folha 5.TIFF']);
    expect(erroDa('planta-imagem')).toBeNull();
    await soltarNaLinha('planta-imagem', arqs(['folha.pdf']));
    expect(erroDa('planta-imagem')).toContain('Este é .pdf.');
  });

  it('mesmo nome na linha do CAD e da planta: a segunda é recusada e os bytes da primeira não mudam', async () => {
    await montar();
    abrir('7');
    await soltarNaLinha('cad-dwg', [{ nome: 'desenho.dwg', bytes: new Uint8Array([1, 2, 3]) }]);
    await soltarNaLinha('planta-dwg', [{ nome: 'DESENHO.dwg', bytes: new Uint8Array([9, 9]) }]);
    expect(erroDa('planta-dwg')).toBe(`Já existe um arquivo com este nome em ${OBRIGATORIOS_KIT['cad-dwg'].nome}. Mude o nome dele no computador e solte de novo.`);
    const s = kit.ler().soltos;
    expect(s.map((x) => [x.nome, x.papel])).toEqual([['desenho.dwg', 'cad-dwg']]);
    expect([...s[0].bytes]).toEqual([1, 2, 3]);
  });

  it('soltar outro PDF na linha da CVT troca o arquivo; na da ART acrescenta', async () => {
    await montar();
    abrir('7');
    await soltarNaLinha('cvt', [{ nome: 'cvt um.pdf', bytes: new Uint8Array([1]) }]);
    await soltarNaLinha('cvt', [{ nome: 'cvt dois.pdf', bytes: new Uint8Array([2]) }]);
    expect(nomesDe('cvt')).toEqual(['cvt dois.pdf']);
    await soltarNaLinha('art', [{ nome: 'ART um.pdf', bytes: new Uint8Array([1]) }]);
    await soltarNaLinha('art', [{ nome: 'ART dois.pdf', bytes: new Uint8Array([2]) }]);
    expect(nomesDe('art').sort()).toEqual(['ART dois.pdf', 'ART um.pdf']);
    expect(linha('art').querySelector('.pilula')!.textContent).toBe('recebido');
    expect(linha('art').textContent).not.toContain('Dois arquivos para o mesmo documento');
  });

  it('soltar na linha um arquivo de mesmo nome do que já estava troca os bytes e não o tira', async () => {
    await montar();
    abrir('7');
    await soltarNaLinha('cvt', [{ nome: 'cvt.pdf', bytes: new Uint8Array([1]) }]);
    await soltarNaLinha('cvt', [{ nome: 'cvt.pdf', bytes: new Uint8Array([5, 5]) }]);
    const s = kit.ler().soltos;
    expect(s.map((x) => x.nome)).toEqual(['cvt.pdf']);
    expect([...s[0].bytes]).toEqual([5, 5]);
  });

  const errosDeCima = () => [...passo('7').querySelectorAll('[data-recusa="cima"]')].map((e) => e.textContent);

  it('em cima: mesmo nome com outro conteúdo é recusado com o motivo, e o de antes fica', async () => {
    await montar();
    abrir('7');
    await soltarNaLinha('cvt', [{ nome: 'visita.pdf', bytes: new Uint8Array([1]) }]);
    await soltarEmCima([{ nome: 'VISITA.pdf', bytes: new Uint8Array([2, 2]) }, { nome: 'ART nova.pdf', bytes: new Uint8Array([3]) }]);
    expect(kit.ler().soltos.map((s) => [s.nome, s.papel, [...s.bytes]])).toEqual([['visita.pdf', 'cvt', [1]], ['ART nova.pdf', 'art', [3]]]);
    expect(errosDeCima()).toEqual([`VISITA.pdf não entrou: já existe um arquivo com este nome em ${OBRIGATORIOS_KIT.cvt.nome}. Para trocar, solte o novo na linha desse documento. Se for outro documento, mude o nome dele no computador e solte de novo.`]);
  });

  it('em cima: mesmo nome em documento que aceita vários, ou ainda sem papel, manda mudar o nome', async () => {
    await montar();
    abrir('7');
    await soltarEmCima([{ nome: 'ART.pdf', bytes: new Uint8Array([1]) }, { nome: 'obra.pdf', bytes: new Uint8Array([1]) }]);
    await soltarEmCima([{ nome: 'ART.pdf', bytes: new Uint8Array([2]) }, { nome: 'obra.pdf', bytes: new Uint8Array([2]) }]);
    expect(kit.ler().soltos.map((s) => [...s.bytes])).toEqual([[1], [1]]);
    expect(errosDeCima()).toEqual([
      `ART.pdf não entrou: já existe um arquivo com este nome em ${OBRIGATORIOS_KIT.art.nome}. Mude o nome dele no computador e solte de novo.`,
      'obra.pdf não entrou: já existe um arquivo com este nome em "Falta dizer o que é". Mude o nome dele no computador e solte de novo.',
    ]);
  });

  it('em cima: o mesmo arquivo de novo passa sem aviso e guarda o documento que a pessoa escolheu', async () => {
    await montar();
    abrir('7');
    await soltarNaLinha('cvt', [{ nome: 'qualquer.pdf', bytes: new Uint8Array([1]) }]);
    await soltarEmCima([{ nome: 'qualquer.pdf', bytes: new Uint8Array([1]) }]);
    expect(kit.ler().soltos.map((s) => [s.nome, s.papel])).toEqual([['qualquer.pdf', 'cvt']]);
    expect(errosDeCima()).toEqual([]);
  });

  it('em cima: a recusa some quando a próxima soltura dá certo, em cima ou na linha', async () => {
    await montar();
    abrir('7');
    const recusar = () => soltarEmCima([{ nome: 'cvt.pdf', bytes: new Uint8Array([9]) }]);
    await soltarEmCima([{ nome: 'cvt.pdf', bytes: new Uint8Array([1]) }]);
    await recusar();
    expect(errosDeCima()).toHaveLength(1);
    await soltarEmCima([{ nome: 'ART.pdf', bytes: new Uint8Array([1]) }]);
    expect(errosDeCima()).toEqual([]);
    await recusar();
    expect(errosDeCima()).toHaveLength(1);
    await soltarNaLinha('cvt', [{ nome: 'cvt.pdf', bytes: new Uint8Array([9]) }]);
    expect(errosDeCima()).toEqual([]);
    expect([...kit.ler().soltos.find((s) => s.papel === 'cvt')!.bytes]).toEqual([9]);
  });

  it('em cima: dois de mesmo nome e conteúdo diferente na mesma soltura, só o primeiro entra', async () => {
    await montar();
    abrir('7');
    await soltarEmCima([{ nome: 'cvt.pdf', bytes: new Uint8Array([1]) }, { nome: 'CVT.pdf', bytes: new Uint8Array([2]) }]);
    expect(kit.ler().soltos.map((s) => [s.nome, [...s.bytes]])).toEqual([['cvt.pdf', [1]]]);
    expect(errosDeCima()).toHaveLength(1);
  });

  it('o botão "Escolher arquivo" da linha solta no documento dela', async () => {
    await montar();
    abrir('7');
    escolherArquivos(linha('cvt').querySelector<HTMLInputElement>('input[type="file"]')!, [{ nome: 'qualquer.pdf', bytes: new Uint8Array([4]) }]);
    await esperar();
    expect(nomesDe('cvt')).toEqual(['qualquer.pdf']);
    expect(botao(linha('cvt'), 'Escolher arquivo')).toBeTruthy();
  });

  it('dois arquivos no mesmo documento: aviso na linha e montar desabilitado', async () => {
    await montar();
    abrir('7');
    await soltarNaLinha('cvt', [{ nome: 'cvt antiga.pdf', bytes: new Uint8Array([1]) }]);
    expect(montarHabilitado()).toBe(true);
    // dois de uma vez numa linha de um só: entram os dois, o de antes sai e nada some calado
    await soltarNaLinha('cvt', arqs(['cvt nova a.pdf', 'cvt nova b.pdf'], 3));
    expect(nomesDe('cvt').sort()).toEqual(['cvt nova a.pdf', 'cvt nova b.pdf']);
    expect(linha('cvt').textContent).toContain('Dois arquivos para o mesmo documento: tire um.');
    expect(montarHabilitado()).toBe(false);
    // tirar um resolve
    botao(linha('cvt'), 'Tirar cvt nova b.pdf do kit').click();
    expect(linha('cvt').textContent).not.toContain('Dois arquivos para o mesmo documento');
    expect(montarHabilitado()).toBe(true);
  });

  it('se um do grupo é recusado, o motivo aparece e os outros válidos entram', async () => {
    await montar();
    abrir('7');
    await soltarNaLinha('cvt', arqs(['cvt boa.pdf', 'foto.png']));
    expect(nomesDe('cvt')).toEqual(['cvt boa.pdf']);
    expect(erroDa('cvt')).toBe('Aqui vai um arquivo .pdf. Este é .png.');
  });

  it('a recusa some quando a próxima soltura na linha dá certo e quando algo é solto em cima', async () => {
    await montar();
    abrir('7');
    await soltarNaLinha('cvt', arqs(['x.dwg']));
    expect(erroDa('cvt')).not.toBeNull();
    await soltarNaLinha('cvt', arqs(['cvt.pdf']));
    expect(erroDa('cvt')).toBeNull();
    await soltarNaLinha('art', arqs(['x.dwg']));
    expect(erroDa('art')).not.toBeNull();
    await soltarEmCima(arqs(['outro.dwg']));
    expect(erroDa('art')).toBeNull();
  });

  it('arquivo sem papel: o bloco "Falta dizer o que é" lista só ele, e escolhido o papel ele vai para a linha, com o foco', async () => {
    await montar();
    abrir('7');
    await soltarEmCima(arqs(['desenho final.dwg', 'ART contrato.pdf']));
    const q = passo('7');
    expect(q.textContent).toContain('Falta dizer o que é');
    expect(q.querySelectorAll('.sem-papel')).toHaveLength(1);
    expect(linha('art').textContent).toContain('ART contrato.pdf');
    const sel = q.querySelector<HTMLSelectElement>('.sem-papel select')!;
    expect(sel.getAttribute('data-foco')).toBe('papel:desenho final.dwg');
    sel.focus();
    sel.value = 'cad-dwg';
    sel.dispatchEvent(new Event('change', { bubbles: true }));
    expect(passo('7').querySelector('.sem-papel')).toBeNull();
    expect(passo('7').textContent).not.toContain('Falta dizer o que é');
    expect(linha('cad-dwg').textContent).toContain('desenho final.dwg');
    const novo = linha('cad-dwg').querySelector<HTMLSelectElement>('select')!;
    expect(novo.getAttribute('data-foco')).toBe('papel:desenho final.dwg');
    expect(document.activeElement).toBe(novo);
  });

  it('mesmo nome sem papel: com outros bytes recusa e o de antes fica; com os mesmos bytes passa', async () => {
    await montar();
    abrir('7');
    await soltarEmCima([{ nome: 'obra.pdf', bytes: new Uint8Array([1, 1]) }]);
    expect(kit.ler().soltos[0].papel).toBeNull();
    await soltarNaLinha('cvt', [{ nome: 'obra.pdf', bytes: new Uint8Array([2, 2]) }]);
    expect(erroDa('cvt')).toBe('Já existe um arquivo com este nome em "Falta dizer o que é". Mude o nome dele no computador e solte de novo.');
    expect(kit.ler().soltos.map((x) => [x.nome, x.papel, [...x.bytes]])).toEqual([['obra.pdf', null, [1, 1]]]);
    await soltarNaLinha('cvt', [{ nome: 'obra.pdf', bytes: new Uint8Array([1, 1]) }]);
    expect(erroDa('cvt')).toBeNull();
    expect(kit.ler().soltos.map((x) => [x.nome, x.papel])).toEqual([['obra.pdf', 'cvt']]);
  });

  it('dois soltos homônimos (só a caixa muda) com bytes diferentes: soltar na linha da ART com os bytes do primeiro recusa, e os dois ficam como estavam', async () => {
    await montar();
    abrir('7');
    // a tela já não deixa chegar aqui (a zona de cima recusa); um preenchimento guardado antes disso ainda pode trazer os dois
    kit.soltarArquivos([{ nome: 'ART.pdf', bytes: new Uint8Array([1]) }, { nome: 'art.pdf', bytes: new Uint8Array([2]) }]);
    expect(kit.ler().soltos.map((x) => [x.nome, x.papel, [...x.bytes]])).toEqual([['ART.pdf', 'art', [1]], ['art.pdf', 'art', [2]]]);
    await soltarNaLinha('art', [{ nome: 'art.pdf', bytes: new Uint8Array([1]) }]);
    expect(erroDa('art')).toBe(`Já existe um arquivo com este nome em ${OBRIGATORIOS_KIT.art.nome}. Mude o nome dele no computador e solte de novo.`);
    expect(kit.ler().soltos.map((x) => [x.nome, x.papel, [...x.bytes]])).toEqual([['ART.pdf', 'art', [1]], ['art.pdf', 'art', [2]]]);
  });

  it('linha que acrescenta: mesmo nome com outros bytes (também com outra caixa) é recusado; com os mesmos bytes passa', async () => {
    await montar();
    abrir('7');
    await soltarNaLinha('art', [{ nome: 'ART.pdf', bytes: new Uint8Array([1]) }]);
    await soltarNaLinha('art', [{ nome: 'ART.pdf', bytes: new Uint8Array([2]) }]);
    expect(erroDa('art')).toBe(`Já existe um arquivo com este nome em ${OBRIGATORIOS_KIT.art.nome}. Mude o nome dele no computador e solte de novo.`);
    expect([...kit.ler().soltos[0].bytes]).toEqual([1]);
    await soltarNaLinha('art', [{ nome: 'art.pdf', bytes: new Uint8Array([3]) }]);
    expect(erroDa('art')).not.toBeNull();
    expect(kit.ler().soltos.map((x) => [x.nome, [...x.bytes]])).toEqual([['ART.pdf', [1]]]);
    await soltarNaLinha('art', [{ nome: 'ART.pdf', bytes: new Uint8Array([1]) }]);
    expect(erroDa('art')).toBeNull();
    expect(kit.ler().soltos.map((x) => x.nome)).toEqual(['ART.pdf']);
  });

  it('dois homônimos no mesmo grupo: o segundo com outros bytes é recusado', async () => {
    await montar();
    abrir('7');
    await soltarNaLinha('art', [{ nome: 'ART.pdf', bytes: new Uint8Array([1]) }, { nome: 'art.pdf', bytes: new Uint8Array([2]) }]);
    expect(erroDa('art')).not.toBeNull();
    expect(kit.ler().soltos.map((x) => [x.nome, [...x.bytes]])).toEqual([['ART.pdf', [1]]]);
  });

  it('outra obra aberta durante a leitura anula a soltura', async () => {
    await montar();
    abrir('7');
    const ev = new Event('drop', { bubbles: true, cancelable: true });
    Object.defineProperty(ev, 'dataTransfer', { value: { files: [new File([new Uint8Array([1])], 'tarde.pdf')] } });
    linha('cvt').dispatchEvent(ev);
    // a obra fecha antes de a leitura terminar (síncrono): a geração muda e a soltura não vale
    base.fecharProjeto();
    await esperar();
    expect(kit.ler().soltos.map((x) => x.nome)).not.toContain('tarde.pdf');
  });

  it('regularidade acrescenta como a ART', async () => {
    await montar();
    abrir('7');
    await soltarEmCima(arqs(['regularidade a.pdf']));
    const sel = passo('7').querySelector<HTMLSelectElement>('.sem-papel select');
    if (sel) { sel.value = 'regularidade'; sel.dispatchEvent(new Event('change', { bubbles: true })); }
    expect(nomesDe('regularidade')).toEqual(['regularidade a.pdf']);
    await soltarNaLinha('regularidade', arqs(['regularidade b.pdf'], 2));
    expect(nomesDe('regularidade').sort()).toEqual(['regularidade a.pdf', 'regularidade b.pdf']);
    expect(linha('regularidade').textContent).not.toContain('Dois arquivos');
  });

  it('o botão "Escolher arquivo" da linha leva data-foco, para o redesenho devolver o foco', async () => {
    await montar();
    abrir('7');
    expect(botao(linha('cvt'), 'Escolher arquivo').getAttribute('data-foco')).toBe('escolher:cvt');
  });

  it('falta obrigatória só fica vermelha depois de conferir', async () => {
    await montar();
    postesCertos();
    kit.mudarDados((d) => { d.regional = 'LESTE'; });
    abrir('7');
    await soltarEmCima(arqs(['ART contrato.pdf']));
    expect(linha('cvt').querySelector('.pilula')!.classList.contains('verm')).toBe(false);
    botao(passo('7'), 'Conferir e montar o kit').click();
    await ate(() => kit.ler().conferencia !== null && !kit.ler().ocupado);
    await esperar();
    expect(linha('cvt').querySelector('.pilula')!.textContent).toBe('falta');
    expect(linha('cvt').querySelector('.pilula')!.classList.contains('verm')).toBe(true);
  });

  describe('com a conferência feita', () => {
    const memorial = pdfDeTexto([['Memorial descritivo inventado da OS 0000000001']]);
    const falso = new Uint8Array([1, 2, 3]);
    async function kitCompleto() {
      await montar();
      postesCertos();
      kit.mudarDados((d) => { d.regional = 'LESTE'; });
      abrir('7');
      await soltarEmCima([
        // o .docx do site ainda tem as marcas [PREENCHER]: é o texto dele que dá o vermelho do memorial
        { nome: 'memorial descritivo.pdf', bytes: memorial }, { nome: 'memorial.docx', bytes: kit.baixarMemorial().bytes }, { nome: 'ART contrato.pdf', bytes: falso }, { nome: 'cvt.pdf', bytes: falso },
        { nome: 'projeto.dwg', bytes: falso }, { nome: 'CAD obra.pdf', bytes: falso },
        { nome: 'planta georref.dwg', bytes: falso }, { nome: 'planta georref.pdf', bytes: falso },
        { nome: 'SOB 0000000001_Planilha Inventada_REV 09.xlsm', bytes: planilhaInventada({ linhaCabecalho: 4 }) },
        { nome: 'SOB 0000000001_Planilha Inventada_REV 09.pdf', bytes: falso },
      ]);
      botao(passo('7'), 'Conferir e montar o kit').click();
      await ate(() => kit.ler().conferencia !== null && !kit.ler().ocupado);
      await esperar();
    }

    it('com vermelho do memorial: pílula Pare na linha, o item aberto e Baixar o kit desabilitado', async () => {
      await kitCompleto();
      const itens = kit.ler().conferencia!;
      expect(itens.some((i) => i.nivel === 'vermelho')).toBe(true);
      const pilula = linha('memorial-pdf').querySelector<HTMLButtonElement>('button.pilula')!;
      expect(pilula.textContent).toBe('Pare');
      expect(pilula.classList.contains('verm')).toBe(true);
      expect(pilula.getAttribute('aria-label')).toContain(OBRIGATORIOS_KIT['memorial-pdf'].nome);
      // o item vermelho do memorial fica à vista, fora do recolhido, com data-papel e tabindex
      const item = passo('7').querySelector<HTMLElement>('.item.vermelho[data-papel="memorial-pdf"]')!;
      expect(item).not.toBeNull();
      expect(item.closest('details.certos')).toBeNull();
      expect(item.getAttribute('tabindex')).toBe('-1');
      pilula.click();
      expect(document.activeElement).toBe(item);
      expect(botao(passo('7'), 'Baixar o kit').disabled).toBe(true);
      // a ART não é conferida: "no kit", neutro, com a dica no title e para o leitor de tela
      const noKit = linha('art').querySelector<HTMLElement>('.pilula')!;
      expect(noKit.textContent).toBe('no kit');
      const dica = 'O arquivo está no kit. O site não confere o conteúdo deste documento.';
      expect(noKit.getAttribute('title')).toBe(dica);
      expect(linha('art').querySelector('.dica')!.textContent).toBe(dica);
    });

    it('com amarelo do documento: pílula Confira (botão) leva ao primeiro item', async () => {
      await kitCompleto();
      const pilula = linha('planta-pdf').querySelector<HTMLButtonElement>('button.pilula')!;
      expect(pilula.textContent).toBe('Confira');
      expect(pilula.classList.contains('am')).toBe(true);
      pilula.click();
      expect(document.activeElement).toBe(passo('7').querySelector('.item.amarelo[data-papel="planta-pdf"]'));
    });

    it('a pílula põe o foco no item sem rolar sozinha e depois alinha o item no topo', async () => {
      await kitCompleto();
      const item = passo('7').querySelector<HTMLElement>('.item[data-papel="planta-pdf"]')!;
      const foco = vi.spyOn(item, 'focus');
      const rolar = vi.fn();
      item.scrollIntoView = rolar;
      linha('planta-pdf').querySelector<HTMLButtonElement>('button.pilula')!.click();
      expect(foco).toHaveBeenCalledWith({ preventScroll: true });
      expect(document.activeElement).toBe(item);
      expect(rolar).toHaveBeenCalledWith({ block: 'start' });
    });

    it('verdes recolhidos; abrir "N itens certos" sobrevive ao redesenho', async () => {
      await kitCompleto();
      const verdes = kit.ler().conferencia!.filter((i) => i.nivel === 'verde').length;
      expect(verdes).toBeGreaterThan(0);
      const certos = () => passo('7').querySelector<HTMLDetailsElement>('details.certos[data-certos="montar"]')!;
      expect(certos().hasAttribute('open')).toBe(false);
      expect(certos().querySelector('summary')!.textContent).toBe(verdes === 1 ? '1 item certo' : `${verdes} itens certos`);
      expect(certos().querySelectorAll('.item.verde')).toHaveLength(verdes);
      // vermelhos e amarelos nunca ficam dentro do recolhido
      expect(certos().querySelector('.item.vermelho, .item.amarelo')).toBeNull();
      certos().open = true;
      certos().dispatchEvent(new Event('toggle'));
      painelKit.desenhar();
      expect(certos().hasAttribute('open')).toBe(true);
      certos().open = false;
      certos().dispatchEvent(new Event('toggle'));
      painelKit.desenhar();
      expect(certos().hasAttribute('open')).toBe(false);
    });
  });
});

describe('painel da Parte 2: caso salvo no topo', () => {
  it('"Salvar o caso" entrega o .kitambiental; abrir com outro projeto mostra só o amarelo', async () => {
    await montar();
    botao(topo, 'Salvar o caso').click();
    await ate(() => salvos.length > 0);
    expect(salvos.map((s) => s.nome)).toEqual([`${OS}.kitambiental`]);
    const salvo = salvos[0].conteudo as string;
    await montar(obra([[0, 'POINT'], [8, 'NOTA'], [10, 500500], [20, 9500500]]));
    escolherArquivos(topo.querySelector<HTMLInputElement>('input[type="file"]')!, [{ nome: `${OS}.kitambiental`, bytes: bytesDe(salvo) }]);
    await ate(() => (topo.textContent ?? '').includes('CASO_OUTRO_PROJETO'));
    expect(topo.textContent).toContain('CASO_OUTRO_PROJETO');
    expect(topo.querySelector('.aviso.amarelo input[type="checkbox"]')).toBeNull();
  });
});

describe('cores da rede na tela (iguais às figuras)', () => {
  const css = readFileSync(resolve(process.cwd(), 'src/tela/estilo.css'), 'utf8');
  const regra = (seletor: string): string => {
    const i = css.indexOf(`${seletor} {`);
    return i < 0 ? '' : css.slice(i, css.indexOf('}', i));
  };

  it('MT vermelha, BT verde e conjugada azul', () => {
    expect(css).toMatch(/--mt: #d23b2f;/);
    expect(css).toMatch(/--bt: #3f8f2a;/);
    expect(css).toMatch(/--conj: #2a7fbf;/);
  });

  it('cada legenda sai com a cor da rede: MT, BT e conjugada no passo 3 e no mapa (cor calculada pela cascata)', async () => {
    // o estilo de verdade na página e a legenda do mapa do index.html; o happy-dom resolve a cascata e o var()
    const estilo = document.createElement('style');
    estilo.textContent = css;
    document.head.replaceChildren(estilo);
    const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
    const camadas = html.slice(html.indexOf('<div class="camadas"'), html.indexOf('</div>', html.indexOf('<div class="camadas"')) + 6);
    const mapa = document.createElement('div');
    mapa.innerHTML = camadas;
    document.body.append(mapa);
    await montar(); // o passo 3 abre com a legenda das cores
    const cor = (onde: ParentNode, classe: string) => {
      const i = onde.querySelector<HTMLElement>(`i.${classe}`);
      expect(i, classe).not.toBeNull();
      return getComputedStyle(i!).borderTopColor.toLowerCase();
    };
    const esperado = { 'c-mt': '#d23b2f', 'c-bt': '#3f8f2a', 'c-conj': '#2a7fbf' };
    for (const [onde, el] of [['passo 3', passo('3').querySelector('.legenda')!], ['mapa', mapa.querySelector('.camadas')!]] as const) {
      for (const [classe, hex] of Object.entries(esperado)) expect(cor(el, classe), `${onde} ${classe}`).toBe(hex);
    }
    // a prova não é falso verde: uma cor cinza na regra da legenda faz a cor mudar
    estilo.textContent = `${css}\n.legenda i { border-top-color: #aab3bd; }\n.camadas .l i { border-color: #aab3bd; }`;
    expect(cor(passo('3').querySelector('.legenda')!, 'c-bt')).not.toBe('#3f8f2a');
    expect(cor(mapa.querySelector('.camadas')!, 'c-bt')).not.toBe('#3f8f2a');
    document.head.replaceChildren();
  });

  it('o texto da pílula de BT é preto sobre o verde (5,17:1)', () => {
    expect(regra('.tipo.bt')).toMatch(/color: #000;/);
  });
});

describe('painel da Parte 2: correções da rodada 1', () => {
  const PNG_2X2 = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 0x49, 0x48, 0x44, 0x52, 0, 0, 0, 2, 0, 0, 0, 2, 8, 2, 0, 0, 0]);
  const conferi = () => passo('6a').querySelector<HTMLInputElement>('input[type="checkbox"][data-foco="conferi-figuras"]')!;
  const marcarConferi = () => { conferi().checked = true; conferi().dispatchEvent(new Event('change', { bubbles: true })); };
  const soltarNo6a = async (nome: string, bytes: Uint8Array) => {
    escolherArquivos(abrir('6a').querySelector<HTMLInputElement>('input[type="file"]')!, [{ nome, bytes }]);
    await esperar();
  };

  it('o passo 6 baixa o memorial sem as imagens do 6a; só o 6a, com "Conferi", põe as imagens', async () => {
    await montar();
    await soltarNo6a('Figura 2.jpg', PNG);
    botao(abrir('6'), 'Baixar o memorial em Word').click();
    const marca = '[PREENCHER: solte a imagem da Figura 2 no site]';
    expect(textoDoDocx(salvos[0].conteudo as Uint8Array)).toContain(marca);
    expect(passo('6').textContent).toContain('Ainda sem as imagens: elas entram na aba Figuras.');
    marcarConferi();
    botao(passo('6a'), 'Baixar o memorial com as figuras').click();
    expect(textoDoDocx(salvos[1].conteudo as Uint8Array)).not.toContain(marca);
  });

  it('soltar de novo a MESMA imagem (mesmo nome, outros bytes) desmarca o "Conferi"', async () => {
    await montar();
    await soltarNo6a('Figura 2.jpg', PNG);
    marcarConferi();
    expect(conferi().checked).toBe(true);
    await soltarNo6a('Figura 2.jpg', PNG_2X2);
    expect(conferi().checked).toBe(false);
    expect(botao(passo('6a'), 'Baixar o memorial com as figuras').disabled).toBe(true);
  });

  it('mudar os dados depois de baixar a planilha: os avisos dela saem e a tela pede para baixar de novo', async () => {
    await montar();
    await kit.carregarPlanilha(planilhaInventada({ linhaCabecalho: 4 }), 'Planilha Inventada_REV 09_20.03.2026.xlsm');
    botao(abrir('6'), 'Baixar a Planilha Padrão preenchida').click();
    const codigos = () => [...passo('6').querySelectorAll('.aviso .cod')].map((c) => c.textContent).filter((c) => c!.startsWith('PLANILHA_'));
    expect(codigos().length).toBeGreaterThan(0);
    // o CEP digitado no 5b (pela tela, como a pessoa faz)
    const cep = abrir('5b').querySelector<HTMLInputElement>('input[data-foco="interessado.cep"]')!;
    cep.value = '60000-000';
    cep.dispatchEvent(new Event('input', { bubbles: true }));
    expect(codigos()).toEqual([]);
    expect(passo('6').querySelector('.baixa .selos')!.textContent).not.toMatch(/para escolher/);
    expect(passo('6').textContent).toContain('baixe a planilha de novo');
  });

  it('outro caso aberto: os avisos da planilha e a conferência do passo 8 saem da tela', async () => {
    await montar();
    await kit.carregarPlanilha(planilhaInventada({ linhaCabecalho: 4 }), 'Planilha Inventada_REV 09_20.03.2026.xlsm');
    botao(abrir('6'), 'Baixar a Planilha Padrão preenchida').click();
    escolherArquivos(abrir('8').querySelector<HTMLInputElement>('input[type="file"]')!, [{ nome: 'kit.zip', bytes: montarZip([{ caminho: 'a.txt', bytes: bytesDe('x') }]) }]);
    await ate(() => passo('8').querySelectorAll('.item').length > 0);
    const salvo = await kit.salvarCaso();
    await kit.abrirCaso(salvo.texto);
    expect([...abrir('6').querySelectorAll('.aviso .cod')].some((c) => c.textContent!.startsWith('PLANILHA_'))).toBe(false);
    expect(abrir('8').querySelectorAll('.item')).toHaveLength(0);
  });

  it('outro projeto aberto: avisos da planilha, conferência do passo 8, seções abertas e recusas da lista de entrega saem da tela', async () => {
    await montar();
    await kit.carregarPlanilha(planilhaInventada({ linhaCabecalho: 4 }), 'Planilha Inventada_REV 09_20.03.2026.xlsm');
    botao(abrir('6'), 'Baixar a Planilha Padrão preenchida').click();
    // passo 8 com um zip qualquer
    escolherArquivos(abrir('8').querySelector<HTMLInputElement>('input[type="file"]')!, [{ nome: 'kit.zip', bytes: montarZip([{ caminho: 'a.txt', bytes: bytesDe('x') }]) }]);
    await ate(() => passo('8').querySelectorAll('.item').length > 0);
    // passo 7: um arquivo sem papel escolhido à mão vai para a linha dele; uma recusa na linha da ART fica na tela
    escolherArquivos(abrir('7').querySelector<HTMLInputElement>('input[type="file"]')!, [
      { nome: 'desenho final.dwg', bytes: new Uint8Array([1]) }, { nome: 'ART contrato.pdf', bytes: new Uint8Array([1]) },
    ]);
    await esperar();
    const sel = passo('7').querySelector<HTMLSelectElement>('.sem-papel select')!;
    sel.value = 'cad-dwg';
    sel.dispatchEvent(new Event('change', { bubbles: true }));
    const dwgNaArt = new Event('drop', { bubbles: true, cancelable: true });
    Object.defineProperty(dwgNaArt, 'dataTransfer', { value: { files: [new File([new Uint8Array([2])], 'errado.dwg')] } });
    passo('7').querySelector('.entrega[data-papel="art"]')!.dispatchEvent(dwgNaArt);
    await esperar();
    expect(passo('7').querySelector('.entrega[data-papel="art"] p.erro')).not.toBeNull();
    expect(passo('7').querySelector('.entrega[data-papel="cad-dwg"] .orig')!.textContent).toBe('desenho final.dwg');
    expect(kit.ler().soltos.some((x) => x.nome === 'desenho final.dwg')).toBe(true);

    await base.carregarProjeto(obra([[0, 'POINT'], [8, 'NOTA'], [10, 500500], [20, 9500500]]), 'outra.dxf', OS);
    expect([...abrir('6').querySelectorAll('.aviso .cod')].some((c) => c.textContent!.startsWith('PLANILHA_'))).toBe(false);
    expect(abrir('8').querySelectorAll('.item')).toHaveLength(0);
    expect(passo('8').querySelector('summary small')!.textContent).toBe('kit feito fora do site, antes de mandar ao órgão');
    const p7 = abrir('7');
    expect(p7.querySelector('.entrega p.erro')).toBeNull();
    // mesma OS: os arquivos soltos continuam na linha do CAD (com outra OS o estado os apaga); a recusa da ART, que era da tela, saiu
    expect(p7.querySelector('.entrega[data-papel="cad-dwg"] .orig')!.textContent).toBe('desenho final.dwg');
  });
});

describe('painel da Parte 2: 5b Orçamento do GOM', { timeout: 30000 }, () => {
  const gomFicticio = () => new Uint8Array(readFileSync(resolve(__dirname, 'dados/gom-ficticio.xls')));
  const secaoGom = () => abrir('5b').querySelector<HTMLElement>('details.secao[data-secao="gom"]')!;
  const entradaGom = () => secaoGom().querySelector<HTMLInputElement>('input[type="file"]')!;
  const soltarGom = async (bytes: Uint8Array = gomFicticio(), nome = 'gom.xls') => {
    escolherArquivos(entradaGom(), [{ nome, bytes }]);
    await esperar();
  };
  const notasGom = () => [...abrir('5b').querySelectorAll('.nota')].filter((n) => n.textContent!.includes('veio do GOM'));
  const notaDe = (chave: string) => abrir('5b').querySelector(`#${CSS.escape(chave)}`)!.closest('.cx')!.querySelector('.nota');

  it('a seção Orçamento do GOM é a primeira do 5b e, sem relatório, pede o .xls sem travar nada', async () => {
    await montar();
    const secoes = [...abrir('5b').querySelectorAll('details.secao')];
    expect(secoes[0].getAttribute('data-secao')).toBe('gom');
    expect(secoes[0].querySelector('summary')!.textContent).toContain('Orçamento do GOM');
    expect(secoes[0].querySelector('.pilula')!.textContent).toBe('sem relatório');
    expect(secoes[0].querySelector('.pilula')!.classList.contains('am')).toBe(true);
    expect(entradaGom().getAttribute('aria-label')).toBeTruthy();
    expect(secoes[0].textContent).toContain('Solte o Relatório de Gestão da Obra');
    // a seção de baixo continua sendo a que abre sozinha
    expect(secoes[1].hasAttribute('open')).toBe(true);
    expect(notasGom()).toHaveLength(0);
  });

  it('soltar o fictício mostra o resumo com a OS e as notas "veio do GOM"', async () => {
    await montar();
    await soltarGom();
    const s = secaoGom();
    expect(s.textContent).toContain('gom.xls');
    expect(s.querySelector('summary small')!.textContent).toMatch(/^OS 0000000001 · \d+ estruturas? e \d+ materiais? a implantar · \d+ a retirar$/);
    expect(s.querySelector('.pilula')!.classList.contains('ok')).toBe(true);
    expect(botao(s, 'trocar o relatório do GOM')).toBeTruthy();
    expect(botao(s, 'tirar o relatório do GOM')).toBeTruthy();
    expect(notaDe('rede.caboMT')!.textContent).toContain('veio do GOM');
    expect(abrir('5b').querySelector('[aria-labelledby="rot-postes"]')!.closest('.cx')!.textContent).toContain('veio do GOM');
    expect(notaDe('retirada.postes')!.textContent).toContain('veio do GOM');
    expect(abrir('5b').querySelector('details[data-secao="retirada"]')!.textContent).toContain('Os metros de rede a retirar não vêm no relatório do GOM: digite.');
  });

  it('editar o cabo tira a nota só dele', async () => {
    await montar();
    await soltarGom();
    const cabo = abrir('5b').querySelector<HTMLInputElement>('input[data-foco="rede.caboMT"]')!;
    cabo.value = 'outro cabo';
    cabo.dispatchEvent(new Event('input', { bubbles: true }));
    expect(notaDe('rede.caboMT')).toBeNull();
    expect(notaDe('retirada.postes')!.textContent).toContain('veio do GOM');
    expect(abrir('5b').querySelector('[aria-labelledby="rot-postes"]')!.closest('.cx')!.textContent).toContain('veio do GOM');
  });

  it('sem cabo nem poste no relatório, não há nota "veio do GOM" ao lado de campo vazio', async () => {
    await montar();
    await soltarGom();
    kit.mudarDados((d) => { d.gom!.materiais = []; d.rede.caboMT = ''; d.rede.caboBT = ''; d.rede.postes = []; d.retirada.postes = 0; });
    expect(notaDe('rede.caboMT')?.textContent ?? '').not.toContain('veio do GOM');
    expect(abrir('5b').querySelector('[aria-labelledby="rot-postes"]')!.closest('.cx')!.textContent).not.toContain('veio do GOM');
    expect(notaDe('retirada.postes')!.textContent).toContain('veio do GOM');
  });

  it('trocar o relatório abre o seletor; tirar o relatório volta para a área de soltar', async () => {
    await montar();
    await soltarGom();
    const entrada = secaoGom().querySelector<HTMLInputElement>('input[type="file"]')!;
    let aberto = 0;
    entrada.click = () => { aberto++; };
    botao(secaoGom(), 'trocar o relatório do GOM').click();
    expect(aberto).toBe(1);
    botao(secaoGom(), 'tirar o relatório do GOM').click();
    expect(kit.ler().dados.gom).toBeNull();
    expect(secaoGom().querySelector('.pilula')!.textContent).toBe('sem relatório');
    expect(secaoGom().querySelector('label.soltar')).toBeTruthy();
    expect(notasGom()).toHaveLength(0);
  });

  it('arquivo que não é o relatório mostra o erro com role="alert"', async () => {
    await montar();
    await soltarGom(new TextEncoder().encode('<html><body>nada</body></html>'), 'x.xls');
    const erro = secaoGom().querySelector('.erro')!;
    expect(erro.getAttribute('role')).toBe('alert');
    expect(erro.textContent).toBeTruthy();
    expect(kit.ler().dados.gom).toBeNull();
  });

  it('relatório de outra OS mostra GOM_OUTRA_OS dentro da seção, em vermelho', async () => {
    await montar();
    await base.carregarProjeto(obra(), 'obra.dxf', '0000000002');
    await soltarGom();
    const s = secaoGom();
    expect([...s.querySelectorAll('.aviso .cod')].map((c) => c.textContent)).toContain('GOM_OUTRA_OS');
    expect(s.querySelector('.aviso.vermelho')!.getAttribute('role')).toBe('alert');
    expect(s.querySelector('.aviso h2')!.textContent).not.toBe('Pare e confira');
    expect(s.querySelector('.aviso')!.textContent).toContain('Por que importa');
    expect(s.querySelector('.pilula')!.classList.contains('verm')).toBe(true);
    // e não aparece solto no alto do 5b
    expect([...abrir('5b').querySelectorAll('.aviso .cod')].filter((c) => c.textContent === 'GOM_OUTRA_OS')).toHaveLength(1);
  });

  it('6: a ajuda do memorial diz de onde vem a tabela de materiais', async () => {
    await montar();
    expect(abrir('6').textContent).toContain('A tabela de materiais sai em amarelo');
    await soltarGom();
    expect(abrir('6').textContent).toContain('A tabela de materiais já vem do orçamento do GOM.');
    expect(abrir('6').textContent).not.toContain('sai em amarelo');
  });
});

describe('painel da Parte 2: filtro por fase (mostrar)', () => {
  const ids = () => [...raiz.querySelectorAll('details.passo')].map((d) => d.getAttribute('data-passo'));

  it('com mostrar, só os passos escolhidos existem no DOM', async () => {
    await montar(obra(), undefined, (id) => ['2', '3', '4'].includes(id));
    expect(ids()).toEqual(['2', '3', '4']);
  });

  it('o foco num vão do passo 3 sobrevive ao redesenho com o filtro', async () => {
    await montar(obra(), undefined, (id) => ['2', '3', '4'].includes(id));
    const v = raiz.querySelector<HTMLButtonElement>('button[data-vao]')!;
    v.focus();
    v.click();
    const depois = raiz.querySelector<HTMLButtonElement>('button[data-vao]')!;
    expect(document.activeElement).toBe(depois);
    expect(ids()).toEqual(['2', '3', '4']);
  });

  it('situacao() devolve os 12 passos, com o 6 travado sem caso', async () => {
    await montar(null);
    const s = painelKit.situacao();
    expect(s.map((p) => p.id)).toEqual(['1', '2', '3', '4', '5', '5a', '5b', '6', '6a', '6b', '7', '8']);
    expect(s.find((p) => p.id === '6')!.travado).toBe(true);
    expect(s.find((p) => p.id === '8')!.travado).toBe(false);
    expect(s.find((p) => p.id === '1')!.feito).toBe(true);
    expect(s.find((p) => p.id === '3')!.legenda).toBe('depois do projeto');
  });

  it('situacao() vê todos os passos mesmo com o filtro', async () => {
    await montar(obra(), undefined, (id) => id === '3');
    expect(painelKit.situacao()).toHaveLength(12);
  });

  it('abrir("5b") com caso abre o 5b; travado não abre', async () => {
    await montar();
    painelKit.abrir('5b');
    expect(passo('5b').hasAttribute('open')).toBe(true);
  });

  it('abrir de passo travado não faz nada', async () => {
    await montar(null);
    painelKit.abrir('6');
    expect(passo('6').hasAttribute('open')).toBe(false);
  });
});

describe('painel da Parte 5: aba Conferir um zip no visual novo', () => {
  const ZIP = montarZip([{ caminho: 'a.txt', bytes: bytesDe('x') }]);
  const item = (nivel: 'vermelho' | 'amarelo' | 'verde', titulo: string) => ({ nivel, codigo: 'TESTE', titulo, porque: 'porque inventado', comoCorrigir: 'como inventado', arquivos: [] as string[] });
  const aba = (id: string) => raiz.querySelector<HTMLButtonElement>(`#aba-${id}`)!;
  const aberto = () => raiz.querySelector<HTMLElement>('[role="tabpanel"]')!;
  const irPara = (id: string) => aba(id).dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  const conferirCom = async (itens: ReturnType<typeof item>[]) => {
    await montar(obra(), undefined, (id) => id === '7' || id === '8', () => true);
    kit.conferirZip = async () => itens;
    irPara('8');
    escolherArquivos(aberto().querySelector<HTMLInputElement>('input[type="file"]')!, [{ nome: 'kit.zip', bytes: ZIP }]);
    await ate(() => aberto().querySelector('.resumo-topo') !== null);
  };
  const titulosDosBlocos = () => [...aberto().querySelectorAll('.bloco .bloco-cab h2')].map((e) => e.textContent);

  it('sem zip: só o bloco "Zip do kit", com a zona e o DXF; nada de "Resultado"', async () => {
    await montar(obra(), undefined, (id) => id === '7' || id === '8', () => true);
    irPara('8');
    expect(titulosDosBlocos()).toEqual(['Zip do kit']);
    expect(aberto().querySelector('label.soltar')).not.toBeNull();
    expect(aberto().textContent).toContain('DXF do projeto (opcional)');
    expect(aberto().querySelector('.resumo-topo')).toBeNull();
  });

  it('com obra aberta avisa que o zip é comparado com ela; sem obra não avisa', async () => {
    await montar(obra(), undefined, (id) => id === '7' || id === '8', () => true);
    irPara('8');
    const aviso = () => aberto().querySelector('.bloco-zip [data-aviso="outra-obra"]')?.textContent ?? null;
    expect(aviso()).toBe(`A obra ${OS} está aberta e o zip é comparado com ela. Se o zip for de outra obra, podem sair vermelhos falsos: abra a obra dele antes de conferir.`);
    base.fecharProjeto();
    await esperar();
    expect(aviso()).toBeNull();
  });

  it('conferir: vermelhos e amarelos abertos, verdes recolhidos', async () => {
    await conferirCom([item('verde', 'Verde um'), item('vermelho', 'Vermelho um'), item('amarelo', 'Amarelo um'), item('verde', 'Verde dois')]);
    expect(titulosDosBlocos()).toEqual(['Zip do kit', 'Resultado']);
    expect([...aberto().querySelectorAll('.resumo-topo .pilula')].map((p) => p.textContent)).toEqual(['1 vermelho', '1 amarelo para conferir', '2 verdes']);
    const certos = aberto().querySelector<HTMLDetailsElement>('details.certos[data-certos="conferir"]')!;
    expect(certos.hasAttribute('open')).toBe(false);
    expect(certos.querySelector('summary')!.textContent).toBe('2 itens certos');
    expect(certos.querySelectorAll('.item.verde')).toHaveLength(2);
    expect(certos.querySelector('.item.vermelho, .item.amarelo')).toBeNull();
    const fora = [...aberto().querySelectorAll('.item.vermelho, .item.amarelo')];
    expect(fora).toHaveLength(2);
    for (const e of fora) expect(e.closest('details.certos')).toBeNull();
    // a linha do arquivo lido não repete as contagens, que estão no Resultado
    expect(aberto().querySelector('.arquivo .nome')!.textContent).toBe('kit.zip');
    expect(aberto().querySelector('.arquivo .det')!.textContent).not.toMatch(/vermelho|amarelo|verde/);
  });

  it('zip sem vermelho nem amarelo: os verdes continuam recolhidos e o resumo diz "0 vermelhos"', async () => {
    await conferirCom([item('verde', 'Verde um'), item('verde', 'Verde dois'), item('verde', 'Verde três')]);
    expect([...aberto().querySelectorAll('.resumo-topo .pilula')].map((p) => p.textContent)).toEqual(['0 vermelhos', '0 amarelos para conferir', '3 verdes']);
    expect(aberto().querySelector<HTMLDetailsElement>('details.certos[data-certos="conferir"]')!.hasAttribute('open')).toBe(false);
    expect(aberto().querySelectorAll('.item.vermelho, .item.amarelo')).toHaveLength(0);
  });

  it('"N itens certos" aberto em Conferir não abre o de Montar (chaves separadas)', async () => {
    await conferirCom([item('vermelho', 'Vermelho um'), item('verde', 'Verde um')]);
    const lerReal = kit.ler;
    kit.ler = () => ({ ...lerReal(), conferencia: [item('vermelho', 'Vermelho dois'), item('verde', 'Verde dois')] });
    const certos = () => aberto().querySelector<HTMLDetailsElement>('details.certos')!;
    certos().open = true;
    certos().dispatchEvent(new Event('toggle'));
    painelKit.desenhar();
    expect(certos().getAttribute('data-certos')).toBe('conferir');
    expect(certos().hasAttribute('open')).toBe(true);
    irPara('7');
    expect(certos().getAttribute('data-certos')).toBe('montar');
    expect(certos().hasAttribute('open')).toBe(false);
    irPara('8');
    expect(certos().getAttribute('data-certos')).toBe('conferir');
    expect(certos().hasAttribute('open')).toBe(true);
  });

  it('zip novo atualiza o resultado, e o mesmo zip com o DXF acrescentado também', async () => {
    await conferirCom([item('vermelho', 'Vermelho um')]);
    let chamadas = 0;
    kit.conferirZip = async (_b, dxfBytes) => { chamadas++; return dxfBytes ? [item('verde', 'Verde com DXF')] : [item('amarelo', 'Amarelo novo')]; };
    escolherArquivos(aberto().querySelector<HTMLInputElement>('.arquivo input[type="file"]')!, [{ nome: 'outro.zip', bytes: ZIP }]);
    await ate(() => aberto().querySelector('.arquivo .nome')!.textContent === 'outro.zip' && !!aberto().querySelector('.item.amarelo'));
    expect([...aberto().querySelectorAll('.resumo-topo .pilula')].map((p) => p.textContent)).toEqual(['0 vermelhos', '1 amarelo para conferir', '0 verdes']);
    const dxfEntrada = [...aberto().querySelectorAll<HTMLInputElement>('input[type="file"]')].find((i) => i.getAttribute('accept') === '.dxf')!;
    escolherArquivos(dxfEntrada, [{ nome: 'obra.dxf', bytes: obra() }]);
    await ate(() => !!aberto().querySelector('details.certos'));
    expect(chamadas).toBe(2);
    expect([...aberto().querySelectorAll('.resumo-topo .pilula')].map((p) => p.textContent)).toEqual(['0 vermelhos', '0 amarelos para conferir', '1 verde']);
  });

  it('sem caso aberto: o aviso de hoje continua', async () => {
    await montar(null, undefined, (id) => id === '8', () => true);
    expect(aberto().textContent).toContain('Sem caso aberto');
  });

  it('o nome dos arquivos e os alvos têm regra própria no CSS', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/tela/estilo.css'), 'utf8');
    expect(css).toMatch(/\.painel-abas \.bloco-zip \.arquivo[^{]*\{[^}]*overflow-wrap: anywhere/);
    expect(css).toMatch(/\.bloco-resultado \.ajuda[^{]*\{[^}]*font-size: 15px/);
    expect(css).not.toMatch(/\.item \.titulo/);
  });

  describe('aviso "só tem a parte espacial", com o conferir de verdade', () => {
    const AVISO = 'Este zip só tem a parte espacial';
    const soEspacial = async () => {
      await montar(obra(), undefined, (id) => id === '7' || id === '8', () => true);
      irPara('8');
      return kit.baixarPacote().bytes;
    };
    const conferirBytes = async (bytes: Uint8Array) => {
      escolherArquivos(aberto().querySelector<HTMLInputElement>('input[type="file"]')!, [{ nome: 'kit.zip', bytes }]);
      await ate(() => aberto().querySelector('.resumo-topo') !== null);
    };
    const comExtra = (pacote: Uint8Array, extra: { caminho: string; bytes: Uint8Array }) =>
      montarZip([...abrirZip(pacote), extra]);

    it('só KML e SHP: a frase aparece em "Resultado"', async () => {
      await conferirBytes(await soEspacial());
      const resultado = aberto().querySelector('.bloco-resultado')!;
      expect(resultado.textContent).toContain(AVISO);
    });

    it('com um PDF de ART: não aparece', async () => {
      const pacote = await soEspacial();
      await conferirBytes(comExtra(pacote, { caminho: `${OS} ART.pdf`, bytes: new Uint8Array([1]) }));
      expect(aberto().textContent).not.toContain(AVISO);
    });

    it('com o memorial em Word legível e sem PDF: não aparece', async () => {
      const pacote = await soEspacial();
      await conferirBytes(comExtra(pacote, { caminho: `MEMORIAL/${OS} MEMORIAL DESCRITIVO.docx`, bytes: kit.baixarMemorial().bytes }));
      expect(aberto().textContent).not.toContain(AVISO);
    });
  });

  it('"Resultado" só com "Conferindo o zip..." (sem itens)', async () => {
    await montar(obra(), undefined, (id) => id === '7' || id === '8', () => true);
    irPara('8');
    kit.conferirZip = () => new Promise(() => {});
    escolherArquivos(aberto().querySelector<HTMLInputElement>('input[type="file"]')!, [{ nome: 'kit.zip', bytes: ZIP }]);
    await esperar();
    const lerReal = kit.ler;
    kit.ler = () => ({ ...lerReal(), ocupado: true });
    painelKit.desenhar();
    expect(titulosDosBlocos()).toEqual(['Zip do kit', 'Resultado']);
    expect(aberto().querySelector('.bloco-resultado')!.textContent).toContain('Conferindo o zip...');
    expect(aberto().querySelector('.resumo-topo')).toBeNull();
  });

  it('"Resultado" só com erro (a conferência rejeita)', async () => {
    await montar(obra(), undefined, (id) => id === '7' || id === '8', () => true);
    irPara('8');
    kit.conferirZip = async () => { throw new Error('zip quebrado inventado'); };
    escolherArquivos(aberto().querySelector<HTMLInputElement>('input[type="file"]')!, [{ nome: 'kit.zip', bytes: ZIP }]);
    await ate(() => aberto().querySelector('.bloco-resultado') !== null);
    expect(titulosDosBlocos()).toEqual(['Zip do kit', 'Resultado']);
    expect(aberto().querySelector('.bloco-resultado p.erro')!.textContent).toContain('zip quebrado inventado');
    expect(aberto().querySelector('.resumo-topo')).toBeNull();
  });
});

describe('painel da Parte 2: 7 a conferência caduca (revisão final)', { timeout: 30000 }, () => {
  const memorial = pdfDeTexto([['Memorial descritivo inventado da OS 0000000001']]);
  const falso = new Uint8Array([1, 2, 3]);
  const linha = (papel: string) => passo('7').querySelector<HTMLElement>(`.entrega[data-papel="${papel}"]`)!;
  const baixar = () => botao(passo('7'), 'Baixar o kit');
  // o lerPdf espera a porta quando ela está fechada: segura o await do montarKit
  let aberta = true; let abrirPorta: () => void = () => {}; let espera: Promise<void> = Promise.resolve();
  let chegou: () => void = () => {}; let chegada: Promise<void> = Promise.resolve();
  const fechar = () => { aberta = false; espera = new Promise((r) => { abrirPorta = r; }); chegada = new Promise((r) => { chegou = r; }); };
  const soltar = () => { aberta = true; abrirPorta(); };
  const ARQ = (comArt: boolean) => [
    { nome: 'memorial descritivo.pdf', bytes: memorial }, ...(comArt ? [{ nome: 'ART contrato.pdf', bytes: falso }] : []), { nome: 'cvt.pdf', bytes: falso },
    { nome: 'projeto.dwg', bytes: falso }, { nome: 'CAD obra.pdf', bytes: falso },
    { nome: 'planta georref.dwg', bytes: falso }, { nome: 'planta georref.pdf', bytes: falso },
    { nome: 'SOB 0000000001_Planilha Inventada_REV 09.xlsm', bytes: planilhaInventada({ linhaCabecalho: 4 }) },
    { nome: 'SOB 0000000001_Planilha Inventada_REV 09.pdf', bytes: falso },
  ];
  async function preparar(comArt = true) {
    aberta = true;
    base = criarEstado({ lerAreas: async () => BASE });
    await base.carregarKmz(bytesDe('x'), 'Areas_Rev1.kmz');
    await base.carregarProjeto(obra(), 'obra.dxf', OS);
    const lerPdf = async (b: Uint8Array) => { if (!aberta) { chegou(); await espera; } return lerPdfNoNode(b); };
    kit = criarEstadoKit(base, { lerPdf, lerItensPdf: lerItensNoNode });
    painelKit = criarPainelKit(raiz, kit, base, { salvar: (nome, conteudo) => { salvos.push({ nome, conteudo }); }, topo });
    postesCertos();
    kit.mudarDados((d) => { d.regional = 'LESTE'; });
    abrir('7');
    escolherArquivos(passo('7').querySelector<HTMLInputElement>('label.soltar input[type="file"]')!, ARQ(comArt));
    await esperar();
  }
  const montarKit = async () => {
    botao(passo('7'), 'Conferir e montar o kit').click();
    await ate(() => kit.ler().conferencia !== null && !kit.ler().ocupado);
    await esperar();
  };
  const soltarNaLinha = async (papel: string, nome: string, bytes: Uint8Array) => {
    const ev = new Event('drop', { bubbles: true, cancelable: true });
    Object.defineProperty(ev, 'dataTransfer', { value: { files: [new File([bytes as BlobPart], nome)] } });
    linha(papel).dispatchEvent(ev);
    await esperar();
  };

  describe.each([
    ['a árvore', () => { base.adicionarFotos([{ nome: 'arvore.jpg', bytes: new Uint8Array([0xff, 0xd8, 0xff, 0xd9]) }]); }],
    ['a UC', () => { kit.marcarUcNoMapa(); kit.clicarNoMapa([500060, 9500080]); }],
    ['a regional', () => { kit.mudarDados((d) => { d.regional = 'NORTE'; }); }],
    ['o tipo de vão', () => { base.marcarVao(base.ler().rede!.vaos[0].id, { tipo: 'BT' }); }],
  ] as [string, () => void][])('depois de montar, mudar %s', (_nome, mudar) => {
    it('zera a conferência e o "Baixar o kit" some', async () => {
      await preparar();
      await montarKit();
      expect(baixar()).toBeDefined();
      mudar();
      expect(kit.ler().conferencia).toBeNull();
      expect(baixar()).toBeUndefined();
    });
  });

  it('soltar uma ART durante a conferência: a linha diz "recebido" e não há kit para baixar', async () => {
    await preparar(false);
    fechar();
    botao(passo('7'), 'Conferir e montar o kit').click();
    await chegada;
    escolherArquivos(passo('7').querySelector<HTMLInputElement>('label.soltar input[type="file"]')!, [{ nome: 'ART contrato.pdf', bytes: falso }]);
    await esperar();
    soltar();
    await ate(() => !kit.ler().ocupado);
    await esperar();
    expect(linha('art').querySelector('.pilula')!.textContent).toBe('recebido');
    expect(kit.ler().conferencia).toBeNull();
    expect(baixar()).toBeUndefined();
  });

  it('trocar a CVT durante a conferência: não há kit para baixar', async () => {
    await preparar();
    fechar();
    botao(passo('7'), 'Conferir e montar o kit').click();
    await chegada;
    await soltarNaLinha('cvt', 'cvt.pdf', new Uint8Array([7, 7]));
    soltar();
    await ate(() => !kit.ler().ocupado);
    await esperar();
    expect(kit.ler().conferencia).toBeNull();
    expect(baixar()).toBeUndefined();
    expect(linha('cvt').querySelector('.pilula')!.textContent).toBe('recebido');
  });

  it('trocar de obra durante a conferência: nada da anterior na nova', async () => {
    await preparar();
    fechar();
    botao(passo('7'), 'Conferir e montar o kit').click();
    await chegada;
    base.fecharProjeto();
    soltar();
    await ate(() => !kit.ler().ocupado);
    await esperar();
    expect(kit.ler().conferencia).toBeNull();
    expect(kit.ler().erro).toBeNull();
    expect(baixar()).toBeUndefined();
    await base.carregarProjeto(obra(), 'obra.dxf', OS);
    await esperar();
    expect(kit.ler().conferencia).toBeNull();
    expect(baixar()).toBeUndefined();
  });

  it('abrir caso salvo da mesma obra depois de montar: sem conferência e sem "Baixar o kit"', async () => {
    await preparar();
    await montarKit();
    const salvo = await kit.salvarCaso();
    await kit.abrirCaso(salvo.texto);
    await esperar();
    expect(kit.ler().conferencia).toBeNull();
    expect(baixar()).toBeUndefined();
  });

  it('nada mudou: abrir outro passo, redesenhar, guardar a empresa e o aviso mantêm a conferência', async () => {
    await preparar();
    await montarKit();
    const antes = kit.ler().conferencia;
    abrir('6');
    painelKit.desenhar();
    await kit.guardarEmpresa({ nome: 'Empresa Exemplo Ltda', cnpj: '', endereco: '', municipio: '', telefone: '', email: '', logo: null });
    painelKit.desenhar();
    expect(kit.ler().conferencia).toBe(antes);
    expect(baixar()).toBeDefined();
  });

  it('duas montagens seguidas: a resposta da primeira não vale por cima da segunda', async () => {
    await preparar();
    fechar();
    botao(passo('7'), 'Conferir e montar o kit').click();
    await chegada;
    const segunda = kit.montarKit();
    soltar();
    await segunda;
    await ate(() => !kit.ler().ocupado);
    await esperar();
    expect(kit.ler().conferencia).not.toBeNull();
    expect(kit.ler().ocupado).toBe(false);
    expect(baixar()!.disabled).toBe(true); // com o vermelho do memorial não há kit
  });
});

describe('painel da Parte 2: 7 pequenos acertos da revisão final', { timeout: 30000 }, () => {
  const linha = (papel: string) => passo('7').querySelector<HTMLElement>(`.entrega[data-papel="${papel}"]`)!;
  const soltarEmCima = async (arquivos: { nome: string; bytes: Uint8Array }[]) => {
    escolherArquivos(passo('7').querySelector<HTMLInputElement>('label.soltar input[type="file"]')!, arquivos);
    await esperar();
  };
  const soltarNaLinha = async (papel: string, nome: string, bytes: Uint8Array) => {
    const ev = new Event('drop', { bubbles: true, cancelable: true });
    Object.defineProperty(ev, 'dataTransfer', { value: { files: [new File([bytes as BlobPart], nome)] } });
    linha(papel).dispatchEvent(ev);
    await esperar();
  };

  it('documento repetido: a frase junto do botão diz em qual documento tirar', async () => {
    await montar();
    abrir('7');
    await soltarEmCima([{ nome: 'cvt a.pdf', bytes: new Uint8Array([1]) }, { nome: 'cvt b.pdf', bytes: new Uint8Array([2]) }]);
    expect(passo('7').textContent).toContain(`Tire um dos arquivos repetidos em ${OBRIGATORIOS_KIT['cvt'].nome} para montar.`);
  });

  it('o seletor "trocar" tem aria-label com o arquivo, e o rótulo visível continua "trocar"', async () => {
    await montar();
    abrir('7');
    await soltarNaLinha('cvt', 'cvt a.pdf', new Uint8Array([1]));
    const s = linha('cvt').querySelector('select')!;
    expect(s.getAttribute('aria-label')).toBe('trocar o documento de cvt a.pdf');
    expect(linha('cvt').querySelector('label')!.textContent).toBe('trocar');
  });

  it('tirar leva o foco ao "Escolher arquivo" da linha; sem papel, ao próximo arquivo ou à zona de cima', async () => {
    await montar();
    abrir('7');
    await soltarNaLinha('cvt', 'cvt a.pdf', new Uint8Array([1]));
    botao(linha('cvt'), 'Tirar cvt a.pdf do kit').focus();
    botao(linha('cvt'), 'Tirar cvt a.pdf do kit').click();
    expect((document.activeElement as HTMLElement).getAttribute('data-foco')).toBe('escolher:cvt');
    await soltarEmCima([{ nome: 'desenho um.dwg', bytes: new Uint8Array([1]) }, { nome: 'desenho dois.dwg', bytes: new Uint8Array([2]) }]);
    const sem = kit.ler().soltos.filter((x) => x.papel === null).map((x) => x.nome);
    expect(sem).toHaveLength(2);
    botao(passo('7'), `Tirar ${sem[0]} do kit`).click();
    expect((document.activeElement as HTMLElement).getAttribute('data-foco')).toBe(`papel:${sem[1]}`);
    botao(passo('7'), `Tirar ${sem[1]} do kit`).click();
    expect((document.activeElement as HTMLElement).getAttribute('data-foco')).toBe('zona-kit');
  });

  it('tirar um arquivo limpa as recusas da linha', async () => {
    await montar();
    abrir('7');
    await soltarNaLinha('cvt', 'cvt a.pdf', new Uint8Array([1]));
    await soltarNaLinha('cvt', 'cvt b.dwg', new Uint8Array([2]));
    expect(linha('cvt').querySelector('p.erro')).not.toBeNull();
    botao(linha('cvt'), 'Tirar cvt a.pdf do kit').click();
    expect(linha('cvt').querySelector('p.erro')).toBeNull();
  });
});

describe('painel da Parte 2: 8 o DXF opcional é da obra do zip', () => {
  const ZIP = montarZip([{ caminho: 'a.txt', bytes: bytesDe('x') }]);
  const aba = (id: string) => raiz.querySelector<HTMLButtonElement>(`#aba-${id}`)!;
  const aberto = () => raiz.querySelector<HTMLElement>('[role="tabpanel"]')!;
  const entradaDe = (n: number) => aberto().querySelectorAll<HTMLInputElement>('input[type="file"]')[n];
  it('outro zip esquece o DXF; o DXF depois do zip e antes dele continuam valendo', async () => {
    await montar(obra(), undefined, (id) => id === '7' || id === '8', () => true);
    aba('8').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    const dxfs: (Uint8Array | undefined)[] = [];
    kit.conferirZip = async (_b, d) => { dxfs.push(d); return []; };
    escolherArquivos(entradaDe(1), [{ nome: 'obra.dxf', bytes: new Uint8Array([5]) }]); // DXF primeiro
    await esperar();
    escolherArquivos(entradaDe(0), [{ nome: 'kit.zip', bytes: ZIP }]);
    await ate(() => dxfs.length >= 1);
    expect(dxfs.at(-1)).toBeDefined(); // DXF solto antes do primeiro zip vale
    escolherArquivos(aberto().querySelector<HTMLInputElement>('.arquivo input[type="file"]')!, [{ nome: 'outro.zip', bytes: ZIP }]);
    await ate(() => dxfs.length >= 2);
    expect(dxfs.at(-1)).toBeUndefined(); // outro zip: o DXF de antes saiu
  });
});
