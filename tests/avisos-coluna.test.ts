// @vitest-environment happy-dom
import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { criarColunaAvisos, juntarAvisos, type AvisoNaColuna } from '../src/tela/avisos-coluna.ts';
import type { Aviso } from '../src/nucleo/tipos.ts';
import type { Retrato } from '../src/tela/estado.ts';
import type { RetratoKit } from '../src/tela/estado-kit.ts';

const av = (nivel: Aviso['nivel'], codigo: string, texto = `texto de ${codigo}`): Aviso => ({ nivel, codigo, texto, comoCorrigir: 'corrija' });

const retrato = (p: { caso?: Aviso[]; arvores?: Aviso[]; emArea?: Aviso[]; faixa?: Aviso[] }): Retrato =>
  ({ caso: { avisos: p.caso ?? [] }, avisosArvores: p.arvores ?? [], avisosEmArea: p.emArea ?? [], avisosFaixa: p.faixa ?? [] }) as unknown as Retrato;
const kit = (dados: Aviso[] = [], planta: Aviso[] | null = null): RetratoKit =>
  ({ avisosDados: dados, planta: planta ? { folhas: [], avisos: planta, interferencias: 0 } : null }) as unknown as RetratoKit;

describe('juntarAvisos', () => {
  it('o mesmo aviso de rede no caso aparece uma vez, em obra, passo 3', () => {
    const rede = av('amarelo', 'VAO_SEM_TIPO');
    const lista = juntarAvisos(retrato({ caso: [rede, rede] }), kit(), []);
    expect(lista).toHaveLength(1);
    expect(lista[0]).toMatchObject({ fase: 'obra', passo: '3' });
  });

  it('vermelho da faixa vem antes de amarelo de árvore e trava', () => {
    const lista = juntarAvisos(retrato({ arvores: [av('amarelo', 'ARVORE_X')], faixa: [av('vermelho', 'FAIXA_X')] }), kit(), []);
    expect(lista.map((x) => x.aviso.codigo)).toEqual(['FAIXA_X', 'ARVORE_X']);
    expect(lista[0]).toMatchObject({ fase: 'caso', passo: '5', trava: true });
    expect(lista[1]).toMatchObject({ fase: 'obra', passo: '4', trava: false });
  });

  it('amarelo de avisosDados não trava e vai para o passo 5b', () => {
    const lista = juntarAvisos(retrato({}), kit([av('amarelo', 'DADO_X')]), []);
    expect(lista[0]).toMatchObject({ fase: 'caso', passo: '5b', trava: false });
  });

  it('vermelho da rede e de árvore trava; planta e sop não travam', () => {
    const lista = juntarAvisos(retrato({ caso: [av('vermelho', 'VAO_SEM_TIPO')], arvores: [av('vermelho', 'ARVORE_Y')] }),
      kit([], [av('vermelho', 'PLANTA_X')]), [av('vermelho', 'SOP_X')]);
    const por = (c: string) => lista.find((x) => x.aviso.codigo === c)!;
    expect(por('VAO_SEM_TIPO')).toMatchObject({ fase: 'obra', passo: '3', trava: true });
    expect(por('ARVORE_Y')).toMatchObject({ fase: 'obra', passo: '4', trava: true });
    expect(por('PLANTA_X')).toMatchObject({ fase: 'documentos', passo: '6b', trava: false });
    expect(por('SOP_X')).toMatchObject({ fase: 'documentos', passo: 'sop', trava: false });
    expect(lista.slice(0, 2).every((x) => x.trava)).toBe(true);
  });

  it('duplicata: se alguma cópia trava, a que fica trava', () => {
    const d = av('vermelho', 'IGUAL');
    const lista = juntarAvisos(retrato({ caso: [d] }), kit([], [d]), []);
    expect(lista).toHaveLength(1);
    expect(lista[0]!.trava).toBe(true);
  });

  it('nível que não é vermelho nem amarelo não entra', () => {
    expect(juntarAvisos(retrato({ caso: [av('verde' as Aviso['nivel'], 'OK_X')] }), kit(), [])).toEqual([]);
  });
});

describe('juntarAvisos com bloqueio do retrato', () => {
  it('o vermelho r.bloqueio entra no alto, em obra, passo 3, e trava', () => {
    const b = av('vermelho', 'FORA_UTM');
    const r = { ...retrato({ arvores: [av('vermelho', 'ARVORE_Y')] }), bloqueio: b, caso: null } as unknown as Retrato;
    const lista = juntarAvisos(r, kit(), []);
    expect(lista[0]).toMatchObject({ fase: 'obra', passo: '3', trava: true });
    expect(lista[0]!.aviso.codigo).toBe('FORA_UTM');
  });

  it('a faixa conta o bloqueio como 1 Pare', () => {
    const el = document.createElement('div');
    const col = criarColunaAvisos(el, () => {});
    const r = { ...retrato({}), bloqueio: av('vermelho', 'FORA_UTM'), caso: null } as unknown as Retrato;
    col.desenhar(juntarAvisos(r, kit(), []), 'faixa', 'x');
    expect(el.textContent).toContain('1 Pare');
  });
});

