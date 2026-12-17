// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import { criarEstado, type Estado } from '../src/tela/estado.ts';
import { criarPainel } from '../src/tela/painel.ts';
import { criarEstadoKit, type EstadoKit } from '../src/tela/estado-kit.ts';
import { criarPainelKit } from '../src/tela/painel-kit.ts';
import { criarPainelSop } from '../src/tela/painel-sop.ts';
import { avisosFaixa } from '../src/nucleo/faixa.ts';
import { guardadosVazios } from '../src/tela/guardados-sop.ts';
import { lerItensNoNode, lerPdfNoNode } from './ajuda/pdf-simples.ts';
import type { AreaProtegida, BaseAreas } from '../src/nucleo/areas.ts';
import type { Pt } from '../src/nucleo/tipos.ts';
import { jpegNoUtm, jpegSemExif } from './jpeg-gps.ts';
import type { Malha, TipoMalha } from '../src/nucleo/faixa.ts';
import { resumoTexto } from '../src/nucleo/resumo.ts';
import { deUtm } from '../src/nucleo/utm.ts';
import { vi } from 'vitest';
import { readFileSync } from 'node:fs';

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
const montar = async (opcoes: { abas?: () => boolean; irPara?: (passo: string) => void } = { abas: () => true }) => {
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
    for (const b of abas()) expect(b.querySelector('small')!.getAttribute('title')).toBe(b.querySelector('small')!.textContent); // a legenda cortada em 3 linhas continua inteira no title
    expect(readFileSync('src/tela/estilo.css', 'utf8')).toMatch(/\.abas \[role="tab"\] small \{[^}]*-webkit-line-clamp: 3/);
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

  it('desenhar a margem do rio vale na aba Áreas e avisos e cai ao trocar de aba', async () => {
    await montar({ abas: () => true, mostrar: (id: string) => ['4', '5'].includes(id) } as never);
    await estado.carregarProjeto(DXF, 'obra.dxf', '0000000001');
    clicar(aba('5'));
    estado.marcarRio();
    await new Promise((r) => setTimeout(r, 0));
    painel.desenhar();
    painel.abrir('5');
    expect(estado.ler().modoMapa).not.toBeNull();
    clicar(aba('4'));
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

  it('Seguir para o caso leva ao primeiro passo do Caso (irPara) e cancela o modo do mapa', async () => {
    const irPara = vi.fn<(passo: string) => void>();
    await montar({ abas: () => true, irPara });
    await estado.carregarProjeto(DXF, 'obra.dxf', '0000000001');
    clicar(aba('4'));
    const [a] = estado.adicionarFotos([foto('a.jpg', jpegSemExif())]);
    estado.colocarArvore(a);
    expect(estado.ler().modoMapa).not.toBeNull();
    clicar([...corpo().querySelectorAll('button')].find((b) => b.textContent === 'Seguir para o caso')!);
    expect(irPara).toHaveBeenCalledWith('5');
    expect(estado.ler().modoMapa).toBeNull();
  });

  it('Seguir para o caso sem abas() não chama irPara', async () => {
    const irPara = vi.fn<(passo: string) => void>();
    await montar({ abas: () => false, irPara });
    await estado.carregarProjeto(DXF, 'obra.dxf', '0000000001');
    painel.abrir('4');
    clicar([...raiz.querySelectorAll('button')].find((b) => b.textContent === 'Seguir para o caso')!);
    expect(irPara).not.toHaveBeenCalled();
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

describe('painel em abas: fase Caso (5, 5a, 5b)', () => {
  let kit: EstadoKit;
  const montarCaso = async (opcoes: { abas?: () => boolean; irPara?: (passo: string) => void } = { abas: () => true }, comProjeto = true) => {
    estado = criarEstado({ lerAreas: async () => base });
    kit = criarEstadoKit(estado, { lerPdf: lerPdfNoNode, lerItensPdf: lerItensNoNode });
    criarPainelKit(raiz, kit, estado, { mostrar: (id) => ['5', '5a', '5b'].includes(id), ...opcoes });
    await estado.carregarKmz(new Uint8Array([1]), 'Areas.kmz');
    if (comProjeto) await estado.carregarProjeto(DXF, 'obra.dxf', '0000000001');
  };
  const corpoCaso = () => raiz.querySelector<HTMLElement>('[role="tabpanel"]')!;
  const botaoCaso = (rotulo: string) => [...corpoCaso().querySelectorAll('button')].find((b) => b.textContent === rotulo)!;

  it('sem caso: as três abas com aria-disabled e o small "depois da rede"', async () => {
    await montarCaso({ abas: () => true }, false);
    expect(abas().map((b) => b.firstChild!.textContent)).toEqual(['Áreas e avisos', 'UC', 'Dados da obra']);
    for (const b of abas()) {
      expect(b.getAttribute('aria-disabled')).toBe('true');
      expect(b.querySelector('small')!.textContent).toBe('depois da rede');
    }
  });

  it('com caso: abre a aba Áreas e avisos e há um só tabpanel', async () => {
    await montarCaso();
    expect(aba('5').getAttribute('aria-selected')).toBe('true');
    expect(painelAberto().map((p) => p.id)).toEqual(['painel-5']);
    expect(raiz.querySelector('details.passo')).toBeNull();
  });

  it('Seguir para a UC abre a aba UC; Seguir para os dados da obra abre Dados da obra', async () => {
    await montarCaso();
    clicar(botaoCaso('Seguir para a UC'));
    expect(aba('5a').getAttribute('aria-selected')).toBe('true');
    expect(painelAberto().map((p) => p.id)).toEqual(['painel-5a']);
    clicar(botaoCaso('Seguir para os dados da obra'));
    expect(aba('5b').getAttribute('aria-selected')).toBe('true');
    expect(painelAberto().map((p) => p.id)).toEqual(['painel-5b']);
  });

  it('com Marcar no mapa ligado, abrir a aba Dados da obra cancela o clique da UC', async () => {
    await montarCaso();
    clicar(aba('5a'));
    clicar(botaoCaso('Marcar no mapa'));
    expect(kit.ler().escolhendoUc).toBe(true);
    clicar(aba('5b'));
    expect(kit.ler().escolhendoUc).toBe(false);
  });

  it('o foco no campo Nome do interessado continua nele depois de digitar', async () => {
    await montarCaso();
    clicar(aba('5b'));
    const campo = [...corpoCaso().querySelectorAll<HTMLInputElement>('input')].find((i) => i.getAttribute('data-foco')?.includes('nome'))!;
    expect(campo).toBeTruthy();
    campo.focus();
    campo.value = 'Maria Exemplo';
    campo.setSelectionRange(3, 3);
    campo.dispatchEvent(new Event('input', { bubbles: true }));
    campo.dispatchEvent(new Event('change', { bubbles: true }));
    const depois = corpoCaso().querySelector<HTMLInputElement>(`[data-foco="${campo.getAttribute('data-foco')}"]`)!;
    expect(depois.value).toBe('Maria Exemplo');
    expect(document.activeElement).toBe(depois);
    expect(depois.selectionStart).toBe(3);
  });

  it('Seguir para baixar (último passo do Caso) chama irPara com o passo seguinte, da fase Documentos', async () => {
    const irPara = vi.fn<(passo: string) => void>();
    await montarCaso({ abas: () => true, irPara });
    clicar(aba('5b'));
    clicar(botaoCaso('Seguir para baixar'));
    expect(irPara).toHaveBeenCalledTimes(1);
    expect(irPara).toHaveBeenCalledWith('6');
  });

  it('sem abas(): os passos 5, 5a e 5b continuam como details.passo', async () => {
    await montarCaso({ abas: () => false });
    expect([...raiz.querySelectorAll('details.passo')].map((d) => d.getAttribute('data-passo'))).toEqual(['5', '5a', '5b']);
    expect(raiz.querySelector('[role="tab"]')).toBeNull();
    expect(raiz.classList.contains('painel-abas')).toBe(false);
  });
});

describe('painel em abas: aba Áreas e avisos (5)', () => {
  const area = (id: number, nome: string, pasta: string[], x0: number, y0: number, x1: number, y1: number): AreaProtegida => ({
    id, nome, pasta, atributos: {}, poligonos: [[retangulo(x0, y0, x1, y1)]], linhas: [], caixa: [x0, y0, x1, y1],
  });
  const UC = area(11, 'UC Inventada', ['Unidade de Conservação Estadual', 'Uso Sustentável'], 500000, 9500000, 500200, 9500100);
  const DNOCS = area(14, 'Perimetro Inventado', ['Perímetros Irrigados DNOCS'], 500000, 9500000, 500200, 9500100);
  const ACUDE = area(13, 'Acude Inventado', ['Recursos Hídricos - COGERH', 'Açudes Monitorados'], 500170, 9500000, 500270, 9500100);
  const BASE2: BaseAreas = { revisao: '1', data: '01/01/2024', areas: [UC, DNOCS, ACUDE], municipios: [{ ...municipio, id: 12 }] };
  const malha: Malha = { tipo: 'SOP', nome: 'SOP.kml', linhas: [{ nome: 'CE-999', pts: [[499900, 9500070], [500300, 9500070]] }] };
  const longe: Malha = { tipo: 'SOP', nome: 'SOP.kml', linhas: [{ nome: 'CE-000', pts: [[500000, 9510000], [500200, 9510000]] }] };
  const DXF2 = new TextEncoder().encode(texto([
    [0, 'SECTION'], [2, 'HEADER'], [9, '$ACADVER'], [1, 'AC1027'], [0, 'ENDSEC'], [0, 'SECTION'], [2, 'ENTITIES'],
    [0, 'LINE'], [8, 'LINHAMT'], [10, 500010], [20, 9500050], [11, 500110], [21, 9500050],
    [0, 'TEXT'], [8, 'ETIQ'], [10, 500060], [20, 9500052], [1, '(1)2AN004'],
    [0, 'LINE'], [8, 'LINHAMT'], [10, 500110], [20, 9500050], [11, 500190], [21, 9500050],
    [0, 'TEXT'], [8, 'ETIQ'], [10, 500150], [20, 9500052], [1, '(1)2AN005'],
    [0, 'ENDSEC'], [0, 'EOF'],
  ]));
  let kit: EstadoKit;
  let irPara: ReturnType<typeof vi.fn<(passo: string) => void>>;
  const corpo = () => raiz.querySelector<HTMLElement>('[role="tabpanel"]')!;
  const botaoDe = (rotulo: string) => [...corpo().querySelectorAll('button')].find((b) => b.textContent === rotulo)!;
  const montar5 = async (opts: { malhaFaixa?: Malha; semTipo?: boolean; kml?: string } = {}) => {
    const lerMalha = async (_b: Uint8Array, _n: string, tipo: TipoMalha): Promise<Malha> => ({ ...(opts.malhaFaixa ?? longe), tipo });
    estado = criarEstado({ lerAreas: async () => BASE2, lerMalha });
    kit = criarEstadoKit(estado, { lerPdf: lerPdfNoNode, lerItensPdf: lerItensNoNode });
    irPara = vi.fn<(passo: string) => void>();
    criarPainelKit(raiz, kit, estado, { mostrar: (id) => ['5', '5a', '5b'].includes(id), abas: () => true, irPara });
    await estado.carregarKmz(new Uint8Array([1]), 'Areas_Rev1.kmz');
    for (const t of ['DNIT', 'SOP', 'FERROVIA'] as const) await estado.carregarMalha(new Uint8Array([1]), `${t}.kml`, t);
    if (opts.kml) await estado.carregarProjeto(new TextEncoder().encode(opts.kml), '0000000001_postes.kml', '0000000001');
    else await estado.carregarProjeto(DXF2, 'obra.dxf', '0000000001');
    if (opts.semTipo) estado.marcarVao(estado.ler().rede!.vaos[0].id, { tipo: null });
  };

  it('cabeçalho "Áreas cruzadas" com a contagem, e um cartão por área', async () => {
    await montar5({ malhaFaixa: malha });
    const caso = estado.ler().caso!;
    expect(caso.intervencoes).toHaveLength(2);
    const cab = corpo().querySelector('.bloco-cab')!;
    expect(cab.querySelector('h2')!.textContent).toBe('Áreas cruzadas');
    expect(cab.querySelector('.contagem')!.textContent).toBe('2 áreas');
    expect(corpo().querySelectorAll('.bloco-areas article.cartao')).toHaveLength(2);
    expect(corpo().querySelector('.resumo-topo')).toBeNull();
  });

  it('bloco "Avisos do caso" conta APP pendente e aviso de faixa, sem o vão sem tipo', async () => {
    await montar5({ malhaFaixa: malha, semTipo: true });
    const r = estado.ler();
    expect(r.appsPendentes).toBe(1);
    expect(r.avisosFaixa.length).toBe(3);
    const cab = [...corpo().querySelectorAll('.bloco-cab')].find((b) => b.querySelector('h2')!.textContent === 'Avisos do caso')!;
    expect(cab.querySelector('.contagem')!.textContent).toBe('4 para conferir');
    expect(corpo().querySelector('.bloco-avisos .aviso.amarelo .cod')).not.toBeNull();
    expect(botaoDe('1 aviso da rede: resolver na fase Obra')).toBeTruthy();
  });

  it('campo de largura da APP: rótulo "Largura" antes da caixa, caixa com 6ch', async () => {
    await montar5();
    const campo = corpo().querySelector<HTMLInputElement>('input[aria-label^="Largura da APP"]')!;
    const rotulo = campo.closest('label')!;
    expect(rotulo.firstElementChild!.classList.contains('rot')).toBe(true);
    expect(rotulo.firstElementChild!.textContent).toBe('Largura');
    const css = readFileSync('src/tela/estilo.css', 'utf8');
    expect(css).toMatch(/\.painel-abas \.bloco-avisos \.aviso \.larg input \{[^}]*width: calc\(6ch \+ 24px\)/);
  });

  it('dentro do painel das abas, os nomes de arquivo (code) têm 13 px ou mais', () => {
    const css = readFileSync('src/tela/estilo.css', 'utf8');
    const m = css.match(/^\.painel-abas code \{[^}]*font-size: (\d+(?:\.\d+)?)px/m);
    expect(m).not.toBeNull();
    expect(Number(m![1])).toBeGreaterThanOrEqual(13);
  });

  it('VAO_SEM_TIPO não vira cartão; há a linha "1 aviso da rede: resolver na fase Obra" e ela chama irPara("3")', async () => {
    await montar5({ semTipo: true });
    expect([...corpo().querySelectorAll('.aviso .cod')].map((c) => c.textContent)).not.toContain('VAO_SEM_TIPO');
    const linha = botaoDe('1 aviso da rede: resolver na fase Obra');
    expect(linha).toBeTruthy();
    expect(linha.classList.contains('link')).toBe(true);
    clicar(linha);
    expect(irPara).toHaveBeenCalledWith('3');
  });

  it('sem aviso da rede, não há a linha', async () => {
    await montar5();
    expect([...corpo().querySelectorAll('button')].some((b) => /aviso.* da rede/.test(b.textContent ?? ''))).toBe(false);
  });

  it('o pre do resumo fica dentro de details fechado; com a cópia falhando, o details abre', async () => {
    await montar5();
    const d = corpo().querySelector<HTMLDetailsElement>('details.resumo')!;
    expect(d.querySelector('summary')!.textContent).toBe('Ver o texto');
    expect(d.querySelector('pre.resumo-txt')).not.toBeNull();
    expect(d.hasAttribute('open')).toBe(false);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => { throw new Error('negado'); } }, configurable: true });
    clicar(botaoDe('Copiar resumo'));
    await new Promise((r) => setTimeout(r, 0));
    expect(corpo().querySelector<HTMLDetailsElement>('details.resumo')!.hasAttribute('open')).toBe(true);
  });

  it('aberto à mão, o details continua aberto depois de um redesenho', async () => {
    await montar5();
    const d = corpo().querySelector<HTMLDetailsElement>('details.resumo')!;
    d.open = true;
    d.dispatchEvent(new Event('toggle'));
    estado.marcarVao(estado.ler().rede!.vaos[0].id, { tipo: 'BT' });
    expect(corpo().querySelector<HTMLDetailsElement>('details.resumo')!.hasAttribute('open')).toBe(true);
  });

  it('aberto à mão, o details volta fechado quando entra outro projeto', async () => {
    await montar5();
    const d = corpo().querySelector<HTMLDetailsElement>('details.resumo')!;
    d.open = true;
    d.dispatchEvent(new Event('toggle'));
    await estado.carregarProjeto(DXF2, 'outra.dxf', '0000000002');
    expect(corpo().querySelector<HTMLDetailsElement>('details.resumo')!.hasAttribute('open')).toBe(false);
  });

  it('o texto copiado é o mesmo de antes', async () => {
    await montar5({ malhaFaixa: malha });
    let copiado = '';
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (t: string) => { copiado = t; } }, configurable: true });
    clicar(botaoDe('Copiar resumo'));
    await new Promise((r) => setTimeout(r, 0));
    const r = estado.ler();
    const extras = [...r.avisosEmArea, ...r.avisosFaixa].map((a) => `Aviso: ${a.texto}`);
    expect(copiado).toBe(resumoTexto(r.caso!, r.projeto?.os ?? '', extras));
    expect(corpo().querySelector('pre.resumo-txt')!.textContent).toBe(copiado);
  });

  describe('poste sem rede na área', () => {
    const [lon, lat] = deUtm([500100, 9500050]);
    const kml = `<kml><Document><Placemark><name>POSTE 1</name><Point><coordinates>${lon},${lat}</coordinates></Point></Placemark></Document></kml>`;
    it('campo de m² com rótulo visível em cima e largura em ch', async () => {
      await montar5({ kml });
      const campo = corpo().querySelector<HTMLInputElement>('input[aria-label^="m² do poste"]')!;
      expect(campo).toBeTruthy();
      const rotulo = campo.closest('label')!;
      expect(rotulo.classList.contains('larg')).toBe(true);
      expect(rotulo.textContent).toContain('m²');
      expect(rotulo.firstElementChild!.classList.contains('rot')).toBe(true); // o rótulo vem antes da caixa
      expect(rotulo.firstElementChild!.textContent).toBe('m² do poste');
      expect(campo.getAttribute('aria-label')).toMatch(/^m² do poste/);
      const css = readFileSync('src/tela/estilo.css', 'utf8');
      expect(css).toMatch(/\.painel-abas \.cartao \.larg input \{[^}]*width: calc\(\d+ch \+ 24px\)/);
    });

    it('digitar o m² não troca o elemento do campo', async () => {
      await montar5({ kml });
      const campo = corpo().querySelector<HTMLInputElement>('input[aria-label^="m² do poste"]')!;
      campo.focus();
      campo.value = '7,5';
      campo.dispatchEvent(new Event('input', { bubbles: true }));
      expect(corpo().querySelector('input[aria-label^="m² do poste"]')).toBe(campo);
      campo.dispatchEvent(new Event('change', { bubbles: true }));
      const depois = corpo().querySelector<HTMLInputElement>('input[aria-label^="m² do poste"]')!;
      expect(depois.value).toBe('7,5');
      expect(document.activeElement).toBe(depois);
    });
  });

  it('sem abas(): passo 5 como antes (pílulas, avisos da rede repetidos, pre aberto)', async () => {
    estado = criarEstado({ lerAreas: async () => BASE2, lerMalha: async (_b, _n, tipo) => ({ ...longe, tipo }) });
    kit = criarEstadoKit(estado, { lerPdf: lerPdfNoNode, lerItensPdf: lerItensNoNode });
    const pk = criarPainelKit(raiz, kit, estado, { mostrar: (id) => id === '5', abas: () => false });
    await estado.carregarKmz(new Uint8Array([1]), 'Areas_Rev1.kmz');
    await estado.carregarProjeto(DXF2, 'obra.dxf', '0000000001');
    estado.marcarVao(estado.ler().rede!.vaos[0].id, { tipo: null });
    pk.abrir('5');
    const p5 = raiz.querySelector<HTMLElement>('details.passo[data-passo="5"]')!;
    expect(p5.querySelector('.resumo-topo')).not.toBeNull();
    expect([...p5.querySelectorAll('.aviso .cod')].map((c) => c.textContent)).toContain('VAO_SEM_TIPO');
    expect(p5.querySelector('details.resumo')).toBeNull();
    expect(p5.querySelector('pre.resumo-txt')).not.toBeNull();
  });
});

