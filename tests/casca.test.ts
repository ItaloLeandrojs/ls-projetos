// @vitest-environment happy-dom
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { criarCasca } from '../src/tela/casca.ts';
import type { Aviso } from '../src/nucleo/tipos.ts';
import type { Retrato } from '../src/tela/estado.ts';
import type { RetratoKit } from '../src/tela/estado-kit.ts';
import type { SituacaoPasso } from '../src/tela/fases.ts';
import { TEXTOS_FAIXA } from '../src/regras/textos.ts';
import type { GuardarSozinho, RetratoGuardar } from '../src/tela/guardar-sozinho.ts';

const av = (nivel: Aviso['nivel'], codigo: string, texto: string, comoCorrigir = 'corrija'): Aviso => ({ nivel, codigo, texto, comoCorrigir });
const SEM_GUARDADO: RetratoGuardar = { continuando: null, lista: [], falhaGuardar: false, naoRepos: null, esperandoKmz: null, ocupado: false, comecouDoZero: null };
const COM_OS: RetratoGuardar = { ...SEM_GUARDADO, continuando: { os: '0000000001', guardadoEm: 1 }, lista: [{ os: '0000000001', guardadoEm: 1 }] };

// retrato de teste: tudo inventado
function retratoBase(p: Partial<Retrato> = {}): Retrato {
  return {
    base: { revisao: '1', data: '01/01/2024', areas: [], municipios: [] },
    rede: null, caso: null, projeto: null, erro: null, malhas: [],
    avisosArvores: [], avisosEmArea: [], avisosFaixa: [],
    datasBases: { kmz: null, DNIT: null, SOP: null, FERROVIA: null },
    ...p,
  } as unknown as Retrato;
}
const retratoKit = (p: Partial<RetratoKit> = {}): RetratoKit =>
  ({ dados: { obra: { municipio: 'Cidade Teste' } }, avisosDados: [], planta: null, conferencia: null, soltos: [], ...p }) as unknown as RetratoKit;

const passo = (id: string, o: Partial<SituacaoPasso> = {}): SituacaoPasso => ({ id, travado: false, feito: false, legenda: `legenda ${id}`, ...o });
const TODOS_LIVRES = ['1', '2', '3', '4', '5', '5a', '5b', '6', '6a', '6b', '7', '8'].map((id) => passo(id));

function montar(o: {
  guardado?: RetratoGuardar; r?: Partial<Retrato>; k?: Partial<RetratoKit>; passos?: SituacaoPasso[];
  armazenado?: Record<string, string>; sop?: Aviso[]; aoAjuda?: () => void; aoIniciar?: (c: { sopMarcada(): boolean }) => void;
} = {}) {
  const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
  document.body.innerHTML = html.slice(html.indexOf('<body'), html.indexOf('</body>')).replace(/<body[^>]*>/, '').replace(/<script[\s\S]*?<\/script>/g, '');
  document.body.removeAttribute('data-fase');
  const memoria = new Map<string, string>(Object.entries(o.armazenado ?? {}));
  const local = { getItem: (k: string) => memoria.get(k) ?? null, setItem: (k: string, v: string) => { memoria.set(k, v); } };
  let r = retratoBase(o.r);
  const ouvEstado = new Set<() => void>();
  const cancelarModo = vi.fn(() => { r = { ...r, modoMapa: null }; });
  const estado = { ler: () => r, cancelarModo, aoMudar: (f: () => void) => { ouvEstado.add(f); return () => ouvEstado.delete(f); } };
  const k = retratoKit(o.k);
  const kit = { ler: () => k, aoMudar: (_f: () => void) => () => {} };
  let guardado = o.guardado ?? SEM_GUARDADO;
  const ouvGuardar = new Set<() => void>();
  const guardar = {
    iniciar: async () => {}, ler: () => guardado, aoMudar: (f: () => void) => { ouvGuardar.add(f); return () => ouvGuardar.delete(f); },
    comecarOutra: vi.fn(), trocar: vi.fn(async (_os: string) => {}), apagar: vi.fn(async (_os: string) => {}),
  } satisfies GuardarSozinho;
  const painel = { situacao: () => o.passos ?? TODOS_LIVRES, abrir: vi.fn<(id: string) => void>(), mostrarFase: vi.fn(), desenhar: vi.fn() };
  const abrirBases = vi.fn();
  const casca = criarCasca({
    estado: estado as never, kit: kit as never, guardar, painel, avisosSop: () => o.sop ?? [], local, abrirBases, aoAjuda: o.aoAjuda, aoIniciar: o.aoIniciar,
  });
  return { casca, cancelarModo, local, memoria, painel, abrirBases, mudaGuardado: (n: Partial<RetratoGuardar>) => { guardado = { ...guardado, ...n }; for (const f of [...ouvGuardar]) f(); },
     mudaEstado: (n: Partial<Retrato>) => { r = { ...r, ...n }; for (const f of [...ouvEstado]) f(); } };
}

