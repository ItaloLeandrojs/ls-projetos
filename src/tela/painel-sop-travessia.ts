// Bloco "Travessia" do grupo "Desenhos e memorial" da SOP (T8 da fase 3): o que o projetista digita (cabo, altura do poste,
// amarração, cotas do terreno), o corte da travessia que sai disso e o resultado em texto. O cálculo é do núcleo
// (sop-travessia.ts, catenaria.ts); aqui só o estado digitado, por rodovia, e os campos. O modelo do detalhamento e o botão
// ficam em painel-sop-desenhos.ts.
import { vaoForaDaTabela } from '../nucleo/catenaria.ts';
import { caboDaOcupacao } from '../nucleo/sop-kml.ts';
import { numBr, type OcupacaoSop, type PosteSop } from '../nucleo/sop.ts';
import { corteDaTravessia, type CorteTravessia, type EntradaTravessia } from '../nucleo/sop-travessia.ts';
import type { Rede } from '../nucleo/tipos.ts';
import { caboTravessia } from '../regras/cabos-travessia.ts';
import { TEMP_PROJETO_CABO } from '../regras/sop.ts';
import { desenharCorte } from './desenho-corte.ts';
import { blocoAviso, h } from './painel.ts';

/** O que o projetista digitou para uma rodovia, como texto (vazio = não digitado). */
interface Digitado {
  peso: string; ruptura: string; flecha: string;
  alturaPoste: Record<string, string>; amarracao: Record<string, string>;
  peP1: string; peP2: string; pista: string;
}
const vazio = (): Digitado => ({ peso: '', ruptura: '', flecha: '', alturaPoste: {}, amarracao: {}, peP1: '', peP2: '', pista: '' });

const lerNumero = (t: string | undefined): number | undefined => {
  const s = (t ?? '').trim().replace(',', '.');
  if (s === '') return undefined;
  const n = Number(s);
  return Number.isFinite(n) ? n : undefined;
};
const positivo = (t: string | undefined): number | undefined => { const n = lerNumero(t); return n !== undefined && n > 0 ? n : undefined; };

export interface EntradaCorte {
  o: OcupacaoSop; rede: Rede | null; postes: PosteSop[]; plataforma: number | null; pavimentada: boolean | null;
  rotulos: EntradaTravessia['rotulos'];
}

export interface Travessia {
  /** O corte da travessia com o que está digitado; null fora da travessia ou sem postes dos dois lados ou sem a pista. */
  corte(e: EntradaCorte): CorteTravessia | null;
  /** Os campos e o resultado (cabo, postes, cotas, resultado, avisos). */
  campos(e: EntradaCorte, c: CorteTravessia | null): HTMLElement[];
  limpar(): void;
}

