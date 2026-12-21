// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { camposDeColagem, kmlDeCoordenadas, lerCampos, lerCoordenadas, MOTIVO, nomeArquivoKml } from '../src/nucleo/coordenadas.ts';
import { deUtm } from '../src/nucleo/utm.ts';

// coordenadas inventadas (repositório público)
const um = (texto: string) => {
  const r = lerCoordenadas(texto);
  expect(r.erros).toEqual([]);
  expect(r.pontos).toHaveLength(1);
  return r.pontos[0];
};

describe('lerCoordenadas', () => {
  it('nome, E e N com vírgula decimal', () => {
    expect(um('P33  456789,12  9612345,67')).toEqual({ linha: 1, nome: 'P33', e: 456789.12, n: 9612345.67 });
  });

  it('ponto decimal', () => {
    expect(um('P33 456789.12 9612345.67')).toMatchObject({ e: 456789.12, n: 9612345.67 });
  });

  it('milhar brasileiro e americano dão o mesmo ponto', () => {
    expect(um('A 456.789,12 9.612.345,67')).toMatchObject({ nome: 'A', e: 456789.12, n: 9612345.67 });
    expect(um('A 456,789.12 9,612,345.67')).toMatchObject({ nome: 'A', e: 456789.12, n: 9612345.67 });
  });

  it('colunas do Excel (tabulação) e CSV com ponto e vírgula', () => {
    expect(um('Poste 12\t456789,12\t9612345,67')).toMatchObject({ nome: 'Poste 12', e: 456789.12, n: 9612345.67 });
    expect(um('Poste 12;456789,12;9612345,67')).toMatchObject({ nome: 'Poste 12', e: 456789.12, n: 9612345.67 });
    expect(um('456789.12,9612345.67')).toMatchObject({ e: 456789.12, n: 9612345.67 });
  });

  it('linha do ID do AutoCAD: o Z não vira nome nem coordenada', () => {
    expect(um('X = 456789.1234  Y = 9612345.6780  Z = 0.0000')).toEqual({ linha: 1, nome: 'Ponto 1', e: 456789.1234, n: 9612345.678 });
  });

  it('E: e N: com rótulo e N antes do E', () => {
    expect(um('E: 456789 N: 9612345')).toMatchObject({ nome: 'Ponto 1', e: 456789, n: 9612345 });
    expect(um('P1 9612345,67 456789,12')).toMatchObject({ nome: 'P1', e: 456789.12, n: 9612345.67 });
  });

  it('cabeçalho sem dígito e linha vazia são ignorados; a linha conta no texto original', () => {
    const r = lerCoordenadas('Nome\tE\tN\n\nP1 456789 9612345\n   \nP2 456800 9612300');
    expect(r.erros).toEqual([]);
    expect(r.pontos.map((p) => [p.linha, p.nome])).toEqual([[3, 'P1'], [5, 'P2']]);
  });

  it('sem nome vira Ponto N, contando os pontos lidos', () => {
    const r = lerCoordenadas('456789 9612345\n456800 9612300');
    expect(r.pontos.map((p) => p.nome)).toEqual(['Ponto 1', 'Ponto 2']);
  });

  it('erros com o motivo, sem impedir as linhas boas', () => {
    const r = lerCoordenadas([
      'P1 456789 9612345',
      'P2 456789',
      'P3 9612345',
      'P4 -3.7172, -38.5434',
      'P5 123 456',
      'P6 456789 9612345 456800 9612300',
      'só texto 7',
    ].join('\n'));
    expect(r.pontos.map((p) => p.nome)).toEqual(['P1']);
    expect(r.erros).toEqual([
      { linha: 2, texto: 'P2 456789', motivo: 'Achei só o E, falta o N.' },
      { linha: 3, texto: 'P3 9612345', motivo: 'Achei só o N, falta o E.' },
      { linha: 4, texto: 'P4 -3.7172, -38.5434', motivo: 'Parece coordenada em graus. Aqui é só UTM (E e N em metros).' },
      { linha: 5, texto: 'P5 123 456', motivo: 'Coordenada fora do Ceará no fuso 24 Sul. Confira se é UTM.' },
      { linha: 6, texto: 'P6 456789 9612345 456800 9612300', motivo: 'Mais de uma coordenada nesta linha. Ponha um ponto por linha.' },
      { linha: 7, texto: 'só texto 7', motivo: 'Coordenada fora do Ceará no fuso 24 Sul. Confira se é UTM.' },
    ]);
  });

  it('CSV separado por vírgula com nome terminado em número', () => {
    expect(um('P1,456789.12,9612345.67')).toMatchObject({ nome: 'P1', e: 456789.12, n: 9612345.67 });
    expect(um('P33,456789,9612345')).toMatchObject({ nome: 'P33', e: 456789, n: 9612345 });
  });

  it('caractere de controle colado some do nome e o KML continua válido', () => {
    const r = lerCoordenadas('P\u00011\u001f 456789 9612345');
    expect(r.pontos[0].nome).toBe('P1');
    const doc = new DOMParser().parseFromString(kmlDeCoordenadas(r.pontos), 'application/xml');
    expect(doc.getElementsByTagName('parsererror')).toHaveLength(0);
  });

  it('aceita fim de linha do Windows', () => {
    const r = lerCoordenadas('P1 456789 9612345\r\nP2 456800 9612300\r\n');
    expect(r.erros).toEqual([]);
    expect(r.pontos.map((p) => p.nome)).toEqual(['P1', 'P2']);
  });
});