const entrada = () => document.getElementById('entrada') as HTMLElement;
const tecla = (key: string, alvo: EventTarget = document.body) => alvo.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
let atual: ReturnType<typeof criarCasca> | null = null;
const abrir = (...a: Parameters<typeof montar>) => { const m = montar(...a); atual = m.casca; return m; };
// o site sempre abre na entrada: com obra guardada, a pessoa aperta Continuar e cai na fase lembrada
const abrirNaObra = (...a: Parameters<typeof montar>) => { const m = abrir(...a); m.casca.continuar(); return m; };
afterEach(() => { atual?.desligar(); atual = null; });
beforeEach(() => { window.innerWidth = 1280; });

describe('casca: irParaPasso', () => {
  it('troca para a fase do passo e abre o passo no painel', () => {
    const m = abrir({ guardado: COM_OS, armazenado: { 'ka-fase': 'obra' } });
    expect(m.casca.fase()).toBe('obra');
    m.casca.irParaPasso('6');
    expect(m.casca.fase()).toBe('documentos');
    expect(m.painel.abrir).toHaveBeenCalledWith('6');
  });

  it('Conferir um zip pronto, da entrada, abre a fase Kit na aba Conferir um zip', () => {
    const m = abrir({ guardado: SEM_GUARDADO });
    expect(entrada().hidden).toBe(false);
    // o painel de verdade desenha a aba; aqui um botão no lugar dela
    m.painel.abrir.mockImplementation((id) => {
      const b = document.createElement('button');
      b.setAttribute('data-foco', `aba:${id}`);
      document.getElementById('passos')!.append(b);
    });
    m.casca.irParaPasso('8');
    expect(entrada().hidden).toBe(true);
    expect(m.casca.fase()).toBe('kit');
    expect(m.painel.abrir).toHaveBeenCalledWith('8');
    expect(document.activeElement).toBe(document.querySelector('[data-foco="aba:8"]'));
  });
});

describe('casca: entrada ou fase ao carregar', () => {
  it('sem OS guardada mostra a entrada', () => {
    abrir();
    expect(entrada().hidden).toBe(false);
  });

  it('com OS guardada abre na entrada; Continuar leva à fase lembrada (ka-fase documentos)', () => {
    const m = abrir({ guardado: COM_OS, armazenado: { 'ka-fase': 'documentos' }, r: { caso: { avisos: [] } as never } });
    expect(entrada().hidden).toBe(false);
    expect(document.body.dataset.tela).toBe('entrada');
    m.casca.continuar();
    expect(entrada().hidden).toBe(true);
    expect(m.casca.fase()).toBe('documentos');
    expect(document.body.dataset.fase).toBe('documentos');
    expect(m.painel.mostrarFase).toHaveBeenCalledWith('documentos');
  });

  it('ka-fase de fase travada cai na primeira livre', () => {
    const passos = TODOS_LIVRES.map((p) => (['5', '5a', '5b'].includes(p.id) ? { ...p, travado: true } : p));
    const m = abrir({ guardado: COM_OS, armazenado: { 'ka-fase': 'caso' }, passos });
    expect(m.casca.fase()).toBe('obra');
  });

  it('a obra nunca fica travada por falta de base: mostra o cartão das Bases', () => {
    const passos = TODOS_LIVRES.map((p) => (['2', '3', '4', '5', '5a', '5b', '6', '6a', '6b'].includes(p.id) ? { ...p, travado: true } : p));
    const m = abrir({ guardado: COM_OS, passos, r: { base: null } });
    expect(m.casca.fase()).toBe('obra');
  });
});

