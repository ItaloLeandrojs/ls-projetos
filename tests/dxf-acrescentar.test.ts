import { describe, expect, it } from 'vitest';
import { acrescentarAoDxf, lerPares, type EntidadeNova } from '../src/nucleo/dxf-acrescentar.ts';

const bin = (s: string) => Uint8Array.from(s, (c) => c.charCodeAt(0));
const txt = (b: Uint8Array) => Array.from(b, (x) => String.fromCharCode(x)).join('');

/** DXF mínimo com tabelas LTYPE e LAYER, BLOCK_RECORD do *Model_Space e uma linha de entidade. */
function minimo(versao: string, eol: string, seed: string | null, camadas = ['0', 'EXISTE'], temDashed = false): string {
  const g = (c: number, v: string | number) => `${String(c).padStart(3, ' ')}${eol}${v}${eol}`;
  let s = g(0, 'SECTION') + g(2, 'HEADER') + g(9, '$ACADVER') + g(1, versao) + g(9, '$DWGCODEPAGE') + g(3, 'ANSI_1252');
  if (seed !== null) s += g(9, '$HANDSEED') + g(5, seed);
  s += g(0, 'ENDSEC') + g(0, 'SECTION') + g(2, 'TABLES');
  s += g(0, 'TABLE') + g(2, 'LTYPE') + g(5, '2') + g(330, '0') + g(100, 'AcDbSymbolTable') + g(70, 1);
  s += g(0, 'LTYPE') + g(5, '26') + g(330, '2') + g(100, 'AcDbSymbolTableRecord') + g(100, 'AcDbLinetypeTableRecord') + g(2, 'Continuous') + g(70, 0);
  if (temDashed) s += g(0, 'LTYPE') + g(5, '27') + g(330, '2') + g(100, 'AcDbSymbolTableRecord') + g(100, 'AcDbLinetypeTableRecord') + g(2, 'dashed') + g(70, 0);
  s += g(0, 'ENDTAB');
  s += g(0, 'TABLE') + g(2, 'LAYER') + g(5, '1') + g(330, '0') + g(100, 'AcDbSymbolTable') + g(70, camadas.length);
  camadas.forEach((n, i) => { s += g(0, 'LAYER') + g(5, (0x30 + i).toString(16).toUpperCase()) + g(330, '1') + g(100, 'AcDbSymbolTableRecord') + g(100, 'AcDbLayerTableRecord') + g(2, n) + g(70, 0) + g(62, 7) + g(6, 'Continuous'); });
  s += g(0, 'ENDTAB');
  s += g(0, 'TABLE') + g(2, 'BLOCK_RECORD') + g(5, '9') + g(330, '0') + g(100, 'AcDbSymbolTable') + g(70, 1);
  s += g(0, 'BLOCK_RECORD') + g(5, '17') + g(330, '9') + g(100, 'AcDbSymbolTableRecord') + g(100, 'AcDbBlockTableRecord') + g(2, '*Model_Space');
  s += g(0, 'ENDTAB') + g(0, 'ENDSEC');
  s += g(0, 'SECTION') + g(2, 'ENTITIES');
  s += g(0, 'LINE') + g(5, '50') + g(330, '17') + g(8, 'EXISTE') + g(10, 1) + g(20, 2);
  s += g(0, 'ENDSEC') + g(0, 'EOF');
  return s;
}

const linha = (): EntidadeNova => ({ t: 'linha', camada: 'FAIXA_DOMINIO', pts: [[0, 0], [10, 0], [10, 5]], largura: 0.5 });
const texto = (): EntidadeNova => ({ t: 'texto', camada: 'SOP_TEXTOS', ponto: [1, 2], altura: 2, texto: 'faixa ção' });
const mtexto = (): EntidadeNova => ({ t: 'mtexto', camada: 'SOP_TEXTOS', ponto: [1, 2], altura: 2, linhas: ['a', 'b'], largura: 30 });
const CAMADAS = [{ nome: 'FAIXA_DOMINIO', cor: 6, tracejada: true }, { nome: 'COTA_FAIXA', cor: 1 }, { nome: 'EXISTE', cor: 3 }];

/** Mascara o $HANDSEED e as contagens (70) e remove do texto novo as linhas acrescentadas. */
function mascara(t: string): string {
  return t.replace(/(\$HANDSEED\r?\n\s*5\r?\n)[^\r\n]*/, '$1#').replace(/(\r?\n|^)(\s*70\r?\n)[^\r\n]*/g, '$1$2#');
}
function semNovas(original: string, saida: string): string {
  const o = mascara(original).split(/\r?\n/), n = mascara(saida).split(/\r?\n/);
  let i = 0;
  const resto: string[] = [];
  for (const l of n) { if (i < o.length && l === o[i]) i++; else resto.push(l); }
  expect(i).toBe(o.length); // todas as linhas do original estão na saída, na mesma ordem
  return resto.join('\n');
}
const pares = (t: string) => lerPares(t.split(/\r?\n/));
const handles = (t: string) => pares(t).filter((p) => p.codigo === 5).map((p) => p.valor.trim());

