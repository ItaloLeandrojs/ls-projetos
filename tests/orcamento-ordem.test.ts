import { describe, expect, it } from 'vitest';
import type { Ficha } from '../src/orcamento/ficha.ts';
import { lerNota } from '../src/orcamento/nota.ts';
import { mesmoTipo, motivo, ordenar, PESOS } from '../src/orcamento/ordem.ts';
import type { Candidato } from '../src/orcamento/ordem.ts';

// fichas e notas inventadas
const ficha = (p: Partial<Ficha> = {}): Ficha => ({
  classe: 'BT', outraClasse: null, trafo: false, kva: null, fases: null, ligacao: null, estruturas: {}, postesNovos: {}, postesRetirados: 0,
  metrosMT: null, metrosBT: null, temRetirada: false, ...p,
});
const cand = (arquivo: string, p: Partial<Ficha> = {}): Candidato => ({ nota: lerNota('', arquivo), ficha: ficha(p) });
const nomes = (nova: Ficha, c: Candidato[]) => ordenar(nova, c).map((r) => r.nota.arquivo);

describe('mesmoTipo', () => {
  it('null não separa', () => {
    const nova = ficha({ fases: 3 });
    expect(mesmoTipo(nova, ficha({ fases: null }))).toBe(true);
    expect(mesmoTipo(nova, ficha({ fases: 2 }))).toBe(false);
    expect(mesmoTipo(ficha({ trafo: null }), ficha({ trafo: true }))).toBe(true);
    expect(mesmoTipo(ficha({ trafo: false }), ficha({ trafo: true }))).toBe(false);
  });

  it('classe desconhecida na nova não separa; na nota separa', () => {
    expect(mesmoTipo(ficha({ classe: 'nenhuma' }), ficha({ classe: 'MT' }))).toBe(true);
    expect(mesmoTipo(ficha({ classe: 'nenhuma', trafo: true }), ficha({ classe: 'MT' }))).toBe(false);
    expect(mesmoTipo(ficha({ classe: 'BT' }), ficha({ classe: 'nenhuma' }))).toBe(false);
    expect(mesmoTipo(ficha({ classe: 'BT' }), ficha({ classe: 'MT+BT' }))).toBe(false);
  });
});

describe('ordenar', () => {
  it('mesmo tipo vem antes, mesmo mais longe', () => {
    const nova = ficha({ postesNovos: { '300/9': 3 } });
    const r = ordenar(nova, [
      cand('mt.txt', { classe: 'MT', postesNovos: { '300/9': 3 } }),
      cand('bt.txt', { postesNovos: { '300/9': 6 } }),
    ]);
    expect(r.map((x) => [x.nota.arquivo, x.mesmoTipo, x.distancia])).toEqual([['bt.txt', true, 9], ['mt.txt', false, 0]]);
    expect(r[1].motivo).toBe('tipo diferente: MT, 3 postes 300/9');
  });

  it('distância por postes e metros', () => {
    const nova = ficha({ postesNovos: { '300/9': 3 }, metrosBT: 90 });
    const r = ordenar(nova, [
      cand('a.txt', { postesNovos: { '300/9': 4 }, metrosBT: 90 }),
      cand('b.txt', { postesNovos: { '300/9': 3 }, metrosBT: 131 }),
    ]);
    expect(r.map((x) => x.nota.arquivo)).toEqual(['b.txt', 'a.txt']);
    expect(r[0].distancia).toBeCloseTo(0.82);
    expect(r[1].distancia).toBe(3);
  });

  it('soma os pesos e ignora valor desconhecido', () => {
    const nova = ficha({ trafo: true, kva: 75, metrosMT: 100, metrosBT: null, postesNovos: { '600/12': 1 } });
    const [r] = ordenar(nova, [cand('a.txt', {
      trafo: true, kva: 15, metrosMT: 50, metrosBT: 500, temRetirada: true, postesNovos: { '300/9': 2 },
    })]);
    expect(PESOS).toEqual({ poste: 3, metros: 50, kva: 30, retirada: 1, estrutura: 0.5, desconhecido: 0.5 });
    expect(r.distancia).toBe(3 * 3 + 50 / 50 + 60 / 30 + 1 + 0.5); // 500 m de BT que a nova não diz
  });

  it('empate pelo nome do arquivo, sem mexer na lista recebida', () => {
    const c = [cand('b.txt'), cand('a.txt')];
    expect(nomes(ficha(), c)).toEqual(['a.txt', 'b.txt']);
    expect(c[0].nota.arquivo).toBe('b.txt');
  });
});

