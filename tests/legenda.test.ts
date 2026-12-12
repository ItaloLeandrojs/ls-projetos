// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import { ligarLegenda } from '../src/tela/legenda.ts';

// consulta falsa: o teste controla se a tela é pequena e dispara `change`
function consultaFalsa(pequena: boolean) {
  const ouvintes = new Set<(e: { matches: boolean }) => void>();
  const mq = {
    matches: pequena,
    addEventListener: (_: string, f: (e: { matches: boolean }) => void) => { ouvintes.add(f); },
    removeEventListener: (_: string, f: (e: { matches: boolean }) => void) => { ouvintes.delete(f); },
  };
  return {
    consulta: (_q: string) => mq as unknown as MediaQueryList,
    mudar: (p: boolean) => { mq.matches = p; ouvintes.forEach((f) => f({ matches: p })); },
    ouvintes,
  };
}

let botao: HTMLButtonElement;
let caixa: HTMLElement;
beforeEach(() => {
  document.body.innerHTML = '<button type="button" id="legenda-bt" aria-controls="legenda" aria-expanded="false" hidden>Legenda</button><div id="legenda" class="camadas"><h2>No mapa</h2></div>';
  botao = document.getElementById('legenda-bt') as HTMLButtonElement;
  caixa = document.getElementById('legenda')!;
});

describe('legenda fechável', () => {
  it('tela grande: botão escondido, legenda à vista', () => {
    ligarLegenda(botao, caixa, consultaFalsa(false).consulta);
    expect(botao.hidden).toBe(true);
    expect(caixa.hidden).toBe(false);
  });

  it('tela pequena: legenda escondida, botão com aria-expanded=false', () => {
    ligarLegenda(botao, caixa, consultaFalsa(true).consulta);
    expect(botao.hidden).toBe(false);
    expect(botao.getAttribute('aria-expanded')).toBe('false');
    expect(botao.getAttribute('aria-controls')).toBe('legenda');
    expect(caixa.hidden).toBe(true);
  });

  it('clique abre, Esc fecha e devolve o foco ao botão; outro clique também fecha', () => {
    ligarLegenda(botao, caixa, consultaFalsa(true).consulta);
    botao.click();
    expect(caixa.hidden).toBe(false);
    expect(botao.getAttribute('aria-expanded')).toBe('true');
    document.body.focus();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(caixa.hidden).toBe(true);
    expect(botao.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(botao);
    botao.click();
    botao.click();
    expect(caixa.hidden).toBe(true);
  });

  it('a consulta mudar de pequena para grande mostra a legenda', () => {
    const f = consultaFalsa(true);
    ligarLegenda(botao, caixa, f.consulta);
    expect(caixa.hidden).toBe(true);
    f.mudar(false);
    expect(botao.hidden).toBe(true);
    expect(caixa.hidden).toBe(false);
    f.mudar(true);
    expect(botao.hidden).toBe(false);
    expect(caixa.hidden).toBe(true);
    expect(botao.getAttribute('aria-expanded')).toBe('false');
  });

  it('clique fora fecha sem roubar o foco; clique dentro da caixa não fecha', () => {
    document.body.insertAdjacentHTML('beforeend', '<input id="campo">');
    const campo = document.getElementById('campo') as HTMLInputElement;
    ligarLegenda(botao, caixa, consultaFalsa(true).consulta);
    botao.click();
    caixa.click();
    expect(caixa.hidden).toBe(false);
    campo.focus();
    campo.click();
    expect(caixa.hidden).toBe(true);
    expect(botao.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(campo);
  });

  it('Esc não rouba o foco quando ele está em outro campo', () => {
    document.body.insertAdjacentHTML('beforeend', '<input id="campo">');
    const campo = document.getElementById('campo') as HTMLInputElement;
    ligarLegenda(botao, caixa, consultaFalsa(true).consulta);
    botao.click();
    campo.focus();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(caixa.hidden).toBe(true);
    expect(document.activeElement).toBe(campo);
  });

  it('aberta por cima, a legenda recebe foco pelo teclado', () => {
    ligarLegenda(botao, caixa, consultaFalsa(true).consulta);
    expect(caixa.hasAttribute('tabindex')).toBe(false);
    botao.click();
    expect(caixa.getAttribute('tabindex')).toBe('0');
    botao.click();
    expect(caixa.hasAttribute('tabindex')).toBe(false);
  });

  it('trocar de fase fecha a legenda aberta', async () => {
    ligarLegenda(botao, caixa, consultaFalsa(true).consulta);
    botao.click();
    document.body.dataset.fase = 'documentos';
    await new Promise((r) => setTimeout(r, 0));
    expect(caixa.hidden).toBe(true);
    expect(botao.getAttribute('aria-expanded')).toBe('false');
  });

  it('desligar tira os ouvintes', () => {
    const f = consultaFalsa(true);
    const desligar = ligarLegenda(botao, caixa, f.consulta);
    desligar();
    expect(f.ouvintes.size).toBe(0);
  });
});