describe('casca: modo de clique do mapa', () => {
  it('sair da Obra com o clique do mapa ligado cancela o modo; trocar para a própria Obra não', () => {
    const m = abrir({ guardado: COM_OS, r: { modoMapa: { t: 'limpeza', pts: [] } } as never });
    m.casca.irPara('obra');
    expect(m.cancelarModo).not.toHaveBeenCalled();
    m.casca.irPara('documentos');
    expect(m.cancelarModo).toHaveBeenCalledTimes(1);
  });

  it('desenhar a margem do rio vale na fase Caso, onde fica o cartão, e cai ao sair dela', () => {
    const m = abrir({ guardado: COM_OS });
    m.casca.irPara('caso');
    m.mudaEstado({ modoMapa: { t: 'margem', id: null, pts: [] } });
    m.casca.irPara('caso');
    expect(m.cancelarModo).not.toHaveBeenCalled();
    m.casca.irPara('documentos');
    expect(m.cancelarModo).toHaveBeenCalledTimes(1);
  });
});

describe('casca: fases e teclas', () => {
  it('tecla 3 troca para documentos e grava ka-fase', () => {
    const m = abrirNaObra({ guardado: COM_OS });
    tecla('3');
    expect(m.casca.fase()).toBe('documentos');
    expect(m.memoria.get('ka-fase')).toBe('documentos');
  });

  it('com a tela do mapa de situação à vista, as teclas da obra não fazem nada', () => {
    const m = abrir({ guardado: COM_OS });
    document.body.dataset.tela = 'mapa';
    tecla('3');
    expect(m.casca.fase()).toBe('obra');
  });

  it('com o Início do LS Projetos à vista (entrada escondida), as teclas da obra não fazem nada', () => {
    const m = abrirNaObra({ guardado: COM_OS, armazenado: { 'ka-fase': 'obra' } });
    document.body.dataset.tela = 'inicio';
    tecla('3');
    tecla('Escape');
    expect(m.casca.fase()).toBe('obra');
    expect(document.getElementById('avisos')!.hasAttribute('data-por-cima')).toBe(false);
  });

  it('tecla dentro de um input não troca de fase', () => {
    const m = abrir({ guardado: COM_OS });
    const campo = document.createElement('input');
    document.body.append(campo);
    tecla('3', campo);
    expect(m.casca.fase()).toBe('obra');
  });

  it('tecla ? chama aoAjuda, mas não dentro de um campo nem com a entrada aberta', () => {
    const aoAjuda = vi.fn();
    abrirNaObra({ guardado: COM_OS, aoAjuda });
    tecla('?');
    expect(aoAjuda).toHaveBeenCalledTimes(1);
    const campo = document.createElement('input');
    document.body.append(campo);
    tecla('?', campo);
    expect(aoAjuda).toHaveBeenCalledTimes(1);
  });

  it('tecla ? com a entrada aberta não chama aoAjuda', () => {
    const aoAjuda = vi.fn();
    abrir({ aoAjuda });
    tecla('?');
    expect(aoAjuda).not.toHaveBeenCalled();
  });

  it('fase travada não troca, mostra o motivo e fica aria-disabled', () => {
    const passos = TODOS_LIVRES.map((p) => (['5', '5a', '5b'].includes(p.id) ? { ...p, travado: true, legenda: 'depois da rede' } : p));
    const m = abrir({ guardado: COM_OS, passos });
    tecla('2');
    expect(m.casca.fase()).toBe('obra');
    const bt = document.querySelector<HTMLButtonElement>('nav.etapas button[data-fase-bt="caso"]')!;
    expect(bt.getAttribute('aria-disabled')).toBe('true');
    expect(bt.textContent).toContain('depois da rede');
    bt.click();
    expect(m.casca.fase()).toBe('obra');
  });

  it('os quatro botões, aria-current na fase atual', () => {
    abrirNaObra({ guardado: COM_OS });
    const nav = document.querySelector('nav.etapas')!;
    expect(nav.getAttribute('aria-label')).toBe('Fases da obra');
    expect(nav.querySelectorAll('button')).toHaveLength(4);
    expect(nav.querySelector('[aria-current="step"]')!.getAttribute('data-fase-bt')).toBe('obra');
    tecla('4');
    expect(nav.querySelector('[aria-current="step"]')!.getAttribute('data-fase-bt')).toBe('kit');
  });

  it('em documentos a coluna de avisos vira faixa; em obra e caso fica aberta', () => {
    abrirNaObra({ guardado: COM_OS });
    expect(document.body.dataset.avisos).toBe('aberta');
    tecla('3');
    expect(document.body.dataset.avisos).toBe('faixa');
    tecla('2');
    expect(document.body.dataset.avisos).toBe('aberta');
  });

  it('janela estreita (menos de 1000 px) deixa a coluna em faixa em qualquer fase', async () => {
    abrir({ guardado: COM_OS });
    window.innerWidth = 900;
    window.dispatchEvent(new Event('resize'));
    await new Promise((ok) => requestAnimationFrame(() => ok(null)));
    expect(document.body.dataset.avisos).toBe('faixa');
  });

  it('tecla a abre e fecha os avisos por cima na faixa; Esc fecha', () => {
    abrirNaObra({ guardado: COM_OS });
    tecla('3');
    const aside = document.getElementById('avisos')!;
    tecla('a');
    expect(aside.hasAttribute('data-por-cima')).toBe(true);
    tecla('Escape');
    expect(aside.hasAttribute('data-por-cima')).toBe(false);
    tecla('a');
    tecla('a');
    expect(aside.hasAttribute('data-por-cima')).toBe(false);
  });

  it('Esc fecha a entrada só quando há obra aberta', () => {
    abrirNaObra({ guardado: COM_OS, r: { projeto: { nome: 'p', os: '0000000001', detalhe: '' } } });
    expect(entrada().hidden).toBe(true);
    abrirEntrada();
    expect(entrada().hidden).toBe(false);
    tecla('Escape');
    expect(entrada().hidden).toBe(true);
  });

  it('Esc não fecha a entrada sem obra aberta', () => {
    abrir();
    tecla('Escape');
    expect(entrada().hidden).toBe(false);
  });

  it('o logo abre a entrada', () => {
    abrir({ guardado: COM_OS });
    document.querySelector<HTMLButtonElement>('header.topo .logo')!.click();
    expect(entrada().hidden).toBe(false);
  });

  it('a casca não tem mais o bloco da SOP solto: a SOP mora na aba da fase Documentos', () => {
    abrir({ guardado: COM_OS });
    expect(document.getElementById('sop')).toBeNull();
    tecla('3');
    expect(document.querySelector('.sop-area')).toBeNull();
  });

  it('obra reaberta com a SOP marcada: aoIniciar chega com sopMarcada() já verdadeiro (a aba SOP desenha a linha da D4-7)', () => {
    let marcada: boolean | null = null;
    abrir({
      guardado: COM_OS, r: { projeto: { os: '0000000001' } as never, caso: { avisos: [] } as never },
      armazenado: { 'ka-processos:0000000001': JSON.stringify(['travessia-sop']) },
      aoIniciar: (c) => { marcada = c.sopMarcada(); },
    });
    expect(marcada).toBe(true);
  });

  it('marcar a SOP no aviso "Incluir" redesenha o painel (a aba SOP aparece) e sopMarcada() passa a valer', () => {
    const faixa = av('amarelo', 'FAIXA_DOMINIO', 'Rede na faixa', 'Peça a permissão (SOP)');
    const m = abrir({ guardado: COM_OS, r: { caso: { avisos: [] } as never, avisosFaixa: [faixa] } });
    expect(m.casca.sopMarcada()).toBe(false);
    m.painel.desenhar.mockClear();
    [...document.querySelectorAll<HTMLButtonElement>('.aviso-processo button')].find((b) => b.textContent === 'Incluir')!.click();
    expect(m.casca.sopMarcada()).toBe(true);
    expect(m.painel.desenhar).toHaveBeenCalledTimes(1);
  });
});
function abrirEntrada() { atual!.mostrarEntrada(true); }