describe('kmlDeCoordenadas', () => {
  it('um Placemark por ponto, nome escapado, lon,lat com 8 casas e vista no centro', () => {
    const kml = kmlDeCoordenadas([
      { linha: 1, nome: 'P<1> & "a"', e: 500000, n: 9612345 },
      { linha: 2, nome: 'P2', e: 500100, n: 9612345 },
    ]);
    const doc = new DOMParser().parseFromString(kml, 'application/xml');
    expect(doc.getElementsByTagName('parsererror')).toHaveLength(0);
    const marcas = [...doc.getElementsByTagName('Placemark')];
    expect(marcas).toHaveLength(2);
    expect(marcas[0].getElementsByTagName('name')[0].textContent).toBe('P<1> & "a"');
    const [lon, lat] = deUtm([500000, 9612345]);
    expect(marcas[0].getElementsByTagName('coordinates')[0].textContent).toBe(`${lon.toFixed(8)},${lat.toFixed(8)},0`);
    expect(lon.toFixed(8)).toBe('-39.00000000');
    const vista = doc.getElementsByTagName('LookAt')[0];
    expect(Number(vista.getElementsByTagName('longitude')[0].textContent)).toBeCloseTo(deUtm([500050, 9612345])[0], 6);
    expect(Number(vista.getElementsByTagName('range')[0].textContent)).toBeGreaterThanOrEqual(600);
  });

  it('pontos espalhados abrem mais de longe', () => {
    const perto = kmlDeCoordenadas([{ linha: 1, nome: 'A', e: 456789, n: 9612345 }]);
    const longe = kmlDeCoordenadas([{ linha: 1, nome: 'A', e: 456789, n: 9612345 }, { linha: 2, nome: 'B', e: 466789, n: 9612345 }]);
    const range = (k: string) => Number(/<range>([\d.]+)<\/range>/.exec(k)![1]);
    expect(range(perto)).toBe(600);
    expect(range(longe)).toBeGreaterThan(10000);
  });
});

describe('nomeArquivoKml', () => {
  it('um ponto: o nome dele, sem caractere proibido no Windows', () => {
    expect(nomeArquivoKml([{ linha: 1, nome: 'P33', e: 1, n: 1 }])).toBe('P33.kml');
    expect(nomeArquivoKml([{ linha: 1, nome: 'P/3:3*?', e: 1, n: 1 }])).toBe('P33.kml');
  });
  it('vários: coordenadas-N-pontos.kml', () => {
    const p = { linha: 1, nome: 'A', e: 1, n: 1 };
    expect(nomeArquivoKml([p, p, p])).toBe('coordenadas-3-pontos.kml');
  });
});

