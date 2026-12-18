// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { criarEntrada, preencher, semPontoFinal, type Processo } from '../src/tela/entrada.ts';
import type { GuardarSozinho, RetratoGuardar } from '../src/tela/guardar-sozinho.ts';

const em = (h: number, m: number) => new Date(2026, 0, 15, h, m).getTime();
const vazio: RetratoGuardar = { continuando: null, lista: [], falhaGuardar: false, naoRepos: null, esperandoKmz: null, ocupado: false, comecouDoZero: null };

function falso(r: Partial<RetratoGuardar> = {}) {
  const retrato: RetratoGuardar = { ...vazio, ...r };
  const g = {
    iniciar: vi.fn(async () => {}),
    ler: () => retrato,
    aoMudar: (_f: () => void) => () => {},
    comecarOutra: vi.fn(),
    trocar: vi.fn(async (_os: string) => {}),
    apagar: vi.fn(async (_os: string) => {}),
  } satisfies GuardarSozinho;
  return g;
}

let el: HTMLElement;
beforeEach(() => { document.body.innerHTML = '<div id="entrada"></div>'; el = document.getElementById('entrada')!; });

function montar(g: GuardarSozinho) {
  const deps = {
    guardar: g,
    situacaoBases: () => ({ nivel: 'falta' as const, texto: 'Falta o KMZ' }),
    aoObraNova: vi.fn<(p: Processo[]) => void>(),
    aoContinuar: vi.fn(),
    aoConferir: vi.fn(),
    aoInicio: vi.fn(),
    abrirBases: vi.fn(),
  };
  criarEntrada(el, deps);
  return deps;
}
const botao = (texto: string): HTMLButtonElement => {
  const b = [...el.querySelectorAll('button')].find((x) => (x.textContent ?? '').includes(texto));
  expect(b, texto).toBeDefined();
  return b as HTMLButtonElement;
};

