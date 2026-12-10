import type { Aviso, Pt } from './tipos.ts';
import { Escritor } from './planta-dxf.ts';

/**
 * Acrescenta camadas e entidades a um DXF que já existe, sem regravar o resto.
 * O original é tratado como texto latin1 (um byte = um caractere), então os bytes que não mudam saem idênticos,
 * seja o arquivo ANSI_1252 (AC1015) ou UTF-8 (AC1027). O texto novo sai em ASCII, com \U+XXXX fora dele.
 * O arquivo só muda em: camadas e DASHED acrescentados nas tabelas (com a contagem 70 delas), entidades novas
 * antes do ENDSEC de ENTITIES e o valor do $HANDSEED.
 */
export type EntidadeNova =
  | { t: 'linha'; camada: string; pts: Pt[]; fechada?: boolean; largura?: number }
  | { t: 'texto'; camada: string; ponto: Pt; altura: number; texto: string; rotacao?: number; alinhamento?: 'esquerda' | 'centro' | 'direita'; fatorLargura?: number }
  | { t: 'mtexto'; camada: string; ponto: Pt; altura: number; linhas: string[]; rotacao?: number; largura?: number; fatorLargura?: number };

export interface CamadaNova { nome: string; cor: number; tracejada?: boolean }

/** Um par (código, valor) do DXF; `i` é o índice da linha do código (o valor está em i + 1). */
export interface ParDxf { codigo: number; valor: string; i: number }

/** Varre as linhas do DXF em pares (código, valor), guardando a posição de cada um. Não monta árvore. */
export function lerPares(linhas: string[]): ParDxf[] {
  const r: ParDxf[] = [];
  for (let i = 0; i + 1 < linhas.length; i += 2) {
    const codigo = parseInt(linhas[i].trim(), 10);
    if (Number.isNaN(codigo)) continue;
    r.push({ codigo, valor: linhas[i + 1], i });
  }
  return r;
}

const hex = (n: number) => n.toString(16).toUpperCase();
const igual = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

const antigo = (): Aviso => ({
  nivel: 'vermelho',
  codigo: 'DXF_ANTIGO',
  texto: 'O DXF do projetista é de uma versão muito antiga (R12 ou anterior, sem handles) e o kit não consegue acrescentar desenhos a ele.',
  comoCorrigir: 'No CAD, salve o desenho como DXF R2000 (ou mais novo) e envie de novo.',
});
const incompleto = (o: string): Aviso => ({
  nivel: 'vermelho',
  codigo: 'DXF_SEM_ESTRUTURA',
  texto: `Não encontrei ${o} no DXF do projetista, então não dá para acrescentar o desenho com segurança.`,
  comoCorrigir: 'Abra o DXF no CAD, salve de novo como DXF R2000 (ou mais novo) e envie o arquivo salvo.',
});

interface Tabela { handle: string; inicio: number; fimTab: number; contagem: ParDxf | null; nomes: string[] }

function achaTabela(p: ParDxf[], nome: string): Tabela | null {
  for (let k = 0; k + 1 < p.length; k++) {
    if (!(p[k].codigo === 0 && p[k].valor === 'TABLE' && p[k + 1].codigo === 2 && igual(p[k + 1].valor, nome))) continue;
    let handle = '';
    let contagem: ParDxf | null = null;
    const nomes: string[] = [];
    let j = k + 2;
    for (; j < p.length && !(p[j].codigo === 0 && p[j].valor.trim() === 'ENDTAB'); j++) {
      if (p[j].codigo === 0 && j > k + 2) { // entrada: o nome é o primeiro 2 depois dela
        for (let m = j + 1; m < p.length && p[m].codigo !== 0; m++) if (p[m].codigo === 2) { nomes.push(p[m].valor.trim()); break; }
      }
      if (j > k + 1 && p[j].codigo === 5 && !handle && !nomes.length) handle = p[j].valor.trim();
      if (p[j].codigo === 70 && !contagem && !nomes.length) contagem = p[j];
    }
    if (j >= p.length) return null;
    return { handle, inicio: p[k].i, fimTab: p[j].i, contagem, nomes };
  }
  return null;
}

/** Os pares 390, 347 e 348 da camada 0 da tabela (ou da primeira camada), na ordem do arquivo; vazio se ela não tem. */
function ponteirosDaCamada(p: ParDxf[], t: Tabela): [number, string][] {
  let primeira: [number, string][] | null = null;
  for (let k = 0; k < p.length; k++) {
    if (p[k].i <= t.inicio || p[k].i >= t.fimTab || !(p[k].codigo === 0 && p[k].valor.trim() === 'LAYER')) continue;
    let nome = '';
    const r: [number, string][] = [];
    for (let m = k + 1; m < p.length && p[m].codigo !== 0; m++) {
      if (p[m].codigo === 2 && !nome) nome = p[m].valor.trim();
      if (p[m].codigo === 390 || p[m].codigo === 347 || p[m].codigo === 348) r.push([p[m].codigo, p[m].valor.trim()]);
    }
    if (nome === '0') return r;
    primeira ??= r;
  }
  return primeira ?? [];
}