export function criarTravessia(atualizar: () => void): Travessia {
  const porRodovia: Record<string, Digitado> = {};
  const dig = (rod: string): Digitado => (porRodovia[rod] ??= vazio());

  const codigoDoCabo = (e: EntradaCorte): string => (e.rede ? caboDaOcupacao(e.rede, e.o) : '');

  function corte(e: EntradaCorte): CorteTravessia | null {
    if (e.o.tipo !== 'travessia') return null;
    const d = dig(e.o.rodovia);
    const cabo = caboTravessia(codigoDoCabo(e));
    const flecha = positivo(d.flecha);
    const manual = cabo ? { flecha } : { flecha, peso: positivo(d.peso), ruptura: positivo(d.ruptura) };
    const amarracao: Record<string, number> = {}, alturaPoste: Record<string, number> = {};
    for (const [nome, t] of Object.entries(d.amarracao)) { const n = positivo(t); if (n !== undefined) amarracao[nome] = n; }
    for (const [nome, t] of Object.entries(d.alturaPoste)) { const n = positivo(t); if (n !== undefined) alturaPoste[nome] = n; }
    const pe1 = lerNumero(d.peP1), pe2 = lerNumero(d.peP2), pista = lerNumero(d.pista);
    const cotas: NonNullable<EntradaTravessia['cotas']> = {};
    if (pe1 !== undefined || pe2 !== undefined) cotas.postes = [pe1 ?? 0, pe2 ?? 0];
    if (pista !== undefined) cotas.pista = pista;
    return corteDaTravessia({
      o: e.o, postes: e.postes, plataforma: e.plataforma, pavimentada: e.pavimentada, cabo, manual, amarracao, alturaPoste,
      cotas: cotas.postes || cotas.pista !== undefined ? cotas : undefined, rotulos: e.rotulos, rede: e.rede ?? undefined,
    });
  }

  const campo = (rotulo: string, valor: string, foco: string, aoMudar: (t: string) => void, ajuda?: string): HTMLElement =>
    h('div', { class: 'campo' },
      h('label', {}, rotulo),
      h('input', { type: 'text', inputmode: 'decimal', value: valor, 'aria-label': rotulo, 'data-foco': foco,
        onchange: (ev) => { aoMudar((ev.target as HTMLInputElement).value); atualizar(); } }),
      ajuda ? h('p', { class: 'ajuda' }, ajuda) : null);

  function campos(e: EntradaCorte, c: CorteTravessia | null): HTMLElement[] {
    const rod = e.o.rodovia;
    const d = dig(rod);
    const codigo = codigoDoCabo(e);
    const cabo = caboTravessia(codigo);
    const f = (s: string): string => `sop:travessia:${rod}:${s}`;
    const saida: HTMLElement[] = []; // o que vem antes do desenho
    const grade: HTMLElement[] = []; // os campos, em 3 colunas logo abaixo do desenho

    // cabo
    if (cabo) {
      saida.push(h('p', { class: 'ajuda' }, `Cabo ${cabo.codigo} (lido do DXF): ${cabo.material}, ${cabo.formacao}, ${numBr(cabo.pesoKgM)} kg/m.`));
    } else {
      saida.push(h('p', { class: 'amarelo-txt', role: 'status' },
        codigo ? `O site não conhece o cabo ${codigo}: digite peso, ruptura e flecha.` : 'O site não achou o cabo no DXF: digite peso, ruptura e flecha.'));
      grade.push(campo('Peso (kg/m)', d.peso, f('peso'), (t) => { d.peso = t; }));
      grade.push(campo('Ruptura (kgf)', d.ruptura, f('ruptura'), (t) => { d.ruptura = t; }));
    }
    // com a flecha digitada o aviso do vão fora da tabela some; por isso a pergunta é feita ao vão, não aos avisos
    const foraDaTabela = !!c && vaoForaDaTabela(cabo, c.L);
    if (!cabo || foraDaTabela || d.flecha.trim() !== '') {
      grade.push(campo('Flecha (m)', d.flecha, f('flecha'), (t) => { d.flecha = t; },
        !cabo ? 'Sem o cabo do catálogo não há flecha da tabela: informe a flecha calculada pelo projetista.'
          : foraDaTabela ? 'A flecha da tabela não vale para este vão: informe a flecha calculada pelo projetista.'
            : `Em branco vale a flecha da tabela da norma a ${TEMP_PROJETO_CABO} °C; digite outra para trocá-la.`));
    }

    if (!c) {
      saida.push(h('p', { class: 'amarelo-txt', role: 'status' }, 'Para o corte da travessia faltam os postes dos dois lados da rodovia ou a largura da pista.'));
      return grade.length ? [...saida, h('div', { class: 'travessia-grade' }, ...grade)] : saida;
    }

    // postes
    for (const [i, p] of [c.p1, c.p2].entries()) {
      const n = p.nome;
      grade.push(campo(`Altura do poste ${n} (m)`, d.alturaPoste[n]?.trim() ? d.alturaPoste[n] : numBr(c.poste[i]), f(`altura:${n}`), (t) => { d.alturaPoste[n] = t; }));
      grade.push(campo(`Amarração do cabo no poste ${n} (m)`, d.amarracao[n]?.trim() ? d.amarracao[n] : numBr(c.sup[i]), f(`amarracao:${n}`), (t) => { d.amarracao[n] = t; },
        positivo(d.amarracao[n]) !== undefined ? undefined : 'proposta do site, confira'));
    }

    // cotas do terreno (opcional)
    grade.push(h('p', { class: 'ajuda' }, 'Cotas do terreno (opcional). Sem cotas, tudo plano em 0,00.'));
    grade.push(campo(`Cota do pé do ${c.p1.nome} (m)`, d.peP1, f('pe1'), (t) => { d.peP1 = t; }));
    grade.push(campo(`Cota do pé do ${c.p2.nome} (m)`, d.peP2, f('pe2'), (t) => { d.peP2 = t; }));
    grade.push(campo('Cota da pista (m)', d.pista, f('pista'), (t) => { d.pista = t; }));

    // o desenho em cima, os campos em 3 colunas e os resultados em números grandes (D4-4)
    saida.push(h('div', { class: 'desenho-corte-caixa' }, desenharCorte(c)));
    saida.push(h('div', { class: 'travessia-grade' }, ...grade));
    const ang = e.o.angulo !== null ? `ângulo ${Math.round(e.o.angulo)} graus` : 'ângulo não medido';
    if (c.cat.flecha > 0) {
      const abaixo = Math.round(c.hPista * 100) / 100 < c.exigido;
      const res = (k: string, num: string, un: string, rot: string, cls = ''): HTMLElement =>
        h('div', { class: `res${cls ? ` ${cls}` : ''}`, 'data-res': k },
          h('span', { class: 'num' }, num), h('span', { class: 'un' }, un), h('span', { class: 'rot' }, rot));
      saida.push(h('div', { 'data-travessia-resultado': '', role: 'status' },
        h('div', { class: 'resultados' },
          res('h', numBr(c.hPista), 'm', `H sobre a pista (mínimo ${numBr(c.exigido)} m)${abaixo ? ' Pare' : ''}`, abaixo ? 'vermelho' : ''),
          res('flecha', numBr(c.cat.flecha), 'm', `Flecha (${c.cat.fonte})`),
          res('tracao', String(c.cat.tracaoKgf), 'kgf', 'tração')),
        h('p', { class: 'ajuda' }, `menor altura no terreno ${numBr(c.hTerreno)} m, ${ang}.`)));
    }
    for (const a of c.avisos) saida.push(blocoAviso(a));
    return saida;
  }

  function limpar(): void {
    for (const k of Object.keys(porRodovia)) delete porRodovia[k];
  }

  return { corte, campos, limpar };
}