describe('acrescentarAoDxf', () => {
  for (const [versao, eol] of [['AC1015', '\r\n'], ['AC1027', '\n']] as const) {
    describe(`${versao} com ${JSON.stringify(eol)}`, () => {
      const orig = minimo(versao, eol, '100');
      const r = acrescentarAoDxf(bin(orig), CAMADAS, [linha(), texto(), mtexto()]);
      const saida = txt(r.bytes);

      it('não dá aviso e acrescenta as camadas novas uma vez só', () => {
        expect(r.avisos).toEqual([]);
        const nomes = pares(saida).filter((p) => p.codigo === 2).map((p) => p.valor);
        expect(nomes.filter((n) => n === 'FAIXA_DOMINIO')).toHaveLength(1);
        expect(nomes.filter((n) => n === 'COTA_FAIXA')).toHaveLength(1);
        expect(nomes.filter((n) => n === 'EXISTE')).toHaveLength(1);
      });
      it('acrescenta DASHED no LTYPE e atualiza a contagem das tabelas', () => {
        expect(pares(saida).filter((p) => p.codigo === 2 && p.valor === 'DASHED')).toHaveLength(1); // LTYPE
        expect(pares(saida).filter((p) => p.codigo === 6 && p.valor === 'DASHED')).toHaveLength(1); // camada tracejada
        const contagem = (tab: string) => {
          const p = pares(saida);
          const k = p.findIndex((x) => x.codigo === 2 && x.valor === tab && p[p.indexOf(x) - 1].valor === 'TABLE');
          return p.slice(k).find((x) => x.codigo === 70)!.valor.trim();
        };
        expect(contagem('LTYPE')).toBe('2'); // 1 -> 2
        expect(contagem('LAYER')).toBe('4'); // 2 -> 4
      });
      it('handles novos únicos, maiores que o seed antigo; novo seed maior que todos', () => {
        const hs = handles(saida);
        expect(new Set(hs).size).toBe(hs.length);
        const novos = hs.filter((h) => parseInt(h, 16) >= 0x100);
        expect(novos.length).toBe(1 + 2 + 3 + 1); // LTYPE + 2 camadas + 3 entidades + o novo valor do $HANDSEED
      });
      it('dono 330 das entidades novas é o *Model_Space', () => {
        const p = pares(saida);
        const i = p.findIndex((x) => x.codigo === 0 && x.valor === 'LWPOLYLINE');
        expect(p[i + 2].codigo).toBe(330);
        expect(p[i + 2].valor.trim()).toBe('17');
      });
      it('texto fora do ASCII sai como \\U+XXXX', () => {
        expect(saida).toContain('faixa \\U+00E7\\U+00E3o');
        expect(saida).not.toMatch(/[^\x00-\x7f]/);
      });
      it('fora das linhas novas, o texto é igual ao original e usa o mesmo fim de linha', () => {
        semNovas(orig, saida);
        expect(saida.split(eol === '\n' ? '\r\n' : '\n').length).toBe(eol === '\n' ? 1 : saida.split('\n').length);
        if (eol === '\n') expect(saida).not.toContain('\r');
        else expect(saida.replace(/\r\n/g, '')).not.toMatch(/[\r\n]/);
      });
      it('o seed novo é maior que todos os handles', () => {
        const p = pares(saida);
        const i = p.findIndex((x) => x.codigo === 9 && x.valor === '$HANDSEED');
        const seed = parseInt(p[i + 1].valor.trim(), 16);
        for (const h of handles(saida).filter((_, k) => k >= 0)) if (h !== p[i + 1].valor.trim()) expect(parseInt(h, 16)).toBeLessThan(seed);
      });
    });
  }

  it('não duplica DASHED que já existe (sem diferenciar maiúsculas)', () => {
    const orig = minimo('AC1015', '\r\n', '100', ['0'], true);
    const saida = txt(acrescentarAoDxf(bin(orig), [{ nome: 'X', cor: 6, tracejada: true }], []).bytes);
    expect(pares(saida).filter((p) => p.codigo === 0 && p.valor === 'LTYPE')).toHaveLength(2);
  });

  it('bytes fora do ASCII do original ficam iguais (latin1 e UTF-8)', () => {
    const orig = minimo('AC1027', '\n', '100').replace('EXISTE', 'EXISTE\u00c3\u00a7').replace('ANSI_1252', 'ANSI_1252');
    const saida = txt(acrescentarAoDxf(bin(orig), CAMADAS, [linha()]).bytes);
    expect(saida).toContain('\u00c3\u00a7');
    expect(Array.from(acrescentarAoDxf(bin(orig), [], []).bytes)).toEqual(Array.from(bin(orig)));
  });

  it('sem $HANDSEED usa o maior handle + 1, e não cria o $HANDSEED', () => {
    const orig = minimo('AC1015', '\r\n', null);
    const saida = txt(acrescentarAoDxf(bin(orig), [], [linha()]).bytes);
    const p = pares(saida);
    const i = p.findIndex((x) => x.codigo === 0 && x.valor === 'LWPOLYLINE');
    expect(p[i + 1].valor.trim()).toBe('51'); // maior handle do original: 0x50
  });

  it('handle maior que o seed: usa o maior + 1', () => {
    const orig = minimo('AC1015', '\r\n', '20'); // há handles como 0x50 > 0x20
    const saida = txt(acrescentarAoDxf(bin(orig), [], [linha()]).bytes);
    const p = pares(saida);
    const i = p.findIndex((x) => x.codigo === 0 && x.valor === 'LWPOLYLINE');
    expect(p[i + 1].valor.trim()).toBe('51');
  });

  it('camada nova leva o 390 (estilo de plotagem) e o 347/348 da camada 0, como as outras do arquivo', () => {
    const g = (c: number, v: string | number) => `${String(c).padStart(3, ' ')}\r\n${v}\r\n`;
    const orig = minimo('AC1027', '\r\n', '100', ['0']).replace(g(6, 'Continuous'), g(6, 'Continuous') + g(370, -3) + g(390, '31BC') + g(347, '41606') + g(348, '0'));
    const p = pares(txt(acrescentarAoDxf(bin(orig), [{ nome: 'NOVA', cor: 1 }], []).bytes));
    const i = p.findIndex((x) => x.codigo === 2 && x.valor === 'NOVA');
    const fim = p.findIndex((x, k) => k > i && x.codigo === 0);
    expect(p.slice(i, fim).map((x) => [x.codigo, x.valor.trim()])).toEqual([[2, 'NOVA'], [70, '0'], [62, '1'], [6, 'Continuous'], [370, '-3'], [390, '31BC'], [347, '41606'], [348, '0']]);
  });

  it('sem 390 nas camadas do arquivo, a camada nova também sai sem', () => {
    const p = pares(txt(acrescentarAoDxf(bin(minimo('AC1015', '\r\n', '100', ['0'])), [{ nome: 'NOVA', cor: 1 }], []).bytes));
    const i = p.findIndex((x) => x.codigo === 2 && x.valor === 'NOVA');
    const fim = p.findIndex((x, k) => k > i && x.codigo === 0);
    expect(p.slice(i, fim).some((x) => [390, 347, 348].includes(x.codigo))).toBe(false);
  });

  it('DXF R12 (AC1009) dá vermelho DXF_ANTIGO e não grava', () => {
    const orig = minimo('AC1009', '\r\n', null);
    const r = acrescentarAoDxf(bin(orig), CAMADAS, [linha()]);
    expect(r.avisos).toHaveLength(1);
    expect(r.avisos[0]).toMatchObject({ nivel: 'vermelho', codigo: 'DXF_ANTIGO' });
    expect(Array.from(r.bytes)).toEqual(Array.from(bin(orig)));
  });
});