describe('painel em abas: aba UC (5a)', () => {
  let kit: EstadoKit;
  const bloco = (nome: string, p: Pt): Par[] => [[0, 'INSERT'], [8, 'UC'], [2, nome], [10, p[0]], [20, p[1]]];
  const dxfComUc = (blocos: [string, Pt][]) => new TextEncoder().encode(texto([
    [0, 'SECTION'], [2, 'HEADER'], [9, '$ACADVER'], [1, 'AC1027'], [0, 'ENDSEC'], [0, 'SECTION'], [2, 'ENTITIES'],
    [0, 'LINE'], [8, 'LINHAMT'], [10, 500010], [20, 9500050], [11, 500050], [21, 9500050],
    [0, 'TEXT'], [8, 'ETIQ'], [10, 500030], [20, 9500052], [1, '(1)2AN00438'],
    [0, 'LINE'], [8, 'LINHAMT'], [10, 500050], [20, 9500050], [11, 500110], [21, 9500050],
    [0, 'TEXT'], [8, 'ETIQ'], [10, 500080], [20, 9500052], [1, '(1)2AN00438'],
    ...blocos.flatMap(([n, p]) => bloco(n, p)),
    [0, 'ENDSEC'], [0, 'EOF'],
  ]));
  const TRES = dxfComUc([['UC A IMPLANTAR', [500060, 9500080]], ['UC B IMPLANTAR', [500070, 9500090]], ['UC C IMPLANTAR', [500020, 9500100]]]);
  const montarUc = async (dxf: Uint8Array) => {
    estado = criarEstado({ lerAreas: async () => base });
    kit = criarEstadoKit(estado, { lerPdf: lerPdfNoNode, lerItensPdf: lerItensNoNode });
    criarPainelKit(raiz, kit, estado, { mostrar: (id) => ['5', '5a', '5b'].includes(id), abas: () => true });
    await estado.carregarKmz(new Uint8Array([1]), 'Areas.kmz');
    await estado.carregarProjeto(dxf, 'obra.dxf', '0000000001');
    clicar(aba('5a'));
  };
  const corpo = () => raiz.querySelector<HTMLElement>('[role="tabpanel"]')!;
  const botaoDe = (rotulo: string) => [...corpo().querySelectorAll('button')].find((b) => b.textContent === rotulo)!;
  const radios = () => [...corpo().querySelectorAll<HTMLInputElement>('input[type="radio"]')];

  it('três candidatos: três rádios, o primeiro marcado, botão "Confirmar a UC 1"', async () => {
    await montarUc(TRES);
    const cab = corpo().querySelector('.bloco-cab')!;
    expect(cab.querySelector('h2')!.textContent).toBe('UC do cliente');
    expect(cab.querySelector('.contagem')!.textContent).toBe('3 blocos no desenho');
    expect(radios()).toHaveLength(3);
    expect(radios().map((r) => r.checked)).toEqual([true, false, false]);
    expect(botaoDe('Confirmar a UC 1')).toBeTruthy();
    expect(corpo().querySelectorAll('label.cand .marca')).toHaveLength(3);
  });

  it('escolher o rádio 2 deixa o foco nele e o botão vira "Confirmar a UC 2"', async () => {
    await montarUc(TRES);
    const r2 = radios()[1];
    r2.focus();
    r2.checked = true;
    r2.dispatchEvent(new Event('change', { bubbles: true }));
    const depois = radios()[1];
    expect(depois.checked).toBe(true);
    expect(document.activeElement).toBe(depois);
    expect(botaoDe('Confirmar a UC 2')).toBeTruthy();
  });

  it('com UC marcada: cartão com coordenada e "trocar a UC"', async () => {
    await montarUc(TRES);
    clicar(botaoDe('Confirmar a UC 1'));
    expect(corpo().querySelector('.bloco-cab .contagem')!.textContent).toBe('marcada');
    const cartao = corpo().querySelector('article.cartao')!;
    expect(cartao.querySelector('dd b')!.textContent).toContain('0500060');
    expect(cartao.textContent).toContain('Assunto da planilha (célula A1):');
    expect(botaoDe('trocar a UC')).toBeTruthy();
  });

  it('sem candidato: aviso UC_NAO_ACHADA com "Marcar no mapa"', async () => {
    await montarUc(DXF);
    expect(corpo().querySelector('.bloco-cab .contagem')!.textContent).toBe('falta marcar');
    expect(corpo().textContent).toContain('UC_NAO_ACHADA');
    expect(botaoDe('Marcar no mapa')).toBeTruthy();
  });
});

