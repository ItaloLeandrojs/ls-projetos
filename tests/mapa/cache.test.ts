// Não refazer o que não mudou: a chave tem todas as entradas; objeto novo ou valor novo refaz.
import { lembrar } from '../../src/mapa/nucleo/lembrar';

test('mesmas entradas: devolve o guardado sem refazer; qualquer entrada diferente refaz', () => {
  let contas = 0;
  const base = { nome: 'base' };
  const f = lembrar((b: object, n: number[]) => { contas++; return { b, soma: n.reduce((x, y) => x + y, 0) }; },
    (b, n) => ({ objetos: [b], valores: n }));
  const r1 = f(base, [1, 2]);
  expect(f(base, [1, 2])).toBe(r1);
  expect(contas).toBe(1);
  f(base, [1, 3]); // valor diferente
  f({ nome: 'base' }, [1, 2]); // objeto igual por dentro, mas outro: a base foi recarregada
  expect(contas).toBe(3);
});

test('guarda só os últimos (o mais antigo sai)', () => {
  let contas = 0;
  const f = lembrar((n: number) => { contas++; return n * 2; }, (n) => ({ objetos: [], valores: n }), 2);
  f(1); f(2); f(1); // 1 ainda guardado
  expect(contas).toBe(2);
  f(3); // sai o calculado há mais tempo (o 1); ficam 3 e 2
  f(2);
  expect(contas).toBe(3);
  f(1);
  expect(contas).toBe(4);
});

test('conta que lança erro não fica guardada', () => {
  let contas = 0;
  const f = lembrar((n: number) => { contas++; if (contas === 1) throw new Error('falhou'); return n; }, (n) => ({ objetos: [], valores: n }));
  expect(() => f(1)).toThrow('falhou');
  expect(f(1)).toBe(1);
  expect(contas).toBe(2);
});
