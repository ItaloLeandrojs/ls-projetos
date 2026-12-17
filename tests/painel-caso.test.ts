// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { criarEstado, ERRO_AVISO_VERMELHO, type Estado } from '../src/tela/estado.ts';
import { blocoAviso, criarPainel } from '../src/tela/painel.ts';
import type { AreaProtegida, BaseAreas } from '../src/nucleo/areas.ts';
import type { Pt } from '../src/nucleo/tipos.ts';
import type { Malha, TipoMalha } from '../src/nucleo/faixa.ts';
import { readdirSync, readFileSync } from 'node:fs';
import { PORQUE_AVISO, TEXTOS } from '../src/regras/textos.ts';
import { abrirZip } from '../src/nucleo/zip.ts';

// tudo inventado, perto de (500000, 9500000)
const ret = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]];
const area = (id: number, nome: string, pasta: string[], x0: number, y0: number, x1: number, y1: number): AreaProtegida => ({
  id, nome, pasta, atributos: {}, poligonos: [[ret(x0, y0, x1, y1)]], linhas: [], caixa: [x0, y0, x1, y1],
});
const UC = area(1, 'UC Inventada', ['Unidade de Conservação Estadual', 'Uso Sustentável'], 500000, 9500000, 500200, 9500100);
const DNOCS = area(4, 'Perimetro Inventado', ['Perímetros Irrigados DNOCS'], 500000, 9500000, 500200, 9500100);
const ACUDE = area(3, 'Acude Inventado', ['Recursos Hídricos - COGERH', 'Açudes Monitorados'], 500170, 9500000, 500270, 9500100);
const BASE: BaseAreas = {
  revisao: '1', data: '01/01/2024', areas: [UC, DNOCS, ACUDE],
  municipios: [area(2, 'Cidade Teste', ['Municípios_CE'], 495000, 9495000, 505000, 9505000)],
};

type Par = [number, string | number];
const texto = (pares: Par[]) => pares.map(([c, v]) => `${String(c).padStart(3)}\n${v}`).join('\n') + '\n';
const DXF = new TextEncoder().encode(texto([
  [0, 'SECTION'], [2, 'HEADER'], [9, '$ACADVER'], [1, 'AC1027'], [0, 'ENDSEC'], [0, 'SECTION'], [2, 'ENTITIES'],
  [0, 'LINE'], [8, 'LINHAMT'], [10, 500010], [20, 9500050], [11, 500110], [21, 9500050],
  [0, 'TEXT'], [8, 'ETIQ'], [10, 500060], [20, 9500052], [1, '(1)2AN004'],
  [0, 'ENDSEC'], [0, 'EOF'],
]));

let raiz: HTMLElement;
let estado: Estado;
const salvos: { nome: string; conteudo: Uint8Array | string }[] = [];
const salvar = (nome: string, conteudo: Uint8Array | string) => { salvos.push({ nome, conteudo }); };
const passo = (n: number) => raiz.querySelectorAll('details.passo')[n - 1] as HTMLDetailsElement;
const clicarPasso = (n: number) => passo(n).querySelector('summary')!.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
const botao = (rotulo: string): HTMLButtonElement =>
  [...raiz.querySelectorAll('button')].find((b) => b.textContent === rotulo) as HTMLButtonElement;

// malha inventada: a SOP com uma estrada longe da obra, ou sem linha nenhuma
const malhaLonge: Malha = { tipo: 'SOP', nome: 'SOP.kml', linhas: [{ nome: 'CE-000', pts: [[500000, 9510000], [500200, 9510000]] }] };
const malhaPerto: Malha = { tipo: 'SOP', nome: 'SOP.kml', linhas: [{ nome: 'CE-999', pts: [[499900, 9500070], [500300, 9500070]] }] };

