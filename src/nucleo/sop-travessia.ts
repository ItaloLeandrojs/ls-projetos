// Números do corte AA da travessia (vista perpendicular à rodovia: dois postes, o cabo e as cotas) e conferência das alturas.
// Porte do corte.py de referência: A1 = FD − LP/2 − B1, postes em x = −LP/2 − B1 e x = LP/2 + B2, eixo em x = 0, cabo em parábola
// medida na corda. O cabo é desenhado na projeção perpendicular; a flecha vem do vão real entre os postes.
import type { Aviso, Pt, Rede } from './tipos.ts';
import { alturaDoCabo, catenariaDoCabo, type Catenaria } from './catenaria.ts';
import { distanciaAoEixo, numBr, type OcupacaoSop, type PosteSop, type RotuloPoste } from './sop.ts';
import type { CaboTravessia } from '../regras/cabos-travessia.ts';
import {
  ALTURA_MIN_TERRENO, ALTURA_POSTE_SUPOSTA, ALTURA_TRAVESSIA, ANGULO_TRAVESSIA, DESCONTO_AMARRACAO, ENGASTE_POSTE, TOL_MT_NO_POSTE,
} from '../regras/sop.ts';

export interface EntradaTravessia {
  o: OcupacaoSop; postes: PosteSop[]; plataforma: number | null; pavimentada: boolean | null; cabo: CaboTravessia | null;
  manual?: { flecha?: number; peso?: number; ruptura?: number };
  /** altura da amarração do cabo acima do terreno, por PosteSop.nome (digitada: vale mais que a proposta) */
  amarracao?: Record<string, number>;
  /** altura total do poste, por PosteSop.nome (digitada) */
  alturaPoste?: Record<string, number>;
  /** cota do pé de cada poste [P1, P2] e da pista; sem elas tudo é 0 */
  cotas?: { postes?: [number, number]; pista?: number };
  /** rótulos do DXF por id do poste (rotulosDosPostes) e a rede, para propor a amarração */
  rotulos?: Map<string, RotuloPoste>;
  rede?: Rede;
}

export interface CorteTravessia {
  p1: PosteSop; p2: PosteSop;
  A1: number; B1: number; LP: number; B2: number; A2: number; L: number;
  FD: [number, number];
  /** amarração acima do terreno, altura total e engaste de [P1, P2] */
  sup: [number, number]; poste: [number, number]; engaste: [number, number];
  cat: Catenaria;
  /** altura do cabo sobre a pista nos bordos [esquerdo, direito] */
  hBordo: [number, number];
  /** menor altura do cabo sobre a pista, e a posição dela (x, com o eixo em 0) */
  hPista: number; xPista: number;
  /** menor altura do cabo sobre o terreno entre cada poste e o bordo do lado dele */
  hTerreno: number;
  /** cota da linha azul de segurança: cabo no ponto mais baixo sobre a pista menos a altura exigida */
  azul: number;
  /** altura exigida sobre a pista (7 ou 9) */
  exigido: number;
  /** o cabo da entrada (null quando não foi escolhido) */
  cabo: CaboTravessia | null;
  /** cotas usadas na conta: pé de cada poste e pista (tudo 0 e informadas falso quando a entrada não trouxe cotas) */
  cotas: { postes: [number, number]; pista: number; informadas: boolean };
  avisos: Aviso[];
}

/** O corte tem aviso vermelho (altura abaixo do mínimo, vão fora da tabela, cabo sem dados)? Um critério só para a tela, o CAD geral e o memorial. */
export const corteComVermelho = (c: CorteTravessia | null): boolean => !!c && c.avisos.some((a) => a.nivel === 'vermelho');
/** O corte quando ele pode sair nos desenhos (sem vermelho); null quando falta ou tem vermelho. */
export const corteSemVermelho = (c: CorteTravessia | null): CorteTravessia | null => (c && !corteComVermelho(c) ? c : null);

const PONTOS_PISTA = 601;
const PONTOS_TERRENO = 301;
const arred2 = (n: number): number => Math.round(n * 100) / 100;
const distP = (a: Pt, b: Pt): number => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** Altura do poste lida do rótulo ("600/12 N1" → 12; "600/10,5" → 10,5); suposta (12) quando não dá para ler. */
function alturaDoRotulo(rotulo: RotuloPoste | undefined): { H: number; suposta: boolean } {
  const m = /\/(\d{1,2}(?:[,.]\d)?)/.exec(rotulo?.tipo ?? '');
  const H = m ? Number(m[1].replace(',', '.')) : NaN;
  return Number.isFinite(H) && H > 0 ? { H, suposta: false } : { H: ALTURA_POSTE_SUPOSTA, suposta: true };
}

const engasteDe = (H: number): number => ENGASTE_POSTE.fracao * H + ENGASTE_POSTE.fixo;

