// Sugestão de aterramento: todo CAD traz uma cópia do desenho pela metade do tamanho, ao lado. Não é obra. Tudo inventado.
import { describe, expect, it } from 'vitest';
import type { DxfGeo, TextoDxf } from '../src/nucleo/dxf.ts';
import { camadasCandidatas, incluirCamada, proporRedeDxf } from '../src/nucleo/rede.ts';
import type { Pt } from '../src/nucleo/tipos.ts';

const T: Pt = [250200, 4800150]; // p' = 0,5 p + T
const meio = (p: Pt): Pt => [p[0] * 0.5 + T[0], p[1] * 0.5 + T[1]];
const texto = (linhas: string[], ponto: Pt, altura = 1.7): TextoDxf => ({ camada: 'DESCRICAO', linhas, ponto, cor: null, altura });
const A: Pt = [500000, 9600000], B: Pt = [500040, 9600000], C: Pt = [500080, 9600000];

function original(): DxfGeo {
  return {
    versao: 'AC1027', cotas: [], setas: [],
    blocos: [A, B, C].map((ponto) => ({ camada: 'LINHABT', nome: 'PE', ponto })),
    linhas: [{ camada: 'LINHABT', cor: null, pts: [A, B] }, { camada: 'LINHABT', cor: null, pts: [B, C] }],
    textos: [texto(['(1)600/12 N1', 'P1'], [500042, 9600006]), texto(['FONTE', 'AAA0001'], [500001, 9600008]), texto(['CARGA', 'BBB0002'], [500081, 9600008])],
  };
}
// a cópia vem antes no arquivo, para o teste dos ids valer
function comCopia(muda: (copia: DxfGeo) => void = () => {}): DxfGeo {
  const o = original(), c = original();
  c.blocos = c.blocos.map((b) => ({ ...b, ponto: meio(b.ponto) }));
  c.linhas = c.linhas.map((l) => ({ ...l, pts: l.pts.map(meio) }));
  c.textos = c.textos.map((t) => ({ ...t, ponto: meio(t.ponto), altura: 0.85 }));
  muda(c);
  return { ...o, blocos: [...c.blocos, ...o.blocos], linhas: [...c.linhas, ...o.linhas], textos: [...c.textos, ...o.textos] };
}

describe('sugestão de aterramento fora da leitura', () => {
  it('poste novo, postes e vãos da cópia não entram', () => {
    const r = proporRedeDxf(comCopia());
    expect(r.postes.map((p) => p.ponto)).toEqual([A, B, C]);
    expect(r.postes.filter((p) => p.novo).map((p) => p.ponto)).toEqual([B]);
    expect(r.vaos.map((v) => v.pts)).toEqual([[A, B], [B, C]]);
    expect(r.etiquetasSemPoste ?? []).toEqual([]);
  });
  it('os ids continuam sendo a ordem no arquivo: o caso salvo antes não aponta para outro vão', () => {
    const r = proporRedeDxf(comCopia());
    expect(r.vaos.map((v) => v.id)).toEqual(['v3', 'v4']);
    expect(r.postes.map((p) => p.id)).toEqual(['p4', 'p5', 'p6']);
  });
  it('etiqueta da cópia arrastada alguns metros também sai', () => {
    const d = comCopia((c) => { c.textos[0].ponto = [c.textos[0].ponto[0] + 4, c.textos[0].ponto[1] - 4.5]; });
    expect(proporRedeDxf(d).postes.filter((p) => p.novo).map((p) => p.ponto)).toEqual([B]);
  });
  it('linha da cópia em camada fora do padrão não entra quando a camada é incluída', () => {
    const fora = (y: number): Pt[] => [[500000, y], [500060, y]];
    const com = (...linhas: { camada: string; pts: Pt[] }[]) => { const d = comCopia(); d.linhas.push(...linhas.map((l) => ({ ...l, cor: null }))); return camadasCandidatas(d); };
    expect(com({ camada: 'OUTRA', pts: fora(9600050).map(meio) }, { camada: 'DESENHO', pts: fora(9600050) })).toEqual(['DESENHO', 'OUTRA']); // camada diferente: não é cópia
    const d = comCopia();
    d.linhas.push({ camada: 'OUTRA', cor: null, pts: fora(9600050).map(meio) }, { camada: 'OUTRA', cor: null, pts: fora(9600050) });
    expect(camadasCandidatas(d)).toEqual(['OUTRA']); // a original segue aparecendo
    const r = incluirCamada(proporRedeDxf(d), d, 'OUTRA', 'MT');
    expect(r.vaos.filter((v) => v.camada === 'OUTRA').map((v) => v.pts)).toEqual([fora(9600050)]); // e só ela entra
  });
  it('letra pela metade sem deslocamento em comum não descarta nada', () => {
    const d = original();
    d.blocos.push({ camada: 'LINHABT', nome: 'PE', ponto: [500300, 9600000] });
    d.textos.push(texto(['(1)600/12 N1', 'P1'], [500302, 9600006], 0.85)); // um gêmeo só: pode ser outro poste
    expect(proporRedeDxf(d).postes.filter((p) => p.novo)).toHaveLength(2);
  });
  it('símbolo novo perto da cópia, sem original no lugar previsto, continua valendo', () => {
    const d = comCopia();
    const real: Pt = [meio(B)[0] + 6, meio(B)[1] + 6];
    d.blocos.push({ camada: 'LINHABT', nome: 'PE', ponto: real });
    d.textos.push(texto(['(1)300/10 N4', 'P9'], [real[0] + 12, real[1]]));
    expect(proporRedeDxf(d).postes.filter((p) => p.novo).map((p) => p.ponto)).toEqual([B, real]);
  });
  it('etiqueta que só existe na cópia não marca poste vizinho, e o site diz qual é', () => {
    const d = comCopia((c) => { c.textos.push(texto(['(1)300/10 N4'], [meio(A)[0] + 2, meio(A)[1] + 2], 0.85)); });
    const r = proporRedeDxf(d);
    expect(r.postes.filter((p) => p.novo).map((p) => p.ponto)).toEqual([B]);
    expect(r.etiquetasSemPoste).toEqual([{ texto: '(1)300/10 N4', ponto: [meio(A)[0] + 2, meio(A)[1] + 2] }]);
  });
});
