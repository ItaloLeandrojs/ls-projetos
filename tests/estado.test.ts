import { describe, expect, it } from 'vitest';
import { criarEstado, proximaMarca, ERRO_BASE_ANTIGA, ERRO_OS, ERRO_SEM_KMZ, type Armazem } from '../src/tela/estado.ts';
import { VERSAO_LEITURA } from '../src/nucleo/areas.ts';
import type { AreaProtegida, BaseAreas } from '../src/nucleo/areas.ts';
import type { Pt, Vao } from '../src/nucleo/tipos.ts';
import { deUtm } from '../src/nucleo/utm.ts';

// tudo inventado, perto de (500000, 9500000)
const retangulo = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]];
const area = (id: number, nome: string, pasta: string[], x0: number, y0: number, x1: number, y1: number): AreaProtegida => ({
  id, nome, pasta, atributos: {}, poligonos: [[retangulo(x0, y0, x1, y1)]], linhas: [], caixa: [x0, y0, x1, y1],
});
const UC = area(1, 'UC Inventada', ['Unidade de Conservação Estadual', 'Uso Sustentável'], 500000, 9500000, 500200, 9500100);
const BASE: BaseAreas = {
  revisao: '1', data: '01/01/2024', areas: [UC],
  municipios: [area(2, 'Cidade Teste', ['Municípios_CE'], 495000, 9495000, 505000, 9505000)],
};
const lerBase = async () => BASE;
const bytesDe = (t: string) => new TextEncoder().encode(t);

type Par = [number, string | number];
const texto = (pares: Par[]) => pares.map(([c, v]) => `${String(c).padStart(3)}\n${v}`).join('\n') + '\n';
const dxf = (e: Par[]) =>
  bytesDe(texto([[0, 'SECTION'], [2, 'HEADER'], [9, '$ACADVER'], [1, 'AC1027'], [0, 'ENDSEC'], [0, 'SECTION'], [2, 'ENTITIES'], ...e, [0, 'ENDSEC'], [0, 'EOF']]));
const lado = (a: Pt, b: Pt): Par[] => [[0, 'LINE'], [8, 'LINHAMT'], [10, a[0]], [20, a[1]], [11, b[0]], [21, b[1]]];
const etiqueta = (p: Pt): Par[] => [[0, 'TEXT'], [8, 'ETIQ'], [10, p[0]], [20, p[1] + 2], [1, '(1)2AN004']];

// dois vãos MT novos, de 40 m e 60 m, dentro da UC
const DXF_OBRA = dxf([
  ...lado([500010, 9500050], [500050, 9500050]), ...etiqueta([500030, 9500050]),
  ...lado([500050, 9500050], [500110, 9500050]), ...etiqueta([500080, 9500050]),
]);

async function comProjeto(arquivo = DXF_OBRA) {
  const e = criarEstado({ lerAreas: lerBase });
  await e.carregarKmz(bytesDe('x'), 'Areas_Rev1.kmz');
  await e.carregarProjeto(arquivo, 'obra.dxf', '0000000001');
  return e;
}

describe('estado: KMZ e projeto', () => {
  it('sem KMZ, o projeto não abre', async () => {
    const e = criarEstado({ lerAreas: lerBase });
    await e.carregarProjeto(DXF_OBRA, 'obra.dxf', '0000000001');
    expect(e.ler().rede).toBeNull();
    expect(e.ler().erro).toBe(ERRO_SEM_KMZ);
  });

  it('OS sem 10 dígitos não abre o projeto', async () => {
    const e = criarEstado({ lerAreas: lerBase });
    await e.carregarKmz(bytesDe('x'), 'a.kmz');
    await e.carregarProjeto(DXF_OBRA, 'obra.dxf', '123');
    expect(e.ler().erro).toBe(ERRO_OS);
    expect(e.ler().rede).toBeNull();
  });

  it('erro de leitura do KMZ vira erro com o texto do núcleo e a tela sai do ocupado', async () => {
    const e = criarEstado();
    await e.carregarKmz(bytesDe('isto não é KML'), 'lixo.kmz');
    expect(e.ler().erro).toBe('Este arquivo não é um KML nem um KMZ');
    expect(e.ler().base).toBeNull();
    expect(e.ler().ocupado).toBe(false);
  });

  it('KML de rede no lugar do KMZ de áreas: não vira base vazia', async () => {
    const e = criarEstado();
    const kml = '<kml><Document><Placemark><name>x</name><LineString><coordinates>-39,-5 -39.1,-5</coordinates></LineString></Placemark></Document></kml>';
    await e.carregarKmz(bytesDe(kml), 'rede.kml');
    expect(e.ler().erro).toBe('Este arquivo não é o KMZ de Áreas Protegidas do Ceará.');
    expect(e.ler().base).toBeNull();
  });

  it('o ocupado fica ligado enquanto o KMZ é lido', async () => {
    let solta: (b: BaseAreas) => void = () => {};
    const e = criarEstado({ lerAreas: () => new Promise((r) => { solta = r; }) });
    const p = e.carregarKmz(bytesDe('x'), 'a.kmz');
    expect(e.ler().ocupado).toBe(true);
    solta(BASE);
    await p;
    expect(e.ler().ocupado).toBe(false);
    expect(e.ler().base).toBe(BASE);
  });

  it('DXF válido dentro da UC: rede proposta, caso calculado, sem bloqueio', async () => {
    const e = await comProjeto();
    const r = e.ler();
    expect(r.erro).toBeNull();
    expect(r.bloqueio).toBeNull();
    expect(r.projeto?.os).toBe('0000000001');
    expect(r.rede?.vaos.map((v) => v.situacao)).toEqual(['novo', 'novo']);
    expect(r.caso?.intervencoes[0].metros.MT).toBeCloseTo(100, 6);
  });

  it('camada de rede subterrânea trava o kit: bloqueio vermelho e sem caso', async () => {
    const sub = (a: Pt, b: Pt): Par[] => [[0, 'LINE'], [8, 'REDE MT SUBTERRÂNEA'], [10, a[0]], [20, a[1]], [11, b[0]], [21, b[1]]];
    const e = await comProjeto(dxf([...lado([500010, 9500050], [500050, 9500050]), ...etiqueta([500030, 9500050]), ...sub([500050, 9500050], [500110, 9500050])]));
    expect(e.ler().bloqueio?.codigo).toBe('REDE_SUBTERRANEA');
    expect(e.ler().bloqueio?.comoCorrigir).toContain('REDE MT SUBTERRÂNEA');
    expect(e.ler().caso).toBeNull();
  });

  it('KML de rede: o nome do arquivo é a pasta de cima e dá o tipo MT', async () => {
    const [lon, lat] = deUtm([500010, 9500050]);
    const [lon2, lat2] = deUtm([500050, 9500050]);
    const kml = `<kml><Document><Placemark><name>trecho</name><LineString><coordinates>${lon},${lat} ${lon2},${lat2}</coordinates></LineString></Placemark></Document></kml>`;
    const e = criarEstado({ lerAreas: lerBase });
    await e.carregarKmz(bytesDe('x'), 'a.kmz');
    await e.carregarProjeto(bytesDe(kml), '0000000001_rede_mt.kml', '0000000001');
    expect(e.ler().erro).toBeNull();
    expect(e.ler().rede?.origem).toBe('kml');
    expect(e.ler().rede?.vaos[0].tipo).toBe('MT');
  });
});