describe('casca: depois disso', () => {
  it('sem obra, o "Depois disso" começa pela fase Obra, mesmo com o passo travado', () => {
    const passos = TODOS_LIVRES.map((p) => (['2', '3', '4'].includes(p.id) ? { ...p, travado: true } : p));
    abrir({ guardado: COM_OS, passos });
    expect(document.querySelector('#avisos .depois')!.textContent).toContain('Obra: legenda 2');
  });
});

describe('casca: ficha da obra', () => {
  it('sem obra aberta diz isso', () => {
    abrir({ guardado: COM_OS });
    expect(document.querySelector('header.topo')!.textContent).toContain('Nenhuma obra aberta');
  });

  it('com projeto mostra OS, município, processo e metros por tipo', () => {
    const vao = (id: string, tipo: 'MT' | 'BT' | 'CONJ', x: number) => ({ id, pts: [[0, 0], [x, 0]], camada: 'c', tipo, situacao: 'novo', motivo: '', vaoEtiqueta: x });
    abrir({
      guardado: COM_OS,
      r: { projeto: { nome: 'p.dxf', os: '0000000001', detalhe: '' }, rede: { origem: 'dxf', postes: [], vaos: [vao('a', 'MT', 1234), vao('b', 'BT', 80), vao('c', 'CONJ', 62)] } as never },
    });
    const t = document.querySelector('header.topo')!.textContent ?? '';
    expect(t).toContain('0000000001');
    expect(t).toContain('Cidade Teste');
    expect(t).toContain('Licença');
    expect(t).toMatch(/MT 1\.234 m/);
    expect(t).toMatch(/BT 80 m/);
    expect(t).toMatch(/Conj 62 m/);
  });

  it('a contagem de cada fase aparece no botão', () => {
    const vao = (id: string, tipo: 'MT' | null) => ({ id, pts: [[0, 0], [5, 0]], camada: 'c', tipo, situacao: 'novo', motivo: '' });
    abrir({ guardado: COM_OS, r: { rede: { origem: 'dxf', postes: [], vaos: [vao('a', 'MT'), vao('b', 'MT'), vao('c', null)] } as never } });
    expect(document.querySelector('[data-fase-bt="obra"] .conta')!.textContent).toContain('2');
    expect(document.querySelector('[data-fase-bt="obra"] .conta')!.textContent).toContain('/3 vãos');
  });

  it('o botão Bases mostra a situação e abre as Bases', () => {
    const m = abrir({ guardado: COM_OS });
    const b = document.querySelector<HTMLButtonElement>('header.topo .bases-botao')!;
    expect(b.textContent).toContain('Bases em dia');
    b.click();
    expect(m.abrirBases).toHaveBeenCalledTimes(1);
  });
});

