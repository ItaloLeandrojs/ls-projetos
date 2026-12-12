// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import { criarEstado, type Estado } from '../src/tela/estado.ts';
import { criarPainel } from '../src/tela/painel.ts';
import type { AreaProtegida, BaseAreas } from '../src/nucleo/areas.ts';
import type { Pt } from '../src/nucleo/tipos.ts';
import { jpegNoUtm, jpegSemExif } from './jpeg-gps.ts';

const retangulo = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]];
const municipio: AreaProtegida = {
  id: 1, nome: 'Cidade Teste', pasta: ['Municípios_CE'], atributos: {},
  poligonos: [[retangulo(495000, 9495000, 505000, 9505000)]], linhas: [], caixa: [495000, 9495000, 505000, 9505000],
};
const base: BaseAreas = { revisao: '37', data: '12/11/2024', areas: [], municipios: [municipio] };

type Par = [number, string | number];
const texto = (pares: Par[]) => pares.map(([c, v]) => `${String(c).padStart(3)}\n${v}`).join('\n') + '\n';
const DXF = new TextEncoder().encode(texto([
  [0, 'SECTION'], [2, 'HEADER'], [9, '$ACADVER'], [1, 'AC1027'], [0, 'ENDSEC'], [0, 'SECTION'], [2, 'ENTITIES'],
  [0, 'LINE'], [8, 'LINHAMT'], [10, 500010], [20, 9500050], [11, 500050], [21, 9500050],
  [0, 'TEXT'], [8, 'ETIQ'], [10, 500030], [20, 9500052], [1, '(1)2AN00438'],
  [0, 'ENDSEC'], [0, 'EOF'],
]));

