// Obra só de poste novo, sem vão novo: a etiqueta liga ao poste certo e a faixa de domínio avisa. Tudo inventado.
import { describe, expect, it } from 'vitest';
import { lerDxfGeometria, type DxfGeo, type TextoDxf } from '../src/nucleo/dxf.ts';
import { proporRedeDxf } from '../src/nucleo/rede.ts';
import { avisosFaixa, type Malha } from '../src/nucleo/faixa.ts';
import type { Pt, Rede } from '../src/nucleo/tipos.ts';

const t = (linhas: string[], ponto: Pt): TextoDxf => ({ camada: 'DESCRICAOPROJETADA', linhas, ponto, cor: null });
const CERTO: Pt = [500100, 9600000];
const VIZINHO: Pt = [500066, 9600020];
// a etiqueta fica mais perto do vizinho do que do poste dela, como nos projetos com a descrição afastada
const obra = (extra: Partial<DxfGeo>): DxfGeo => ({
  versao: 'AC1027', linhas: [], cotas: [],
  blocos: [{ camada: 'LINHABT', nome: 'PE', ponto: VIZINHO }, { camada: 'LINHABT', nome: 'PI', ponto: CERTO }],
  textos: [t(['(1)600/12 N1', '(1)TR75', 'P1'], [500065, 9600004])], ...extra,
});
const novos = (d: DxfGeo): Pt[] => proporRedeDxf(d).postes.filter((p) => p.novo).map((p) => p.ponto);

describe('etiqueta de poste novo ligada ao poste certo', () => {
  it('a seta que sai da etiqueta decide o poste, e não o símbolo mais perto do texto', () => {
    expect(novos(obra({ setas: [{ ponta: [500098.5, 9599999], cauda: [500064.5, 9600002] }] }))).toEqual([CERTO]);
  });
  it('etiqueta de várias linhas: a cauda da seta encosta embaixo dela, longe do ponto do texto', () => {
    const d = obra({ setas: [{ ponta: [500098.5, 9599999], cauda: [500064.4, 9599988] }] });
    d.textos = [{ ...t(['(1)600/12 N1', '(1)TR75', '(1)TT75KVA', '(1)S2B', '(1)SPCX', 'P1'], [500065, 9600004]), altura: 1.6 }];
    d.textos.push(t(['(500066,9600020)'], [500065, 9599986])); // a coordenada solta embaixo não é a dona da seta
    expect(novos(d)).toEqual([CERTO]);
  });
  it('seta de outra etiqueta (cauda mais perto de outro texto) não decide', () => {
    const d = obra({ setas: [{ ponta: CERTO, cauda: [500066, 9600009] }] });
    d.textos.push(t(['300/10 N4'], [500066, 9600010]));
    expect(novos(d)).toEqual([VIZINHO]);
  });
  it('sem seta, vale a coordenada escrita dentro da etiqueta', () => {
    const d = obra({});
    d.textos[0].linhas.push('(500100,9600000)');
    expect(novos(d)).toEqual([CERTO]);
  });
  it('a seta vence a coordenada escrita errada', () => {
    const d = obra({ setas: [{ ponta: CERTO, cauda: [500065, 9600002] }] });
    d.textos[0].linhas.push('(500066,9600020)');
    expect(novos(d)).toEqual([CERTO]);
  });
  it('coordenada escrita num texto solto embaixo da etiqueta vale como a da etiqueta', () => {
    const d = obra({});
    d.textos[0].altura = 1.6;
    d.textos.push(t(['(500100,9600000)'], [500065, 9599995]));
    expect(novos(d)).toEqual([CERTO]);
  });
  it('coordenada solta de uma etiqueta de poste existente não passa para a do poste novo', () => {
    const d = obra({});
    d.textos.push(t(['300/10 N4'], [500065, 9599997]), t(['(500100,9600000)'], [500065, 9599995]));
    expect(novos(d)).toEqual([VIZINHO]);
  });
  it('cauda da seta encostada na coordenada solta: a seta é da etiqueta dela', () => {
    const d = obra({ setas: [{ ponta: CERTO, cauda: [500065, 9599987] }] }); // a 9 m da etiqueta
    d.textos[0].altura = 1.6;
    d.textos.push(t(['(499000,9599000)'], [500065, 9599986])); // coordenada errada: só a seta resolve
    expect(novos(d)).toEqual([CERTO]);
  });
  it('dois símbolos perto da ponta da seta: a coordenada escrita desempata', () => {
    const d = obra({ setas: [{ ponta: [500097, 9600000], cauda: [500065, 9600003] }] });
    d.blocos.push({ camada: 'LINHABT', nome: 'PE', ponto: [500095, 9600000] });
    d.textos[0].linhas.push('(500100,9600000)');
    expect(novos(d)).toEqual([CERTO]);
  });
  it('seta que não chega em nenhum símbolo não muda nada: vale o símbolo mais perto do texto', () => {
    expect(novos(obra({ setas: [{ ponta: [500200, 9600000], cauda: [500065, 9600003] }] }))).toEqual([VIZINHO]);
  });
});

