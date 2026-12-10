// Catenária do cabo da travessia: flecha pela tabela da norma 0285, tração pela parábola e mudança de estado pela planilha de tração.
import type { Aviso } from './tipos.ts';
import type { CaboTravessia, TabelaFlecha } from '../regras/cabos-travessia.ts';
import { FLECHA_A1, FLECHA_A2, FLECHA_A4 } from '../regras/cabos-travessia.ts';
import { LIMITE_EDS, TEMP_EDS, TEMP_PROJETO_CABO } from '../regras/sop.ts';

const TABELAS = { A1: FLECHA_A1, A2: FLECHA_A2, A4: FLECHA_A4 } as const;
const NOME_TABELA = { A1: 'A.1', A2: 'A.2', A4: 'A.4' } as const;

/** Acha o intervalo [i, i+1] que contém x numa lista crescente e a fração dentro dele. */
function intervalo(xs: readonly number[], x: number): [number, number] {
  let i = 0;
  while (i < xs.length - 2 && x > xs[i + 1]) i++;
  const f = (x - xs[i]) / (xs[i + 1] - xs[i]);
  return [i, f];
}

/**
 * Flecha em METROS lida na tabela (que guarda cm), interpolando linearmente entre vãos e entre temperaturas.
 * null quando a temperatura está fora da tabela ou o vão passa do último vão. Vão abaixo do primeiro usa o valor do
 * primeiro vão (lado seguro: flecha maior).
 */
export function flechaDaTabela(t: TabelaFlecha, vao: number, temp: number): number | null {
  const { temps, vaos, cm } = t;
  if (temp < temps[0] || temp > temps[temps.length - 1]) return null;
  if (vao > vaos[vaos.length - 1]) return null;
  const v = Math.max(vao, vaos[0]);
  const [it, ft] = intervalo(temps, temp);
  const [iv, fv] = intervalo(vaos, v);
  const linha = (i: number): number => cm[i][iv] + (cm[i][iv + 1] - cm[i][iv]) * fv;
  return (linha(it) + (linha(it + 1) - linha(it)) * ft) / 100;
}

/**
 * Mudança de estado do cabo (equação da planilha de tração, aba PARAMETROS), vão A em metros, T em kgf, temperaturas em °C:
 *   T2³ + T2²·[E·S·p²·A²/(24·T1²) + E·S·α·(t2 − t1) − T1] = E·S·p2²·A²/24
 * No termo de T1 entra o peso do cabo sem vento (c.peso); no lado direito entra peso2 (com vento) ou, sem ele, o mesmo peso.
 * A cúbica tem uma só raiz positiva (f(0) < 0 e um só sinal muda), achada por bisseção. Devolve kgf sem arredondar.
 */