describe('estado: bloqueios', () => {
  it('DXF em coordenada de folha bloqueia com FORA_UTM e a caixa não libera', async () => {
    const e = await comProjeto(dxf([...lado([0, 0], [500, 300]), ...etiqueta([250, 150])]));
    expect(e.ler().bloqueio?.codigo).toBe('FORA_UTM');
    expect(e.ler().caso).toBeNull();
    e.liberarEtiqueta(true);
    expect(e.ler().bloqueio?.codigo).toBe('FORA_UTM');
    expect(e.ler().caso).toBeNull();
  });

  it('etiqueta longe bloqueia com ETIQUETA_LONGE e a caixa libera', async () => {
    const e = await comProjeto(dxf([
      ...lado([500010, 9500050], [500050, 9500050]), ...etiqueta([500030, 9500050]),
      [0, 'MTEXT'], [8, 'ETIQ'], [10, 500010], [20, 9500050], [1, '(1)1234/12\\P(0503000, 9500050)'],
    ]));
    expect(e.ler().bloqueio?.codigo).toBe('ETIQUETA_LONGE');
    expect(e.ler().caso).toBeNull();
    e.liberarEtiqueta(true);
    expect(e.ler().bloqueio).toBeNull();
    expect(e.ler().caso).not.toBeNull();
    e.liberarEtiqueta(false);
    expect(e.ler().bloqueio?.codigo).toBe('ETIQUETA_LONGE');
  });
});

describe('estado: liberação da etiqueta', () => {
  const longe = (dist: number) => dxf([
    ...lado([500010, 9500050], [500050, 9500050]), ...etiqueta([500030, 9500050]),
    [0, 'MTEXT'], [8, 'ETIQ'], [10, 500010], [20, 9500050], [1, `(1)1234/12\P(${String(500010 + dist).padStart(7, '0')}, 9500050)`],
  ]);

  it('a liberação cai quando o resultado da conferência muda (outro projeto, outra distância)', async () => {
    const e = await comProjeto(longe(3000));
    e.liberarEtiqueta(true);
    e.marcarVao('v1'); // marcar vão não muda a conferência: segue liberado
    expect(e.ler().liberado).toBe(true);
    await e.carregarProjeto(longe(4000), 'outra.dxf', '0000000001');
    expect(e.ler().liberado).toBe(false);
    expect(e.ler().bloqueio?.codigo).toBe('ETIQUETA_LONGE');
  });
});

describe('estado: marcar vãos', () => {
  it('marcar um vão como fora tira os metros dele do caso', async () => {
    const e = await comProjeto();
    expect(e.ler().caso?.intervencoes[0].metros.MT).toBeCloseTo(100, 6);
    e.marcarVao('v2', { situacao: 'existente' });
    expect(e.ler().caso?.intervencoes[0].metros.MT).toBeCloseTo(40, 6);
  });

  it('vão sem tipo fica fora da conta até o projetista definir', async () => {
    const e = await comProjeto();
    e.marcarVao('v2', { tipo: null });
    expect(e.ler().caso?.intervencoes[0].metros.MT).toBeCloseTo(40, 6);
    e.marcarVao('v2', { tipo: 'MT' });
    expect(e.ler().caso?.intervencoes[0].metros.MT).toBeCloseTo(100, 6);
  });

  it('sem argumento, a marca anda no ciclo MT, BT, conjugada, fora', async () => {
    const e = await comProjeto();
    const marca = () => { const v = e.ler().rede!.vaos[0]; return [v.tipo, v.situacao]; };
    expect(marca()).toEqual(['MT', 'novo']);
    e.marcarVao('v1'); expect(marca()).toEqual(['BT', 'novo']);
    e.marcarVao('v1'); expect(marca()).toEqual(['CONJ', 'novo']);
    e.marcarVao('v1'); expect(marca()[1]).toBe('existente');
    e.marcarVao('v1'); expect(marca()).toEqual(['MT', 'novo']);
  });

  it('proximaMarca de vão sem tipo começa em MT novo', () => {
    const v: Vao = { id: 'v', pts: [[0, 0], [1, 1]], camada: 'C', tipo: null, situacao: 'novo', motivo: '' };
    expect(proximaMarca(v)).toEqual({ tipo: 'MT', situacao: 'novo' });
  });

  it('proximaMarca: vão lido como troca tem a troca no ciclo; os outros não', () => {
    const lido: Vao = { id: 'v', pts: [[0, 0], [1, 1]], camada: 'C', tipo: 'BT', situacao: 'troca', motivo: '', trocaLida: { tipo: 'BT', retirado: 40 } };
    const passos: string[] = [];
    let v = lido;
    for (let i = 0; i < 5; i++) {
      const m = proximaMarca(v);
      v = { ...v, ...m };
      passos.push(`${m.tipo} ${m.situacao}`);
    }
    expect(passos).toEqual(['MT novo', 'BT novo', 'CONJ novo', 'CONJ existente', 'BT troca']);
    const comum: Vao = { id: 'v', pts: [[0, 0], [1, 1]], camada: 'C', tipo: 'CONJ', situacao: 'existente', motivo: '' };
    expect(proximaMarca(comum)).toEqual({ tipo: 'MT', situacao: 'novo' });
  });

  it('quem escuta é avisado a cada mudança e para de ser avisado ao sair', async () => {
    const e = await comProjeto();
    let n = 0;
    const sai = e.aoMudar(() => { n++; });
    e.marcarVao('v1');
    expect(n).toBe(1);
    sai();
    e.marcarVao('v1');
    expect(n).toBe(1);
  });
});