// com malha longe da obra por padrão, para os avisos da faixa não entrarem nas outras contas
async function noCaso(malha: Malha | null = malhaLonge, base: BaseAreas = BASE) {
  const lerMalha = async (_b: Uint8Array, _n: string, tipo: TipoMalha): Promise<Malha> => ({ ...(tipo === 'FERROVIA' ? malhaLonge : (malha ?? malhaLonge)), tipo });
  estado = criarEstado({ lerAreas: async () => base, lerMalha });
  criarPainel(raiz, estado, { salvar });
  await estado.carregarKmz(new Uint8Array([1]), 'Areas_Rev1.kmz');
  if (malha) {
    // DNIT e SOP carregadas (a DNIT com a mesma linha) e a ferrovia longe: não sai o amarelo de malha que falta
    await estado.carregarMalha(new Uint8Array([1]), 'DNIT.kml', 'DNIT');
    await estado.carregarMalha(new Uint8Array([1]), 'SOP.kml', 'SOP');
    await estado.carregarMalha(new Uint8Array([1]), 'FERROVIA.kml', 'FERROVIA');
  }
  await estado.carregarProjeto(DXF, 'obra.dxf', '0000000001');
  botao('Rede confirmada, seguir').click();
  botao('Seguir para o caso').click();
}

beforeEach(() => {
  document.body.innerHTML = '<div id="passos"></div>';
  raiz = document.getElementById('passos')!;
  salvos.length = 0;
});

describe('painel: caso', () => {
  it('"ver o caso" fecha o passo 3, abre o 5 e o passo 3 vira resumo', async () => {
    await noCaso();
    expect(passo(3).hasAttribute('open')).toBe(false);
    expect(passo(5).hasAttribute('open')).toBe(true);
    expect(passo(5).querySelectorAll('.cartao').length).toBeGreaterThan(0);
  });

  it('cartão mostra "Protocolar em" e "Anuência", com a nota de a confirmar no DNOCS', async () => {
    await noCaso();
    const cartoes = [...passo(5).querySelectorAll('article.cartao')];
    const uc = cartoes.find((c) => c.textContent!.includes('UC Inventada'))!;
    expect(uc.textContent).toContain('Protocolar em: SEMACE');
    expect(uc.textContent).toContain('Anuência: SEMA');
    expect(uc.textContent).not.toContain('a confirmar');
    const dnocs = cartoes.find((c) => c.textContent!.includes('Perimetro Inventado'))!;
    expect(dnocs.textContent).toContain('Protocolar em: Município · Anuência: DNOCS');
    expect(dnocs.textContent).toContain('Município a confirmar');
    expect(dnocs.className).toContain('atencao');
  });

  it('o cartão tem o nome exato da área, os metros e os hectares do padrão', async () => {
    await noCaso();
    const uc = [...passo(5).querySelectorAll('article.cartao')].find((c) => c.textContent!.includes('UC Inventada'))!;
    expect(uc.querySelector('h2')!.textContent).toBe('UC Inventada');
    expect(uc.querySelector('.nums')!.textContent).toContain('100 m');
    expect(uc.querySelector('.ha')!.textContent).toContain('0,0600 ha'); // 100 m × 6 m
  });

  it('a APP proposta traz "O que é / Por que importa / O que fazer" visíveis e a largura a confirmar', async () => {
    await noCaso();
    const app = passo(5).querySelector('.aviso.amarelo')!;
    expect(app.textContent).toContain('O que é');
    expect(app.textContent).toContain('Por que importa');
    expect(app.textContent).toContain('O que fazer');
    expect(app.textContent).toContain('Largura padrão de 100 m: a confirmar com o P&M.');
    expect(passo(5).querySelectorAll('.cod')).toHaveLength(1); // o cartão de APP faz o papel do APP_POSSIVEL
    expect(passo(5).querySelector('.cod')!.textContent).toBe('APP_POSSIVEL');
  });

  it('confirmar a APP vira cartão confirmado, e desfazer volta', async () => {
    await noCaso();
    expect(passo(5).querySelector('.pilula.am')!.textContent).toBe('1 avisos para conferir');
    botao('Confirmar APP').click();
    expect(estado.ler().apps[0].resposta).toBe('confirmada');
    expect(passo(5).textContent).toContain('APP confirmada: Acude Inventado');
    expect(passo(5).querySelector('.pilula.am')).toBeNull();
    botao('Desfazer').click();
    expect(estado.ler().apps[0].resposta).toBe('pendente');
  });

  it('APP vazia mostra o erro do núcleo e continua pendente', async () => {
    await noCaso();
    const campo = passo(5).querySelector<HTMLInputElement>('.larg input')!;
    campo.value = '1e-12';
    campo.dispatchEvent(new Event('input', { bubbles: true }));
    botao('Confirmar APP').click();
    expect(passo(5).querySelector('.erro')!.textContent).toBe('A APP ficou vazia. Aumente a largura e tente de novo.');
    expect(estado.ler().appsPendentes).toBe(1);
  });

  it('copiar resumo usa a área de transferência; se falhar, seleciona o texto para Ctrl+C', async () => {
    await noCaso();
    const escrever = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: escrever }, configurable: true });
    botao('Copiar resumo').click();
    await new Promise((r) => setTimeout(r, 0));
    expect(escrever).toHaveBeenCalledOnce();
    expect(escrever.mock.calls[0][0]).toContain('OS 0000000001');
    expect(passo(5).textContent).toContain('Resumo copiado.');

    Object.defineProperty(navigator, 'clipboard', { value: { writeText: vi.fn().mockRejectedValue(new Error('negado')) }, configurable: true });
    botao('Copiar resumo').click();
    await new Promise((r) => setTimeout(r, 0));
    expect(passo(5).textContent).toContain('use Ctrl+C');
    expect(window.getSelection()!.toString()).toContain('OS 0000000001');
  });
});