export function mudancaDeEstado(c: { E: number; S: number; alfa: number; peso: number }, vao: number, T1: number, t1: number, t2: number, peso2?: number): number {
  const ES = c.E * c.S;
  const A2 = vao * vao;
  const p2 = peso2 ?? c.peso;
  const a = (ES * c.peso * c.peso * A2) / (24 * T1 * T1) + ES * c.alfa * (t2 - t1) - T1;
  const b = (ES * p2 * p2 * A2) / 24;
  const f = (T: number): number => T * T * T + a * T * T - b;
  let lo = 0;
  let hi = Math.abs(a) + Math.cbrt(b) + 1;
  for (let k = 0; k < 200; k++) {
    const mid = (lo + hi) / 2;
    if (f(mid) < 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** O vão passa do último vão da tabela de flecha do cabo (a flecha da tabela não vale)? Sem cabo do catálogo, não há tabela: false. */
export function vaoForaDaTabela(cabo: CaboTravessia | null, vao: number): boolean {
  return !!cabo && flechaDaTabela(TABELAS[cabo.tabela], vao, TEMP_PROJETO_CABO) === null;
}

export interface Catenaria { vao: number; flecha: number; tracaoKgf: number; temp: number; fonte: string; avisos: Aviso[] }

const pct = (x: number): string => `${(x * 100).toFixed(1).replace('.', ',')}%`;
const metros = (x: number): string => String(x).replace('.', ',');

/**
 * Flecha e tração do cabo no vão (m). A flecha vem da tabela do cabo a 50 °C (TEMP_PROJETO_CABO) ou da flecha informada;
 * a tração é T = p·L²/(8·f) em kgf inteiro. Faltando dado, devolve flecha 0 e tração 0 com o vermelho, sem lançar exceção.
 */
export function catenariaDoCabo(cabo: CaboTravessia | null, vao: number, manual?: { flecha?: number; peso?: number; ruptura?: number }): Catenaria {
  const avisos: Aviso[] = [];
  const temp = TEMP_PROJETO_CABO;
  const peso = manual?.peso ?? cabo?.pesoKgM;
  let flecha = manual?.flecha;
  let fonte = 'flecha informada';
  // flecha a 25 °C (EDS) quando a flecha vem da tabela da norma; sem ela, a conferência usa a flecha do desenho
  let flecha25: number | null = null;

  if (flecha === undefined && cabo) {
    const tab = TABELAS[cabo.tabela];
    const f = flechaDaTabela(tab, vao, temp);
    if (f === null) {
      const maximo = tab.vaos[tab.vaos.length - 1];
      avisos.push({
        nivel: 'vermelho',
        codigo: 'SOP_VAO_FORA_TABELA',
        texto: `O vão de ${metros(vao)} m passa do limite da tabela de flecha da norma (${maximo} m na tabela ${NOME_TABELA[cabo.tabela]})`,
        comoCorrigir: 'Informe a flecha do cabo à mão, calculada pelo projetista, ou divida o vão com um poste.',
      });
      return { vao, flecha: 0, tracaoKgf: 0, temp, fonte: `Tabela ${NOME_TABELA[cabo.tabela]} da CNS-OMBR-MAT-19-0285, vão fora da tabela`, avisos };
    }
    flecha = f;
    flecha25 = flechaDaTabela(tab, vao, TEMP_EDS);
    fonte = `Tabela ${NOME_TABELA[cabo.tabela]} da CNS-OMBR-MAT-19-0285, ${temp} °C`;
  }

  if (flecha === undefined || peso === undefined || !(flecha > 0)) {
    avisos.push({
      nivel: 'vermelho',
      codigo: 'SOP_CABO_SEM_DADOS',
      texto: 'Sem o cabo do catálogo e sem flecha e peso informados, o site não calcula a flecha nem a tração',
      comoCorrigir: 'Escolha o cabo na lista ou digite a flecha (m) e o peso (kgf/m) do cabo.',
    });
    return { vao, flecha: 0, tracaoKgf: 0, temp, fonte: 'sem dados', avisos };
  }

  const tracaoKgf = Math.round((peso * vao * vao) / (8 * flecha));
  const ruptura = manual?.ruptura ?? cabo?.rupturaKgf;
  if (ruptura === undefined) {
    avisos.push({
      nivel: 'amarelo',
      codigo: 'SOP_CABO_SEM_RUPTURA',
      texto: 'O cabo não tem a ruptura no catálogo: a tração não foi comparada com o limite de 20% da ruptura',
      comoCorrigir: 'Confira no catálogo do fabricante se a tração fica abaixo de 20% da ruptura do cabo.',
    });
  } else {
    // EDS: tração a 25 °C (a de todo dia). Com a tabela, a flecha a 25 °C; flecha digitada, a do desenho
    const tracaoEds = flecha25 !== null && flecha25 > 0 ? (peso * vao * vao) / (8 * flecha25) : tracaoKgf;
    if (tracaoEds / ruptura > LIMITE_EDS) {
      const onde = flecha25 !== null && flecha25 > 0 ? `a ${TEMP_EDS} °C (condição de todo dia)` : 'na flecha digitada';
      avisos.push({
        nivel: 'amarelo',
        codigo: 'SOP_TRACAO_EDS',
        texto: `A tração ${onde} de ${Math.round(tracaoEds)} kgf é ${pct(tracaoEds / ruptura)} da ruptura de ${ruptura} kgf, acima do limite de ${pct(LIMITE_EDS)}`,
        comoCorrigir: 'Confira a flecha, o peso e a ruptura do cabo; se estiverem certos, a tração pede conferência do projetista.',
      });
    }
  }
  return { vao, flecha, tracaoKgf, temp, fonte, avisos };
}

/** Cota do cabo no ponto t (0 a 1) do vão: parábola medida na corda, z(t) = zA + (zB − zA)·t − 4·f·t·(1 − t). */
export function alturaDoCabo(zA: number, zB: number, flecha: number, t: number): number {
  return zA + (zB - zA) * t - 4 * flecha * t * (1 - t);
}