describe('estado: armazém', () => {
  const memoria = (): Armazem & { dados: Map<string, unknown> } => {
    const dados = new Map<string, unknown>();
    return { dados, guardar: async (k, v) => { dados.set(k, v); }, ler: async (k) => dados.get(k) };
  };

  it('guarda o KMZ já lido e volta com ele sem pedir de novo', async () => {
    const m = memoria();
    const e1 = criarEstado({ lerAreas: lerBase, armazem: m });
    await e1.carregarKmz(bytesDe('x'), 'Areas_Rev1.kmz');
    const e2 = criarEstado({ lerAreas: lerBase, armazem: m });
    await e2.iniciar();
    expect(e2.ler().base).toBe(BASE);
    expect(e2.ler().kmzNome).toBe('Areas_Rev1.kmz');
  });

  it('armazém que falha não derruba nada', async () => {
    const ruim: Armazem = { guardar: async () => { throw new Error('cheio'); }, ler: async () => { throw new Error('sem banco'); } };
    const e = criarEstado({ lerAreas: lerBase, armazem: ruim });
    await e.iniciar();
    await e.carregarKmz(bytesDe('x'), 'a.kmz');
    expect(e.ler().base).toBe(BASE);
    expect(e.ler().erro).toBeNull();
  });

  it('base guardada por uma versão antiga do site (sem o conserto dos polígonos) não volta: pede o KMZ de novo', async () => {
    const m = memoria();
    m.dados.set('base', { nome: 'Areas_Rev1.kmz', base: BASE });
    const e = criarEstado({ lerAreas: lerBase, armazem: m });
    await e.iniciar();
    expect(e.ler().base).toBeNull();
    expect(e.ler().erro).toBe(ERRO_BASE_ANTIGA);
    expect(e.ler().erroPasso).toBe(1);
    await e.carregarKmz(bytesDe('x'), 'Areas_Rev1.kmz');
    expect(e.ler().erro).toBeNull();
    expect((m.dados.get('base') as { versao: number }).versao).toBe(VERSAO_LEITURA);
  });

  it('o que está guardado e não parece uma base é ignorado', async () => {
    const m = memoria();
    m.dados.set('base', { nome: 'x', base: { areas: 'lixo' } });
    const e = criarEstado({ lerAreas: lerBase, armazem: m });
    await e.iniciar();
    expect(e.ler().base).toBeNull();
  });
});

// ---- Tarefa 15: APP, baixar e conferir ----
import { abrirZip } from '../src/nucleo/zip.ts';
import { ERRO_APP_PENDENTE, ERRO_SEM_CASO } from '../src/tela/estado.ts';

// açude inventado a 60 m do fim da rede (a rede vai de 500010 a 500110, no meio da UC)
const ACUDE: AreaProtegida = {
  id: 3, nome: 'Acude Inventado', pasta: ['Recursos Hídricos - COGERH', 'Açudes Monitorados'], atributos: {},
  poligonos: [[retangulo(500170, 9500000, 500270, 9500100)]], linhas: [], caixa: [500170, 9500000, 500270, 9500100],
};
const BASE_COM_ACUDE: BaseAreas = { ...BASE, areas: [UC, ACUDE] };

async function comAcude() {
  const e = criarEstado({ lerAreas: async () => BASE_COM_ACUDE });
  await e.carregarKmz(bytesDe('x'), 'Areas_Rev1.kmz');
  await e.carregarProjeto(DXF_OBRA, 'obra.dxf', '0000000001');
  return e;
}
const nomesNoZip = (bytes: Uint8Array) => abrirZip(bytes).map((a) => a.caminho);