describe('valor desconhecido de um lado só', () => {
  it('metros: 132 m vem antes da nota sem CABO', () => {
    const c = [cand('a-sem.txt'), cand('b-132.txt', { metrosBT: 132 })];
    expect(nomes(ficha({ metrosBT: 130 }), c)).toEqual(['b-132.txt', 'a-sem.txt']);
  });

  it('soma meio ponto em MT e BT, nos dois sentidos; 0 m não conta', () => {
    const d = (nova: Partial<Ficha>, nota: Partial<Ficha>) => ordenar(ficha(nova), [cand('a.txt', nota)])[0].distancia;
    expect(d({ metrosBT: 90 }, {})).toBe(0.5);
    expect(d({}, { metrosMT: 90, metrosBT: 90 })).toBe(1);
    expect(d({ metrosMT: 0 }, {})).toBe(0);
  });

  it('nova sem trafo dito: a nota sem trafo vem antes da igual com trafo', () => {
    const c = [cand('a-com.txt', { trafo: true }), cand('b-sem.txt')];
    expect(nomes(ficha({ trafo: null }), c)).toEqual(['b-sem.txt', 'a-com.txt']);
  });
});

describe('estruturas', () => {
  const nova = ficha({ estruturas: { S2N: 7, M3: 1 } });

  it('meio ponto por unidade que muda, e o motivo mostra', () => {
    const [r] = ordenar(nova, [cand('a.txt', { estruturas: { S2N: 5, S2C: 1 } })]);
    expect(r.distancia).toBe(0.5 * 4);
    expect(r.motivo).toBe('BT, sem M3 (nova: 1), 1 S2C (nova: 0), 5 S2N (nova: 7)');
    expect(motivo(nova, nova)).toBe('BT, 1 M3, 7 S2N');
  });

  it('desempata obras com os mesmos postes', () => {
    const c = [cand('a.txt', { estruturas: { S2C: 8 } }), cand('b.txt', { estruturas: { S2N: 7, M3: 1 } })];
    expect(nomes(nova, c)).toEqual(['b.txt', 'a.txt']);
  });

  it('desenho sem nome de estrutura: não pesa nem aparece', () => {
    const [r] = ordenar(ficha(), [cand('a.txt', { estruturas: { S2N: 5 } })]);
    expect([r.distancia, r.motivo]).toEqual([0, 'BT']);
  });
});

describe('segunda classe aceita', () => {
  const nova = ficha({ outraClasse: 'MT+BT' });

  it('vale como mesmo tipo, sem "tipo diferente" no motivo', () => {
    expect(mesmoTipo(nova, ficha({ classe: 'MT+BT' }))).toBe(true);
    expect(mesmoTipo(nova, ficha({ classe: 'MT' }))).toBe(false);
    expect(motivo(ficha({ classe: 'MT+BT' }), nova)).toBe('MT+BT');
    expect(motivo(ficha({ classe: 'MT' }), nova)).toBe('tipo diferente: MT');
  });

  it('a linha da obra nova mostra as duas', () => {
    expect(motivo(nova, nova)).toBe('BT ou MT+BT');
    const mt = ficha({ classe: 'MT', outraClasse: 'MT+BT' });
    expect(motivo(mt, mt)).toBe('MT ou MT+BT');
  });
});

