// @vitest-environment happy-dom
// A tela nova do mapa: prancha em foco, doca embaixo, faixa de aviso, ficha da obra no topo.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Desenho } from '../../src/mapa/nucleo/tipos';
import type { Estado } from '../../src/mapa/tela/estado';
import { MARCACAO_MAPA } from '../../src/mapa/tela/marcacao';
import { montarPainel } from '../../src/mapa/tela/painel';
import { ERRO_CALCULO, type TelaDoMapa } from '../../src/mapa/tela/ponte';

const DESENHO: Desenho = { quadro: { w: 124.6, h: 113 }, prims: [] };
const VAZIO: Estado = {
  arquivo: null, obra: null, candidatos: [], janela: null, quadro: { w: 124.6, h: 113 }, ligados: [], lugaresNaJanela: [],
  ajustes: {}, credito: true, desenho: null, aviso: null, ocupado: false, automatica: null,
  detalhe: { disponivel: false, ligado: false, canto: 'id', automatico: true, sugestao: 'nenhuma', viradas: [], viradasDesligadas: [], refs: [], refsDesligadas: [] },
};
const ARQUIVO = { caminhos: [], alfinetes: [] } as unknown as NonNullable<Estado['arquivo']>;
const PRONTO: Estado = {
  ...VAZIO, arquivo: ARQUIVO, obra: [500000, 9200000],
  candidatos: [
    { ponto: [500000, 9200000], rotulo: 'LOCAL DA OBRA', origem: 'alfinete' },
    { ponto: [501000, 9201000], rotulo: 'Fim de Rota', origem: 'ponta' },
  ] as Estado['candidatos'],
  janela: { x0: 490000, y0: 9190000, x1: 510000, y1: 9208000 },
  desenho: DESENHO,
  lugaresNaJanela: ['A', 'B', 'C', 'D', 'E'].map((nome) => ({ nome, tipo: 'sede', ponto: [0, 0] })) as Estado['lugaresNaJanela'],
  ligados: ['A', 'B', 'C', 'D'],
};

let raiz: HTMLElement;
const $ = <T extends HTMLElement = HTMLElement>(id: string) => raiz.querySelector<T>(`#mapa-${id}`)!;

function montar(e: Estado) {
  document.body.innerHTML = '<section id="tela-mapa"></section>';
  raiz = document.getElementById('tela-mapa')!;
  raiz.innerHTML = MARCACAO_MAPA;
  const estado = new Proxy({ ler: () => e, aoMudar: () => {}, aoEtapa: () => {} } as unknown as TelaDoMapa, {
    get: (alvo, nome) => (nome in alvo ? alvo[nome as keyof TelaDoMapa] : vi.fn(async () => {})),
  });
  const painel = montarPainel(estado, { aproximar: vi.fn(), marcarPonto: vi.fn() }, 1.25, raiz);
  painel.mostrar(e);
  return painel;
}

describe('rota só com a coordenada', () => {
  const AUTO: Estado = {
    ...PRONTO,
    automatica: {
      partidas: [{ nome: 'A', ponto: [0, 0], km: 1 }, { nome: 'B', ponto: [0, 0], km: 2 }], partida: 'A',
      rotas: [{ caminho: [], metros: 12340 }, { caminho: [], metros: 15000 }], rota: 0, passagens: [], reta: 526,
    },
  };

  it('coordenada que não dá para ler mostra o erro ao lado do campo', () => {
    montar(VAZIO);
    $<HTMLInputElement>('coord').value = 'Porteiras';
    $('coord-form').dispatchEvent(new Event('submit', { cancelable: true }));
    expect($('coord-erro').textContent).toContain('Não entendi a coordenada');
    expect($('coord').getAttribute('aria-invalid')).toBe('true');
  });

  it('a gaveta Rota mostra cidades e caminhos, e a faixa avisa a reta até a obra', () => {
    montar(AUTO);
    expect($('rota-km').textContent).toBe('12,3 km');
    expect([...$('rota-partidas').querySelectorAll('button')].map((b) => [b.textContent, b.getAttribute('aria-pressed')])).toEqual([['A', 'true'], ['B', 'false']]);
    expect($('rota-opcoes').textContent).toBe('1ª: 12,3 km2ª: 15,0 km');
    expect($('arquivo-nome').textContent).toBe('Rota saindo de A');
    expect($('aviso').textContent).toContain('530 m');
    $('rota-passar').click();
    expect($('rota-dica').hidden).toBe(false);
    $('rota-cancelar').click();
    expect($('rota-dica').hidden).toBe(true);
  });

  it('com KMZ a escolha de cidade não aparece', () => {
    montar(PRONTO);
    expect($('rota-auto').hidden).toBe(true);
    expect($('faixa').hidden).toBe(true);
  });
});

