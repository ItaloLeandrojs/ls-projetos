import { describe, expect, it } from 'vitest';
import { contagemDaFase, faseDoPasso, faseInicial, faseTravada, FASES, type SituacaoPasso } from '../src/tela/fases.ts';
import type { Retrato } from '../src/tela/estado.ts';
import type { RetratoKit } from '../src/tela/estado-kit.ts';
import type { Aviso, Nivel, Vao } from '../src/nucleo/tipos.ts';
import type { Papel } from '../src/nucleo/kit.ts';

const aviso = (nivel: Nivel): Aviso => ({ nivel, codigo: 'X', texto: 't', comoCorrigir: 'c' });
const vao = (id: string, situacao: Vao['situacao'], tipo: Vao['tipo']): Vao => ({ id, pts: [[0, 0], [1, 1]], camada: 'C', tipo, situacao, motivo: 'm' });
const passo = (id: string, travado: boolean, legenda = '', feito = false): SituacaoPasso => ({ id, travado, feito, legenda });

// retratos inventados, só com os campos que as fases leem
function retrato(o: { vaos?: Vao[]; caso?: Aviso[] | null; faixa?: Aviso[]; area?: Aviso[]; arvores?: Aviso[] } = {}): Retrato {
  return {
    rede: o.vaos ? { origem: 'dxf', vaos: o.vaos, postes: [] } : null,
    caso: o.caso ? { avisos: o.caso } : null,
    avisosFaixa: o.faixa ?? [], avisosEmArea: o.area ?? [], avisosArvores: o.arvores ?? [],
  } as unknown as Retrato;
}
const retratoKit = (o: { dados?: Aviso[]; conf?: Nivel[] | null; soltos?: (Papel | null)[] } = {}): RetratoKit =>
  ({ avisosDados: o.dados ?? [], conferencia: o.conf ? o.conf.map((nivel) => ({ nivel })) : null, soltos: (o.soltos ?? []).map((papel) => ({ papel })) }) as unknown as RetratoKit;

describe('faseDoPasso', () => {
  it('mapeia os 12 ids', () => {
    const esperado: Record<string, string | null> = {
      '1': null, '2': 'obra', '3': 'obra', '4': 'obra', '5': 'caso', '5a': 'caso', '5b': 'caso',
      '6': 'documentos', '6a': 'documentos', '6b': 'documentos', '7': 'kit', '8': 'kit',
    };
    for (const [id, f] of Object.entries(esperado)) expect(faseDoPasso(id), id).toBe(f);
  });
  it('FASES tem as 4 fases com teclas', () => {
    expect(FASES.map((f) => [f.id, f.nome, f.tecla])).toEqual([['obra', 'Obra', '1'], ['caso', 'Caso', '2'], ['documentos', 'Documentos', '3'], ['kit', 'Kit', '4']]);
  });
});

describe('faseTravada', () => {
  it('devolve a legenda do primeiro passo da fase quando todos travam', () => {
    const ps = [passo('6', true, 'depois do caso'), passo('6a', true, 'outro'), passo('6b', true, 'mais um')];
    expect(faseTravada('documentos', ps)).toBe('depois do caso');
  });
  it('null se algum passo da fase está livre', () => {
    expect(faseTravada('documentos', [passo('6', true, 'x'), passo('6a', false)])).toBeNull();
  });
  it('kit nunca trava', () => {
    expect(faseTravada('kit', [passo('7', true, 'x'), passo('8', true, 'y')])).toBeNull();
  });
});

describe('contagemDaFase: bloqueio, APPs e árvores', () => {
  it('caso com bloqueio da rede diz para resolver o vermelho', () => {
    const r = { ...retrato(), bloqueio: aviso('vermelho') } as Retrato;
    expect(contagemDaFase('caso', r, retratoKit()).texto).toBe('resolva o vermelho da rede');
  });
  it('documentos: APP pendente ou árvore sem ponto não diz pronto para baixar', () => {
    const base = retrato({ caso: [] });
    expect(contagemDaFase('documentos', { ...base, appsPendentes: 2, arvoresSemPonto: 0 } as Retrato, retratoKit())).toEqual({ texto: 'responda as APPs', progresso: 0 });
    expect(contagemDaFase('documentos', { ...base, appsPendentes: 0, arvoresSemPonto: 1 } as Retrato, retratoKit())).toEqual({ texto: 'árvore sem ponto', progresso: 0 });
    expect(contagemDaFase('documentos', { ...base, appsPendentes: 0, arvoresSemPonto: 0 } as Retrato, retratoKit()).texto).toBe('pronto para baixar');
  });
});