describe('painel: baixar', () => {
  it('desligado com APP sem resposta, e com o aviso', async () => {
    await noCaso();
    botao('Seguir para baixar').click();
    expect(passo(6).hasAttribute('open')).toBe(true);
    expect(botao('Baixar KML e SHP').disabled).toBe(true);
    expect(botao('Abrir no Google Earth').disabled).toBe(true);
    expect(passo(6).textContent).toContain('Responda as APPs propostas antes de baixar');
  });

  it('depois de responder, baixa o zip e o KML com os nomes do kit', async () => {
    await noCaso();
    botao('Confirmar APP').click();
    botao('Seguir para baixar').click();
    expect(botao('Baixar KML e SHP').disabled).toBe(false);
    botao('Baixar KML e SHP').click();
    expect(salvos[0].nome).toBe('kit-0000000001-espacial.zip');
    expect(abrirZip(salvos[0].conteudo as Uint8Array).some((a) => a.caminho.includes('REDE EM APP'))).toBe(true);
    botao('Abrir no Google Earth').click();
    expect(salvos[1].nome).toBe('0000000001 UNIFICADO.kml');
    expect(typeof salvos[1].conteudo).toBe('string');
  });
});

describe('painel: conferir um zip', () => {
  const soltar = (f: File) => {
    const alvo = passo(7).querySelector('label.soltar')!;
    const ev = new Event('drop', { bubbles: true, cancelable: true });
    (ev as unknown as { dataTransfer: unknown }).dataTransfer = { files: [f] };
    alvo.dispatchEvent(ev);
  };
  const esperar = () => new Promise((r) => setTimeout(r, 30));

  it('zip do próprio site: itens verdes e nenhum vermelho de par ou de lugar', async () => {
    await noCaso();
    botao('Confirmar APP').click();
    const zip = estado.baixarPacote().bytes;
    clicarPasso(7);
    soltar(new File([zip as BlobPart], 'kit.zip'));
    await esperar();
    expect(passo(7).querySelectorAll('.item').length).toBeGreaterThan(0);
    const ruins = [...passo(7).querySelectorAll('.item.vermelho')].filter((i) => /NO_LUGAR|PAR|TIPO|COMPRIMENTO/.test(i.textContent!));
    expect(ruins).toHaveLength(0);
    expect(passo(7).querySelector('.item.verde')).not.toBeNull();
  });

  it('arquivo que não é zip: item vermelho com "Como corrigir" visível, primeiro da lista', async () => {
    await noCaso();
    clicarPasso(7);
    soltar(new File(['isto não é zip'], 'lixo.zip'));
    await esperar();
    const v = passo(7).querySelector('.item')!;
    expect(v.classList.contains('vermelho')).toBe(true);
    expect(v.textContent).toContain('Como corrigir:');
  });
});

