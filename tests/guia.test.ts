// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import { TEXTOS_GUIA } from '../src/regras/textos-guia.ts';
import { criarGuia } from '../src/tela/guia.ts';

let memoria: Map<string, string>;
let el: HTMLElement;
const local = (falha = false) => ({
  getItem: (k: string) => memoria.get(k) ?? null,
  setItem: (k: string, v: string) => { if (falha) throw new Error('bloqueado'); memoria.set(k, v); },
});
const caixa = () => el.querySelector('.guia-caixa');
const botao = (rotulo: string) => [...el.querySelectorAll('button')].find((b) => b.textContent === rotulo || b.getAttribute('aria-label') === rotulo) as HTMLButtonElement;

beforeEach(() => {
  memoria = new Map();
  document.body.innerHTML = '<div id="guia"></div>';
  el = document.getElementById('guia')!;
});

describe('guia da primeira vez', () => {
  it('primeira vez da fase: caixa com o título e os parágrafos', () => {
    criarGuia(el, local()).mostrar('obra');
    expect(caixa()).not.toBeNull();
    expect(el.querySelector('h2')!.textContent).toBe(TEXTOS_GUIA.obra.titulo);
    expect(caixa()!.querySelectorAll('p')).toHaveLength(TEXTOS_GUIA.obra.texto.length);
    expect(botao('Entendi, esconder')).toBeTruthy();
  });

  it('guia do kit tem os três parágrafos', () => {
    criarGuia(el, local()).mostrar('kit');
    expect(el.querySelector('h2')!.textContent).toBe('Fase 4: o kit');
    expect([...caixa()!.querySelectorAll('p')].map((p) => p.textContent)).toEqual([
      'Na aba Montar, a lista mostra os documentos que o órgão exige e o que ainda falta. Solte tudo junto em cima, ou cada arquivo na linha dele. O KML e o SHP o site já põe sozinho.',
      'Depois de conferir, "Pare" trava o baixar e "Confira" pede só uma olhada sua. "Conferido" quer dizer que o site leu o documento e não achou erro. "No kit" quer dizer que o arquivo está lá, mas o site não lê o conteúdo: confira você.',
      'A aba Conferir um zip serve para um kit que já está pronto, até o montado por outra pessoa.',
    ]);
  });

  it('"Entendi, esconder" grava ka-guia-obra, some a caixa e fica a linha com o "?"', () => {
    criarGuia(el, local()).mostrar('obra');
    botao('Entendi, esconder').click();
    expect(memoria.get('ka-guia-obra')).toBe('1');
    expect(caixa()).toBeNull();
    expect(el.querySelector('.guia-linha h2')!.textContent).toBe(TEXTOS_GUIA.obra.titulo);
    expect(botao('Mostrar o guia desta fase').getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(botao('Mostrar o guia desta fase'));
  });

  it('fase já vista abre só com a linha; o "?" reabre a caixa sem apagar o visto', () => {
    const g = criarGuia(el, local());
    memoria.set('ka-guia-obra', '1');
    g.mostrar('obra');
    expect(caixa()).toBeNull();
    botao('Mostrar o guia desta fase').click();
    expect(caixa()).not.toBeNull();
    expect(memoria.get('ka-guia-obra')).toBe('1');
    botao('Entendi, esconder').click();
    expect(caixa()).toBeNull();
  });

  it('cada fase tem o seu próprio "visto"', () => {
    const g = criarGuia(el, local());
    g.mostrar('obra');
    botao('Entendi, esconder').click();
    g.mostrar('caso');
    expect(caixa()).not.toBeNull();
    expect(el.querySelector('h2')!.textContent).toBe(TEXTOS_GUIA.caso.titulo);
    expect(memoria.has('ka-guia-caso')).toBe(false);
  });

  it('armazenamento que lança erro não quebra: esconde mesmo assim', () => {
    criarGuia(el, local(true)).mostrar('kit');
    expect(() => botao('Entendi, esconder').click()).not.toThrow();
    expect(caixa()).toBeNull();
  });

  it('alternar abre e fecha a caixa da fase atual', () => {
    const g = criarGuia(el, local());
    memoria.set('ka-guia-documentos', '1');
    g.mostrar('documentos');
    g.alternar();
    expect(caixa()).not.toBeNull();
    g.alternar();
    expect(caixa()).toBeNull();
  });
});
