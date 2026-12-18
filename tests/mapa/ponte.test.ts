// @vitest-environment happy-dom
// A ponte entre a página e o worker do mapa: mesma cara do estado, mesmo DXF, nada espera o cálculo para aparecer.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Buscar } from '../../src/mapa/nucleo/base';
import { paraDxf } from '../../src/mapa/nucleo/dxf';
import type { Primitiva } from '../../src/mapa/nucleo/tipos';
import { criarEstado } from '../../src/mapa/tela/estado';
import { atenderPonte, criarPonte, type PedidoAoWorker, type RespostaDoWorker, type WorkerLike } from '../../src/mapa/tela/ponte';

const buscarDoDisco: Buscar = async (c) => JSON.parse(readFileSync(join(process.cwd(), 'public', 'base', c), 'utf8'));
const KML_CE397 = new Uint8Array(readFileSync(join(process.cwd(), 'tests', 'mapa', 'fixtures', 'ce397.kml')));
type Texto = Extract<Primitiva, { t: 'texto' }>;

// worker de mentira: um estado de verdade do outro lado, mensagens entregues depois (como num worker);
// com `segurar` as mensagens para o worker ficam paradas, como se ele estivesse no meio de um cálculo
function workerDeMentira() {
  const parados: PedidoAoWorker[] = [];
  let segurar = false;
  let pagina: WorkerLike['onmessage'] = null;
  const atender = atenderPonte(criarEstado(buscarDoDisco), (m: RespostaDoWorker) => setTimeout(() => pagina?.({ data: structuredClone(m) }), 0));
  const w: WorkerLike = {
    postMessage(m) {
      const p = structuredClone(m) as PedidoAoWorker;
      if (segurar) parados.push(p);
      else setTimeout(() => atender(p), 0);
    },
    get onmessage() { return pagina; },
    set onmessage(f) { pagina = f; },
  };
  return {
    w,
    segurar() { segurar = true; },
    soltar() { segurar = false; for (const p of parados.splice(0)) setTimeout(() => atender(p), 0); },
  };
}

test('o fluxo pela ponte dá o mesmo DXF do estado direto, passo a passo', async () => {
  const direto = criarEstado(buscarDoDisco);
  const ponte = criarPonte(workerDeMentira().w);
  for (const e of [direto, ponte]) {
    await e.abrirArquivo(KML_CE397);
  }
  expect(paraDxf(ponte.ler().desenho!)).toEqual(paraDxf(direto.ler().desenho!));
  const lugar = direto.ler().lugaresNaJanela.find((l) => !direto.ler().ligados.includes(l.nome))!.nome;
  for (const e of [direto, ponte]) {
    await e.aproximarArea(1 / 1.25);
    await e.ligarLugar(lugar, true);
    await e.mudarCredito(false);
    await e.centralizarNaObra();
  }
  expect(ponte.ler().ligados).toEqual(direto.ler().ligados);
  expect(ponte.ler().credito).toBe(false);
  expect(paraDxf(ponte.ler().desenho!)).toEqual(paraDxf(direto.ler().desenho!));
}, 120000);

test('arrastar um nome aparece na hora, mesmo com o worker ocupado, e não se perde', async () => {
  const m = workerDeMentira();
  const ponte = criarPonte(m.w);
  await ponte.abrirArquivo(KML_CE397);
  const t = ponte.ler().desenho!.prims.find((p): p is Texto => p.t === 'texto' && p.id.startsWith('cidade:'))!;
  m.segurar();
  const pronto = ponte.aproximarArea(1); // um cálculo pedido e parado no worker
  ponte.ajustarTexto(t.id, [t.centro[0] + 3, t.centro[1]]);
  const agora = ponte.ler().desenho!.prims.find((p): p is Texto => p.t === 'texto' && p.id === t.id)!;
  expect(agora.centro[0]).toBeCloseTo(t.centro[0] + 3, 6); // sem esperar o worker
  m.soltar();
  await pronto;
  await new Promise((r) => setTimeout(r, 20));
  const depois = ponte.ler().desenho!.prims.find((p): p is Texto => p.t === 'texto' && p.id === t.id)!;
  expect(depois.centro[0]).toBeCloseTo(t.centro[0] + 3, 6);
  // o direto, fazendo o mesmo, chega no mesmo desenho
  const direto = criarEstado(buscarDoDisco);
  await direto.abrirArquivo(KML_CE397);
  const r = direto.aproximarArea(1);
  direto.ajustarTexto(t.id, [t.centro[0] + 3, t.centro[1]]);
  await r;
  expect(paraDxf(ponte.ler().desenho!)).toEqual(paraDxf(direto.ler().desenho!));
}, 120000);

test('chave clicada durante o cálculo fica como clicada até o resultado chegar', async () => {
  const m = workerDeMentira();
  const ponte = criarPonte(m.w);
  await ponte.abrirArquivo(KML_CE397);
  const nome = ponte.ler().ligados[0]!;
  m.segurar();
  const feito = ponte.ligarLugar(nome, false);
  const vistos: boolean[] = [];
  ponte.aoMudar((e) => vistos.push(e.ligados.includes(nome)));
  expect(ponte.ler().ligados).not.toContain(nome);
  m.soltar();
  await feito;
  expect(ponte.ler().ligados).not.toContain(nome);
  expect(vistos.every((v) => v === false)).toBe(true); // nunca voltou a aparecer ligada no meio do caminho
}, 120000);

test('arquivo ruim: o aviso é o mesmo do estado direto e o desenho anterior continua', async () => {
  const direto = criarEstado(buscarDoDisco);
  const ponte = criarPonte(workerDeMentira().w);
  for (const e of [direto, ponte]) {
    await e.abrirArquivo(KML_CE397);
    await e.abrirArquivo(new TextEncoder().encode('isto não é um KML'));
  }
  expect(ponte.ler().aviso).not.toBeNull();
  expect(ponte.ler().aviso).toBe(direto.ler().aviso);
  expect(paraDxf(ponte.ler().desenho!)).toEqual(paraDxf(direto.ler().desenho!));
}, 120000);