describe('duas etiquetas no mesmo poste: nenhuma some calada', () => {
  const OUTRO: Pt = [500200, 9600000];
  const dupla = (extra: Partial<DxfGeo> = {}): DxfGeo => ({
    versao: 'AC1027', linhas: [], cotas: [],
    blocos: [CERTO, OUTRO].map((ponto) => ({ camada: 'LINHABT', nome: 'PI', ponto })),
    textos: [
      { ...t(['(1)600/12 N1', '(500100,9600000)', 'P1'], [500110, 9600010]), altura: 1 },
      { ...t(['(1)600/12 N2', '(500100,9600000)', 'P2'], [500160, 9600010]), altura: 1 }, // coordenada copiada da P1
    ],
    setas: [{ ponta: CERTO, cauda: [500109, 9600008] }, { ponta: [500199, 9600001], cauda: [500181, 9600008] }], // a da P2 sai a uns 8 m do texto
    ...extra,
  });
  it('a seta afastada leva a etiqueta ao poste dela', () => {
    const r = proporRedeDxf(dupla());
    expect(r.postes.map((p) => [p.numero, p.novo])).toEqual([['1', true], ['2', true]]);
    expect(r.etiquetasSemPoste ?? []).toEqual([]);
  });
  it('vale também quando a etiqueta de coordenada errada vem antes no arquivo', () => {
    const d = dupla();
    d.textos.reverse();
    expect(proporRedeDxf(d).postes.map((p) => p.numero)).toEqual(['1', '2']);
  });
  it('sem seta que resolva, o poste fica com uma e a outra é avisada', () => {
    const d = dupla();
    d.setas!.pop();
    const r = proporRedeDxf(d);
    expect(r.postes.map((p) => p.numero)).toEqual(['1', null]);
    expect(r.etiquetasSemPoste).toEqual([{ texto: '(1)600/12 N2 (500100,9600000) P2', ponto: [500160, 9600010] }]);
  });
  it('cauda encostada numa observação ao lado: a seta ainda serve para separar as duas', () => {
    const d = dupla();
    d.textos.push({ ...t(['OBS: POSTE SEM REDE'], [500180, 9600009]), altura: 1 });
    expect(proporRedeDxf(d).postes.map((p) => p.numero)).toEqual(['1', '2']);
  });
  it('sem símbolo perto do texto, a seta afastada vale antes de criar um poste no lugar do texto', () => {
    const d = dupla();
    d.textos = [{ ...t(['(1)600/12 N2', 'P2'], [500160, 9600030]), altura: 1 }, { ...t(['P2 BIS'], [500175, 9600028]), altura: 1 }];
    d.setas = [{ ponta: [500199, 9600001], cauda: [500177, 9600027] }];
    const r = proporRedeDxf(d);
    expect(r.postes).toHaveLength(2);
    expect(r.postes[1]).toMatchObject({ ponto: OUTRO, novo: true, numero: '2' });
  });
  it('a mesma etiqueta repetida no mesmo poste é uma só, sem aviso', () => {
    const d = dupla({ setas: [] });
    d.textos[1] = { ...d.textos[0], ponto: [500112, 9600020] };
    expect(proporRedeDxf(d).etiquetasSemPoste ?? []).toEqual([]);
  });
});

describe('texto inclinado', () => {
  it('a cauda da seta é medida no fim do texto inclinado, e não como se ele fosse reto', () => {
    const d = obra({ setas: [{ ponta: CERTO, cauda: [500066, 9599984] }] }); // 20 m abaixo do ponto: é o fim do texto a -90 graus
    d.textos = [{ ...t(['(1)600/12 N1'], [500065, 9600004]), altura: 2, rotacao: -Math.PI / 2 }];
    expect(novos(d)).toEqual([CERTO]);
  });
  it('o leitor traz a inclinação do TEXT (graus) e do MTEXT (direção)', () => {
    const pares: [number, string | number][] = [
      [0, 'SECTION'], [2, 'ENTITIES'],
      [0, 'TEXT'], [8, 'D'], [10, 1], [20, 2], [40, 1.7], [1, 'a'], [50, 450], [11, 7], [21, 7],
      [0, 'MTEXT'], [8, 'D'], [10, 1], [20, 2], [40, 1.7], [1, 'b'], [11, 0], [21, -1], [31, 0],
      [0, 'MTEXT'], [8, 'D'], [10, 1], [20, 2], [40, 1.7], [1, 'c'], [11, 1], [21, 0], [31, 0],
      [0, 'ENDSEC'], [0, 'EOF'],
    ];
    const d = lerDxfGeometria(new TextEncoder().encode(pares.map(([c, v]) => `${c}\n${v}`).join('\n') + '\n'));
    expect(Math.sin(d.textos[0].rotacao!)).toBeCloseTo(1, 9);
    expect(d.textos[1].rotacao).toBeCloseTo(-Math.PI / 2, 9);
    expect(d.textos[2].rotacao).toBeUndefined();
  });
});