describe('entrada', () => {
  it('é a entrada de Licenças e autorizações: barra com o LS que volta ao Início, sem o mapa', () => {
    const d = montar(falso());
    expect(el.querySelector('h1')!.textContent).toBe('Licenças e autorizações');
    expect(el.querySelector('[data-caminho="mapa"]')).toBeNull();
    expect(el.textContent).not.toContain('Mapa de situação');
    const volta = el.querySelector<HTMLButtonElement>('.entrada-barra button[aria-label="Voltar ao início do LS Projetos"]')!;
    volta.click();
    expect(d.aoInicio).toHaveBeenCalledTimes(1);
    expect(d.aoObraNova).not.toHaveBeenCalled();
  });

  it('mostra os três caminhos e o rodapé das Bases', () => {
    montar(falso());
    expect(el.textContent).toContain('Obra nova');
    expect(el.textContent).toContain('Continuar obra guardada');
    expect(el.textContent).toContain('Conferir um zip pronto');
    expect(el.textContent).toContain('Falta o KMZ');
  });

  it('lista as OS guardadas, uma por botão, e clicar troca e continua', async () => {
    const g = falso({ lista: [{ os: '0000000001', guardadoEm: em(9, 5) }, { os: '0000000002', guardadoEm: em(8, 0) }] });
    const d = montar(g);
    const b = botao('0000000002');
    expect(el.textContent).toContain('0000000001');
    b.click();
    expect(g.trocar).toHaveBeenCalledWith('0000000002');
    await Promise.resolve(); await Promise.resolve();
    expect(d.aoContinuar).toHaveBeenCalledTimes(1);
  });

  it('sem OS guardada diz isso e o caminho fica desabilitado', () => {
    montar(falso());
    expect(el.textContent).toContain('Nenhuma obra guardada neste computador.');
    expect(el.querySelector<HTMLButtonElement>('[data-caminho="continuar"]')!.disabled).toBe(true);
  });

  it('Obra nova chama comecarOutra uma vez e passa só a licença, marcada por padrão', () => {
    const g = falso();
    const d = montar(g);
    botao('Começar obra nova').click();
    expect(g.comecarOutra).toHaveBeenCalledTimes(1);
    expect(d.aoObraNova).toHaveBeenCalledWith(['licenca']);
  });

  it('Obra nova passa os processos marcados', () => {
    const d = montar(falso());
    const caixa = (t: string) => [...el.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')].find((i) => i.closest('label')?.textContent?.includes(t))!;
    caixa('Travessia SOP').click();
    caixa('Licença').click();
    botao('Começar obra nova').click();
    expect(d.aoObraNova).toHaveBeenCalledWith(['travessia-sop']);
  });

  it('Conferir um zip pronto chama aoConferir', () => {
    const d = montar(falso());
    botao('Conferir um zip pronto').click();
    expect(d.aoConferir).toHaveBeenCalledTimes(1);
  });

  it('o botão das Bases abre as Bases', () => {
    const d = montar(falso());
    botao('Bases do computador').click();
    expect(d.abrirBases).toHaveBeenCalledTimes(1);
  });

  it('com 2 OS guardadas, cada uma aparece uma única vez', () => {
    montar(falso({ lista: [{ os: '0000000001', guardadoEm: em(9, 5) }, { os: '0000000002', guardadoEm: em(8, 0) }], continuando: { os: '0000000001', guardadoEm: em(9, 5) } }));
    for (const os of ['0000000001', '0000000002']) expect(el.textContent!.split(os).length - 1, os).toBe(1);
  });

  it('a OS que está continuando só chama aoContinuar, sem trocar', () => {
    const g = falso({ lista: [{ os: '0000000001', guardadoEm: em(9, 5) }], continuando: { os: '0000000001', guardadoEm: em(9, 5) } });
    const d = montar(g);
    botao('0000000001').click();
    expect(g.trocar).not.toHaveBeenCalled();
    expect(d.aoContinuar).toHaveBeenCalledTimes(1);
  });

  it('Apagar confirmado chama apagar; sem confirmar não chama', () => {
    const g = falso({ lista: [{ os: '0000000001', guardadoEm: em(9, 5) }] });
    montar(g);
    const conf = vi.fn<(t: string) => boolean>();
    vi.stubGlobal('confirm', conf);
    conf.mockReturnValueOnce(false);
    botao('Apagar').click();
    expect(g.apagar).not.toHaveBeenCalled();
    conf.mockReturnValueOnce(true);
    botao('Apagar').click();
    expect(conf).toHaveBeenLastCalledWith(expect.stringContaining('0000000001'));
    expect(g.apagar).toHaveBeenCalledWith('0000000001');
    vi.unstubAllGlobals();
  });

  it('naoRepos e falhaGuardar aparecem com role alert, e esperandoKmz como status', () => {
    montar(falso({ naoRepos: { os: '0000000003', motivo: 'Deu ruim.' }, falhaGuardar: true, esperandoKmz: '0000000004' }));
    const alertas = [...el.querySelectorAll('[role="alert"]')].map((x) => x.textContent ?? '');
    expect(alertas.some((t) => t.includes('0000000003') && t.includes('Deu ruim'))).toBe(true);
    expect(alertas.some((t) => t.includes('Não consegui guardar o preenchimento'))).toBe(true);
    expect(el.querySelector('[role="status"]')!.textContent).toContain('0000000004');
  });
});

describe('ajudantes de texto da entrada', () => {
  it('preencher troca {chave} sem os padrões especiais do replace', () => {
    expect(preencher('OS {os}: {motivo}', { os: '1', motivo: 'custa $& e $1' })).toBe('OS 1: custa $& e $1');
    expect(preencher('{falta}', {})).toBe('{falta}');
  });
  it('semPontoFinal tira espaços e pontos do fim', () => {
    expect(semPontoFinal(' motivo... ')).toBe('motivo');
    expect(semPontoFinal('sem ponto')).toBe('sem ponto');
  });
});