let raiz: HTMLElement;
let estado: Estado;
let painel: ReturnType<typeof criarPainel>;
const abas = () => [...raiz.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
const aba = (id: string) => raiz.querySelector<HTMLButtonElement>(`#aba-${id}`)!;
const painelAberto = () => [...raiz.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
const clicar = (el: HTMLElement) => el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
const tecla = (el: HTMLElement, key: string) => el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
const montar = async (opcoes: { abas?: () => boolean } = { abas: () => true }) => {
  estado = criarEstado({ lerAreas: async () => base });
  painel = criarPainel(raiz, estado, { mostrar: (id) => ['2', '3', '4'].includes(id), ...opcoes });
  await estado.carregarKmz(new Uint8Array([1]), 'Areas.kmz');
};

beforeEach(() => {
  document.body.innerHTML = '<div id="passos"></div>';
  raiz = document.getElementById('passos')!;
});

describe('painel em abas', () => {
  it('sem projeto: aba Projeto aberta, Rede e Árvores com aria-disabled="true"', async () => {
    await montar();
    expect(raiz.classList.contains('painel-abas')).toBe(true);
    expect(raiz.querySelector('div.abas')!.getAttribute('role')).toBe('tablist');
    expect(raiz.querySelector('div.abas')!.getAttribute('aria-label')).toBe('Partes da fase');
    expect(abas().map((b) => b.firstChild!.textContent)).toEqual(['Projeto', 'Rede', 'Árvores']);
    expect(aba('2').getAttribute('aria-selected')).toBe('true');
    expect(aba('3').getAttribute('aria-disabled')).toBe('true');
    expect(aba('4').getAttribute('aria-disabled')).toBe('true');
    expect(aba('3').querySelector('small')!.textContent).toBe('depois do projeto');
    expect(painelAberto().map((p) => p.id)).toEqual(['painel-2']);
  });

  it('com rede e caso: abre a aba Rede (passo atual) e há um só tabpanel', async () => {
    await montar();
    await estado.carregarProjeto(DXF, 'obra.dxf', '0000000001');
    expect(aba('3').getAttribute('aria-selected')).toBe('true');
    expect(aba('3').getAttribute('aria-controls')).toBe('painel-3');
    expect(aba('4').hasAttribute('aria-disabled')).toBe(false);
    expect(painelAberto()).toHaveLength(1);
    expect(painelAberto()[0].getAttribute('aria-labelledby')).toBe('aba-3');
    expect(painelAberto()[0].querySelector('button.ciclo[data-vao="v1"]')).not.toBeNull();
    expect(raiz.querySelector('details.passo')).toBeNull();
  });

  it('clicar em Árvores troca o tabpanel e aria-selected', async () => {
    await montar();
    await estado.carregarProjeto(DXF, 'obra.dxf', '0000000001');
    clicar(aba('4'));
    expect(aba('4').getAttribute('aria-selected')).toBe('true');
    expect(aba('3').getAttribute('aria-selected')).toBe('false');
    expect(painelAberto().map((p) => p.id)).toEqual(['painel-4']);
  });

  it('clicar em aba travada não muda nada', async () => {
    await montar();
    clicar(aba('3'));
    tecla(aba('3'), 'Enter');
    expect(aba('2').getAttribute('aria-selected')).toBe('true');
    expect(aba('3').getAttribute('aria-selected')).toBe('false');
    expect(painelAberto().map((p) => p.id)).toEqual(['painel-2']);
  });

  it('seta para a direita leva o foco da aba Projeto para a Rede; End leva para Árvores', async () => {
    await montar();
    await estado.carregarProjeto(DXF, 'obra.dxf', '0000000001');
    clicar(aba('2'));
    aba('2').focus();
    expect(aba('2').tabIndex).toBe(0);
    expect(aba('3').tabIndex).toBe(-1);
    tecla(aba('2'), 'ArrowRight');
    expect(document.activeElement).toBe(aba('3'));
    tecla(aba('3'), 'End');
    expect(document.activeElement).toBe(aba('4'));
    tecla(aba('4'), 'Home');
    expect(document.activeElement).toBe(aba('2'));
  });

  it('seta pode levar o foco a uma aba travada sem abri-la', async () => {
    await montar();
    aba('2').focus();
    tecla(aba('2'), 'ArrowRight');
    expect(document.activeElement).toBe(aba('3'));
    expect(aba('3').getAttribute('aria-selected')).toBe('false');
  });

  it('tudo travado: a primeira aba continua alcançável pelo Tab', () => {
    estado = criarEstado({ lerAreas: async () => base });
    painel = criarPainel(raiz, estado, { mostrar: (id) => ['2', '3', '4'].includes(id), abas: () => true });
    expect(abas().every((b) => b.getAttribute('aria-selected') === 'false')).toBe(true);
    expect(abas().map((b) => b.tabIndex)).toEqual([0, -1, -1]);
  });

  it("abrir('4') seleciona Árvores", async () => {
    await montar();
    await estado.carregarProjeto(DXF, 'obra.dxf', '0000000001');
    painel.abrir('4');
    expect(aba('4').getAttribute('aria-selected')).toBe('true');
    expect(painelAberto().map((p) => p.id)).toEqual(['painel-4']);
  });

  it('o foco na aba Rede continua nela depois de estado.marcarVao', async () => {
    await montar();
    await estado.carregarProjeto(DXF, 'obra.dxf', '0000000001');
    aba('3').focus();
    expect(document.activeElement).toBe(aba('3'));
    estado.marcarVao('v1', { situacao: 'troca' });
    expect(document.activeElement).toBe(aba('3'));
  });

  it('sem abas(): continua montando details.passo', async () => {
    await montar({});
    expect(raiz.classList.contains('painel-abas')).toBe(false);
    expect(raiz.querySelectorAll('details.passo')).toHaveLength(3);
    expect(raiz.querySelector('[role="tab"]')).toBeNull();
  });
});

describe('aba Projeto no visual novo', () => {
  it('campo OS tem o rótulo em cima (label antes do input, mesma coluna)', async () => {
    // a coluna em si vem do CSS (.painel-abas .campo); aqui vale a ordem label, input
    await montar();
    const campo = raiz.querySelector('#painel-2 .campo')!;
    expect([...campo.children].map((c) => c.tagName)).toEqual(['LABEL', 'INPUT']);
    expect(campo.querySelector('label')!.getAttribute('for')).toBe('os');
    expect(campo.closest('section.bloco')).not.toBeNull();
  });

  it('campo OS cabe 10 algarismos (style width com 10ch)', async () => {
    await montar();
    const input = raiz.querySelector<HTMLInputElement>('#os')!;
    expect(input.style.width).toContain('10ch');
    expect(input.style.maxWidth).toBe('100%');
  });

  it('bloco Projeto tem cabeçalho h2 "Projeto" dentro de bloco-cab', async () => {
    await montar();
    const cab = raiz.querySelector('#painel-2 section.bloco > .bloco-cab')!;
    expect(cab.querySelector('h2')!.textContent).toBe('Projeto');
  });

  it('com projeto lido: bloco Projeto mostra nome, detalhe e o botão trocar', async () => {
    await montar();
    await estado.carregarProjeto(DXF, 'obra.dxf', '0000000001');
    clicar(aba('2'));
    const arq = raiz.querySelector('#painel-2 .bloco .arquivo')!;
    expect(arq.querySelector('.nome')!.textContent).toBe('obra.dxf');
    expect(arq.querySelector('.det')!.textContent!.length).toBeGreaterThan(0);
    expect(arq.querySelector('button')!.textContent).toBe('trocar');
    expect(arq.querySelector('input[type="file"]')!.getAttribute('aria-label')).toBe('Escolher outro projeto');
  });

  it('erro e "lendo" continuam com role=alert e role=status', async () => {
    await montar();
    await estado.carregarProjeto(new Uint8Array([1, 2, 3]), 'ruim.dxf', '0000000001');
    clicar(aba('2'));
    expect(raiz.querySelector('#painel-2 [role="alert"]')).not.toBeNull();
  });

  it('enquanto lê o projeto, o aviso "lendo" tem role=status', async () => {
    await montar();
    const lendo = estado.carregarProjeto(DXF, 'obra.dxf', '0000000001');
    clicar(aba('2'));
    expect(raiz.querySelector('#painel-2 [role="status"]')!.textContent).toContain('Lendo');
    await lendo;
  });
});

describe('aba Rede: só os vãos novos', () => {
  const linha = (x: number) => [[0, 'LINE'], [8, 'LINHAMT'], [10, 500000 + x], [20, 9500050], [11, 500000 + x + 30], [21, 9500050]] as Par[];
  const DXF5 = new TextEncoder().encode(texto([
    [0, 'SECTION'], [2, 'HEADER'], [9, '$ACADVER'], [1, 'AC1027'], [0, 'ENDSEC'], [0, 'SECTION'], [2, 'ENTITIES'],
    ...[10, 50, 90, 130, 170].flatMap(linha),
    ...[10, 50, 90, 130, 170].flatMap((x) => [[0, 'TEXT'], [8, 'ETIQ'], [10, 500000 + x + 12], [20, 9500052], [1, '(1)2AN00030']] as Par[]),
    [0, 'ENDSEC'], [0, 'EOF'],
  ]));
  const linhasTabela = () => [...raiz.querySelectorAll<HTMLElement>('#painel-3 tr.vao-linha')];
  const idsMostrados = () => [...raiz.querySelectorAll<HTMLElement>('#painel-3 button.ciclo')].map((b) => b.dataset.vao);
  const botaoFora = () => [...raiz.querySelectorAll<HTMLButtonElement>('#painel-3 button.link')].find((b) => /^Mostrar/.test(b.textContent ?? ''))!;
  const rede5 = async () => {
    await montar();
    await estado.carregarProjeto(DXF5, 'obra.dxf', '0000000001');
    estado.marcarVao('v3', { tipo: null });
    estado.marcarVao('v4', { situacao: 'existente' });
    estado.marcarVao('v5', { situacao: 'existente' });
  };

  it("mostra só os 3 vãos novos e o botão 'Mostrar também os 2 de fora'", async () => {
    await rede5();
    expect(idsMostrados()).toEqual(['v1', 'v2', 'v3']);
    expect(botaoFora().textContent).toBe('Mostrar também os 2 de fora');
  });

  it("o botão mostra os 5 e passa a dizer 'Mostrar só os novos'", async () => {
    await rede5();
    expect(botaoFora().getAttribute('aria-expanded')).toBe('false');
    clicar(botaoFora());
    expect(linhasTabela()).toHaveLength(5);
    expect(botaoFora().textContent).toBe('Mostrar só os novos');
    expect(botaoFora().getAttribute('aria-expanded')).toBe('true');
    clicar(botaoFora());
    expect(linhasTabela()).toHaveLength(3);
  });

  it("cabeçalho diz '2 de 3 com tipo'", async () => {
    await rede5();
    const cab = raiz.querySelector('#painel-3 section.bloco > .bloco-cab')!;
    expect(cab.querySelector('h2')!.textContent).toBe('Vãos novos');
    expect(cab.querySelector('span.contagem')!.textContent).toBe('2 de 3 com tipo');
  });

  it('vão clicado na tabela três vezes (vira fora) continua na tabela com o foco no botão dele', async () => {
    await rede5();
    const bt = () => raiz.querySelector<HTMLButtonElement>('#painel-3 button.ciclo[data-vao="v1"]')!;
    bt().focus();
    clicar(bt()); clicar(bt()); clicar(bt());
    expect(estado.ler().rede!.vaos.find((v) => v.id === 'v1')!.situacao).toBe('existente');
    expect(idsMostrados()).toContain('v1');
    expect(document.activeElement).toBe(bt());
    // o botão de fora conta só os de verdade fora da tabela
    expect(botaoFora().textContent).toBe('Mostrar também os 2 de fora');
  });

  it('trocar para a aba Projeto e voltar: o vão fora some de novo', async () => {
    await rede5();
    const bt = () => raiz.querySelector<HTMLButtonElement>('#painel-3 button.ciclo[data-vao="v1"]')!;
    clicar(bt()); clicar(bt()); clicar(bt());
    clicar(aba('2'));
    clicar(aba('3'));
    expect(idsMostrados()).toEqual(['v2', 'v3']);
    expect(botaoFora().textContent).toBe('Mostrar também os 3 de fora');
  });

  it('trocar de aba volta a esconder os de fora mostrados pelo botão', async () => {
    await rede5();
    clicar(botaoFora());
    clicar(aba('2'));
    clicar(aba('3'));
    expect(linhasTabela()).toHaveLength(3);
  });

  it('vão marcado fora pelo mapa sai da tabela', async () => {
    await rede5();
    estado.marcarVao('v2');
    estado.marcarVao('v2');
    estado.marcarVao('v2');
    expect(estado.ler().rede!.vaos.find((v) => v.id === 'v2')!.situacao).toBe('existente');
    expect(idsMostrados()).toEqual(['v1', 'v3']);
  });

  it('totais, aviso de vão sem tipo e "Rede confirmada, seguir" continuam', async () => {
    await rede5();
    const p = raiz.querySelector('#painel-3')!;
    expect(p.querySelector('tfoot')!.textContent).toMatch(/MT .* m · BT .* m · conjugada .* m/);
    expect(p.querySelector('.aviso, .amarelo-txt')!.textContent).toContain('sem tipo');
    expect(p.querySelector('.bloco-bloqueio')).toBeNull(); // sem bloqueio nesta rede
    expect([...p.querySelectorAll('button')].some((b) => b.textContent === 'Rede confirmada, seguir')).toBe(true);
  });

  it('sem nenhum vão de fora, não há botão', async () => {
    await montar();
    await estado.carregarProjeto(DXF5, 'obra.dxf', '0000000001');
    expect(raiz.querySelector('#painel-3 button.link')).toBeNull();
  });

  it('sem abas(): a tabela mostra todos os vãos', async () => {
    await montar({});
    await estado.carregarProjeto(DXF5, 'obra.dxf', '0000000001');
    estado.marcarVao('v4', { situacao: 'existente' });
    painel.abrir('3');
    expect(raiz.querySelectorAll('tr.vao-linha')).toHaveLength(5);
    expect([...raiz.querySelectorAll('button.link')].some((b) => /^Mostrar/.test(b.textContent ?? ''))).toBe(false);
  });

  it('sair da fase (abas() falso) e voltar: o vão fora e o botão "Mostrar só os novos" não ficam guardados', async () => {
    let ligadas = true;
    estado = criarEstado({ lerAreas: async () => base });
    painel = criarPainel(raiz, estado, { mostrar: (id) => ['2', '3', '4'].includes(id), abas: () => ligadas });
    await estado.carregarKmz(new Uint8Array([1]), 'Areas.kmz');
    await estado.carregarProjeto(DXF5, 'obra.dxf', '0000000001');
    estado.marcarVao('v4', { situacao: 'existente' });
    estado.marcarVao('v5', { situacao: 'existente' });
    const bt = () => raiz.querySelector<HTMLButtonElement>('#painel-3 button.ciclo[data-vao="v1"]')!;
    clicar(bt()); clicar(bt()); clicar(bt());
    clicar(botaoFora());
    ligadas = false; painel.desenhar();
    ligadas = true; painel.desenhar();
    expect(idsMostrados()).toEqual(['v2', 'v3']);
    expect(botaoFora().textContent).toBe('Mostrar também os 3 de fora');
  });
});

describe('aba Árvores no visual novo', () => {
  const foto = (nome: string, bytes: Uint8Array) => ({ nome, bytes });
  const corpo = () => raiz.querySelector<HTMLElement>('#painel-4')!;
  const abrirArvores = async () => {
    await montar();
    await estado.carregarProjeto(DXF, 'obra.dxf', '0000000001');
    clicar(aba('4'));
  };

  it("cabeçalho mostra '2 árvores · 1 poda · 1 supressão'", async () => {
    await abrirArvores();
    const [a] = estado.adicionarFotos([foto('a.jpg', jpegNoUtm([500040, 9500045])), foto('b.jpg', jpegNoUtm([500050, 9500045]))]);
    estado.mudarArvore(a, { intervencao: 'supressao' });
    const cab = corpo().querySelector('.bloco-cab')!;
    expect(cab.querySelector('h2')!.textContent).toBe('Árvores');
    expect(cab.querySelector('.contagem')!.textContent).toBe('2 árvores · 1 poda · 1 supressão');
  });

  it("sem árvore, o cabeçalho diz 'nenhuma árvore'", async () => {
    await abrirArvores();
    expect(corpo().querySelector('.bloco-cab .contagem')!.textContent).toBe('nenhuma árvore');
  });

  it('com o clique de árvore ligado, abrir a aba Rede cancela o modo (E6)', async () => {
    await abrirArvores();
    const [a] = estado.adicionarFotos([foto('a.jpg', jpegSemExif())]);
    estado.colocarArvore(a);
    expect(estado.ler().modoMapa).not.toBeNull();
    clicar(aba('3'));
    expect(estado.ler().modoMapa).toBeNull();
    expect(aba('3').getAttribute('aria-selected')).toBe('true');
  });

  it('com a limpeza de faixa ligada, abrir a aba Projeto pelo abrir() cancela o modo (E6)', async () => {
    await abrirArvores();
    estado.comecarLimpeza();
    painel.abrir('2');
    expect(estado.ler().modoMapa).toBeNull();
  });

  it('o clique de árvore continua ligado enquanto a pessoa fica na aba Árvores', async () => {
    await abrirArvores();
    const [a] = estado.adicionarFotos([foto('a.jpg', jpegSemExif())]);
    estado.colocarArvore(a);
    painel.desenhar();
    painel.abrir('4');
    expect(estado.ler().modoMapa).not.toBeNull();
  });

  it('Seguir para o caso deixa a aba Árvores aberta', async () => {
    await abrirArvores();
    const seguir = [...corpo().querySelectorAll('button')].find((b) => b.textContent === 'Seguir para o caso')!;
    clicar(seguir);
    expect(aba('4').getAttribute('aria-selected')).toBe('true');
    expect(painelAberto().map((p) => p.id)).toEqual(['painel-4']);
  });

  it('digitar a espécie não troca o elemento do campo e o foco fica nele', async () => {
    await abrirArvores();
    estado.adicionarFotos([foto('a.jpg', jpegNoUtm([500040, 9500045])), foto('b.jpg', jpegNoUtm([500050, 9500045]))]);
    const campo = corpo().querySelector('.arvore input[type="text"]') as HTMLInputElement;
    campo.focus();
    campo.value = 'Ipê';
    campo.setSelectionRange(2, 2);
    campo.dispatchEvent(new Event('input', { bubbles: true }));
    campo.dispatchEvent(new Event('change', { bubbles: true }));
    const depois = corpo().querySelector('.arvore input[type="text"]') as HTMLInputElement;
    expect(depois).toBe(campo);
    expect(depois.value).toBe('Ipê');
    expect(document.activeElement).toBe(depois);
    expect(depois.selectionStart).toBe(2);
  });
});