describe('leitura das setas do DXF', () => {
  it('LEADER: o primeiro vértice é a ponta e o último é a cauda; a da folha de impressão fica fora', () => {
    const pares: [number, string | number][] = [
      [0, 'SECTION'], [2, 'ENTITIES'],
      [0, 'LEADER'], [8, 'D'], [76, 3], [10, 1], [20, 2], [30, 0], [10, 5], [20, 6], [30, 0], [10, 9], [20, 6], [30, 0],
      [0, 'LEADER'], [8, 'D'], [67, 1], [10, 1], [20, 2], [10, 5], [20, 6],
      [0, 'ENDSEC'], [0, 'EOF'],
    ];
    const d = lerDxfGeometria(new TextEncoder().encode(pares.map(([c, v]) => `${c}\n${v}`).join('\n') + '\n'));
    expect(d.setas).toEqual([{ ponta: [1, 2], cauda: [9, 6] }]);
    expect(d.linhas).toEqual([]); // a seta não é rede
  });
});

describe('poste novo sozinho na faixa de domínio', () => {
  const poste = (ponto: Pt, novo = true) => ({ id: 'p1', ponto, numero: '1', novo, coordEscrita: null, etiqueta: null });
  const rede = (...postes: Rede['postes']): Rede => ({ origem: 'dxf', vaos: [], postes });
  const malha = (tipo: Malha['tipo'], nome: string, y: number): Malha => ({ tipo, nome, linhas: [{ nome, pts: [[499900, y], [500300, y]] }] });
  const faixa = (r: Rede, m: Malha) => avisosFaixa(r, [m]).filter((a) => a.codigo === 'FAIXA_DOMINIO');

  it('SOP: avisa com a rodovia e a distância do poste ao eixo', () => {
    const r = faixa(rede(poste([500100, 9500006])), malha('SOP', 'CE-999', 9500000));
    expect(r).toHaveLength(1);
    expect(r[0].nivel).toBe('amarelo');
    expect(r[0].texto).toContain('CE-999, 1 poste novo dentro da faixa de 35 m (a 6 m do eixo)');
    expect(r[0].comoCorrigir).toContain('(SOP)'); // é o que abre o painel da SOP
  });
  it('SOP, obra só de poste: fala da dispensa da Enel, com a condição, e não manda fazer o processo', () => {
    const [a] = faixa(rede(poste([500100, 9500006])), malha('SOP', 'CE-999', 9500000));
    expect(a.texto).toBe('pode ter dispensa do processo da SOP: CE-999, 1 poste novo dentro da faixa de 35 m (a 6 m do eixo)');
    expect(a.comoCorrigir).toContain('a Enel dispensa o processo no órgão da via (SOP)');
    expect(a.comoCorrigir).toContain('Se for travessia ou se o traçado mudar, confirme com a Enel antes.');
    expect(a.comoCorrigir).not.toContain('Faça o processo');
  });
  it('a dispensa não vale para DNIT, ferrovia, nem obra com vão novo (mesmo sem tipo) ou realocado', () => {
    const p = poste([500100, 9500006]);
    expect(faixa(rede(p), malha('DNIT', 'BR-999', 9500000))[0].comoCorrigir).toContain('Faça o processo');
    expect(faixa(rede(p), malha('FERROVIA', 'Linha', 9500000))[0].comoCorrigir).toContain('Faça o processo');
    for (const [tipo, situacao] of [['MT', 'novo'], [null, 'novo'], ['MT', 'realocado']] as const) {
      const r: Rede = { ...rede(p), vaos: [{ id: 'v', pts: [[500100, 9501000], [500150, 9501000]], camada: 'C', tipo, situacao, motivo: '' }] };
      expect(faixa(r, malha('SOP', 'CE-999', 9500000))[0].texto).toContain('precisa de processo DNIT/SOP: CE-999');
    }
  });
  it('DNIT: conta os postes e usa o mais perto do eixo', () => {
    const r = faixa(rede(poste([500100, 9500010]), poste([500150, 9500020])), malha('DNIT', 'BR-999', 9500000));
    expect(r[0].texto).toContain('2 postes novos dentro da faixa de 30 m (o mais perto a 10 m do eixo)');
  });
  it('poste existente ou fora da faixa não avisa', () => {
    expect(faixa(rede(poste([500100, 9500006], false)), malha('SOP', 'CE-999', 9500000))).toEqual([]);
    expect(faixa(rede(poste([500100, 9500036])), malha('SOP', 'CE-999', 9500000))).toEqual([]);
  });
  it('sem malha aberta, pede as malhas em vez de calar', () => {
    expect(avisosFaixa(rede(poste([500100, 9500006])), []).map((a) => a.codigo)).toEqual(['FAIXA_SEM_MALHA', 'FAIXA_SEM_FERROVIA']);
  });
  it('poste novo na faixa avisa mesmo quando o vão novo fica em outro lugar', () => {
    const r: Rede = { ...rede(poste([500100, 9500006])), vaos: [{ id: 'v', pts: [[500100, 9501000], [500150, 9501000]], camada: 'MT', tipo: 'MT', situacao: 'novo', motivo: '' }] };
    expect(faixa(r, malha('SOP', 'CE-999', 9500000))).toHaveLength(1);
  });
});
