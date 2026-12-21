// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { kmlDeCoordenadas, lerCoordenadas, nomeArquivoKml } from '../src/nucleo/coordenadas.ts';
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
