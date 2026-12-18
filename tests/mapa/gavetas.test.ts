// @vitest-environment happy-dom
// Gavetas da barra de baixo: uma por vez, fecha com Esc, clique fora ou o mesmo botão.
import { beforeEach, describe, expect, it } from 'vitest';
import { ligarGavetas } from '../../src/mapa/tela/gavetas';
import { MARCACAO_MAPA } from '../../src/mapa/tela/marcacao';

let doca: HTMLElement;
let gavetas: ReturnType<typeof ligarGavetas>;
const botao = (g: string) => doca.querySelector<HTMLButtonElement>(`[data-gaveta="${g}"]`)!;
const gaveta = (g: string) => document.getElementById(`mapa-g-${g}`)!;
const aberta = (g: string) => gaveta(g).classList.contains('m-aberta');

describe('gavetas da barra de baixo', () => {
  beforeEach(() => {
    document.body.innerHTML = '<section id="tela-mapa"></section>';
    document.getElementById('tela-mapa')!.innerHTML = MARCACAO_MAPA;
    doca = document.getElementById('mapa-doca')!;
    doca.hidden = false;
    gavetas = ligarGavetas(doca);
  });

  it('abre a gaveta do botão e fecha a que estava aberta', () => {
    botao('area').click();
    expect(aberta('area')).toBe(true);
    expect(botao('area').getAttribute('aria-expanded')).toBe('true');
    botao('cidades').click();
    expect(aberta('area')).toBe(false);
    expect(botao('area').getAttribute('aria-expanded')).toBe('false');
    expect(aberta('cidades')).toBe(true);
    expect(gaveta('cidades').style.getPropertyValue('--origem')).toMatch(/px 100%$/);
  });

  it('clicar de novo no mesmo botão fecha', () => {
    botao('quadro').click();
    botao('quadro').click();
    expect(aberta('quadro')).toBe(false);
    expect(botao('quadro').getAttribute('aria-expanded')).toBe('false');
  });

  it('Esc fecha e devolve o foco ao botão', () => {
    botao('detalhe').click();
    document.getElementById('mapa-det-ligado')!.focus();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(aberta('detalhe')).toBe(false);
    expect(document.activeElement).toBe(botao('detalhe'));
  });

  it('clique fora da doca fecha', () => {
    botao('area').click();
    document.getElementById('mapa-prancha')!.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect(aberta('area')).toBe(false);
  });

  it('clique dentro da gaveta não fecha', () => {
    botao('area').click();
    document.getElementById('mapa-proposta')!.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    document.getElementById('mapa-proposta')!.click();
    expect(aberta('area')).toBe(true);
  });

  it('abrir arquivo novo fecha a gaveta', () => {
    botao('cidades').click();
    gavetas.fechar();
    expect(aberta('cidades')).toBe(false);
    expect(doca.querySelectorAll('[aria-expanded="true"]')).toHaveLength(0);
  });
});