describe('painel em abas: aba Dados da obra (5b)', () => {
  let kit: EstadoKit;
  const SECOES = ['gom', 'interessado', 'obra', 'finalidade', 'rede', 'retirada', 'planilha', 'regional', 'guardado'];
  const css = () => readFileSync('src/tela/estilo.css', 'utf8');
  const montarDados = async () => {
    estado = criarEstado({ lerAreas: async () => base });
    kit = criarEstadoKit(estado, { lerPdf: lerPdfNoNode, lerItensPdf: lerItensNoNode });
    criarPainelKit(raiz, kit, estado, { mostrar: (id) => ['5', '5a', '5b'].includes(id), abas: () => true });
    await estado.carregarKmz(new Uint8Array([1]), 'Areas.kmz');
    await estado.carregarProjeto(DXF, 'obra.dxf', '0000000001');
  };
  const abrirDados = () => { clicar(aba('5b')); return raiz.querySelector<HTMLElement>('[role="tabpanel"]')!; };
  const secoes = () => [...raiz.querySelectorAll<HTMLDetailsElement>('[role="tabpanel"] details.secao')];
  const abertas = () => secoes().filter((s) => s.hasAttribute('open')).map((s) => s.getAttribute('data-secao'));
  const porFoco = (chave: string) => raiz.querySelector<HTMLInputElement>(`[data-foco="${chave}"]`)!;
  const IMG = { bytes: new Uint8Array([1]), tipo: 'png' as const, largura: 1, altura: 1 };

  it('as 9 seções na ordem de hoje', async () => {
    await montarDados();
    abrirDados();
    expect(secoes().map((s) => s.getAttribute('data-secao'))).toEqual(SECOES);
    expect(secoes()[8].querySelector('summary')!.textContent).toContain('Guardado neste computador');
  });

  it('abre sozinha a primeira que falta (e o GOM, que está sem relatório)', async () => {
    await montarDados();
    // o interessado já está completo antes de a aba abrir: a primeira que falta passa a ser a Obra
    kit.mudarDados((d) => { d.interessado = { nome: 'Fulano Exemplo', endereco: 'Rua Exemplo, 1', bairro: 'Centro', cep: '60000-000' }; });
    abrirDados();
    // o Guardado abre junto porque ainda falta a empresa
    expect(abertas()).toEqual(['gom', 'obra', 'guardado']);
  });

  it('Guardado neste computador fechada com empresa e responsável técnico guardados', async () => {
    await montarDados();
    await kit.guardarEmpresa({ nome: 'Empresa Exemplo Ltda', cnpj: '00000000000000', endereco: 'Rua Exemplo', municipio: 'Cidade Teste', telefone: '', email: '', logo: null });
    await kit.guardarRt({ nome: 'Beltrano Exemplo', registro: '000000', rnp: '0000000000', email: 'rt@exemplo.com', assinatura: IMG });
    abrirDados();
    expect(secoes()[8].hasAttribute('open')).toBe(false);
  });

  it('Guardado neste computador abre quando falta a empresa', async () => {
    await montarDados();
    abrirDados();
    expect(abertas()).toContain('guardado');
  });

  it('campo CEP com rótulo em cima e width com 9ch', async () => {
    await montarDados();
    abrirDados();
    const cep = porFoco('interessado.cep');
    const cx = cep.closest('.cx')!;
    expect(cx.firstElementChild!.tagName).toBe('LABEL');
    expect(cx.firstElementChild!.textContent).toBe('CEP');
    expect(cx.firstElementChild!.nextElementSibling).toBe(cep);
    expect(css()).toMatch(/\.painel-abas \.cx input\[data-foco="interessado\.cep"\][^{]*\{[^}]*width: calc\(9ch \+ 24px\)[^}]*max-width: 100%/);
    expect(css()).toMatch(/\.painel-abas \.duas \{[^}]*grid-template-columns: repeat\(auto-fit/);
  });

  it('campos da tabela de postes com width com ch', async () => {
    await montarDados();
    kit.mudarDados((d) => { d.rede.postes = [{ altura: 11, daN: 300, quantidade: 2 }]; });
    abrirDados();
    for (const c of ['altura', 'daN', 'quantidade']) expect(porFoco(`rede.postes.0.${c}`).closest('table.postes')).not.toBeNull();
    const regra = (c: string, n: number) => new RegExp(`\\.painel-abas \\.postes input\\[data-foco\\$="\\.${c}"\\][^{]*\\{[^}]*width: calc\\(${n}ch \\+ 24px\\)[^}]*max-width: 100%`);
    expect(css()).toMatch(regra('altura', 5));
    expect(css()).toMatch(regra('daN', 5));
    expect(css()).toMatch(regra('quantidade', 4));
    expect(css()).toMatch(/\.painel-abas \.postes th \{[^}]*font-size: 13px/);
    expect(css()).toMatch(/\.painel-abas \.postes td \{[^}]*font-size: 14px/);
  });

  it('digitar a quantidade de postes redesenha o painel e o foco e o cursor voltam ao campo', async () => {
    await montarDados();
    kit.mudarDados((d) => { d.rede.postes = [{ altura: 11, daN: 300, quantidade: 1 }]; });
    abrirDados();
    const antes = porFoco('rede.postes.0.quantidade');
    antes.focus();
    antes.value = '12';
    antes.setSelectionRange(1, 1);
    antes.dispatchEvent(new Event('input', { bubbles: true }));
    expect(kit.ler().dados.rede.postes[0].quantidade).toBe(12);
    const depois = porFoco('rede.postes.0.quantidade');
    expect(antes.isConnected).toBe(false); // o painel foi redesenhado: o nó é outro
    expect(depois).not.toBe(antes);
    expect(depois.value).toBe('12');
    expect(document.activeElement).toBe(depois);
    expect(depois.selectionStart).toBe(1);
  });

  it('a data não leva o cursor para o dia ao digitar', async () => {
    await montarDados();
    abrirDados();
    const antes = porFoco('obra.dataSob');
    antes.focus();
    antes.value = '2026-11-03';
    antes.dispatchEvent(new Event('input', { bubbles: true }));
    expect(kit.ler().dados.obra.dataSob).toBe('2026-11-03');
    // digitando, o painel NÃO é redesenhado: o mesmo nó segue na tela com o foco
    expect(antes.isConnected).toBe(true);
    expect(porFoco('obra.dataSob')).toBe(antes);
    expect(document.activeElement).toBe(antes);
    // ao sair do campo, redesenha de uma vez
    antes.blur();
    await new Promise((r) => setTimeout(r, 5));
    expect(antes.isConnected).toBe(false);
    expect(porFoco('obra.dataSob').value).toBe('2026-11-03');
  });
});

describe('painel em abas: fase Documentos (6, 6a, 6b)', () => {
  let kit: EstadoKit;
  let avisosPlanta: boolean[];
  let irParaChamado: string[];
  let temSop = false;
  const OUTRO = new TextEncoder().encode(texto([
    [0, 'SECTION'], [2, 'HEADER'], [9, '$ACADVER'], [1, 'AC1027'], [0, 'ENDSEC'], [0, 'SECTION'], [2, 'ENTITIES'],
    [0, 'LINE'], [8, 'LINHAMT'], [10, 500010], [20, 9500050], [11, 500050], [21, 9500050],
    [0, 'TEXT'], [8, 'ETIQ'], [10, 500030], [20, 9500052], [1, '(1)2AN00438'],
    [0, 'ENDSEC'], [0, 'EOF'],
  ]));
  const PNG1 = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 0x49, 0x48, 0x44, 0x52, 0, 0, 0, 1, 0, 0, 0, 1, 8, 2, 0, 0, 0]);
  const montarDocs = async (opAbas: () => boolean = () => true, comCaso = true) => {
    avisosPlanta = []; irParaChamado = [];
    estado = criarEstado({ lerAreas: async () => base });
    kit = criarEstadoKit(estado, { lerPdf: lerPdfNoNode, lerItensPdf: lerItensNoNode });
    criarPainelKit(raiz, kit, estado, {
      mostrar: (id) => ['6', '6a', '6b'].includes(id), abas: opAbas, salvar: () => {},
      aoPlantaAberta: (a) => { avisosPlanta.push(a); }, irPara: (p) => { irParaChamado.push(p); }, temAbaSop: () => temSop,
    });
    await estado.carregarKmz(new Uint8Array([1]), 'Areas.kmz');
    if (comCaso) await estado.carregarProjeto(OUTRO, 'obra.dxf', '0000000001');
  };
  const corpoAberto = () => raiz.querySelector<HTMLElement>('[role="tabpanel"]')!;
  const botaoPor = (foco: string) => raiz.querySelector<HTMLButtonElement>(`[data-foco="${foco}"]`)!;

  it('sem caso: as três abas com aria-disabled e a legenda de hoje', async () => {
    await montarDocs(() => true, false);
    expect(abas().map((b) => b.firstChild!.textContent)).toEqual(['Baixar', 'Figuras', 'Planta']);
    for (const id of ['6', '6a', '6b']) expect(aba(id).getAttribute('aria-disabled')).toBe('true');
    expect(aba('6b').querySelector('small')!.textContent).toBe('depois do caso');
  });

  it('com caso: abre a aba Baixar e há um só tabpanel', async () => {
    await montarDocs();
    expect(abas().map((b) => b.firstChild!.textContent)).toEqual(['Baixar', 'Figuras', 'Planta']);
    expect(aba('6').getAttribute('aria-selected')).toBe('true');
    expect(painelAberto()).toHaveLength(1);
    expect(painelAberto()[0].id).toBe('painel-6');
    expect(raiz.querySelector('details.passo')).toBeNull();
  });

  it('Seguir para as figuras abre Figuras; Seguir para a planta abre Planta', async () => {
    await montarDocs();
    expect(botaoPor('seguir:6').textContent).toBe('Seguir para as figuras');
    clicar(botaoPor('seguir:6'));
    expect(aba('6a').getAttribute('aria-selected')).toBe('true');
    expect(botaoPor('seguir:6a').textContent).toBe('Seguir para a planta');
    clicar(botaoPor('seguir:6a'));
    expect(aba('6b').getAttribute('aria-selected')).toBe('true');
    expect(painelAberto().map((p) => p.id)).toEqual(['painel-6b']);
  });

  it('sem SOP, a Planta mostra "Seguir para montar o kit" e ele leva à fase Kit', async () => {
    temSop = false;
    await montarDocs();
    clicar(aba('6b'));
    expect(botaoPor('seguir:6b').textContent).toBe('Seguir para montar o kit');
    clicar(botaoPor('seguir:6b'));
    expect(irParaChamado).toEqual(['7']);
  });

  it('com a aba SOP, a Planta mostra "Seguir para a SOP"', async () => {
    temSop = true;
    try {
      await montarDocs();
      clicar(aba('6b'));
      expect(botaoPor('seguir:6b').textContent).toBe('Seguir para a SOP');
    } finally { temSop = false; }
  });

  it('abrir a aba Planta avisa o mapa (aoAbrirPlanta true) e sair dela avisa false', async () => {
    await montarDocs();
    expect(avisosPlanta).toEqual([]);
    clicar(aba('6b'));
    expect(avisosPlanta).toEqual([true]);
    clicar(aba('6a'));
    expect(avisosPlanta).toEqual([true, false]);
  });

  it('marcar Conferi e trocar a imagem de uma figura mantém o foco no select', async () => {
    await montarDocs();
    clicar(aba('6a'));
    const entrada = corpoAberto().querySelector<HTMLInputElement>('input[type="file"]')!;
    Object.defineProperty(entrada, 'files', { value: [new File([PNG1 as BlobPart], 'Figura 1.png'), new File([PNG1 as BlobPart], 'Figura 2.png')], configurable: true });
    entrada.dispatchEvent(new Event('change', { bubbles: true }));
    for (let i = 0; i < 8; i++) await new Promise((r) => setTimeout(r, 0));
    const conferi = () => raiz.querySelector<HTMLInputElement>('[data-foco="conferi-figuras"]')!;
    conferi().focus();
    conferi().checked = true;
    conferi().dispatchEvent(new Event('change', { bubbles: true }));
    expect(conferi().checked).toBe(true);
    expect(document.activeElement).toBe(conferi());
    const sel = raiz.querySelector<HTMLSelectElement>('select[data-foco^="figura."]')!;
    sel.focus();
    sel.value = [...sel.options].find((o) => o.value !== sel.value)!.value;
    sel.dispatchEvent(new Event('change', { bubbles: true }));
    const depois = raiz.querySelector<HTMLSelectElement>(`select[data-foco="${sel.getAttribute('data-foco')}"]`)!;
    expect(document.activeElement).toBe(depois);
  });

  it('aba Baixar: cada linha com nome, botão Baixar e o nome do arquivo num code', async () => {
    await montarDocs();
    const corpo = corpoAberto();
    expect(corpo.querySelectorAll('.bloco').length).toBeGreaterThanOrEqual(2);
    expect(corpo.querySelector('.bloco .bloco-cab h2')).not.toBeNull();
    const linhas = [...corpo.querySelectorAll<HTMLElement>('.bloco .baixa')];
    expect(linhas.map((l) => l.querySelector('.nome')!.textContent)).toEqual(['KML e SHP', 'Memorial em Word', 'Figuras para o Google Earth', 'Planilha Padrão preenchida']);
    for (const l of linhas) {
      expect(l.querySelector('button')!.textContent).toBe('Baixar');
      expect(l.querySelector('code')!.textContent!.length).toBeGreaterThan(0);
    }
    expect(linhas[0].querySelector('code')!.textContent).toBe('kit-0000000001-espacial.zip');
    // a Planilha Padrão fica acima das linhas de download
    const planilha = corpo.querySelector('.bloco .soltar, .bloco .arquivo')!;
    expect(planilha.compareDocumentPosition(linhas[0]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('aba Baixar com vermelho no caso: o erro aparece e o botão do KML e SHP fica desabilitado', async () => {
    await montarDocs();
    estado.marcarVao(estado.ler().rede!.vaos[0].id, { situacao: 'existente' });
    expect(estado.ler().caso!.avisos.some((a) => a.nivel === 'vermelho')).toBe(true);
    const corpo = corpoAberto();
    expect(corpo.querySelector('.erro[role="alert"]')!.textContent).toContain('Resolva os avisos vermelhos do caso antes de baixar');
    expect(corpo.querySelector<HTMLButtonElement>('.baixa button')!.disabled).toBe(true);
    expect(corpo.querySelector<HTMLButtonElement>('.baixa .link')!.disabled).toBe(true);
  });

  it('aba Figuras: "N de M com imagem" no cabeçalho e o botão do memorial travado sem o Conferi', async () => {
    await montarDocs();
    clicar(aba('6a'));
    const corpo = corpoAberto();
    const bloco = corpo.querySelector('.bloco')!;
    expect(bloco.querySelector('.bloco-cab .contagem')!.textContent).toMatch(/^\d+ de \d+ com imagem$/);
    expect(bloco.querySelectorAll('.fig').length).toBeGreaterThan(0);
    expect(botaoPor('baixar-figuras').disabled).toBe(true);
    const conferi = raiz.querySelector<HTMLInputElement>('[data-foco="conferi-figuras"]')!;
    conferi.checked = true;
    conferi.dispatchEvent(new Event('change', { bubbles: true }));
    expect(botaoPor('baixar-figuras').disabled).toBe(false);
  });

  it('aba Planta: o pacote da planta baixa como hoje', async () => {
    await montarDocs();
    const espia = vi.spyOn(kit, 'baixarPlanta').mockResolvedValue({ nome: '0000000001 PLANTA.zip', bytes: new Uint8Array([1]), avisos: [] } as never);
    // fixture: uma folha calculada, para o botão do pacote ficar habilitado
    const lerReal = kit.ler.bind(kit);
    vi.spyOn(kit, 'ler').mockImplementation(() => ({ ...lerReal(), planta: { folhas: [{ numero: 1, escala: 5000, caixa: [0, 0, 1, 1], grade: 100, detalhe: false, interferencias: [], continuacao: false }], avisos: [], interferencias: 0 } }));
    clicar(aba('6b'));
    const corpo = corpoAberto();
    expect(corpo.querySelector('.bloco .bloco-cab h2')).not.toBeNull();
    expect(corpo.querySelector('.bloco .baixa code')!.textContent).toBe('0000000001 PLANTA.zip');
    const b = botaoPor('planta:baixar') as HTMLButtonElement;
    expect(b.disabled).toBe(false);
    clicar(b);
    expect(espia).toHaveBeenCalledTimes(1);
    expect(botaoPor('seguir:6b')).not.toBeNull();
  });

  it('sem abas(): os passos 6, 6a e 6b continuam como details.passo', async () => {
    await montarDocs(() => false);
    expect(raiz.classList.contains('painel-abas')).toBe(false);
    expect([...raiz.querySelectorAll('details.passo')].map((d) => d.getAttribute('data-passo'))).toEqual(['6', '6a', '6b']);
    expect(raiz.querySelector('[role="tablist"]')).toBeNull();
  });
});

describe('painel em abas: aba SOP (fase Documentos)', () => {
  let kit: EstadoKit;
  let avisosPlanta: boolean[];
  let irParaChamado: string[];
  let temSop: boolean;
  const OUTRO = new TextEncoder().encode(texto([
    [0, 'SECTION'], [2, 'HEADER'], [9, '$ACADVER'], [1, 'AC1027'], [0, 'ENDSEC'], [0, 'SECTION'], [2, 'ENTITIES'],
    [0, 'LINE'], [8, 'LINHAMT'], [10, 500010], [20, 9500050], [11, 500050], [21, 9500050],
    [0, 'TEXT'], [8, 'ETIQ'], [10, 500030], [20, 9500052], [1, '(1)2AN00438'],
    [0, 'ENDSEC'], [0, 'EOF'],
  ]));
  // tudo inventado: rodovia reta no eixo X, rede BT paralela a 8 m do eixo (como em tests/painel-sop.test.ts)
  const MALHA_SOP: Malha = {
    tipo: 'SOP', nome: 'SOP.kml',
    linhas: [{ nome: 'CE-999', pts: [[0, 0], [3000, 0]], trecho: { kmIni: 10, kmFim: 13, situacao: 'SIMPLES', pavimento: 'PAV' } }],
  };
  const REDE_SOP = {
    origem: 'dxf',
    vaos: [{ id: 'v1', pts: [[263, 8], [324, 8]], camada: 'BT', tipo: 'BT', situacao: 'novo', motivo: '' }],
    postes: [{ id: 'P1', ponto: [263, 8], numero: 'P1', novo: true, coordEscrita: null, etiqueta: null }, { id: 'P2', ponto: [324, 8], numero: 'P2', novo: true, coordEscrita: null, etiqueta: null }],
  } as never;
  const montarSop = async () => {
    avisosPlanta = []; irParaChamado = [];
    const sop = criarPainelSop({
      estado: { ler: () => ({ rede: REDE_SOP, malhas: [MALHA_SOP], avisosFaixa: avisosFaixa(REDE_SOP, [MALHA_SOP]), projeto: { nome: 'obra.dxf', os: '0000000999', detalhe: '' } }) as never },
      guardados: guardadosVazios(), aoGuardar: async () => {}, baixar: () => {}, hoje: () => '2026-12-03',
    });
    sop.atualizar();
    estado = criarEstado({ lerAreas: async () => base });
    kit = criarEstadoKit(estado, { lerPdf: lerPdfNoNode, lerItensPdf: lerItensNoNode });
    const host = document.createElement('div');
    host.append(sop.el);
    criarPainelKit(raiz, kit, estado, {
      mostrar: (id) => ['6', '6a', '6b'].includes(id), abas: () => true, salvar: () => {},
      aoPlantaAberta: (a) => { avisosPlanta.push(a); }, irPara: (p) => { irParaChamado.push(p); },
      abaExterna: { id: 'sop', rotulo: 'SOP', legenda: () => sop.legenda(), existe: () => temSop && sop.existe(), elemento: host },
      temAbaSop: () => temSop && sop.existe(),
    });
    await estado.carregarKmz(new Uint8Array([1]), 'Areas.kmz');
    await estado.carregarProjeto(OUTRO, 'obra.dxf', '0000000001');
    return { sop, host };
  };
  const botaoPor = (foco: string) => raiz.querySelector<HTMLButtonElement>(`[data-foco="${foco}"]`)!;

  it('a aba SOP vem depois da Planta, só quando a SOP existe, com a legenda dela', async () => {
    temSop = false;
    const { sop } = await montarSop();
    expect(abas().map((b) => b.firstChild!.textContent)).toEqual(['Baixar', 'Figuras', 'Planta']);
    temSop = true;
    sop.atualizar();
    clicar(aba('6'));
    expect(abas().map((b) => b.firstChild!.textContent)).toEqual(['Baixar', 'Figuras', 'Planta', 'SOP']);
    expect(aba('sop').querySelector('small')!.textContent).toBe('1 rodovia');
    expect(aba('sop').getAttribute('aria-controls')).toBe('painel-sop');
    expect(aba('sop').getAttribute('data-foco')).toBe('aba:sop');
  });

  it('trocar para a aba Baixar e voltar devolve o mesmo nó da SOP com o texto digitado na largura', async () => {
    temSop = true;
    const { sop } = await montarSop();
    clicar(aba('sop'));
    expect(painelAberto().map((p) => p.id)).toEqual(['painel-sop']);
    const largura = () => raiz.querySelector<HTMLInputElement>('input[aria-label="Largura da faixa da CE-999, em metros"]')!;
    expect(painelAberto()[0].contains(sop.el)).toBe(true);
    const campo = largura();
    campo.value = '27';
    clicar(aba('6'));
    expect(painelAberto().map((p) => p.id)).toEqual(['painel-6']);
    expect(sop.el.isConnected).toBe(false);
    clicar(aba('sop'));
    expect(painelAberto()[0].contains(sop.el)).toBe(true);
    expect(largura()).toBe(campo);
    expect(largura().value).toBe('27');
  });

  it('setas e End chegam à aba SOP', async () => {
    temSop = true;
    await montarSop();
    aba('6b').focus();
    tecla(aba('6b'), 'ArrowRight');
    expect(document.activeElement).toBe(aba('sop'));
    tecla(aba('sop'), 'ArrowRight');
    expect(document.activeElement).toBe(aba('6'));
  });

  it('Planta com SOP: Seguir para a SOP abre a aba SOP e sai da Planta avisando o mapa', async () => {
    temSop = true;
    await montarSop();
    clicar(aba('6b'));
    expect(botaoPor('seguir:6b').textContent).toBe('Seguir para a SOP');
    clicar(botaoPor('seguir:6b'));
    expect(aba('sop').getAttribute('aria-selected')).toBe('true');
    expect(painelAberto().map((p) => p.id)).toEqual(['painel-sop']);
    expect(irParaChamado).toEqual([]);
    expect(avisosPlanta).toEqual([true, false]);
  });

  it('sem a aba SOP, Seguir da Planta continua levando à fase Kit', async () => {
    temSop = false;
    await montarSop();
    clicar(aba('6b'));
    clicar(botaoPor('seguir:6b'));
    expect(irParaChamado).toEqual(['7']);
  });

  it('a aba SOP também não aparece fora do modo abas nem fora da fase Documentos', async () => {
    temSop = true;
    const { sop } = await montarSop();
    expect(sop.existe()).toBe(true);
    raiz.replaceChildren();
    criarPainelKit(raiz, kit, estado, {
      mostrar: (id) => ['2', '3', '4'].includes(id), abas: () => true, salvar: () => {},
      abaExterna: { id: 'sop', rotulo: 'SOP', legenda: () => '', existe: () => true, elemento: document.createElement('div') },
    });
    expect(abas().map((b) => b.id)).not.toContain('aba-sop');
  });
});

describe('painel em abas: fase Kit (7, 8)', () => {
  let kit: EstadoKit;
  const OBRA = new TextEncoder().encode(texto([
    [0, 'SECTION'], [2, 'HEADER'], [9, '$ACADVER'], [1, 'AC1027'], [0, 'ENDSEC'], [0, 'SECTION'], [2, 'ENTITIES'],
    [0, 'LINE'], [8, 'LINHAMT'], [10, 500010], [20, 9500050], [11, 500050], [21, 9500050],
    [0, 'TEXT'], [8, 'ETIQ'], [10, 500030], [20, 9500052], [1, '(1)2AN00438'],
    [0, 'ENDSEC'], [0, 'EOF'],
  ]));
  const montarKit = async (comCaso = true) => {
    estado = criarEstado({ lerAreas: async () => base });
    kit = criarEstadoKit(estado, { lerPdf: lerPdfNoNode, lerItensPdf: lerItensNoNode });
    criarPainelKit(raiz, kit, estado, { mostrar: (id) => ['7', '8'].includes(id), abas: () => true, salvar: () => {} });
    await estado.carregarKmz(new Uint8Array([1]), 'Areas.kmz');
    if (comCaso) await estado.carregarProjeto(OBRA, 'obra.dxf', '0000000001');
  };
  const esperar = () => new Promise((r) => setTimeout(r, 30));

  it('sem caso: Montar com aria-disabled e a legenda "depois do caso"; Conferir um zip aberta', async () => {
    await montarKit(false);
    expect(abas().map((b) => b.firstChild!.textContent)).toEqual(['Montar', 'Conferir um zip']);
    expect(aba('7').getAttribute('aria-disabled')).toBe('true');
    expect(aba('7').querySelector('small')!.textContent).toBe('depois do caso');
    expect(aba('8').hasAttribute('aria-disabled')).toBe(false);
    expect(aba('8').getAttribute('aria-selected')).toBe('true');
    expect(painelAberto().map((p) => p.id)).toEqual(['painel-8']);
  });

  it('com caso: abre Montar e há um só tabpanel', async () => {
    await montarKit();
    expect(abas().map((b) => b.firstChild!.textContent)).toEqual(['Montar', 'Conferir um zip']);
    expect(aba('7').getAttribute('aria-selected')).toBe('true');
    expect(aba('8').getAttribute('aria-selected')).toBe('false');
    expect(painelAberto()).toHaveLength(1);
    expect(painelAberto()[0].id).toBe('painel-7');
    expect(raiz.querySelector('details.passo')).toBeNull();
  });

  it('trocar para Conferir e voltar mantém os arquivos soltos e a conferência', async () => {
    await montarKit();
    const entrada = painelAberto()[0].querySelector<HTMLInputElement>('input[type="file"]')!;
    Object.defineProperty(entrada, 'files', { value: [new File([new Uint8Array([1])], 'ART contrato.pdf')], configurable: true });
    entrada.dispatchEvent(new Event('change', { bubbles: true }));
    await esperar();
    expect(kit.ler().soltos.map((s) => s.nome)).toEqual(['ART contrato.pdf']);
    clicar(aba('8'));
    expect(painelAberto().map((p) => p.id)).toEqual(['painel-8']);
    const ev = new Event('drop', { bubbles: true, cancelable: true });
    (ev as unknown as { dataTransfer: unknown }).dataTransfer = { files: [new File(['isto não é zip'], 'lixo.zip')] };
    painelAberto()[0].querySelector('label.soltar')!.dispatchEvent(ev);
    await esperar();
    expect(painelAberto()[0].querySelector('.arquivo .nome')!.textContent).toBe('lixo.zip');
    clicar(aba('7'));
    expect(painelAberto().map((p) => p.id)).toEqual(['painel-7']);
    expect(kit.ler().soltos.map((s) => s.nome)).toEqual(['ART contrato.pdf']);
    expect(painelAberto()[0].textContent).toContain('ART contrato.pdf');
    clicar(aba('8'));
    expect(painelAberto()[0].querySelector('.arquivo .nome')!.textContent).toBe('lixo.zip');
  });
});