function amarracaoDeH(H: number, temMT: boolean, tensao: 'BT' | 'MT'): number {
  const desconto = tensao === 'MT' ? DESCONTO_AMARRACAO.mt : temMT ? DESCONTO_AMARRACAO.btComMt : DESCONTO_AMARRACAO.btSozinha;
  return arred2(H - engasteDe(H) - desconto);
}

/**
 * Altura da amarração do cabo acima do terreno (F3-4): altura do poste (do rótulo) − engaste − desconto. Desconto: 0,35 (BT
 * sozinha), 1,55 (BT num poste com MT), 0,20 (cabo MT). Sem altura legível no rótulo, o poste é de 12 m.
 */
export function amarracaoProposta(rotulo: RotuloPoste | undefined, temMT: boolean, tensao: 'BT' | 'MT'): number {
  return amarracaoDeH(alturaDoRotulo(rotulo).H, temMT, tensao);
}

const temMtPerto = (rede: Rede | undefined, ponto: Pt): boolean =>
  !!rede && rede.vaos.some((v) => v.tipo === 'MT' && v.pts.length >= 2
    && [v.pts[0], v.pts[v.pts.length - 1]].some((q) => distP(q, ponto) <= TOL_MT_NO_POSTE));

/** Entre os postes de um lado, o mais perto do eixo; null se não há. */
function postePertoDoEixo(postes: PosteSop[], o: OcupacaoSop, lado: PosteSop['lado']): PosteSop | null {
  let melhor: PosteSop | null = null, dm = Infinity;
  for (const p of postes) {
    if (p.lado !== lado) continue;
    const d = distanciaAoEixo(o.eixo, p.poste.ponto).d;
    if (d < dm) { melhor = p; dm = d; }
  }
  return melhor;
}

/**
 * Números do corte AA da travessia e conferência das alturas. P1 é o poste do lado esquerdo (no sentido do km), P2 o do lado
 * direito; A1/B1 são do lado de P1. null fora da travessia, sem poste de um dos lados ou sem a largura da pista e as
 * distâncias ao bordo (o amarelo SOP_SEM_PLATAFORMA da fase 1 já avisa).
 */
