// @vitest-environment happy-dom
// Rota só com a coordenada: leitura da coordenada, cidades de saída, caminho pelas estradas e a tela.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { Buscar } from '../../src/mapa/nucleo/base';
import { ERRO_COORDENADA, lerLocalDaObra } from '../../src/mapa/nucleo/coordenada';
import {
  acharRotas, carregarCeara, comprimento, ERRO_LONGE, ERRO_SEM_ROTA, janelaDaRota, montarMalha, noContorno, partidasPerto,
} from '../../src/mapa/nucleo/rota-automatica';
import type { Aresta, Base, Estradinha, Lugar, Pt } from '../../src/mapa/nucleo/tipos';
import { paraUtm } from '../../src/mapa/nucleo/utm';
import { criarEstado } from '../../src/mapa/tela/estado';

const buscar: Buscar = async (c) => JSON.parse(readFileSync(join(process.cwd(), 'public', 'base', c), 'utf8'));
const OBRA = paraUtm(-39.0688912, -7.5393172); // a obra do exemplo público (ce397.kml)

const via = (id: number, pts: Pt[], classe: Aresta['classe'] = 'primary'): Aresta =>
  ({ id, a: id * 2, b: id * 2 + 1, ref: 'CE-1', classe, m: comprimento(pts), pts });
const base = (...arestas: Aresta[]): Base => ({ data: '', nos: new Map(), arestas, lugares: [] });
const terra = (id: number, pts: Pt[]): Estradinha => ({ id, classe: 'unclassified', pts });
const TUDO = janelaDaRota([[0, 0], [10000, 10000]]);

describe('coordenada da obra', () => {
  const perto = (texto: string) => {
    const r = lerLocalDaObra(texto);
    if ('erro' in r) throw new Error(r.erro);
    return Math.hypot(r.ponto[0] - OBRA[0], r.ponto[1] - OBRA[1]);
  };
  it('UTM, decimal e graus, minutos e segundos dão o mesmo ponto', () => {
    const [e, n] = OBRA.map((v) => v.toFixed(2));
    for (const t of [
      `${e}, ${n}`, `${e.replace('.', ',')} ${n.replace('.', ',')}`, `E: ${e}\nN: ${n}`,
      '-7.5393172, -39.0688912', '-7.5393172,-39.0688912', '-7,5393172 -39,0688912', '-39.0688912 -7.5393172',
      '7°32\'21.54"S 39°04\'08.01"O',
    ]) expect([t, perto(t) < 1]).toEqual([t, true]);
  });
  it('o que não dá para usar vira mensagem', () => {
    expect(lerLocalDaObra('')).toEqual({ erro: ERRO_COORDENADA });
    expect(lerLocalDaObra('Porteiras')).toEqual({ erro: ERRO_COORDENADA });
    expect(lerLocalDaObra('492174')).toHaveProperty('erro', 'Achei só o E, falta o N.');
    expect(lerLocalDaObra('-23.5505, -46.6333')).toHaveProperty('erro');
  });
});

describe('cidades de saída', () => {
  it('só sedes do Ceará, da mais perto para a mais longe', async () => {
    const ce = await carregarCeara(buscar);
    const cidades = (await buscar('cidades.json')) as { n: string; t: Lugar['tipo']; o: Lugar['osm']; x: number; y: number }[];
    const lugares: Lugar[] = cidades.map((c) => ({ nome: c.n, tipo: c.t, osm: c.o, ponto: [c.x, c.y] }));
    expect(lugares.filter((l) => l.tipo === 'sede' && noContorno(l.ponto, ce))).toHaveLength(184);
    const p = partidasPerto(lugares, ce, OBRA);
    expect(p).toHaveLength(6);
    expect(p[0].nome).toBe('PORTEIRAS');
    expect(p.map((x) => x.km)).toEqual([...p.map((x) => x.km)].sort((a, b) => a - b));
  });
});

