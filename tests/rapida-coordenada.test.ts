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

const linhas = () => [...el.querySelectorAll<HTMLElement>('.linha-coord')];
const campo = (i: number, cls: 'c-nome' | 'c-e' | 'c-n') => linhas()[i].querySelector<HTMLInputElement>(`.${cls}`)!;
const botao = () => [...el.querySelectorAll('button')].find((b) => b.textContent === 'Baixar KML')!;
const mais = () => el.querySelector<HTMLButtonElement>('button.mais-coord')!;
const situacao = () => el.querySelector('[role="status"]')!;
function preencher(i: number, nome: string, e: string, n: string) {
  for (const [cls, v] of [['c-nome', nome], ['c-e', e], ['c-n', n]] as const) {
    campo(i, cls).value = v;
    campo(i, cls).dispatchEvent(new Event('input', { bubbles: true }));
  }
}
function colar(alvo: HTMLInputElement, texto: string): Event {
  const ev = new Event('paste', { bubbles: true, cancelable: true });
  Object.defineProperty(ev, 'clipboardData', { value: { getData: () => texto } });
  alvo.dispatchEvent(ev);
  return ev;
}

describe('Coordenada → Google Earth', () => {
  it('começa com 1 linha, ✕ escondido e botão desativado', () => {
    expect(el.querySelector('h3')!.textContent).toBe('Coordenada → Google Earth');
    expect(linhas()).toHaveLength(1);
    expect(linhas()[0].querySelector<HTMLButtonElement>('.tira-coord')!.hidden).toBe(true);
    expect(el.querySelector('.cab-coord')!.textContent).toContain('Ponto');
    expect(botao().disabled).toBe(true);
  });

  it('digitar nos 3 campos lê 1 ponto', () => {
    preencher(0, 'P33', '552245,74', '9588543,22');
    expect(situacao().textContent).toBe('1 ponto lido.');
    expect(botao().disabled).toBe(false);
  });

  it('+ Adicionar ponto cria a 2ª linha, mostra ✕ e põe o foco no nome', () => {
    mais().click();
    expect(linhas()).toHaveLength(2);
    expect(document.activeElement).toBe(campo(1, 'c-nome'));
    expect(linhas()[0].querySelector<HTMLButtonElement>('.tira-coord')!.hidden).toBe(false);
  });

  it('✕ tira a linha e renumera', () => {
    mais().click();
    preencher(1, 'B', '552545,26', '9587979,31');
    linhas()[0].querySelector<HTMLButtonElement>('.tira-coord')!.click();
    expect(linhas()).toHaveLength(1);
    expect(campo(0, 'c-nome').value).toBe('B');
    expect(campo(0, 'c-e').getAttribute('aria-label')).toBe('E da linha 1');
    expect(linhas()[0].querySelector<HTMLButtonElement>('.tira-coord')!.hidden).toBe(true);
    expect(situacao().textContent).toBe('1 ponto lido.');
  });

  it('erro só no E aparece na lista e marca aria-invalid', () => {
    preencher(0, 'P1', '552245,74', '');
    expect([...el.querySelectorAll('.erros-coord li')].map((li) => li.textContent)).toEqual(['Linha 1: Achei só o E, falta o N.']);
    expect(campo(0, 'c-e').getAttribute('aria-invalid')).toBe('true');
    preencher(0, 'P1', '552245,74', '9588543,22');
    expect(campo(0, 'c-e').hasAttribute('aria-invalid')).toBe(false);
    expect(el.querySelectorAll('.erros-coord li')).toHaveLength(0);
  });

  it('colar 2 linhas do Excel vira 2 linhas preenchidas', () => {
    const ev = colar(campo(0, 'c-nome'), 'P1\t552245,74\t9588543,22\nP2\t552545,26\t9587979,31');
    expect(ev.defaultPrevented).toBe(true);
    expect(linhas()).toHaveLength(2);
    expect(campo(1, 'c-nome').value).toBe('P2');
    expect(campo(1, 'c-e').value).toBe('552545,26');
    expect(situacao().textContent).toBe('2 pontos lidos.');
  });

  it('colar um número simples deixa a colagem normal', () => {
    const ev = colar(campo(0, 'c-e'), '552245,74');
    expect(ev.defaultPrevented).toBe(false);
    expect(linhas()).toHaveLength(1);
  });

  it('baixar chama baixar com o KML dos 2 pontos', () => {
    colar(campo(0, 'c-nome'), 'P1\t552245,74\t9588543,22\nP2\t552545,26\t9587979,31');
    botao().click();
    const [nome, kml] = baixar.mock.calls[0];
    expect(nome).toBe('coordenadas-2-pontos.kml');
    expect((kml as string).match(/<Placemark>/g)).toHaveLength(2);
  });

  it('baixar duas vezes não repete o aviso', () => {
    preencher(0, 'P33', '552245,74', '9588543,22');
    botao().click();
    botao().click();
    expect(situacao().textContent).toBe('1 ponto lido. Baixado: dê dois cliques no arquivo para abrir no Google Earth.');
  });

  it('colar uma célula do Excel (vem com enter no fim) fica no próprio campo', () => {
    preencher(0, 'P33', '552245,74', '');
    const ev = colar(campo(0, 'c-n'), '9588543,22\r\n');
    expect(ev.defaultPrevented).toBe(false);
    expect(linhas()).toHaveLength(1);
    expect(campo(0, 'c-e').value).toBe('552245,74');
  });

  it('colar E e N juntos numa linha que já tem nome mantém o nome', () => {
    preencher(0, 'P33', '', '');
    colar(campo(0, 'c-e'), '552245,74\t9588543,22\r\n');
    expect(linhas()).toHaveLength(1);
    expect(campo(0, 'c-nome').value).toBe('P33');
    expect(campo(0, 'c-e').value).toBe('552245,74');
    expect(campo(0, 'c-n').value).toBe('9588543,22');
  });
});