describe('estado: APP proposta', () => {
  it('propõe uma APP por água e deixa baixar desligado até responder', async () => {
    const e = await comAcude();
    expect(e.ler().apps).toHaveLength(1);
    expect(e.ler().apps[0].resposta).toBe('pendente');
    expect(e.ler().appsPendentes).toBe(1);
    expect(() => e.baixarPacote()).toThrow(ERRO_APP_PENDENTE);
    expect(() => e.baixarGoogleEarth()).toThrow(ERRO_APP_PENDENTE);
  });

  it('recusar libera o download, sem as camadas da APP', async () => {
    const e = await comAcude();
    e.recusarApp(0);
    expect(e.ler().appsPendentes).toBe(0);
    const nomes = nomesNoZip(e.baixarPacote().bytes);
    expect(nomes.some((n) => n.includes('APP'))).toBe(false);
  });

  it('confirmar a APP adiciona a camada APP e a REDE EM APP, e entra nos metros', async () => {
    const e = await comAcude();
    const semApp = e.ler().caso!.intervencoes.length;
    e.confirmarApp(0, 100);
    expect(e.ler().appsPendentes).toBe(0);
    expect(e.ler().caso!.intervencoes.length).toBe(semApp + 1);
    const { nome, bytes } = e.baixarPacote();
    expect(nome).toBe('kit-0000000001-espacial.zip');
    const nomes = nomesNoZip(bytes);
    expect(nomes.some((n) => /KML\/0000000001 APP .*\.kml$/.test(n))).toBe(true);
    expect(nomes.some((n) => /KML\/0000000001 REDE EM APP .* - POLÍGONO\.kml$/.test(n))).toBe(true);
    expect(nomes.some((n) => /SHAPEFILE\/0000000001 APP .*\.shp$/.test(n))).toBe(true);
    expect(nomes.some((n) => n.includes('UNIFICADO'))).toBe(true);
  });

  it('APP vazia (largura minúscula) não é aceita: fica pendente com o erro do núcleo', async () => {
    const e = await comAcude();
    e.confirmarApp(0, 1e-12);
    expect(e.ler().apps[0].resposta).toBe('pendente');
    expect(e.ler().apps[0].erro).toBe('A APP ficou vazia. Aumente a largura e tente de novo.');
    expect(e.ler().appsPendentes).toBe(1);
  });

  it('largura inválida dá erro e não muda a resposta', async () => {
    const e = await comAcude();
    e.confirmarApp(0, Number.NaN);
    expect(e.ler().apps[0].erro).toMatch(/largura/i);
    expect(e.ler().apps[0].resposta).toBe('pendente');
  });

  it('refazer muda a largura sem responder; reabrir desfaz a resposta', async () => {
    const e = await comAcude();
    e.refazerApp(0, 50);
    expect(e.ler().apps[0].proposta.largura).toBe(50);
    expect(e.ler().apps[0].resposta).toBe('pendente');
    e.confirmarApp(0, 50);
    expect(e.ler().apps[0].resposta).toBe('confirmada');
    e.reabrirApp(0);
    expect(e.ler().apps[0].resposta).toBe('pendente');
  });

  it('marcar um vão não perde a resposta dada à APP', async () => {
    const e = await comAcude();
    e.confirmarApp(0, 80);
    e.marcarVao(e.ler().rede!.vaos[0].id, { tipo: 'BT', situacao: 'novo' });
    expect(e.ler().apps[0].resposta).toBe('confirmada');
    expect(e.ler().apps[0].proposta.largura).toBe(80);
  });

  it('sem caso, não baixa', async () => {
    const e = criarEstado({ lerAreas: lerBase });
    expect(() => e.baixarPacote()).toThrow(ERRO_SEM_CASO);
  });
});

describe('estado: m² do poste e Google Earth', () => {
  it('poste novo sem rede nova na área usa os m² editados', async () => {
    const e = criarEstado({ lerAreas: lerBase });
    await e.carregarKmz(bytesDe('x'), 'a.kmz');
    const [lon, lat] = deUtm([500100, 9500050]);
    const kml = `<kml><Document><Placemark><name>POSTE 1</name><Point><coordinates>${lon},${lat}</coordinates></Point></Placemark></Document></kml>`;
    await e.carregarProjeto(bytesDe(kml), '0000000001_postes.kml', '0000000001');
    const iv = e.ler().caso!.intervencoes[0];
    expect(iv.postesSemRede).toHaveLength(1);
    expect(iv.hectares).toBeCloseTo(2.856 / 10000, 8);
    e.mudarM2Poste(iv.postesSemRede[0].poste.id, 10);
    expect(e.ler().caso!.intervencoes[0].hectares).toBeCloseTo(10 / 10000, 8);
    e.mudarM2Poste(iv.postesSemRede[0].poste.id, -1); // valor ruim não entra
    expect(e.ler().caso!.intervencoes[0].hectares).toBeCloseTo(10 / 10000, 8);
  });

  it('o KML do Google Earth é o unificado, com o nome da OS', async () => {
    const e = await comProjeto();
    const g = e.baixarGoogleEarth();
    expect(g.nome).toBe('0000000001 UNIFICADO.kml');
    expect(g.texto).toContain('<kml');
    expect(g.texto).toContain('<LineString>');
  });
});

describe('estado: conferir o zip baixado', () => {
  it('o próprio zip do site não tem vermelho de NO_LUGAR, PAR, TIPO nem COMPRIMENTO', async () => {
    const e = await comAcude();
    e.confirmarApp(0, 100);
    const itens = e.conferir(e.baixarPacote().bytes, DXF_OBRA);
    const ruins = itens.filter((i) => i.nivel === 'vermelho' && ['NO_LUGAR', 'PAR', 'TIPO', 'COMPRIMENTO'].includes(i.codigo));
    expect(ruins).toEqual([]);
    expect(itens.length).toBeGreaterThan(0);
  });

  it('um arquivo que não é zip dá vermelho', async () => {
    const e = criarEstado();
    expect(e.conferir(bytesDe('isto não é zip'))[0].nivel).toBe('vermelho');
  });
});

describe('estado: pedido velho do projeto', () => {
  const DXF_OUTRA = dxf([...lado([500010, 9500060], [500050, 9500060]), ...etiqueta([500030, 9500060])]);

  it('dois carregarProjeto seguidos: vale só o segundo, o primeiro não aparece nunca', async () => {
    const e = criarEstado({ lerAreas: lerBase });
    await e.carregarKmz(bytesDe('x'), 'Areas_Rev1.kmz');
    const vistos: string[] = [];
    e.aoMudar(() => { const p = e.ler().projeto; if (p) vistos.push(p.nome); });
    const antes = e.pedidoProjeto();
    const primeiro = e.carregarProjeto(DXF_OBRA, 'primeiro.dxf', '0000000001');
    const segundo = e.carregarProjeto(DXF_OUTRA, 'segundo.dxf', '0000000002');
    await Promise.all([primeiro, segundo]);
    expect(e.pedidoProjeto()).toBe(antes + 2);
    expect(e.ler().projeto?.nome).toBe('segundo.dxf');
    expect(e.ler().projeto?.os).toBe('0000000002');
    expect(e.projetoAberto()?.bytes).toBe(DXF_OUTRA);
    expect(vistos).not.toContain('primeiro.dxf');
    expect(e.ler().ocupado).toBe(false);
  });

  it('fecharProjeto depois de um carregarProjeto em andamento: o projeto não entra', async () => {
    const e = criarEstado({ lerAreas: lerBase });
    await e.carregarKmz(bytesDe('x'), 'Areas_Rev1.kmz');
    const p = e.carregarProjeto(DXF_OBRA, 'obra.dxf', '0000000001');
    e.fecharProjeto();
    await p;
    expect(e.ler().projeto).toBeNull();
    expect(e.projetoAberto()).toBeNull();
    expect(e.ler().ocupado).toBe(false);
  });
});