describe('lerCampos', () => {
  it('linha completa', () => {
    const r = lerCampos([{ nome: ' P33 ', e: '552245,74', n: '9588543,22' }]);
    expect(r.erros).toEqual([]);
    expect(r.pontos).toEqual([{ linha: 1, nome: 'P33', e: 552245.74, n: 9588543.22 }]);
  });

  it('nome vazio vira Ponto 1, Ponto 2 contando só os pontos lidos', () => {
    const r = lerCampos([
      { nome: '', e: '552245,74', n: '9588543,22' },
      { nome: 'X', e: '552245', n: '' },
      { nome: '', e: '552545,26', n: '9587979,31' },
    ]);
    expect(r.pontos.map((p) => p.nome)).toEqual(['Ponto 1', 'Ponto 2']);
  });

  it('E e N trocados são corrigidos', () => {
    const r = lerCampos([{ nome: 'A', e: '9588543,22', n: '552245,74' }]);
    expect(r.pontos[0]).toMatchObject({ e: 552245.74, n: 9588543.22 });
  });

  it('só o nome: Falta o E e o N.', () => {
    const r = lerCampos([{ nome: 'P1', e: '', n: '' }]);
    expect(r.pontos).toEqual([]);
    expect(r.erros).toEqual([{ linha: 1, texto: 'P1', motivo: 'Falta o E e o N.' }]);
  });

  it('só o E: motivo soE', () => {
    const r = lerCampos([{ nome: '', e: '552245,74', n: '' }]);
    expect(r.erros).toEqual([{ linha: 1, texto: '552245,74', motivo: MOTIVO.soE }]);
  });

  it('campos sem dígito: fora do Ceará', () => {
    const r = lerCampos([{ nome: '', e: 'abc', n: 'def' }]);
    expect(r.erros[0].motivo).toBe(MOTIVO.fora);
  });

  it('linha toda vazia é ignorada e a numeração é preservada', () => {
    const r = lerCampos([
      { nome: '', e: '552245,74', n: '9588543,22' },
      { nome: ' ', e: '', n: '' },
      { nome: 'P3', e: '552545,26', n: '' },
    ]);
    expect(r.pontos).toHaveLength(1);
    expect(r.erros).toEqual([{ linha: 3, texto: 'P3 552545,26', motivo: MOTIVO.soE }]);
  });
});

describe('camposDeColagem', () => {
  it('Excel com tabulação', () => {
    expect(camposDeColagem('P1\t552245,74\t9588543,22\nP2\t552545,26\t9587979,31')).toEqual([
      { nome: 'P1', e: '552245,74', n: '9588543,22' },
      { nome: 'P2', e: '552545,26', n: '9587979,31' },
    ]);
  });

  it('ID do AutoCAD: sem nome, E e N com vírgula', () => {
    expect(camposDeColagem('X = 552545.2600  Y = 9587979.3100  Z = 0.0000')).toEqual([
      { nome: '', e: '552545,26', n: '9587979,31' },
    ]);
  });

  it('linha com erro de uma coluna só vai inteira no campo E', () => {
    expect(camposDeColagem('P9 552545')).toEqual([{ nome: '', e: 'P9 552545', n: '' }]);
  });

  it('linhas vazias são ignoradas', () => {
    expect(camposDeColagem('\r\n\n  \n')).toEqual([]);
  });
});

describe('camposDeColagem com linha incompleta de 2 colunas', () => {
  it('nome e E vão cada um para o seu campo; dois números vão para E e N', () => {
    expect(camposDeColagem('P2\t552545,26')).toEqual([{ nome: 'P2', e: '552545,26', n: '' }]);
    expect(camposDeColagem('552545,26\t123')).toEqual([{ nome: '', e: '552545,26', n: '123' }]);
  });
});
