// @vitest-environment happy-dom
// A tela do mapa de situação dentro do LS Projetos: ids próprios, CSS que não vaza para o kit, montada uma vez.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MARCACAO_MAPA } from '../../src/mapa/tela/marcacao.ts';

const raiz = process.cwd();
const ids = (html: string) => [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);

describe('marcação da tela do mapa', () => {
  it('todo id da tela do mapa começa com mapa-', () => {
    const lista = ids(MARCACAO_MAPA);
    expect(lista.length).toBeGreaterThan(40);
    expect(lista.filter((i) => !i.startsWith('mapa-'))).toEqual([]);
  });

  it('nenhum id se repete entre o index.html do kit e a tela do mapa', () => {
    const todos = [...ids(readFileSync(join(raiz, 'index.html'), 'utf8')), ...ids(MARCACAO_MAPA)];
    expect(todos.filter((i, k) => todos.indexOf(i) !== k)).toEqual([]);
  });

  it('o index.html tem o lugar da tela do mapa, escondido, e o título LS Projetos', () => {
    const html = readFileSync(join(raiz, 'index.html'), 'utf8');
    expect(html).toMatch(/<section id="tela-mapa"[^>]*hidden/);
    expect(html).toContain('<title>LS Projetos</title>');
  });
});

describe('estilo da tela do mapa', () => {
  it('todo seletor começa com #tela-mapa (nada vaza para o kit)', () => {
    // os passos de um @keyframes (from, to) não escolhem elemento: saem antes de olhar os seletores
    const css = readFileSync(join(raiz, 'src', 'mapa', 'tela', 'estilo.css'), 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '');
    expect(css).not.toContain('@keyframes');
    const seletores: string[] = [];
    // tira os blocos de declaração; o que sobra antes de cada { é seletor (ou @media)
    for (const m of css.matchAll(/([^{}]+)\{/g)) {
      const s = m[1].trim();
      if (s.startsWith('@')) continue;
      seletores.push(...s.split(',').map((x) => x.trim()));
    }
    expect(seletores.length).toBeGreaterThan(50);
    expect(seletores.filter((s) => !s.startsWith('#tela-mapa'))).toEqual([]);
  });
});

describe('abrirTelaMapa', () => {
  let el: HTMLElement;
  beforeEach(() => {
    document.body.innerHTML = '<section id="tela-mapa" hidden></section>';
    el = document.getElementById('tela-mapa')!;
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ data: '2026-11-13', celula: 0.5, oeste: -41.9, sul: -8.2, colunas: 10, linhas: 12 }))));
  });
  afterEach(() => vi.unstubAllGlobals());

  it('monta uma vez só, mostra a tela e o logo chama aoVoltar', async () => {
    const { abrirTelaMapa } = await import('../../src/mapa/tela/main.ts');
    const voltar = vi.fn();
    abrirTelaMapa(el, voltar);
    abrirTelaMapa(el, voltar);
    expect(el.hidden).toBe(false);
    expect(el.querySelectorAll('#mapa-baixar').length).toBe(1);
    expect((el.querySelector('#mapa-baixar') as HTMLButtonElement).disabled).toBe(true);
    const logo = el.querySelector('img[alt="LS Projetos"]')!.closest<HTMLButtonElement>('button.logo')!;
    expect(logo.querySelector('img')!.getAttribute('src')).toMatch(/marca\/ls-projetos\.svg$/);
    logo.click();
    expect(voltar).toHaveBeenCalledTimes(1);
  });

  it('soltar um arquivo fora da tela do mapa não é com ela', async () => {
    const { abrirTelaMapa } = await import('../../src/mapa/tela/main.ts');
    abrirTelaMapa(el, () => {});
    const fora = new Event('dragover', { bubbles: true, cancelable: true });
    document.body.dispatchEvent(fora);
    expect(fora.defaultPrevented).toBe(false);
  });
});