describe('estado: malhas de faixa de domínio', () => {
  const malha = (tipo: 'DNIT' | 'SOP' | 'FERROVIA'): import('../src/nucleo/faixa.ts').Malha => ({ tipo, nome: `${tipo}.kml`, linhas: [{ nome: 'CE-999', pts: [[499900, 9500070], [500300, 9500070]] }] });

  it('sem malha, o caso traz só os amarelos de carregar; com malha perto, o aviso da rodovia', async () => {
    const e = criarEstado({ lerAreas: lerBase, lerMalha: async (_b, _n, t) => malha(t) });
    await e.carregarKmz(bytesDe('x'), 'a.kmz');
    expect(e.ler().avisosFaixa).toEqual([]); // sem projeto, nada a conferir
    await e.carregarProjeto(DXF_OBRA, 'obra.dxf', '0000000001');
    expect(e.ler().avisosFaixa.map((a) => a.codigo)).toEqual(['FAIXA_SEM_MALHA', 'FAIXA_SEM_FERROVIA']);
    await e.carregarMalha(bytesDe('x'), 'SOP.kml', 'SOP');
    expect(e.ler().malhas.map((m) => m.tipo)).toEqual(['SOP']);
    expect(e.ler().avisosFaixa.map((a) => a.codigo)).toEqual(['FAIXA_SEM_MALHA', 'FAIXA_SEM_FERROVIA', 'FAIXA_DOMINIO']); // falta a DNIT e a ferrovia
    expect(e.ler().avisosFaixa[0].texto).toBe('Carregue a malha DNIT para conferir a faixa de domínio');
    expect(e.ler().avisosFaixa[2].texto).toContain('CE-999');
  });

  it('a malha fica no armazém e volta na próxima visita; trocar do mesmo tipo substitui', async () => {
    const dados = new Map<string, unknown>();
    const armazem: Armazem = { guardar: async (k, v) => { dados.set(k, v); }, ler: async (k) => dados.get(k) };
    const e = criarEstado({ lerAreas: lerBase, lerMalha: async (_b, _n, t) => malha(t), armazem });
    await e.carregarMalha(bytesDe('x'), 'SOP.kml', 'SOP');
    await e.carregarMalha(bytesDe('x'), 'SOP2.kml', 'SOP');
    expect(e.ler().malhas).toHaveLength(1);
    expect(dados.has('malha-SOP')).toBe(true);
    const outro = criarEstado({ lerAreas: lerBase, armazem });
    await outro.iniciar();
    expect(outro.ler().malhas.map((m) => m.tipo)).toEqual(['SOP']);
  });

  it('malha com erro vira erroMalha e não derruba o resto', async () => {
    const e = criarEstado({ lerAreas: lerBase, lerMalha: async () => { throw new Error('arquivo ruim'); } });
    await e.carregarMalha(bytesDe('x'), 'SOP.kml', 'SOP');
    expect(e.ler().erroMalha).toBe('arquivo ruim');
    expect(e.ler().malhas).toEqual([]);
    expect(e.ler().ocupado).toBe(false);
  });

  it('fecharProjeto deixa o KMZ e tira o projeto', async () => {
    const e = criarEstado({ lerAreas: lerBase });
    await e.carregarKmz(bytesDe('x'), 'Areas_Rev1.kmz');
    await e.carregarProjeto(DXF_OBRA, 'obra.dxf', '0000000001');
    const baseAntes = e.ler().base;
    expect(e.ler().projeto).not.toBeNull();
    e.fecharProjeto();
    const r = e.ler();
    expect(r.projeto).toBeNull();
    expect(r.rede).toBeNull();
    expect(r.caso).toBeNull();
    expect(r.base).toBe(baseAntes);
    expect(r.kmzNome).toBe('Areas_Rev1.kmz');
    expect(r.liberado).toBe(false);
    expect(r.apps).toEqual([]);
    expect(r.arvores).toEqual([]);
    expect(r.m2Postes).toEqual({});
    expect(e.projetoAberto()).toBeNull();
  });
});

