// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { criarInicio } from '../src/tela/inicio.ts';

let el: HTMLElement;
beforeEach(() => { document.body.innerHTML = '<section id="inicio" hidden></section>'; el = document.getElementById('inicio')!; });

function montar() {
  const deps = { aoLicencas: vi.fn(), aoMapa: vi.fn(), aoOrcamento: vi.fn() };
  const ini = criarInicio(el, deps);
  return { deps, ini };
}
const cartao = (f: string) => el.querySelector<HTMLButtonElement>(`button.cartao-ferr[data-ferramenta="${f}"]`)!;

describe('início do LS Projetos', () => {
  it('tem um cartão por ferramenta, na ordem, com título e etiquetas', () => {
    montar();
    const cartoes = [...el.querySelectorAll<HTMLButtonElement>('button.cartao-ferr')];
    expect(cartoes.map((c) => c.dataset.ferramenta)).toEqual(['licencas', 'mapa', 'orcamento']);
    expect(cartoes.map((c) => c.querySelector('.titulo')!.textContent)).toEqual(['Licenças e autorizações', 'Mapa de situação', 'Orçamento parecido']);
    const etiquetas = [...cartao('licencas').querySelectorAll('.etiquetas span')].map((s) => s.textContent);
    expect(etiquetas).toEqual(['Licença ambiental', 'Travessia SOP', 'Paralelismo SOP']);
    expect(el.querySelector('h1')!.textContent).toBe('O que vamos fazer hoje?');
  });

  it('cada cartão chama a sua ferramenta', () => {
    const { deps } = montar();
    cartao('licencas').click();
    expect(deps.aoLicencas).toHaveBeenCalledTimes(1);
    expect(deps.aoMapa).not.toHaveBeenCalled();
    cartao('mapa').click();
    expect(deps.aoMapa).toHaveBeenCalledTimes(1);
    cartao('orcamento').click();
    expect(deps.aoOrcamento).toHaveBeenCalledTimes(1);
  });

  it('mostrar tira o hidden e põe o foco no primeiro cartão; esconder volta o hidden', () => {
    const { ini } = montar();
    ini.mostrar();
    expect(el.hidden).toBe(false);
    expect(document.activeElement).toBe(cartao('licencas'));
    ini.esconder();
    expect(el.hidden).toBe(true);
    ini.mostrar('mapa');
    expect(document.activeElement).toBe(cartao('mapa'));
    expect(el.querySelector('button h2, button h1')).toBeNull();
  });

  it('avisar põe um alerta no cartão da ferramenta, sem repetir', () => {
    const { ini } = montar();
    ini.avisar('mapa', 'Sem internet.');
    ini.avisar('mapa', 'Sem internet de novo.');
    const alertas = el.querySelectorAll('[role="alert"]');
    expect(alertas.length).toBe(1);
    expect(alertas[0].textContent).toBe('Sem internet de novo.');
    expect(alertas[0].closest('[data-ferramenta-caixa="mapa"]')).not.toBeNull();
  });
});

describe('faixa de ferramentas rápidas', () => {
  it('vem depois dos cartões, com título e a ferramenta de coordenada', () => {
    montar();
    const faixa = el.querySelector('section.rapidas')!;
    expect(faixa).not.toBeNull();
    expect(faixa.querySelector('h2')!.textContent).toBe('Ferramentas rápidas');
    expect(el.querySelector('.cartoes-ferr')!.compareDocumentPosition(faixa) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(faixa.querySelector('h3')!.textContent).toBe('Coordenada → Google Earth');
    expect(el.querySelectorAll('button.cartao-ferr')).toHaveLength(3);
  });
});