/** Quebra o texto do MTEXT em pedaços de 250 caracteres (código 3, e 1 no último). */
function pedacos(t: string): string[] {
  const r: string[] = [];
  for (let i = 0; i < t.length; i += 250) r.push(t.slice(i, i + 250));
  return r.length ? r : [''];
}

export function acrescentarAoDxf(original: Uint8Array, camadas: CamadaNova[], entidades: EntidadeNova[]): { bytes: Uint8Array; avisos: Aviso[] } {
  const intacto = { bytes: original, avisos: [] as Aviso[] };
  let bruto = '';
  for (let i = 0; i < original.length; i += 32768) bruto += String.fromCharCode(...original.subarray(i, i + 32768));
  const eol = bruto.includes('\r\n') ? '\r\n' : '\n';
  const linhas = bruto.split(eol);
  const p = lerPares(linhas);

  const iv = p.findIndex((x) => x.codigo === 9 && x.valor.trim() === '$ACADVER');
  const versao = iv >= 0 && p[iv + 1] ? p[iv + 1].valor.trim() : '';
  if (!/^AC10(1[2-9]|[2-9]\d)$/.test(versao)) return { bytes: original, avisos: [antigo()] };

  // Nada a fazer: devolve o original sem tocar em nada.
  if (!camadas.length && !entidades.length) return intacto;

  // Handles: o maior que já existe (códigos 5 e 105) e o $HANDSEED.
  const is = p.findIndex((x) => x.codigo === 9 && x.valor.trim() === '$HANDSEED');
  const parSeed = is >= 0 && p[is + 1] && p[is + 1].codigo === 5 ? p[is + 1] : null;
  let maior = 0;
  for (const x of p) {
    if (x === parSeed) continue;
    if (x.codigo === 5 || x.codigo === 105) { const h = parseInt(x.valor.trim(), 16); if (!Number.isNaN(h) && h > maior) maior = h; }
  }
  const seed = parSeed ? parseInt(parSeed.valor.trim(), 16) : NaN;
  let proximo = !Number.isNaN(seed) && seed > maior ? seed : maior + 1;
  const novoHandle = () => hex(proximo++);

  // Dono das entidades: BLOCK_RECORD do *Model_Space.
  const blocos = achaTabela(p, 'BLOCK_RECORD');
  let dono = '';
  if (blocos) {
    for (let k = 0; k < p.length && !dono; k++) {
      if (p[k].i < blocos.inicio || p[k].i > blocos.fimTab) continue;
      if (p[k].codigo === 0 && p[k].valor.trim() === 'BLOCK_RECORD') {
        let h = '';
        for (let m = k + 1; m < p.length && p[m].codigo !== 0; m++) {
          if (p[m].codigo === 5 && !h) h = p[m].valor.trim();
          if (p[m].codigo === 2 && igual(p[m].valor, '*Model_Space')) { dono = h; break; }
        }
      }
    }
  }
  if (!dono) return { bytes: original, avisos: [incompleto('o *Model_Space')] };

  const secE = p.findIndex((x, k) => x.codigo === 0 && x.valor.trim() === 'SECTION' && p[k + 1]?.codigo === 2 && p[k + 1].valor.trim() === 'ENTITIES');
  const fimE = secE < 0 ? -1 : p.findIndex((x, k) => k > secE && x.codigo === 0 && x.valor.trim() === 'ENDSEC');
  if (fimE < 0) return { bytes: original, avisos: [incompleto('a seção ENTITIES')] };
  const tLayer = achaTabela(p, 'LAYER');
  if (!tLayer) return { bytes: original, avisos: [incompleto('a tabela LAYER')] };
  const tLtype = achaTabela(p, 'LTYPE');

  // Camadas que faltam (sem diferenciar maiúsculas) e o tipo de linha DASHED.
  const jaTem = new Set(tLayer.nomes.map((n) => n.toLowerCase()));
  const novas: CamadaNova[] = [];
  for (const c of camadas) if (!jaTem.has(c.nome.toLowerCase())) { jaTem.add(c.nome.toLowerCase()); novas.push(c); }
  const precisaDashed = camadas.some((c) => c.tracejada) && !!tLtype && !tLtype.nomes.some((n) => igual(n, 'DASHED'));
  const avisos: Aviso[] = [];
  if (camadas.some((c) => c.tracejada) && !tLtype) {
    avisos.push({ nivel: 'amarelo', codigo: 'DXF_SEM_LTYPE', texto: 'O DXF do projetista não tem tabela de tipos de linha; a faixa de domínio pode aparecer contínua.', comoCorrigir: 'Confira a faixa no CAD e, se preciso, troque o tipo de linha da camada FAIXA_DOMINIO.' });
  }

  // Trechos a inserir: [índice da linha antes da qual entra, linhas].
  const inserir: [number, string[]][] = [];
  const troca = new Map<number, string>();
  const bloco = (f: (w: Escritor) => void): string[] => {
    const w = new Escritor();
    f(w);
    return w.texto().split('\r\n').slice(0, -1);
  };

  if (precisaDashed && tLtype) {
    const h = novoHandle();
    inserir.push([tLtype.fimTab, bloco((w) => w.gs([0, 'LTYPE'], [5, h], [330, tLtype.handle], [100, 'AcDbSymbolTableRecord'], [100, 'AcDbLinetypeTableRecord'],
      [2, 'DASHED'], [70, 0], [3, 'Dashed __ __ __ __ __ __ __ __ __ __ __ __ __ _'], [72, 65], [73, 2], [40, 15], [49, 12], [74, 0], [49, -3], [74, 0]))]);
    if (tLtype.contagem) troca.set(tLtype.contagem.i + 1, String(parseInt(tLtype.contagem.valor.trim(), 10) + 1));
  }
  if (novas.length) {
    // 390 (estilo de plotagem), 347 (material) e 348: ponteiros que as camadas do arquivo têm a partir do R2000/R2007;
    // a camada nova leva os mesmos da camada 0 (ou da primeira), para o CAD não pedir recuperação
    const ponteiros = ponteirosDaCamada(p, tLayer);
    inserir.push([tLayer.fimTab, bloco((w) => {
      for (const c of novas) {
        w.gs([0, 'LAYER'], [5, novoHandle()], [330, tLayer.handle], [100, 'AcDbSymbolTableRecord'], [100, 'AcDbLayerTableRecord'],
          [2, c.nome], [70, 0], [62, c.cor], [6, c.tracejada ? 'DASHED' : 'Continuous'], [370, -3], ...ponteiros);
      }
    })]);
    if (tLayer.contagem) troca.set(tLayer.contagem.i + 1, String(parseInt(tLayer.contagem.valor.trim(), 10) + novas.length));
  }

  if (entidades.length) {
    inserir.push([p[fimE].i, bloco((w) => {
      const base = (tipo: string, camada: string, sub: string) => w.gs([0, tipo], [5, novoHandle()], [330, dono], [100, 'AcDbEntity'], [8, camada], [100, sub]);
      for (const e of entidades) {
        if (e.t === 'linha') {
          base('LWPOLYLINE', e.camada, 'AcDbPolyline');
          w.gs([90, e.pts.length], [70, e.fechada ? 1 : 0]);
          if (e.largura !== undefined) w.g(43, e.largura);
          for (const [x, y] of e.pts) w.g(10, x).g(20, y);
        } else if (e.t === 'texto') {
          base('TEXT', e.camada, 'AcDbText');
          w.ponto(10, e.ponto[0], e.ponto[1], 0).g(40, e.altura).g(1, e.texto);
          if (e.rotacao) w.g(50, e.rotacao);
          if (e.fatorLargura !== undefined) w.g(41, e.fatorLargura); // TEXT: fator de largura relativo
          const al = e.alinhamento === 'centro' ? 1 : e.alinhamento === 'direita' ? 2 : 0;
          if (al) w.g(72, al).ponto(11, e.ponto[0], e.ponto[1], 0);
          w.g(100, 'AcDbText');
          if (al) w.g(73, 0);
        } else {
          base('MTEXT', e.camada, 'AcDbMText');
          w.ponto(10, e.ponto[0], e.ponto[1], 0).g(40, e.altura);
          if (e.largura !== undefined) w.g(41, e.largura);
          w.g(71, 1).g(72, 5);
          // MTEXT: o código 41 é a largura do retângulo, não o fator; o fator de largura vai no texto, como \W0.75;
          const ps = pedacos((e.fatorLargura !== undefined ? `\\W${e.fatorLargura};` : '') + e.linhas.join('\\P'));
          for (let k = 0; k < ps.length - 1; k++) w.g(3, ps[k]);
          w.g(1, ps[ps.length - 1]);
          if (e.rotacao) w.g(50, e.rotacao);
        }
      }
    })]);
  }

  if (parSeed) troca.set(parSeed.i + 1, hex(proximo));

  // Monta a saída: linhas do original (com as trocas) e os trechos novos nas posições certas.
  const antes = new Map<number, string[]>();
  for (const [i, ls] of inserir) antes.set(i, [...(antes.get(i) ?? []), ...ls]);
  const saida: string[] = [];
  for (let i = 0; i < linhas.length; i++) {
    const n = antes.get(i);
    if (n) saida.push(...n);
    saida.push(troca.get(i) ?? linhas[i]);
  }
  const texto = saida.join(eol);
  const bytes = new Uint8Array(texto.length);
  for (let i = 0; i < texto.length; i++) bytes[i] = texto.charCodeAt(i);
  return { bytes, avisos };
}
