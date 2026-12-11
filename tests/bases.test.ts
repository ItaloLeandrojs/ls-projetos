// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import { corpoBases, criarBases, dataCarregada, situacaoBases } from '../src/tela/bases.ts';
import { criarEstado, ERRO_BASE_ANTIGA, type Armazem, type Retrato } from '../src/tela/estado.ts';
import type { BaseAreas } from '../src/nucleo/areas.ts';
import type { Malha } from '../src/nucleo/faixa.ts';
import { h } from '../src/tela/painel.ts';

const BASE: BaseAreas = { revisao: '37', data: '12/11/2024', areas: [], municipios: [] };
const bytes = new Uint8Array([1]);
const malha = (tipo: 'DNIT' | 'SOP' | 'FERROVIA'): Malha => ({ tipo, nome: `${tipo}.kml`, linhas: [{ nome: 'CE-999', pts: [[0, 0], [1, 1]] }] });
const memoria = (): Armazem & { dados: Map<string, unknown> } => {
  const dados = new Map<string, unknown>();
  return { dados, guardar: async (k, v) => { dados.set(k, v); }, ler: async (k) => dados.get(k) };
};
// 11/12/2026 ao meio-dia no relógio local do teste
const MEIO_DIA = new Date(2026, 11, 11, 12, 0, 0).getTime();
const textoDe = (filhos: ReturnType<typeof corpoBases>) => h('div', {}, ...filhos).textContent ?? '';

beforeEach(() => { document.body.innerHTML = ''; });

describe('dataCarregada', () => {
  it('formata dd/mm/aaaa em hora local e diz data desconhecida sem data', () => {
    expect(dataCarregada(MEIO_DIA)).toBe('carregada em 11/12/2026');
    expect(dataCarregada(new Date(2027, 0, 5, 12).getTime())).toBe('carregada em 05/01/2027');
    expect(dataCarregada(null)).toBe('data desconhecida');
  });
});

describe('corpoBases', () => {
  it('sem base e sem data: zona de arrastar e nenhuma data', () => {
    const e = criarEstado();
    const t = textoDe(corpoBases(e, e.ler()));
    expect(t).toContain('Arraste aqui o KMZ de Áreas Protegidas');
    expect(t).toContain('Malhas de faixa de domínio (opcional)');
  });

  it('com base e malha sem data: mostra data desconhecida; com data, mostra a data', async () => {
    const m = memoria();
    m.dados.set('malha-SOP', malha('SOP'));
    const e = criarEstado({ lerAreas: async () => BASE, armazem: m, agora: () => MEIO_DIA });
    await e.carregarKmz(bytes, 'Areas_Rev37.kmz');
    await e.iniciar();
    const t = textoDe(corpoBases(e, e.ler()));
    expect(t).toContain('Areas_Rev37.kmz');
    expect(t).toContain('Rev. 37 · 12/11/2024 · lido e guardado neste computador');
    expect(t).toContain('carregada em 11/12/2026');
    expect(t).toContain('SOP (rodovias estaduais) · 1 linhas · lido e guardado neste computador');
    expect(t).toContain('data desconhecida'); // a malha SOP veio do armazém sem data
  });
});

describe('situacaoBases', () => {
  const r = (p: Partial<Retrato>): Retrato => ({ base: null, erro: null, erroPasso: null, ...p }) as Retrato;
  it('antiga: sem base e erro de base antiga', () => {
    expect(situacaoBases(r({ erro: ERRO_BASE_ANTIGA, erroPasso: 1 }))).toEqual({ nivel: 'antiga', texto: 'Carregue o KMZ de novo' });
  });
  it('falta: sem base', () => {
    expect(situacaoBases(r({}))).toEqual({ nivel: 'falta', texto: 'Falta o KMZ' });
    expect(situacaoBases(r({ erro: 'arquivo ruim', erroPasso: 1 }))).toEqual({ nivel: 'falta', texto: 'Falta o KMZ' });
  });
  it('ok: com base', () => {
    expect(situacaoBases(r({ base: BASE }))).toEqual({ nivel: 'ok', texto: 'Bases em dia' });
  });
});

describe('criarBases', () => {
  const montar = () => {
    const dialogo = document.createElement('dialog');
    document.body.append(dialogo);
    const estado = criarEstado({ lerAreas: async () => BASE, armazem: memoria(), agora: () => MEIO_DIA });
    const bases = criarBases(dialogo, estado);
    return { dialogo, estado, bases };
  };

  it('tem o título, o botão Fechar e abre', () => {
    const { dialogo, bases } = montar();
    expect(dialogo.querySelector('h2')?.textContent).toBe('Bases do computador');
    bases.abrir();
    expect(dialogo.hasAttribute('open')).toBe(true);
    const fechar = [...dialogo.querySelectorAll('button')].find((b) => b.textContent === 'Fechar') as HTMLButtonElement;
    expect(fechar.type).toBe('button');
  });

  it('o botão Fechar chama dialogo.close()', () => {
    const { dialogo, bases } = montar();
    let fechou = 0;
    dialogo.close = () => { fechou++; };
    bases.abrir();
    ([...dialogo.querySelectorAll('button')].find((b) => b.textContent === 'Fechar') as HTMLButtonElement).click();
    expect(fechou).toBe(1);
  });

  it('redesenha quando o estado muda', async () => {
    const { dialogo, estado } = montar();
    expect(dialogo.textContent).toContain('Arraste aqui o KMZ de Áreas Protegidas');
    await estado.carregarKmz(bytes, 'Areas_Rev37.kmz');
    expect(dialogo.textContent).toContain('Areas_Rev37.kmz');
    expect(dialogo.textContent).toContain('carregada em 11/12/2026');
  });
});