describe('estado: data de carga das bases', () => {
  const memoria = (): Armazem & { dados: Map<string, unknown> } => {
    const dados = new Map<string, unknown>();
    return { dados, guardar: async (k, v) => { dados.set(k, v); }, ler: async (k) => dados.get(k) };
  };
  const malhaDe = (tipo: 'DNIT' | 'SOP' | 'FERROVIA'): import('../src/nucleo/faixa.ts').Malha => ({ tipo, nome: `${tipo}.kml`, linhas: [{ nome: 'CE-999', pts: [[499900, 9500070], [500300, 9500070]] }] });

  it('iniciar sem a chave datas-bases dá tudo null', async () => {
    const e = criarEstado({ lerAreas: lerBase, armazem: memoria() });
    await e.iniciar();
    expect(e.ler().datasBases).toEqual({ kmz: null, DNIT: null, SOP: null, FERROVIA: null });
  });

  it('carregar o KMZ grava a data com o relógio injetado e o retrato mostra', async () => {
    const m = memoria();
    const e = criarEstado({ lerAreas: lerBase, armazem: m, agora: () => 1765400000000 });
    await e.carregarKmz(bytesDe('x'), 'a.kmz');
    expect(e.ler().datasBases.kmz).toBe(1765400000000);
    expect((m.dados.get('datas-bases') as { kmz: number }).kmz).toBe(1765400000000);
  });

  it('carregar a malha grava só a data daquele tipo e a data volta na próxima visita', async () => {
    const m = memoria();
    const e = criarEstado({ lerAreas: lerBase, lerMalha: async (_b, _n, t) => malhaDe(t), armazem: m, agora: () => 1765400000000 });
    await e.carregarKmz(bytesDe('x'), 'a.kmz');
    const e2 = criarEstado({ lerAreas: lerBase, lerMalha: async (_b, _n, t) => malhaDe(t), armazem: m, agora: () => 1765500000000 });
    await e2.iniciar();
    await e2.carregarMalha(bytesDe('x'), 'SOP.kml', 'SOP');
    expect(e2.ler().datasBases).toEqual({ kmz: 1765400000000, DNIT: null, SOP: 1765500000000, FERROVIA: null });
  });

  it('carregar com erro não mexe na data', async () => {
    const m = memoria();
    const e = criarEstado({ lerAreas: lerBase, armazem: m, agora: () => 1765400000000 });
    await e.carregarKmz(bytesDe('x'), 'a.kmz');
    const ruim = criarEstado({ lerAreas: async () => { throw new Error('arquivo ruim'); }, armazem: m, agora: () => 1766000000000 });
    await ruim.iniciar();
    await ruim.carregarKmz(bytesDe('x'), 'b.kmz');
    expect(ruim.ler().datasBases.kmz).toBe(1765400000000);
    expect((m.dados.get('datas-bases') as { kmz: number }).kmz).toBe(1765400000000);
  });

  it('falha ao gravar não derruba nada', async () => {
    const ruim: Armazem = { guardar: async () => { throw new Error('cheio'); }, ler: async () => undefined };
    const e = criarEstado({ lerAreas: lerBase, armazem: ruim, agora: () => 1765400000000 });
    await e.carregarKmz(bytesDe('x'), 'a.kmz');
    expect(e.ler().base).toBe(BASE);
    expect(e.ler().erro).toBeNull();
    expect(e.ler().datasBases.kmz).toBeNull();
  });
});

// ---- Margem do rio (17/12/2026) ----
import { ERRO_LARGURA_RIO, ERRO_MARGEM_CRUZA, ERRO_MARGEM_CURTA, ERRO_RIO_SEM_REDE, NOME_RIO } from '../src/regras/textos-margem.ts';
import { ERRO_SEM_LARGURA_RIO } from '../src/nucleo/app.ts';
import { jpegSemExif } from './jpeg-gps.ts';

// rio reto em x = 500150, a 40 m do fim da rede: com 15 m de largura a borda fica em 500142,5 e a faixa de 50 m pega 17,5 m de rede
const RIO: AreaProtegida = {
  id: 7, nome: 'Rio Inventado', pasta: ['Recursos Hídricos - COGERH', 'Rede Hidrográfica'], atributos: {},
  poligonos: [], linhas: [[[500150, 9499000], [500150, 9501000]]], caixa: [500150, 9499000, 500150, 9501000],
};
const linhaRio = (x: number, camada = 'RIO'): Par[] => [[0, 'LINE'], [8, camada], [10, x], [20, 9499800], [11, x], [21, 9500300]];
const REDE_OBRA: Par[] = [
  ...lado([500010, 9500050], [500050, 9500050]), ...etiqueta([500030, 9500050]),
  ...lado([500050, 9500050], [500110, 9500050]), ...etiqueta([500080, 9500050]),
];
const BORDA: Pt[] = [[500130, 9499700], [500130, 9500400]];
async function comRio(extras: Par[] = [], areas: AreaProtegida[] = [RIO]) {
  const e = criarEstado({ lerAreas: async () => ({ ...BASE, areas }) });
  await e.carregarKmz(bytesDe('x'), 'Areas_Rev1.kmz');
  await e.carregarProjeto(dxf([...REDE_OBRA, ...extras]), 'obra.dxf', '0000000001');
  return e;
}
type E = Awaited<ReturnType<typeof comRio>>;
const app = (e: E, i = 0) => e.ler().apps[i];
const margem = (e: E, i = 0) => app(e, i).proposta.margem!;