export function corteDaTravessia(e: EntradaTravessia): CorteTravessia | null {
  const { o } = e;
  if (o.tipo !== 'travessia') return null;
  const p1 = postePertoDoEixo(e.postes, o, 'esquerdo'), p2 = postePertoDoEixo(e.postes, o, 'direito');
  if (!p1 || !p2) return null;
  const LP = o.pista ? o.pista.largura : e.plataforma;
  const B1 = p1.distBordo, B2 = p2.distBordo;
  if (LP === null || B1 === null || B2 === null) return null;

  const FD: [number, number] = [o.larguras[0], o.larguras[1]];
  const A1 = FD[0] - LP / 2 - B1, A2 = FD[1] - LP / 2 - B2;
  const L = distP(p1.poste.ponto, p2.poste.ponto);
  const xP1 = -LP / 2 - B1, xP2 = LP / 2 + B2;
  const proj = B1 + LP + B2;

  // altura do poste, engaste e amarração de cada um (digitado vale mais que o do rótulo e que a regra)
  const proposto: string[] = [];
  let suposta = false;
  const dados = [p1, p2].map((p) => {
    const rot = e.rotulos?.get(p.poste.id);
    const lida = alturaDoRotulo(rot);
    const digitadaH = e.alturaPoste?.[p.nome];
    const H = digitadaH ?? lida.H;
    const digitadaAm = e.amarracao?.[p.nome];
    let sup: number;
    if (digitadaAm !== undefined) sup = digitadaAm;
    else {
      sup = amarracaoDeH(H, temMtPerto(e.rede, p.poste.ponto), o.tensao);
      proposto.push(p.nome);
      if (digitadaH === undefined && lida.suposta) suposta = true;
    }
    return { H, sup, engaste: engasteDe(H) };
  });
  const sup: [number, number] = [dados[0].sup, dados[1].sup];

  const cat = catenariaDoCabo(e.cabo, L, e.manual);
  const z1 = e.cotas?.postes?.[0] ?? 0, z2 = e.cotas?.postes?.[1] ?? 0, zp = e.cotas?.pista ?? 0;
  const zA = z1 + sup[0], zB = z2 + sup[1];
  const cabo = (x: number): number => alturaDoCabo(zA, zB, cat.flecha, (x - xP1) / proj);

  const hBordo: [number, number] = [cabo(-LP / 2) - zp, cabo(LP / 2) - zp];
  let hPista = Infinity, xPista = 0;
  for (let i = 0; i < PONTOS_PISTA; i++) {
    const x = -LP / 2 + (LP * i) / (PONTOS_PISTA - 1);
    const h = cabo(x) - zp;
    if (h < hPista) { hPista = h; xPista = x; }
  }
  // terreno: reta do pé do poste ao bordo do lado dele (cota da pista)
  let hTerreno = Infinity;
  for (const [xa, za, xb] of [[xP1, z1, -LP / 2], [xP2, z2, LP / 2]] as const) {
    for (let i = 0; i < PONTOS_TERRENO; i++) {
      const f = i / (PONTOS_TERRENO - 1);
      const x = xa + (xb - xa) * f;
      hTerreno = Math.min(hTerreno, cabo(x) - (za + (zp - za) * f));
    }
  }
  const exigido = e.pavimentada === true ? ALTURA_TRAVESSIA.pavimentada : ALTURA_TRAVESSIA.naoPavimentada;
  const azul = zp + hPista - exigido;

  const avisos: Aviso[] = [...cat.avisos];
  if (arred2(hPista) < exigido) {
    avisos.push({
      nivel: 'vermelho',
      codigo: 'SOP_ALTURA_PISTA',
      texto: `${o.rodovia}: o cabo passa a ${numBr(hPista)} m da pista, menos que os ${numBr(exigido)} m exigidos${e.pavimentada === null ? ' (o pavimento não foi informado: vale o da rodovia não pavimentada)' : e.pavimentada ? ' na rodovia pavimentada' : ' na rodovia não pavimentada'}`,
      comoCorrigir: 'Suba a amarração do cabo, aumente a altura do poste ou reduza a flecha. Se o pavimento não foi informado, escolha pavimentada ou não pavimentada.',
    });
  }
  if (arred2(hTerreno) < ALTURA_MIN_TERRENO) {
    avisos.push({
      nivel: 'vermelho',
      codigo: 'SOP_ALTURA_TERRENO',
      texto: `${o.rodovia}: o cabo passa a ${numBr(hTerreno)} m do terreno dentro da faixa, menos que os ${numBr(ALTURA_MIN_TERRENO)} m exigidos`,
      comoCorrigir: 'Suba a amarração do cabo ou aumente a altura do poste. Confira as cotas do pé dos postes e da pista, se foram digitadas.',
    });
  }
  if (o.angulo !== null && (o.angulo < ANGULO_TRAVESSIA.min || o.angulo > ANGULO_TRAVESSIA.max)) {
    avisos.push({
      nivel: 'amarelo',
      codigo: 'SOP_ANGULO',
      texto: `${o.rodovia}: a travessia cruza a rodovia a ${Math.round(o.angulo)} graus, fora do intervalo de ${ANGULO_TRAVESSIA.min} a ${ANGULO_TRAVESSIA.max} graus`,
      comoCorrigir: 'Mude os postes para a travessia ficar mais perpendicular à rodovia, ou explique o ângulo na justificativa técnica do memorial.',
    });
  }
  for (const [p, a] of [[p1, A1], [p2, A2]] as const) {
    if (a < 0) {
      avisos.push({
        nivel: 'amarelo',
        codigo: 'SOP_POSTE_FORA_FAIXA',
        texto: `O poste ${p.nome} fica fora da faixa de domínio: a distância até o limite sai negativa (${numBr(a)} m) na prancha e no CAD geral`,
        comoCorrigir: 'Confira a largura da faixa e o lado do poste; se ele está mesmo fora da faixa, a cota pode sair do desenho.',
      });
    }
  }
  if (proposto.length) {
    avisos.push({
      nivel: 'amarelo',
      codigo: 'SOP_AMARRACAO_PROPOSTA',
      texto: `${o.rodovia}: a altura da amarração do cabo ${proposto.length > 1 ? `nos postes ${proposto.join(' e ')}` : `no poste ${proposto[0]}`} é a proposta do site, não a medida${suposta ? '; o rótulo não diz a altura do poste e o site supôs poste de 12 m (altura suposta)' : ''}`,
      comoCorrigir: 'Confira a altura da amarração e a altura do poste no projeto e digite a certa, poste a poste.',
    });
  }
  avisos.push({
    nivel: 'amarelo',
    codigo: 'SOP_ESTRUTURA',
    texto: `${o.rodovia}: confira a estrutura dos postes da travessia no detalhe do desenho`,
    comoCorrigir: 'O detalhe da estrutura vem do modelo e não muda com o projeto: veja se serve para os postes desta travessia.',
  });

  return {
    p1, p2, A1, B1, LP, B2, A2, L, FD, sup,
    poste: [dados[0].H, dados[1].H], engaste: [dados[0].engaste, dados[1].engaste],
    cat, hBordo, hPista, xPista, hTerreno, azul, exigido, avisos,
    cabo: e.cabo,
    cotas: { postes: [z1, z2], pista: zp, informadas: e.cotas?.postes !== undefined || e.cotas?.pista !== undefined },
  };
}