describe('criarColunaAvisos', () => {
  let el: HTMLElement;
  let aoIr: ReturnType<typeof vi.fn<(a: AvisoNaColuna) => void>>;
  beforeEach(() => { document.body.innerHTML = '<div id="x"></div>'; el = document.getElementById('x')!; aoIr = vi.fn<(a: AvisoNaColuna) => void>(); });
  const lista = (): AvisoNaColuna[] => juntarAvisos(retrato({ faixa: [av('vermelho', 'FAIXA_X')], arvores: [av('amarelo', 'ARVORE_X'), av('amarelo', 'ARVORE_Z')] }), kit(), []);

  it('faixa: botão com contadores e aria-expanded alternando', () => {
    const c = criarColunaAvisos(el, aoIr);
    c.desenhar(lista(), 'faixa', 'Documentos');
    const b = el.querySelector('button')!;
    expect(b.textContent).toContain('1 Pare');
    expect(b.textContent).toContain('2 Confira');
    expect(b.getAttribute('aria-expanded')).toBe('false');
    b.click();
    expect(el.querySelector('button')!.getAttribute('aria-expanded')).toBe('true');
    expect(el.hasAttribute('data-por-cima')).toBe(true);
  });

  it('aberta: região, título, avisos com nível e fase, clique chama aoIr, rótulo Depois disso', () => {
    const c = criarColunaAvisos(el, aoIr);
    c.desenhar(lista(), 'aberta', 'Kit');
    const aside = el.querySelector('aside')!;
    expect(aside.getAttribute('aria-label')).toBe('Avisos da obra');
    expect(aside.textContent).toContain('O que falta nesta obra');
    expect(aside.textContent).toContain('Depois disso');
    expect(aside.textContent).toContain('Kit');
    const botoes = [...aside.querySelectorAll('button')];
    expect(botoes[0]!.textContent).toContain('Pare');
    expect(botoes[0]!.textContent).toContain('em Caso');
    expect(botoes[0]!.classList.contains('vermelho')).toBe(true);
    expect(botoes[1]!.textContent).toContain('Confira');
    botoes[0]!.click();
    expect(aoIr).toHaveBeenCalledWith(expect.objectContaining({ fase: 'caso', passo: '5' }));
  });

  it('sem aviso mostra o texto vazio', () => {
    criarColunaAvisos(el, aoIr).desenhar([], 'aberta', 'Kit');
    expect(el.textContent).toContain('Nada a resolver agora.');
  });

  it('extra: aparece abaixo do título e antes da lista, só com a coluna visível', () => {
    const c = criarColunaAvisos(el, aoIr);
    const nota = document.createElement('div');
    nota.className = 'nota-extra';
    nota.textContent = 'Confira o processo';
    c.desenhar(lista(), 'aberta', 'Kit', [nota]);
    const aside = el.querySelector('aside')!;
    const filhos = [...aside.children];
    expect(filhos[0]!.tagName).toBe('H2');
    expect(filhos[1]).toBe(nota);
    expect(filhos[2]!.tagName).toBe('UL');
    // em faixa fechada o extra não aparece e não entra na contagem; por cima ele volta
    const nota2 = document.createElement('div');
    nota2.className = 'nota-extra';
    c.desenhar(lista(), 'faixa', 'Kit', [nota2]);
    expect(el.querySelector('.nota-extra')).toBeNull();
    expect(el.querySelector('button')!.textContent).toContain('1 Pare');
    expect(el.querySelector('button')!.textContent).toContain('2 Confira');
    c.abrirPorCima(true);
    expect(el.querySelector('.nota-extra')).not.toBeNull();
  });

  it('extra sozinho, sem aviso, aparece junto de "Nada a resolver agora."', () => {
    const nota = document.createElement('div');
    nota.className = 'nota-extra';
    criarColunaAvisos(el, aoIr).desenhar([], 'aberta', 'Kit', [nota]);
    expect(el.querySelector('.nota-extra')).not.toBeNull();
    expect(el.textContent).toContain('Nada a resolver agora.');
  });
});

describe('criarColunaAvisos: nó fixo', () => {
  it('preserva o nó [data-fixo] (o mesmo, sem sair) ao redesenhar', () => {
    document.body.innerHTML = '<aside id="avisos"><p data-fixo id="fixo">alerta</p></aside>';
    const el = document.getElementById('avisos')!;
    const fixo = document.getElementById('fixo')!;
    const col = criarColunaAvisos(el, () => {});
    const obs = new MutationObserver(() => {});
    obs.observe(el, { childList: true });
    col.desenhar([], 'aberta', 'depois');
    col.desenhar([], 'aberta', 'outro');
    expect(document.getElementById('fixo')).toBe(fixo);
    expect(obs.takeRecords().some((r) => [...r.removedNodes].includes(fixo))).toBe(false);
    obs.disconnect();
    col.desenhar([], 'faixa', 'x');
    expect(fixo.hidden).toBe(true);
  });
});

describe('faixa estreita dos avisos', () => {
  it('os dois contadores ficam um embaixo do outro: lado a lado não cabem nos 48 px', () => {
    // com writing-mode vertical, "row" é que empilha; "column" punha os dois lado a lado e cortava o "Confira"
    const regra = /#avisos:not\(\[data-por-cima\]\) \.faixa-avisos \{([^}]*)\}/.exec(readFileSync('src/tela/estilo.css', 'utf8'))![1];
    expect(regra).toContain('writing-mode: vertical-rl');
    expect(regra).toContain('flex-direction: row;');
  });
});