describe('caminho', () => {
  it('segue a rodovia, entra na estradinha e termina na obra', () => {
    const m = montarMalha(base(via(1, [[0, 0], [5000, 0], [10000, 0]])), [terra(1, [[5000, 0], [5000, 1000]])], TUDO);
    const { rotas, reta } = acharRotas(m, [0, 30], [5040, 1000]);
    expect(rotas[0].caminho).toEqual([[0, 0], [5000, 0], [5000, 1000], [5040, 1000]]);
    expect(reta).toBe(40);
    expect(rotas[0].metros).toBe(6040);
  });
  it('liga a ponta solta à estrada do lado, mas não a que está longe', () => {
    const rota = (x: number) => acharRotas(montarMalha(base(via(1, [[0, 0], [10000, 0]])), [terra(1, [[5000, x], [5000, 1000]])], TUDO), [0, 0], [5000, 1000]);
    expect(rota(20).rotas[0].metros).toBeCloseTo(6000, 0);
    expect(() => rota(60)).toThrow(ERRO_SEM_ROTA);
  });
  it('obra longe de estrada dá erro', () => {
    const m = montarMalha(base(via(1, [[0, 0], [10000, 0]])), [], TUDO);
    expect(() => acharRotas(m, [0, 0], [5000, 3000])).toThrow(ERRO_LONGE);
  });
  it('dá outra opção quando existe, sem repetir a pista dupla, e passa por onde a pessoa marcou', () => {
    const reta: Pt[] = [[0, 0], [10000, 0]], volta: Pt[] = [[0, 0], [5000, 2000], [10000, 0]];
    const m = montarMalha(base(via(1, reta), via(2, [[0, 0], [100, 30], [9900, 30], [10000, 0]]), via(3, volta)), [], TUDO);
    const { rotas } = acharRotas(m, [0, 0], [10000, 0]);
    expect(rotas).toHaveLength(2);
    expect(rotas[1].caminho).toContainEqual([5000, 2000]);
    const por = acharRotas(m, [0, 0], [10000, 0], [[5000, 2100]]).rotas;
    expect(por).toHaveLength(1);
    expect(por[0].caminho).toContainEqual([5000, 2000]);
  });
});

describe('estado da tela com a base de verdade', () => {
  it('só a coordenada gera o mapa; cidade, caminho e passagem trocam a rota; o KMZ volta ao de sempre', async () => {
    const e = criarEstado(buscar);
    const etapas: string[] = [];
    e.aoEtapa((x) => etapas.push(x));
    await e.abrirCoordenada(OBRA);
    let s = e.ler();
    expect(s.aviso).toBeNull();
    expect(s.desenho).not.toBeNull();
    expect(s.obra).toEqual(OBRA);
    expect(s.automatica!.partida).toBe('PORTEIRAS');
    expect(s.candidatos).toHaveLength(1);
    expect(s.desenho!.prims.some((p) => p.camada === 'ROTA')).toBe(true);
    expect([...new Set(etapas)]).toEqual(['ler', 'estradas', 'rota', 'desenho', 'pronto']);

    const outra = s.automatica!.partidas[1].nome;
    await e.trocarPartida(outra);
    s = e.ler();
    expect([s.aviso, s.automatica!.partida]).toEqual([null, outra]);
    expect(s.automatica!.partidas[0].nome).toBe('PORTEIRAS'); // a lista não muda de ordem

    if (s.automatica!.rotas.length > 1) {
      await e.trocarRota(1);
      expect(e.ler().arquivo!.caminhos[0].pontos).toEqual(s.automatica!.rotas[1].caminho);
    }
    const meio = s.automatica!.rotas[0].caminho[Math.floor(s.automatica!.rotas[0].caminho.length / 2)];
    await e.passarPor(meio);
    expect(e.ler().automatica).toMatchObject({ passagens: [meio], rota: 0 });
    await e.limparPassagens();
    expect(e.ler().automatica!.passagens).toEqual([]);

    await e.abrirArquivo(new Uint8Array(readFileSync(join(process.cwd(), 'tests', 'mapa', 'fixtures', 'ce397.kmz'))));
    expect(e.ler().automatica).toBeNull();
  }, 60000);

  it('coordenada sem estrada perto: aviso, e o mapa que estava na tela fica', async () => {
    const e = criarEstado(buscar);
    await e.abrirCoordenada(OBRA);
    const antes = e.ler().desenho;
    await e.abrirCoordenada(paraUtm(-37.3, -3.2)); // no mar
    expect(e.ler().aviso).toBe(ERRO_LONGE);
    expect(e.ler().desenho).toBe(antes);
  }, 60000);
});