describe('estado: margem do rio', () => {
  it('a sugestão sai sem largura e não confirma; a largura dá a faixa e põe a borda na beira', async () => {
    const e = await comRio();
    e.confirmarApp(0, 30);
    expect(app(e)).toMatchObject({ resposta: 'pendente', erro: ERRO_SEM_LARGURA_RIO });
    e.mudarLarguraRio(0, 15);
    expect(app(e).erro).toBeNull();
    expect(app(e).proposta.largura).toBe(50);
    for (const p of margem(e).borda) expect(p[0]).toBeCloseTo(500142.5, 2);
    e.confirmarApp(0, 50);
    expect(app(e).resposta).toBe('confirmada');
    expect(e.ler().caso!.intervencoes[0].metros.MT).toBeCloseTo(17.5, 1);
  });

  it('largura do rio ruim dá erro e não muda nada', async () => {
    const e = await comRio();
    e.mudarLarguraRio(0, 15);
    for (const v of [Number.NaN, 0, -3]) {
      e.mudarLarguraRio(0, v);
      expect(app(e).erro).toBe(ERRO_LARGURA_RIO);
      expect(margem(e).larguraRio).toBe(15);
    }
  });

  it.each([
    ['mover a borda', (e: E) => e.mudarMargem(0, BORDA)],
    ['mudar a largura do rio', (e: E) => e.mudarLarguraRio(0, 20)],
    ['trocar de lado', (e: E) => e.trocarLado(0)],
    ['mudar a faixa', (e: E) => e.refazerApp(0, 60)],
    ['voltar à sugestão', (e: E) => e.voltarSugestao(0)],
  ])('%s depois de confirmar: volta a pendente e não deixa baixar', async (_n, muda) => {
    const e = await comRio();
    e.mudarLarguraRio(0, 15);
    e.confirmarApp(0, 50);
    expect(() => e.baixarPacote()).not.toThrow();
    muda(e);
    expect(app(e).resposta).toBe('pendente');
    expect(e.ler().caso!.intervencoes).toEqual([]);
    expect(() => e.baixarPacote()).toThrow(ERRO_APP_PENDENTE);
  });

  it('a borda ajustada fica igual quando um vão é marcado; a não ajustada se refaz', async () => {
    const e = await comRio();
    const ultimo = e.ler().rede!.vaos.find((v) => v.pts.some((p) => p[0] === 500110))!.id;
    e.mudarLarguraRio(0, 15);
    const antes = margem(e).borda;
    e.marcarVao(ultimo, { situacao: 'existente' });
    expect(margem(e)).toMatchObject({ larguraRio: 15, ajustada: false });
    expect(margem(e).borda).toHaveLength(antes.length);
    e.marcarVao(ultimo, { situacao: 'novo' });
    e.mudarMargem(0, BORDA);
    e.marcarVao(ultimo, { situacao: 'existente' });
    e.marcarVao(ultimo, { situacao: 'novo' });
    expect(margem(e)).toMatchObject({ borda: BORDA, larguraRio: 15, ajustada: true });
  });

  it('confirmada, continua confirmada se a rede encolhe; se a rede cresce para fora, pede para conferir de novo', async () => {
    const e = await comRio();
    const ultimo = e.ler().rede!.vaos.find((v) => v.pts.some((p) => p[0] === 500110))!.id;
    const primeiro = e.ler().rede!.vaos.find((v) => v.id !== ultimo)!.id;
    e.mudarLarguraRio(0, 15);
    e.confirmarApp(0, 50);
    const borda = margem(e).borda;
    e.marcarVao(primeiro, { situacao: 'existente' });
    expect(app(e).resposta).toBe('confirmada');
    expect(margem(e).borda).toEqual(borda); // o que foi confirmado não muda sozinho
    e.confirmarApp(0, 50);
    expect(app(e).revisar).toBeUndefined();
    e.marcarVao(primeiro, { situacao: 'novo' });
    expect(app(e)).toMatchObject({ resposta: 'pendente', revisar: true }); // o cartão diz por quê
    e.confirmarApp(0, 50);
    expect(app(e).resposta).toBe('confirmada');
    expect(app(e).revisar).toBeUndefined();
  });

  it('sem rede nova não deixa marcar um rio: avisa, em vez de guardar um rio que não aparece', async () => {
    const e = await comRio([], []);
    for (const v of e.ler().rede!.vaos) e.marcarVao(v.id, { situacao: 'existente' });
    e.marcarRio();
    expect(e.ler().modoMapa).toBeNull();
    expect(e.ler().erroMargem).toBe(ERRO_RIO_SEM_REDE);
  });

  it('borda que se cruza: erro claro, não confirma, e a borda segue editável', async () => {
    const e = await comRio();
    e.mudarLarguraRio(0, 15);
    e.mudarMargem(0, [[500130, 9500000], [500160, 9500100], [500160, 9500000], [500130, 9500100]]);
    expect(app(e).erro).toBe(ERRO_MARGEM_CRUZA);
    e.confirmarApp(0, 50);
    expect(app(e)).toMatchObject({ resposta: 'pendente', erro: ERRO_MARGEM_CRUZA });
    e.mudarMargem(0, BORDA);
    expect(app(e).erro).toBeNull();
  });

  it('trocar de lado vira o rio e conta como ajuste; voltar à sugestão desfaz', async () => {
    const e = await comRio();
    e.mudarLarguraRio(0, 15);
    const antes = margem(e);
    e.trocarLado(0);
    expect(margem(e)).toEqual({ ...antes, lado: -antes.lado, ajustada: true });
    e.voltarSugestao(0);
    expect(margem(e)).toEqual(antes);
  });

  it('medidas de uma APP pendente são as que o caso dá depois de confirmar', async () => {
    const e = await comRio();
    expect(e.medidas(0, null)).toBeNull(); // sem a largura do rio não há número que valha
    e.mudarLarguraRio(0, 15);
    e.mudarMargem(0, BORDA);
    const m = e.medidas(0, [500100, 9500000])!;
    expect(m.ateUc).toBeCloseTo(30, 3);
    e.confirmarApp(0, 50);
    const iv = e.ler().caso!.intervencoes[0];
    expect(m.metros).toBe(iv.metros.MT + iv.metros.BT + iv.metros.CONJ);
    expect(m.metros).toBeCloseTo(30, 1);
    expect(m.hectares).toBe(iv.hectares);
    expect(e.medidas(0, null)).toEqual({ ...m, ateUc: null });
  });

  it('mover a borda até a árvore refaz o aviso de árvore em APP', async () => {
    const e = await comRio();
    const [id] = e.adicionarFotos([{ nome: 'a.jpg', bytes: jpegSemExif() }]);
    e.colocarArvore(id);
    e.clicarNoMapa([500085, 9500050]);
    e.mudarLarguraRio(0, 15);
    e.confirmarApp(0, 50); // a faixa vai de 500092,5 para a direita: a árvore fica fora
    expect(e.ler().avisosEmArea).toEqual([]);
    e.mudarMargem(0, BORDA); // agora vai de 500080
    e.confirmarApp(0, 50);
    expect(e.ler().avisosEmArea.map((a) => a.codigo)).toEqual(['ARVORE_EM_AREA']);
  });

  it('redesenhar: os cliques viram a borda, com o rio do lado de lá da rede', async () => {
    const e = await comRio();
    e.mudarLarguraRio(0, 15);
    e.redesenharMargem(0);
    expect(e.ler().modoMapa).toEqual({ t: 'margem', id: 7, pts: [] });
    for (const p of [[500135, 9499900], [500135, 9500200], [500135, 9500200]] as Pt[]) e.clicarNoMapa(p); // o duplo clique repete o último
    e.fecharMargem();
    expect(e.ler().modoMapa).toBeNull();
    expect(margem(e)).toEqual({ borda: [[500135, 9499900], [500135, 9500200]], larguraRio: 15, lado: -1, ajustada: true });
  });

  it('a obra nova não herda margem nem rio da anterior', async () => {
    const e = await comRio();
    e.mudarLarguraRio(0, 15);
    e.mudarMargem(0, BORDA);
    marcar(e);
    expect(e.ler().apps).toHaveLength(2);
    await e.carregarProjeto(dxf(REDE_OBRA), 'outra.dxf', '0000000002');
    expect(e.ler().apps).toHaveLength(1);
    expect(margem(e)).toMatchObject({ larguraRio: null, ajustada: false });
    marcar(e);
    expect(app(e, 1).proposta.agua.id).toBe(-2);
  });
});