describe('casca: avisos e Bases', () => {
  it('clicar num aviso de caso vai para caso e abre o passo 5', () => {
    const m = abrir({
      guardado: COM_OS, r: { caso: { avisos: [av('vermelho', 'AREA_X', 'Rede dentro de área X')] } as never },
    });
    const botao = [...document.querySelectorAll<HTMLButtonElement>('#avisos .aviso-item')].find((b) => b.textContent?.includes('Rede dentro de área X'))!;
    botao.click();
    expect(m.casca.fase()).toBe('caso');
    expect(m.painel.abrir).toHaveBeenCalledWith('5');
    expect(m.painel.mostrarFase.mock.invocationCallOrder.at(-1)!).toBeLessThan(m.painel.abrir.mock.invocationCallOrder.at(-1)!);
  });

  it('aviso da SOP na coluna leva à fase Documentos com o foco na aba SOP', () => {
    const m = abrir({ guardado: COM_OS, sop: [av('amarelo', 'SOP_X', 'Aviso da SOP')] });
    // o painel de verdade desenha a aba SOP; aqui um botão no lugar dela
    m.painel.abrir.mockImplementation((id) => {
      const b = document.createElement('button');
      b.setAttribute('data-foco', `aba:${id}`);
      document.getElementById('passos')!.append(b);
    });
    tecla('4');
    tecla('a');
    const botao = [...document.querySelectorAll<HTMLButtonElement>('#avisos .aviso-item')].find((b) => b.textContent?.includes('Aviso da SOP'))!;
    botao.click();
    expect(m.casca.fase()).toBe('documentos');
    expect(m.painel.abrir).toHaveBeenCalledWith('sop');
    expect(document.activeElement).toBe(document.querySelector('[data-foco="aba:sop"]'));
  });

  it('sem base, a fase obra mostra "Primeiro, as Bases" no lugar dos passos', () => {
    const m = abrir({ guardado: COM_OS, r: { base: null } });
    const cartao = document.querySelector('.primeiro-bases') as HTMLElement;
    expect(cartao.hidden).toBe(false);
    expect(cartao.textContent).toContain('Primeiro, as Bases');
    expect(cartao.textContent).toContain('É o mapa de todas as áreas protegidas do Ceará. Só precisa na primeira vez.');
    expect(document.getElementById('passos')!.hidden).toBe(true);
    [...cartao.querySelectorAll('button')].find((b) => b.textContent === 'Abrir as Bases')!.click();
    expect(m.abrirBases).toHaveBeenCalledTimes(1);
  });

  it('com a base em dia o cartão some e os passos aparecem', () => {
    abrir({ guardado: COM_OS });
    expect(document.querySelector<HTMLElement>('.primeiro-bases')!.hidden).toBe(true);
    expect(document.getElementById('passos')!.hidden).toBe(false);
  });

  it('SOP detectada e não marcada mostra o amarelo com Incluir, que só marca', () => {
    const faixa = av('amarelo', 'FAIXA_DOMINIO', 'faixa', 'Veja a rodovia (SOP)');
    const m = abrir({
      guardado: COM_OS,
      r: { projeto: { nome: 'p', os: '0000000001', detalhe: '' }, avisosFaixa: [faixa], caso: { avisos: [] } as never },
    });
    const aside = document.getElementById('avisos')!;
    expect(aside.textContent).toContain('Esta rede cruza a faixa da SOP. Incluir travessia ou paralelismo SOP?');
    [...aside.querySelectorAll('button')].find((b) => b.textContent === 'Incluir')!.click();
    expect(JSON.parse(m.memoria.get('ka-processos:0000000001')!)).toContain('travessia-sop');
    expect(aside.textContent).not.toContain('Incluir travessia ou paralelismo SOP?');
    expect(m.casca.fase()).toBe('obra');
  });

  it('SOP marcada sem faixa mostra o amarelo de processo marcado sem a rede tocar a faixa', () => {
    abrir({
      guardado: COM_OS,
      armazenado: { 'ka-processos:0000000001': JSON.stringify(['licenca', 'travessia-sop']) },
      r: { projeto: { nome: 'p', os: '0000000001', detalhe: '' }, caso: { avisos: [] } as never },
    });
    expect(document.getElementById('avisos')!.textContent).toContain('Processo SOP marcado, mas a rede não toca a faixa da SOP.');
  });

  it('o aviso de processo não conta na faixa de contadores', () => {
    abrirNaObra({
      guardado: COM_OS,
      armazenado: { 'ka-processos:0000000001': JSON.stringify(['travessia-sop']) },
      r: { projeto: { nome: 'p', os: '0000000001', detalhe: '' }, caso: { avisos: [] } as never },
    });
    tecla('3');
    expect(document.querySelector('#avisos .faixa-avisos')!.textContent).toContain('0 Confira');
  });

  it('Obra nova: os processos escolhidos valem para a OS que abrir depois', () => {
    const m = abrir();
    m.casca.definirProcessos(['licenca', 'paralelismo-sop']);
    m.mudaEstado({ projeto: { nome: 'p', os: '0000000009', detalhe: '' } });
    expect(JSON.parse(m.memoria.get('ka-processos:0000000009')!)).toEqual(['licenca', 'paralelismo-sop']);
  });
});