describe('acrescentarAoDxf: fator de largura do texto', () => {
  const orig = bin(minimo('AC1015', '\r\n', '100'));
  const sem = txt(acrescentarAoDxf(orig, CAMADAS, [texto(), mtexto()]).bytes);
  const com = txt(acrescentarAoDxf(orig, CAMADAS, [{ ...(texto() as Extract<EntidadeNova, { t: 'texto' }>), fatorLargura: 0.75 }, { ...(mtexto() as Extract<EntidadeNova, { t: 'mtexto' }>), fatorLargura: 0.75 }]).bytes);
  it('sem o campo, nada de código 41 no TEXT e saída igual à de sempre', () => {
    const t = sem.split('\r\n');
    const i = t.indexOf('TEXT');
    expect(t.slice(i, i + 20)).not.toContain('41');
    expect(txt(acrescentarAoDxf(orig, CAMADAS, [texto(), mtexto()]).bytes)).toBe(sem);
  });
  it('com o campo, o TEXT leva 41 = 0.75 e o MTEXT leva \\W0.75; no começo (41 do MTEXT é a largura do retângulo)', () => {
    const t = com.split('\r\n');
    const i = t.indexOf('TEXT');
    const j = t.indexOf('MTEXT');
    const trecho = t.slice(i, j).map((x) => x.trim());
    expect(trecho[trecho.indexOf('41') + 1]).toBe('0.75');
    const m = t.slice(j).map((x) => x.trim());
    expect(m).toContain('\\W0.75;a\\Pb');
    expect(m[m.indexOf('41') + 1]).toBe('30.0');
  });
});