function marcar(e: E) {
  e.marcarRio();
  e.clicarNoMapa([500120, 9499900]);
  e.clicarNoMapa([500120, 9500200]);
  e.fecharMargem();
}

describe('estado: rio do CAD e rio marcado à mão', () => {
  it('o rio do CAD vem antes do da COGERH, num cartão só, com id -1', async () => {
    const e = await comRio([...linhaRio(500140), ...linhaRio(500160)]);
    expect(e.ler().apps.map((a) => [a.proposta.agua.id, a.proposta.agua.nome, a.proposta.origem])).toEqual([[-1, NOME_RIO, 'cad'], [7, 'Rio Inventado', undefined]]);
    expect(app(e).proposta.agua.linhas).toHaveLength(2);
    expect(app(e).proposta.outrosTrechos).toBe(true);
    for (const p of margem(e).borda) expect(p[0]).toBeCloseTo(500140, 2);
  });

  it('rio do CAD a mais de 100 m da rede nova não vira cartão', async () => {
    expect((await comRio(linhaRio(500215), [])).ler().apps).toEqual([]);
  });

  it('marcar um rio: dois cliques e fechar dão uma proposta com id -2', async () => {
    const e = await comRio([], []);
    e.marcarRio();
    expect(e.ler().modoMapa).toEqual({ t: 'margem', id: null, pts: [] });
    e.cancelarModo();
    marcar(e);
    expect(e.ler().apps).toHaveLength(1);
    expect(app(e)).toMatchObject({ resposta: 'pendente', proposta: { origem: 'manual', agua: { id: -2, nome: NOME_RIO } } });
    e.mudarLarguraRio(0, 5);
    expect(margem(e).borda).toEqual([[500120, 9499900], [500120, 9500200]]); // a borda da pessoa não anda
    e.confirmarApp(0, 30);
    expect(e.ler().caso!.intervencoes[0].metros.MT).toBeCloseTo(20, 1);
    e.voltarSugestao(0); // não existe para rio marcado à mão
    expect(app(e).resposta).toBe('confirmada');
  });

  it('com um clique só: erro e nenhuma proposta', async () => {
    const e = await comRio([], []);
    e.marcarRio();
    e.clicarNoMapa([500120, 9499900]);
    e.clicarNoMapa([500120, 9499900]);
    e.fecharMargem();
    expect(e.ler().erroMargem).toBe(ERRO_MARGEM_CURTA);
    expect(e.ler().apps).toEqual([]);
    e.marcarRio();
    expect(e.ler().erroMargem).toBeNull();
  });

  it('remover só o marcado à mão, e o número dele não volta', async () => {
    const e = await comRio();
    marcar(e);
    e.removerRio(0);
    expect(e.ler().apps).toHaveLength(2);
    e.removerRio(1);
    expect(e.ler().apps.map((a) => a.proposta.agua.id)).toEqual([7]);
    marcar(e);
    expect(app(e, 1).proposta.agua.id).toBe(-3);
  });

  it.each([['Beltrano', 'Rio Beltrano'], ['Riacho Fundo', 'Riacho Fundo'], ['Córrego do Sítio', 'Córrego do Sítio'], ['  ', NOME_RIO], ['Riozinho', 'Rio Riozinho']])('nome "%s" vira "%s"', async (digitado, fica) => {
    const e = await comRio(linhaRio(500140));
    e.mudarLarguraRio(0, 15);
    e.confirmarApp(0, 50);
    e.nomearRio(0, digitado);
    expect(app(e).proposta.agua.nome).toBe(fica);
    expect(e.ler().caso!.intervencoes[0].area.nome).toBe(`APP ${fica}`);
    e.nomearRio(1, digitado); // o da COGERH não muda de nome
    expect(app(e, 1).proposta.agua.nome).toBe('Rio Inventado');
  });

  it('o nome e a resposta ficam quando um vão é marcado', async () => {
    const e = await comRio(linhaRio(500140), []);
    e.nomearRio(0, 'Beltrano');
    marcar(e);
    e.nomearRio(1, 'Riacho Fundo');
    e.recusarApp(1);
    e.marcarVao(e.ler().rede!.vaos[0].id, { tipo: 'BT', situacao: 'novo' });
    expect(e.ler().apps.map((a) => [a.proposta.agua.nome, a.resposta])).toEqual([['Rio Beltrano', 'pendente'], ['Riacho Fundo', 'recusada']]);
  });
});

describe('estado: aviso do rio sem resposta', () => {
  const possiveis = (e: E) => e.ler().caso!.avisos.filter((a) => a.codigo === 'APP_POSSIVEL').length;
  it('rio do CAD e marcado à mão avisam enquanto estão pendentes', async () => {
    const e = await comRio(linhaRio(500140), []);
    expect(possiveis(e)).toBe(1);
    marcar(e);
    expect(possiveis(e)).toBe(2);
    e.recusarApp(0);
    e.mudarLarguraRio(1, 5);
    e.confirmarApp(1, 30);
    expect(possiveis(e)).toBe(0);
  });
});