describe('tela nova do mapa', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('sem arquivo só aparece o Solte o KMZ aqui', () => {
    montar(VAZIO);
    expect($('vazio').textContent).toContain('Solte o KMZ aqui');
    expect($('doca').hidden).toBe(true);
    expect($('topo-arquivo').hidden).toBe(true);
    expect($('faixa').hidden).toBe(true);
  });

  it('com desenho a doca aparece e o Baixar fica ativo', () => {
    montar(PRONTO);
    expect($('doca').hidden).toBe(false);
    expect($('topo-arquivo').hidden).toBe(false);
    expect($<HTMLButtonElement>('baixar').disabled).toBe(false);
    expect($('baixar').closest('#mapa-doca')).not.toBeNull();
  });

  it('com ocupado o Baixar fica apagado', () => {
    montar({ ...PRONTO, ocupado: true });
    expect($<HTMLButtonElement>('baixar').disabled).toBe(true);
  });

  it('cálculo que parou com um desenho antigo na tela apaga o Baixar (não baixa o desenho de antes)', () => {
    montar({ ...PRONTO, aviso: ERRO_CALCULO });
    expect($<HTMLButtonElement>('baixar').disabled).toBe(true);
  });

  it('aviso vai para a faixa', () => {
    montar({ ...PRONTO, aviso: 'Não achei estradinha perto da obra' });
    expect($('faixa').hidden).toBe(false);
    expect($('aviso').hidden).toBe(false);
    expect($('aviso').getAttribute('role')).toBe('alert');
    expect($('aviso').textContent).toBe('Não achei estradinha perto da obra');
    expect($('aviso').closest('#mapa-faixa')).not.toBeNull();
  });

  it('sugestão pendente mostra Aceitar e Recusar na faixa e o pontinho no Detalhe', () => {
    montar({ ...PRONTO, detalhe: { ...PRONTO.detalhe, disponivel: true, ligado: true, sugestao: 'pendente' } });
    expect($('faixa').hidden).toBe(false);
    expect($('det-sugestao').hidden).toBe(false);
    expect($('det-sugestao').closest('#mapa-faixa')).not.toBeNull();
    expect($('det-aceitar').textContent).toContain('Aceitar');
    expect(raiz.querySelector('[data-gaveta="detalhe"]')!.getAttribute('data-pendente')).toBe('sim');
  });

  it('sem sugestão pendente o Detalhe fica sem pontinho', () => {
    montar(PRONTO);
    expect(raiz.querySelector('[data-gaveta="detalhe"]')!.hasAttribute('data-pendente')).toBe(false);
  });

  it('a ficha da obra mostra a coordenada e lista os outros pontos', () => {
    montar(PRONTO);
    expect($('obra-coord').textContent).not.toBe('');
    expect($('obra-ficha').contains($('obra-nome'))).toBe(true);
    expect($('obra-lista').querySelectorAll('button')).toHaveLength(2);
    expect($('obra-lista-caixa').hidden).toBe(true);
    $('obra-ficha').click();
    expect($('obra-lista-caixa').hidden).toBe(false);
    expect($('obra-ficha').getAttribute('aria-expanded')).toBe('true');
  });

  it('contagem de cidades aparece no botão Cidades', () => {
    montar(PRONTO);
    expect(raiz.querySelector('[data-gaveta="cidades"]')!.textContent).toContain('4/5');
  });

  it('quadro 200 x 80 muda a proporção da prancha', () => {
    montar({ ...PRONTO, quadro: { w: 200, h: 80 }, desenho: { ...DESENHO, quadro: { w: 200, h: 80 } } });
    expect($('prancha').style.getPropertyValue('--proporcao')).toBe('2.5');
  });

  it('tamanho da área em km aparece na gaveta Área', () => {
    montar(PRONTO);
    expect($('area-km').textContent).toBe('20 × 18 km');
  });

  it('o botão Escolher arquivo e o Trocar abrem o seletor de arquivo', () => {
    montar(PRONTO);
    const clique = vi.fn();
    $('entrada').addEventListener('click', clique);
    $('escolher').click();
    $('abrir').click();
    expect(clique).toHaveBeenCalledTimes(2);
  });
});