describe('motivo', () => {
  it('0 m só é escrito quando a obra nova tem metros', () => {
    expect(motivo(ficha({ metrosMT: 0 }), ficha())).toBe('BT');
    expect(motivo(ficha({ metrosMT: 0 }), ficha({ metrosMT: 0 }))).toBe('BT');
    expect(motivo(ficha({ metrosBT: 400 }), ficha({ metrosBT: 0 }))).toBe('BT, 400 m de cabo BT (nova: 0 m)');
    expect(motivo(ficha({ metrosMT: 0 }), ficha({ metrosMT: 50 }))).toBe('BT, 0 m de cabo MT (nova: 50 m)');
  });

  it('mostra o valor da obra nova no que difere', () => {
    const f = ficha({ postesNovos: { '300/9': 3 }, metrosBT: 131 });
    const nova = ficha({ postesNovos: { '300/9': 3 }, metrosBT: 90 });
    expect(motivo(f, nova)).toBe('BT, 3 postes 300/9, 131 m de cabo BT (nova: 90 m)');
  });

  it('todas as partes, na ordem, sem parênteses contra si mesma', () => {
    const f = ficha({
      classe: 'MT+BT', trafo: true, kva: 75, fases: 1, postesNovos: { '600/12': 2, '150/10.5': 1 },
      metrosMT: 100.4, metrosBT: 130.6, temRetirada: true,
    });
    expect(motivo(f, f)).toBe('MT+BT, com trafo 75 kVA, 1 fase, 1 poste 150/10,5, 2 postes 600/12, 100 m de cabo MT, 131 m de cabo BT, com retirada');
  });

  it('diferenças de trafo, fases, postes e retirada', () => {
    const f = ficha({ trafo: true, kva: 75, fases: 2, postesNovos: { '300/9': 1 }, temRetirada: true });
    const nova = ficha({ trafo: true, kva: 15, fases: 3, postesNovos: { '600/12': 1 } });
    expect(motivo(f, nova)).toBe('BT, com trafo 75 kVA (nova: 15 kVA), 2 fases (nova: 3), 1 poste 300/9 (nova: 0), sem poste 600/12 (nova: 1), com retirada (nova: sem retirada)');
  });

  it('o que só a nova tem', () => {
    const nova = ficha({ trafo: true, kva: 75, temRetirada: true });
    expect(motivo(ficha(), nova)).toBe('BT, sem trafo (nova: com trafo 75 kVA), sem retirada (nova: com retirada)');
    expect(motivo(ficha(), ficha({ trafo: true }))).toBe('BT, sem trafo (nova: com trafo)');
    expect(motivo(ficha({ trafo: true }), ficha())).toBe('BT, com trafo (nova: sem trafo)');
  });

  it('postes em ordem numérica', () => {
    const f = ficha({ postesNovos: { '1000/12': 1, '300/9': 1, '150/10.5': 1 } });
    expect(motivo(f, f)).toBe('BT, 1 poste 150/10,5, 1 poste 300/9, 1 poste 1000/12');
  });

  it('metros iguais depois de arredondar não ganham parênteses', () => {
    expect(motivo(ficha({ metrosBT: 90.4 }), ficha({ metrosBT: 89.6 }))).toBe('BT, 90 m de cabo BT');
  });

  it('desconhecido não gera parênteses nem parte', () => {
    expect(motivo(ficha({ trafo: true, kva: 75, fases: 1, metrosBT: 40 }), ficha({ trafo: null }))).toBe('BT, com trafo 75 kVA, 1 fase, 40 m de cabo BT');
    expect(motivo(ficha({ trafo: null }), ficha({ trafo: true, fases: 3, metrosBT: 40 }))).toBe('BT');
  });

  it('classe nenhuma', () => {
    const vazia = ficha({ classe: 'nenhuma' });
    expect(motivo(vazia, vazia)).toBe('sem rede nova');
    expect(motivo(vazia, ficha())).toBe('tipo diferente: sem rede nova');
    expect(motivo(ficha({ classe: 'MT' }), vazia)).toBe('MT');
  });
});