describe('painel: avisos e documentos', () => {
  it('todo código de aviso do núcleo e da tela tem "Por que importa"', () => {
    const codigos = new Set<string>();
    for (const dir of ['src/nucleo/', 'src/tela/']) {
      for (const f of readdirSync(dir)) {
        if (!f.endsWith('.ts')) continue;
        const txt = readFileSync(dir + f, 'utf-8');
        // avisos ({ codigo: 'X' }): todos os do núcleo e os da SOP criados na tela (os outros da tela trazem o próprio
        // "por que"); os itens da conferência também trazem o próprio e ficam de fora
        for (const m of txt.matchAll(/codigo: '([A-Z_]+)'/g)) if (dir === 'src/nucleo/' || m[1].startsWith('SOP_')) codigos.add(m[1]);
        // os criados pelo ajudante aviso('SOP_X', ...) da tela da SOP
        for (const m of txt.matchAll(/\baviso\('([A-Z_]+)'/g)) if (m[1].startsWith('SOP_')) codigos.add(m[1]);
      }
    }
    expect(codigos.size).toBeGreaterThan(8);
    expect(codigos.has('SOP_SEM_PLANILHA')).toBe(true);
    expect(codigos.has('SOP_FOTO_ILEGIVEL')).toBe(true);
    for (const c of codigos) expect(PORQUE_AVISO[c], c).toBeTruthy();
  });

  it('MT em assentamento: o cartão do caso diz os metros e que a dispensa é só para baixa tensão', async () => {
    const pa = area(9, 'PA INVENTADO', ['Assentamentos Rurais_CE'], 500000, 9500000, 500200, 9500100);
    await noCaso(malhaLonge, { ...BASE, areas: [pa] });
    const cartao = [...passo(5).querySelectorAll('.aviso.amarelo')].find((a) => a.textContent!.includes('ASSENTAMENTO_MT'))!;
    expect(cartao.querySelector('h2')!.textContent).toContain('Rede nova em assentamento (INCRA)');
    expect([...cartao.querySelectorAll('dd')].map((d) => d.textContent)).toEqual([
      'A rede nova cruza o assentamento "PA INVENTADO", e esta obra tem 100 m de MT ou conjugada no assentamento.',
      'A dispensa da Nota 9491 vale só para baixa tensão.',
      'Siga com o processo e confirme com o validador.',
    ]);
  });

  it('BT em assentamento: o cartão traz o texto aprovado e nunca diz que não precisa de processo', () => {
    const cartao = blocoAviso({ nivel: 'amarelo', codigo: 'ASSENTAMENTO_BT', texto: 'A rede nova cruza o assentamento "PA INVENTADO".', comoCorrigir: TEXTOS.assentamentoBt });
    expect(cartao.querySelector('h2')!.textContent).toContain('Rede nova em assentamento (INCRA)');
    const dd = [...cartao.querySelectorAll('dd')].map((d) => d.textContent);
    expect(dd[1]).toBe('A Nota Informativa 9491 do INCRA e o e-mail da Enel de 22/12/2025 dispensam a consulta ao INCRA quando a rede é só de baixa tensão, o assentamento é federal e o solicitante é beneficiário da reforma agrária ou tem CCU, TD ou CDRU.');
    expect(dd[2]).toContain('confirme com o validador antes de decidir sobre o kit');
    expect(cartao.textContent!.toLowerCase()).not.toContain('não precisa de processo');
  });

  it('o aviso vermelho de bloqueio mostra "Por que importa"', async () => {
    estado = criarEstado({ lerAreas: async () => BASE });
    criarPainel(raiz, estado, { salvar });
    await estado.carregarKmz(new Uint8Array([1]), 'Areas_Rev1.kmz');
    const longe = new TextEncoder().encode(texto([
      [0, 'SECTION'], [2, 'ENTITIES'], [0, 'LINE'], [8, 'LINHAMT'], [10, 0], [20, 0], [11, 40], [21, 0],
      [0, 'TEXT'], [8, 'ETIQ'], [10, 20], [20, 2], [1, '(1)2AN004'], [0, 'ENDSEC'], [0, 'EOF'],
    ]));
    await estado.carregarProjeto(longe, 'obra.dxf', '0000000001');
    expect(passo(3).querySelector('.aviso.vermelho')!.textContent).toContain('Por que importa');
  });

  it('duas águas, uma confirmada e outra sem resposta: o cartão da segunda continua e o aviso não some', async () => {
    const acude2 = area(5, 'Lagoa Inventada', ['Recursos Hídricos - COGERH', 'Açudes Monitorados'], 499860, 9500000, 499960, 9500100);
    estado = criarEstado({ lerAreas: async () => ({ ...BASE, areas: [UC, ACUDE, acude2] }) });
    criarPainel(raiz, estado, { salvar });
    await estado.carregarKmz(new Uint8Array([1]), 'Areas_Rev1.kmz');
    await estado.carregarProjeto(DXF, 'obra.dxf', '0000000001');
    botao('Rede confirmada, seguir').click();
    botao('Seguir para o caso').click();
    expect(estado.ler().apps).toHaveLength(2);
    const i = estado.ler().apps.findIndex((a) => a.proposta.agua.id === 3);
    estado.confirmarApp(i, 100);
    expect(estado.ler().apps[1 - i].resposta).toBe('pendente');
    expect(passo(5).textContent).toContain('Lagoa Inventada');
    expect(passo(5).textContent).toContain('Rede nova a menos de 100 m de Lagoa Inventada.');
    expect(passo(5).textContent).toContain('APP confirmada: Acude Inventado');
  });

  it('zip sem documentos: frase explicando, e os vermelhos continuam', async () => {
    await noCaso();
    botao('Confirmar APP').click();
    const zip = estado.baixarPacote().bytes;
    clicarPasso(7);
    const ev = new Event('drop', { bubbles: true, cancelable: true });
    (ev as unknown as { dataTransfer: unknown }).dataTransfer = { files: [new File([zip as BlobPart], 'kit.zip')] };
    passo(7).querySelector('label.soltar')!.dispatchEvent(ev);
    await new Promise((r) => setTimeout(r, 30));
    expect(passo(7).textContent).toContain('Este zip só tem a parte espacial (KML e SHP). Junte memorial, ART, CVT, planta e projeto antes de mandar ao órgão.');
    expect(passo(7).querySelector('.item.vermelho')).not.toBeNull();
  });
});

describe('painel: avisos da rede no caso', () => {
  it('sem rede nova: o vermelho aparece no passo 5, conta para conferir, vai ao resumo e trava o baixar', async () => {
    await noCaso();
    estado.marcarVao(estado.ler().rede!.vaos[0].id, { situacao: 'existente' });
    expect(estado.ler().caso!.avisos.map((a) => a.codigo)).toEqual(['SEM_REDE_NOVA']);
    expect(passo(5).hasAttribute('open')).toBe(true);
    const p5 = passo(5);
    expect([...p5.querySelectorAll('.aviso.vermelho .cod')].map((c) => c.textContent)).toEqual(['SEM_REDE_NOVA']);
    expect(p5.querySelector('.pilula.am')!.textContent).toBe('1 avisos para conferir');
    expect(p5.querySelector('.resumo-txt')!.textContent).toContain('Aviso: Nenhuma rede nova marcada.');
    clicarPasso(6);
    expect(botao('Baixar KML e SHP').disabled).toBe(true);
    expect(botao('Abrir no Google Earth').disabled).toBe(true);
    expect(passo(6).textContent).toContain(ERRO_AVISO_VERMELHO);
    expect(passo(6).querySelector('summary')!.textContent).toContain('resolva os avisos vermelhos antes');
    expect(() => estado.baixarPacote()).toThrow(ERRO_AVISO_VERMELHO);
    expect(() => estado.baixarGoogleEarth()).toThrow(ERRO_AVISO_VERMELHO);
  });

  it('vão novo sem tipo: aparece no passo 5 e no resumo, e trava o baixar até ganhar tipo', async () => {
    await noCaso();
    const id = estado.ler().rede!.vaos[0].id;
    estado.marcarVao(id, { tipo: null });
    expect([...passo(5).querySelectorAll('.aviso.vermelho .cod')].map((c) => c.textContent)).toContain('VAO_SEM_TIPO');
    expect(passo(5).textContent).toContain('1 vão novo sem tipo ficou fora da conta');
    expect(passo(5).querySelector('.resumo-txt')!.textContent).toContain('Aviso: 1 vão novo sem tipo ficou fora da conta');
    clicarPasso(6);
    expect(botao('Baixar KML e SHP').disabled).toBe(true);
    estado.marcarVao(id, { tipo: 'MT' });
    estado.confirmarApp(0, 100);
    expect(botao('Baixar KML e SHP').disabled).toBe(false);
  });
});

describe('painel: faixa de domínio', () => {
  it('sem malha carregada, o passo 5 mostra os amarelos pedindo as malhas e o resumo repete', async () => {
    await noCaso(null);
    expect(estado.ler().avisosFaixa.map((a) => a.codigo)).toEqual(['FAIXA_SEM_MALHA', 'FAIXA_SEM_FERROVIA']);
    const codigos = [...passo(5).querySelectorAll('.cod')].map((c) => c.textContent);
    expect(codigos).toContain('FAIXA_SEM_MALHA');
    expect(codigos).toContain('FAIXA_SEM_FERROVIA');
    expect(passo(5).textContent).toContain('Ferrovia não conferida');
    expect(passo(5).querySelector('.resumo-txt')!.textContent).toContain('Aviso: Faixa de ferrovia não conferida: carregue a malha de ferrovia');
    expect(passo(5).textContent).toContain('Carregue as malhas DNIT e SOP para conferir a faixa de domínio');
    expect(passo(5).querySelector('.resumo-txt')!.textContent).toContain('Aviso: Carregue as malhas DNIT e SOP');
  });

  it('malha a 20 m da rede: aviso da rodovia com metros e faixa, no cartão e no resumo', async () => {
    await noCaso(malhaPerto);
    const aviso = estado.ler().avisosFaixa;
    expect(aviso).toHaveLength(2); // a DNIT (mesma linha) e a SOP
    expect(aviso[1].texto).toBe('precisa de processo DNIT/SOP: CE-999, 100 m de rede dentro da faixa de 35 m');
    expect(passo(5).textContent).toContain('CE-999, 100 m de rede dentro da faixa de 35 m');
    expect(passo(5).querySelector('.resumo-txt')!.textContent).toContain('Aviso: precisa de processo DNIT/SOP: CE-999');
  });

  it('o passo 1 mostra as três zonas de malha e, depois de lida, o arquivo com o número de linhas', async () => {
    await noCaso(malhaPerto);
    clicarPasso(1);
    expect(passo(1).querySelectorAll('input[aria-label^="Escolher a malha"]')).toHaveLength(0); // as três já lidas
    expect(passo(1).textContent).toContain('SOP (rodovias estaduais) · 1 linhas');
    expect(passo(1).textContent).toContain('Ferrovia · 1 linhas');
  });
});


// ---- Margem do rio (17/12/2026) ----
import { ERRO_MARGEM_CRUZA, ERRO_SEM_LARGURA_RIO, ERRO_LARGURA_RIO, TEXTOS_MARGEM as TM } from '../src/regras/textos-margem.ts';

describe('painel: cartão do rio', () => {
  // rio reto a 40 m do fim da rede
  const RIO: AreaProtegida = {
    id: 7, nome: 'Rio Inventado', pasta: ['Recursos Hídricos - COGERH', 'Rede Hidrográfica'], atributos: {},
    poligonos: [], linhas: [[[500150, 9499000], [500150, 9501000]]], caixa: [500150, 9499000, 500150, 9501000],
  };
  const noRio = () => noCaso(malhaLonge, { ...BASE, areas: [RIO] });
  const cartao = () => [...passo(5).querySelectorAll<HTMLElement>('.cartao-rio')].at(-1)!;
  const campo = (rotulo: string) => [...cartao().querySelectorAll('label')].find((l) => l.textContent!.includes(rotulo))!.querySelector('input')!;
  const escrever = (rotulo: string, t: string) => { const c = campo(rotulo); c.focus(); c.value = t; c.dispatchEvent(new Event('input', { bubbles: true })); };
  const doCartao = (rotulo: string) => [...cartao().querySelectorAll('button')].find((b) => b.textContent === rotulo);

  it('sem a largura do rio, Confirmar APP fica desligado e o cartão diz por quê', async () => {
    await noRio();
    expect(cartao().querySelector('h2')!.textContent).toContain('Possível APP: Rio Inventado');
    expect(cartao().textContent).toContain('Arraste as bolinhas até a beira do rio mais perto da rede.');
    expect(campo(TM.larguraRio).value).toBe('');
    expect(doCartao('Confirmar APP')!.disabled).toBe(true);
    expect(cartao().textContent).toContain(ERRO_SEM_LARGURA_RIO);
    expect(cartao().textContent).not.toContain('Rede dentro da APP');
  });

  it('com 15 m de rio, a faixa mostra 50, as medidas aparecem e a confirmação vale o que está na tela', async () => {
    await noRio();
    escrever(TM.larguraRio, '1');
    expect(campo(TM.faixa).value).toBe('30');
    escrever(TM.larguraRio, '15');
    expect(document.activeElement).toBe(campo(TM.larguraRio)); // digitar não tira o cursor do campo
    expect(campo(TM.faixa).value).toBe('50');
    escrever(TM.larguraRio, '16'); // borda a 32 m do fim da rede: 18 m de rede na faixa de 50
    expect(cartao().textContent).toContain('Rede dentro da APP: 18 m');
    expect(cartao().textContent).toMatch(/Área: 0,\d+ ha/);
    escrever(TM.faixa, '40');
    expect(cartao().textContent).toContain('Rede dentro da APP: 8 m');
    doCartao('Confirmar APP')!.click();
    expect(estado.ler().apps[0]).toMatchObject({ resposta: 'confirmada', proposta: { largura: 40 } });
    expect(cartao().textContent).toContain('APP confirmada: Rio Inventado');
    expect(cartao().textContent).toContain('Rede dentro da APP: 8 m');
  });

  it('campo apagado ou com letra desliga a confirmação, mesmo com uma largura já aceita antes', async () => {
    await noRio();
    escrever(TM.larguraRio, '15');
    expect(doCartao('Confirmar APP')!.disabled).toBe(false);
    escrever(TM.larguraRio, '');
    expect(campo(TM.larguraRio).value).toBe('');
    expect(doCartao('Confirmar APP')!.disabled).toBe(true);
    expect(cartao().textContent).toContain(ERRO_SEM_LARGURA_RIO);
    escrever(TM.larguraRio, 'abc');
    expect(doCartao('Confirmar APP')!.disabled).toBe(true);
    expect(cartao().textContent).toContain(ERRO_LARGURA_RIO);
    escrever(TM.larguraRio, '15,5');
    expect(campo(TM.larguraRio).value).toBe('15,5');
    expect(estado.ler().apps[0].proposta.margem!.larguraRio).toBe(15.5);
    expect(doCartao('Confirmar APP')!.disabled).toBe(false);
  });

  it('margem que se cruza: o cartão avisa e não deixa confirmar', async () => {
    await noRio();
    escrever(TM.larguraRio, '15');
    estado.mudarMargem(0, [[500130, 9499900], [500130, 9500100], [500170, 9500100], [500170, 9500000], [500100, 9500000]]);
    expect(cartao().textContent).toContain(ERRO_MARGEM_CRUZA);
    expect(doCartao('Confirmar APP')!.disabled).toBe(true);
  });

  it('"Voltar à sugestão" só no rio que tem sugestão e foi mexido; "Remover" e o nome só no marcado à mão', async () => {
    await noRio();
    expect(doCartao('Voltar à sugestão')).toBeUndefined();
    expect(doCartao('Remover')).toBeUndefined();
    expect(cartao().textContent).not.toContain(TM.nomeRio);
    doCartao('Trocar de lado')!.click();
    expect(doCartao('Voltar à sugestão')).toBeDefined();
    doCartao('Voltar à sugestão')!.click();
    expect(doCartao('Voltar à sugestão')).toBeUndefined();
    expect(estado.ler().apps[0].proposta.margem!.ajustada).toBe(false);

    botao('Marcar um rio').click();
    expect(estado.ler().modoMapa).toEqual({ t: 'margem', id: null, pts: [] });
    expect(passo(5).textContent).toContain(TM.desenhando);
    estado.clicarNoMapa([500130, 9499900]);
    estado.clicarNoMapa([500130, 9500200]);
    botao('Fechar a margem').click();
    expect(estado.ler().apps).toHaveLength(2);
    expect(doCartao('Voltar à sugestão')).toBeUndefined();
    escrever(TM.nomeRio, 'Jaguaribinho');
    expect(campo(TM.nomeRio).value).toBe('Jaguaribinho');
    expect(cartao().querySelector('h2')!.textContent).toContain('Possível APP: Rio Jaguaribinho');
    doCartao('Remover')!.click();
    expect(estado.ler().apps).toHaveLength(1);
  });

  it('rio que precisa ser conferido de novo e rio com outra linha perto: o cartão diz, também depois de confirmado', async () => {
    const paralelo = { ...RIO, linhas: [...RIO.linhas, [[500160, 9499000], [500160, 9501000]] as Pt[]] };
    await noCaso(malhaLonge, { ...BASE, areas: [paralelo] });
    expect(cartao().querySelector('.falta.trechos')!.textContent).toBe(TM.outrosTrechos);
    escrever(TM.larguraRio, '15');
    doCartao('Confirmar APP')!.click();
    expect(cartao().querySelector('.falta.trechos')!.textContent).toBe(TM.outrosTrechos);
    expect(cartao().textContent).not.toContain(TM.revisar);
    // a rede cresce para fora da área em que o rio foi confirmado
    estado.ler().apps[0].revisar = true;
    doCartao('Desfazer')!.click();
    expect(cartao().textContent).not.toContain(TM.revisar); // quem desfaz já sabe por quê
    estado.ler().apps[0].revisar = true;
    criarPainel(raiz, estado, { salvar });
    if (!passo(5).hasAttribute('open')) clicarPasso(5);
    expect(passo(5).textContent).toContain(TM.revisar);
  });

  it('margem fechada com um ponto só: o painel diz o que faltou', async () => {
    await noRio();
    doCartao('Redesenhar')!.click();
    estado.clicarNoMapa([500130, 9499900]);
    botao('Fechar a margem').click();
    expect(passo(5).textContent).toContain('A margem precisa de pelo menos 2 pontos.');
    doCartao('Redesenhar')!.click();
    botao('Cancelar').click();
    expect(estado.ler().modoMapa).toBeNull();
  });

  it('o cartão do açude continua como era', async () => {
    await noCaso();
    expect(passo(5).querySelectorAll('.cartao-rio')).toHaveLength(0);
    const c = [...passo(5).querySelectorAll<HTMLElement>('.aviso.amarelo')].find((x) => x.textContent!.includes('APP_POSSIVEL'))!;
    expect(c.querySelector('h2')!.textContent).toBe('Possível APPAPP_POSSIVEL');
    expect([...c.querySelectorAll('button')].map((b) => b.textContent)).toEqual(['Confirmar APP', 'Ver no mapa', 'Não é APP']);
    expect([...c.querySelectorAll('button')].some((b) => b.disabled)).toBe(false);
  });

  it('diz a distância da margem até a UC quando a UC está marcada', async () => {
    await noRio();
    document.body.innerHTML = '<div id="passos"></div>';
    raiz = document.getElementById('passos')!;
    criarPainel(raiz, estado, { salvar, uc: () => [500110, 9500050] });
    if (!passo(5).hasAttribute('open')) clicarPasso(5);
    escrever(TM.larguraRio, '16');
    expect(cartao().textContent).toContain('Margem até a UC: 32 m');
  });
});