describe('contagemDaFase', () => {
  it('obra: com tipo sobre vãos novos', () => {
    const vaos = [...Array.from({ length: 6 }, (_, i) => vao(`a${i}`, 'novo', 'MT')), vao('b1', 'novo', null), vao('b2', 'novo', null), vao('e', 'existente', 'MT')];
    expect(contagemDaFase('obra', retrato({ vaos }), retratoKit())).toEqual({ texto: '6', pequeno: '/8 vãos', progresso: 0.75 });
  });
  it('obra sem vão novo não divide por zero', () => {
    expect(contagemDaFase('obra', retrato({ vaos: [vao('e', 'existente', 'MT')] }), retratoKit())).toEqual({ texto: '0', pequeno: '/0 vãos', progresso: 0 });
    expect(contagemDaFase('obra', retrato(), retratoKit())).toEqual({ texto: '0', pequeno: '/0 vãos', progresso: 0 });
  });
  it('caso: 1 vermelho e 1 amarelo', () => {
    const c = contagemDaFase('caso', retrato({ caso: [aviso('amarelo')], faixa: [aviso('vermelho')] }), retratoKit());
    expect(c).toMatchObject({ texto: '1', pequeno: ' a resolver', progresso: 0 });
  });
  it('caso: soma as quatro fontes, sem árvores', () => {
    const c = contagemDaFase('caso', retrato({ caso: [aviso('vermelho')], area: [aviso('vermelho')], arvores: [aviso('vermelho')] }), retratoKit({ dados: [aviso('vermelho')] }));
    expect(c.texto).toBe('3');
  });
  it('caso: sem caso e pronto', () => {
    expect(contagemDaFase('caso', retrato(), retratoKit())).toEqual({ texto: 'depois da rede', progresso: 0 });
    expect(contagemDaFase('caso', retrato({ caso: [] }), retratoKit())).toEqual({ texto: 'pronto', progresso: 1 });
  });
  it('documentos: falta o caso, trava (com árvores) e pronto', () => {
    expect(contagemDaFase('documentos', retrato(), retratoKit())).toEqual({ texto: 'falta o caso', progresso: 0 });
    expect(contagemDaFase('documentos', retrato({ caso: [], arvores: [aviso('vermelho')] }), retratoKit())).toEqual({ texto: '1 vermelho trava', progresso: 0 });
    expect(contagemDaFase('documentos', retrato({ caso: [aviso('vermelho')], faixa: [aviso('vermelho')] }), retratoKit())).toEqual({ texto: '2 vermelhos travam', progresso: 0 });
    expect(contagemDaFase('documentos', retrato({ caso: [aviso('amarelo')] }), retratoKit())).toEqual({ texto: 'pronto para baixar', progresso: 1 });
  });
  it('kit: não conferido e 5 de 7', () => {
    expect(contagemDaFase('kit', retrato(), retratoKit()).texto).toBe('não conferido');
    const conf: Nivel[] = ['verde', 'verde', 'verde', 'verde', 'verde', 'amarelo', 'vermelho'];
    expect(contagemDaFase('kit', retrato(), retratoKit({ conf }))).toEqual({ texto: '5', pequeno: '/7 conferidos', progresso: 5 / 7 });
  });
});

describe('contagemDaFase: conferência só com item KIT', () => {
  const kitPapel = { ...retratoKit({ soltos: ['art', 'cvt'] }), conferencia: [{ nivel: 'vermelho', codigo: 'KIT' }] } as unknown as RetratoKit;
  it('conta como sem conferência: recebidos quando há arquivo, não conferido quando não há', () => {
    expect(contagemDaFase('kit', retrato(), kitPapel)).toEqual({ texto: '2', pequeno: '/9 recebidos', progresso: 2 / 9 });
    const semArquivo = { ...retratoKit(), conferencia: [{ nivel: 'vermelho', codigo: 'KIT' }] } as unknown as RetratoKit;
    expect(contagemDaFase('kit', retrato(), semArquivo).texto).toBe('não conferido');
  });
});

describe('contagemDaFase: kit com arquivos soltos', () => {
  it('kit com 3 obrigatórios soltos e sem conferência', () => {
    const k = retratoKit({ soltos: ['memorial-pdf', 'art', 'cvt'] });
    expect(contagemDaFase('kit', retrato(), k)).toEqual({ texto: '3', pequeno: '/9 recebidos', progresso: 3 / 9 });
  });
  it('dois PDFs de CAD contam um só', () => {
    expect(contagemDaFase('kit', retrato(), retratoKit({ soltos: ['cad-pdf', 'cad-pdf'] }))).toMatchObject({ texto: '1' });
  });
  it('solto sem obrigatório reconhecido: 0/9 recebidos', () => {
    expect(contagemDaFase('kit', retrato(), retratoKit({ soltos: ['poda', null] }))).toEqual({ texto: '0', pequeno: '/9 recebidos', progresso: 0 });
  });
  it('com conferência, a conta é a de sempre', () => {
    expect(contagemDaFase('kit', retrato(), retratoKit({ soltos: ['art'], conf: ['verde', 'amarelo'] }))).toEqual({ texto: '1', pequeno: '/2 conferidos', progresso: 0.5 });
  });
});

describe('faseInicial', () => {
  const ps = [passo('2', false), passo('5', false), passo('6', true, 'x'), passo('6a', true, 'x'), passo('6b', true, 'x'), passo('7', true, 'x')];
  it('guardada livre vale', () => { expect(faseInicial('caso', ps)).toBe('caso'); });
  it('guardada travada cai na primeira livre', () => { expect(faseInicial('documentos', ps)).toBe('obra'); });
  it('sem guardada ou inválida: primeira livre; kit nunca trava', () => {
    expect(faseInicial(null, ps)).toBe('obra');
    expect(faseInicial('lixo', ps)).toBe('obra');
    expect(faseInicial('kit', ps)).toBe('kit');
  });
  it('tudo travado menos o kit: kit', () => {
    expect(faseInicial(null, [passo('2', true, 'a'), passo('5', true, 'a'), passo('6', true, 'a')])).toBe('kit');
  });
});