describe('casca: achados da revisão final', () => {
  const projeto = { nome: 'p', os: '0000000001', detalhe: '' } as never;

  it('falha ao guardar aparece como alerta no alto da coluna, conta na faixa e some quando passa', () => {
    const m = abrirNaObra({ guardado: COM_OS });
    const aside = document.getElementById('avisos')!;
    expect(aside.querySelector('[role="alert"]')!.textContent).toBe('');
    m.mudaGuardado({ falhaGuardar: true });
    const alerta = aside.querySelector('[role="alert"]')!;
    expect(alerta.textContent).toBe(TEXTOS_FAIXA.naoGuardou);
    expect(aside.querySelector('ul, p')!.closest('aside')).not.toBeNull();
    expect(aside.textContent).not.toContain('Nada a resolver agora');
    tecla('3'); // faixa
    expect(aside.querySelector('.faixa-avisos')!.textContent).toContain('1 Pare');
    document.querySelector<HTMLButtonElement>('#avisos .faixa-avisos')!.click();
    expect(aside.querySelector('[role="alert"]')!.textContent).toBe(TEXTOS_FAIXA.naoGuardou);
    m.mudaGuardado({ falhaGuardar: false });
    expect(aside.querySelector('[role="alert"]')!.textContent).toBe('');
    expect(aside.querySelector('.faixa-avisos')!.textContent).toContain('0 Pare');
  });

  it('o alerta de não guardou é o mesmo nó depois de dois redesenhos da coluna', () => {
    const m = abrir({ guardado: COM_OS });
    const aside = document.getElementById('avisos')!;
    m.mudaGuardado({ falhaGuardar: true });
    const antes = aside.querySelector('[role="alert"]')!;
    const obs = new MutationObserver(() => {});
    obs.observe(aside, { childList: true });
    m.mudaEstado({ projeto: { nome: 'p', os: '0000000001', detalhe: '' } });
    m.mudaEstado({ projeto: { nome: 'q', os: '0000000001', detalhe: '' } });
    expect(aside.querySelector('[role="alert"]')).toBe(antes);
    expect(antes.textContent).toBe(TEXTOS_FAIXA.naoGuardou);
    // o nó nunca saiu da coluna (tirar e pôr de novo faria o leitor de tela ler outra vez)
    expect(obs.takeRecords().some((r) => [...r.removedNodes].includes(antes))).toBe(false);
    obs.disconnect();
  });

  it('clicar num aviso da coluna foca o título do passo aberto', () => {
    const m = abrir({ guardado: COM_OS, r: { caso: { avisos: [av('vermelho', 'AREA_X', 'Rede dentro de área X')] } as never } });
    m.painel.abrir.mockImplementation((id: string) => {
      const s = document.createElement('summary');
      s.setAttribute('data-foco', `passo:${id}`);
      s.tabIndex = 0;
      document.getElementById('passos')!.append(s);
    });
    [...document.querySelectorAll<HTMLButtonElement>('#avisos .aviso-item')].find((b) => b.textContent?.includes('Rede dentro de área X'))!.click();
    expect(document.activeElement).toBe(document.querySelector('summary[data-foco="passo:5"]'));
  });

  it('aviso VAO_SEM_TIPO leva à fase Obra com o foco na aba Rede', () => {
    const m = abrir({ guardado: COM_OS, r: { caso: { avisos: [av('vermelho', 'VAO_SEM_TIPO', 'Vão novo sem tipo')] } as never } });
    m.painel.abrir.mockImplementation((id: string) => {
      const b = document.createElement('button');
      b.setAttribute('role', 'tab');
      b.setAttribute('data-foco', `aba:${id}`);
      document.getElementById('passos')!.append(b);
    });
    [...document.querySelectorAll<HTMLButtonElement>('#avisos .aviso-item')].find((b) => b.textContent?.includes('Vão novo sem tipo'))!.click();
    expect(m.painel.abrir).toHaveBeenCalledWith('3');
    expect(document.activeElement).toBe(document.querySelector('[data-foco="aba:3"]'));
  });

  it('aviso dos dados da obra leva à fase Caso com o foco na aba Dados da obra', () => {
    const m = abrir({ guardado: COM_OS, r: { caso: { avisos: [] } as never }, k: { avisosDados: [av('vermelho', 'POSTES_NAO_BATEM', 'Postes não batem')] } });
    m.painel.abrir.mockImplementation((id: string) => {
      const b = document.createElement('button');
      b.setAttribute('role', 'tab');
      b.setAttribute('data-foco', `aba:${id}`);
      document.getElementById('passos')!.append(b);
    });
    [...document.querySelectorAll<HTMLButtonElement>('#avisos .aviso-item')].find((b) => b.textContent?.includes('Postes não batem'))!.click();
    expect(m.casca.fase()).toBe('caso');
    expect(m.painel.abrir).toHaveBeenCalledWith('5b');
    expect(document.activeElement).toBe(document.querySelector('[data-foco="aba:5b"]'));
  });

  it('aviso de planta leva à fase Documentos com o foco na aba Planta', () => {
    const m = abrir({ guardado: COM_OS, r: { caso: { avisos: [] } as never }, k: { planta: { folhas: [], avisos: [av('amarelo', 'PLANTA_X', 'Folha de continuação')] } as never } });
    m.painel.abrir.mockImplementation((id: string) => {
      const b = document.createElement('button');
      b.setAttribute('role', 'tab');
      b.setAttribute('data-foco', `aba:${id}`);
      document.getElementById('passos')!.append(b);
    });
    [...document.querySelectorAll<HTMLButtonElement>('#avisos .aviso-item')].find((b) => b.textContent?.includes('Folha de continuação'))!.click();
    expect(m.casca.fase()).toBe('documentos');
    expect(m.painel.abrir).toHaveBeenCalledWith('6b');
    expect(document.activeElement).toBe(document.querySelector('[data-foco="aba:6b"]'));
  });

  it('aviso do caso leva à fase Caso com o foco na aba Áreas e avisos', () => {
    const m = abrir({ guardado: COM_OS, r: { caso: { avisos: [av('vermelho', 'AREA_X', 'Rede dentro de área X')] } as never } });
    m.painel.abrir.mockImplementation((id: string) => {
      const b = document.createElement('button');
      b.setAttribute('role', 'tab');
      b.setAttribute('data-foco', `aba:${id}`);
      document.getElementById('passos')!.append(b);
    });
    [...document.querySelectorAll<HTMLButtonElement>('#avisos .aviso-item')].find((b) => b.textContent?.includes('Rede dentro de área X'))!.click();
    expect(m.casca.fase()).toBe('caso');
    expect(m.painel.abrir).toHaveBeenCalledWith('5');
    expect(document.activeElement).toBe(document.querySelector('[data-foco="aba:5"]'));
  });

  it('ao sair da entrada o foco vai para o botão da fase atual', () => {
    abrir({ guardado: COM_OS, r: { projeto } });
    abrirEntrada();
    tecla('Escape');
    expect(document.activeElement).toBe(document.querySelector('#etapas [data-fase-bt="obra"]'));
  });

  it('trocar de fase por tecla com o foco dentro do painel leva o foco ao botão da fase nova', () => {
    const m = abrirNaObra({ guardado: COM_OS });
    const b = document.createElement('button');
    document.querySelector('main.painel')!.append(b);
    b.focus();
    expect(document.activeElement).toBe(b);
    m.painel.mostrarFase.mockImplementation(() => b.remove()); // o painel redesenha e o botão some
    tecla('2', b);
    expect(document.activeElement).toBe(document.querySelector('#etapas [data-fase-bt="caso"]'));
  });

  it('Esc fecha a entrada com o foco numa caixa de marcar', () => {
    abrir({ guardado: COM_OS, r: { projeto } });
    abrirEntrada();
    const caixa = document.createElement('input');
    caixa.type = 'checkbox';
    entrada().append(caixa);
    caixa.focus();
    tecla('Escape', caixa);
    expect(entrada().hidden).toBe(true);
  });

  it('Esc num campo fora da entrada não faz nada', () => {
    abrir({ guardado: COM_OS, r: { projeto } });
    const campo = document.createElement('input');
    document.querySelector('main.painel')!.append(campo);
    tecla('Escape', campo);
    expect(entrada().hidden).toBe(true);
  });

  it('a barra tem um h1 que fica fora do alcance do leitor quando a entrada está à vista', () => {
    abrirNaObra({ guardado: COM_OS });
    const h1 = document.querySelector('header.topo h1')!;
    expect(h1.textContent).toBe('Licenças e autorizações');
    expect(h1.classList.contains('so-leitor')).toBe(true);
    expect(document.querySelector('.app')!.hasAttribute('inert')).toBe(false);
    abrirEntrada();
    expect(h1.closest('.app')!.hasAttribute('inert')).toBe(true);
  });

  it('vários resize no mesmo quadro redesenham uma vez, no quadro seguinte', async () => {
    abrir({ guardado: COM_OS });
    const fila: FrameRequestCallback[] = [];
    const rAF = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => fila.push(cb));
    window.innerWidth = 900;
    for (let i = 0; i < 5; i++) window.dispatchEvent(new Event('resize'));
    expect(rAF).toHaveBeenCalledTimes(1);
    expect(document.body.dataset.avisos).toBe('aberta'); // ainda não redesenhou
    fila[0]!(0);
    expect(document.body.dataset.avisos).toBe('faixa');
    rAF.mockRestore();
  });

  it('a etiqueta da conjugada tem contraste de ao menos 4,5:1 com a letra branca', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/tela/estilo.css'), 'utf8');
    const hex = /\.tipo\.conj \{ background: (#[0-9a-f]{6})/i.exec(css)![1]!;
    const lum = (h: string): number => {
      const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
      return 0.2126 * c[0]! + 0.7152 * c[1]! + 0.0722 * c[2]!;
    };
    expect(1.05 / (lum(hex) + 0.05)).toBeGreaterThanOrEqual(4.5);
  });
});
