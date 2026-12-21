// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { criarCoordenada } from '../src/tela/rapida-coordenada.ts';

// coordenadas inventadas (repositório público)
let baixar: ReturnType<typeof vi.fn<(nome: string, texto: string) => void>>;
let el: HTMLElement;
beforeEach(() => {
  baixar = vi.fn<(nome: string, texto: string) => void>();
  el = criarCoordenada(baixar);
  document.body.replaceChildren(el);
});

const caixa = () => el.querySelector('textarea')!;
const botao = () => [...el.querySelectorAll('button')].find((b) => b.textContent === 'Baixar KML')!;
const situacao = () => el.querySelector('[role="status"]')!;
function digitar(t: string) {
  caixa().value = t;
  caixa().dispatchEvent(new Event('input', { bubbles: true }));
}

describe('Coordenada → Google Earth', () => {
  it('tem título, caixa com rótulo e botão desativado no começo', () => {
    expect(el.querySelector('h3')!.textContent).toBe('Coordenada → Google Earth');
    const id = caixa().id;
    expect(id).not.toBe('');
    expect(el.querySelector(`label[for="${id}"]`)).not.toBeNull();
    expect(botao().disabled).toBe(true);
  });

  it('conta os pontos lidos ao digitar', () => {
    digitar('P1 456789 9612345');
    expect(situacao().textContent).toContain('1 ponto lido');
    expect(botao().disabled).toBe(false);
    digitar('P1 456789 9612345\nP2 456800 9612300');
    expect(situacao().textContent).toContain('2 pontos lidos');
  });

  it('mostra os erros por linha e ainda deixa baixar os pontos bons', () => {
    digitar('P1 456789 9612345\nP2 456789\nP3 456800 9612300');
    expect(situacao().textContent).toBe('2 pontos lidos. 1 linha com problema ficou fora do arquivo (veja abaixo).');
    const erros = [...el.querySelectorAll('.erros-coord li')].map((li) => li.textContent);
    expect(erros).toEqual(['Linha 2: Achei só o E, falta o N.']);
    botao().click();
    expect(baixar).toHaveBeenCalledTimes(1);
    const [nome, kml] = baixar.mock.calls[0];
    expect(nome).toBe('coordenadas-2-pontos.kml');
    expect((kml as string).match(/<Placemark>/g)).toHaveLength(2);
  });

  it('só erro: botão desativado e nenhum ponto', () => {
    digitar('P2 456789');
    expect(situacao().textContent).toContain('Nenhum ponto lido');
    expect(botao().disabled).toBe(true);
  });

  it('um ponto baixa com o nome dele', () => {
    digitar('P33 456789 9612345');
    botao().click();
    expect(baixar.mock.calls[0][0]).toBe('P33.kml');
  });

  it('baixar de novo não repete o aviso', () => {
    digitar('P33 456789 9612345');
    botao().click();
    botao().click();
    expect(situacao().textContent).toBe('1 ponto lido. Baixado: dê dois cliques no arquivo para abrir no Google Earth.');
  });
});
