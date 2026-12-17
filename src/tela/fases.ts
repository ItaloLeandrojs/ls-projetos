// As quatro fases do site (redesign, parte 1): lógica pura que só lê os retratos. Sem DOM e sem cálculo que vá para saída.
import type { Aviso } from '../nucleo/tipos.ts';
import { contaNaRede, type Retrato } from './estado.ts';
import type { RetratoKit } from './estado-kit.ts';
import { OBRIGATORIOS } from './entrega.ts';

export type Fase = 'obra' | 'caso' | 'documentos' | 'kit';

export const FASES: { id: Fase; nome: string; sub: string; tecla: '1' | '2' | '3' | '4' }[] = [
  { id: 'obra', nome: 'Obra', sub: 'projeto, rede e árvores', tecla: '1' },
  { id: 'caso', nome: 'Caso', sub: 'áreas, avisos, UC e dados', tecla: '2' },
  { id: 'documentos', nome: 'Documentos', sub: 'baixar, figuras e planta', tecla: '3' },
  { id: 'kit', nome: 'Kit', sub: 'montar e conferir', tecla: '4' },
];

const PASSOS_DA_FASE: Record<string, Fase> = {
  '2': 'obra', '3': 'obra', '4': 'obra',
  '5': 'caso', '5a': 'caso', '5b': 'caso',
  '6': 'documentos', '6a': 'documentos', '6b': 'documentos',
  '7': 'kit', '8': 'kit',
};

/** A fase de um passo; o passo 1 (bases) não é de fase nenhuma e vai para a área Bases. */
export const faseDoPasso = (id: string): Fase | null => PASSOS_DA_FASE[id] ?? null;

export interface SituacaoPasso { id: string; travado: boolean; feito: boolean; legenda: string }

/** null se algum passo da fase está livre; senão o motivo (legenda do primeiro passo da fase). O kit nunca trava. */
export function faseTravada(fase: Fase, passos: SituacaoPasso[]): string | null {
  if (fase === 'kit') return null;
  const daFase = passos.filter((p) => faseDoPasso(p.id) === fase);
  if (daFase.length === 0 || daFase.some((p) => !p.travado)) return null;
  return daFase[0]!.legenda;
}

export interface Contagem { texto: string; pequeno?: string; progresso: number }

const vermelhos = (...listas: Aviso[][]): number => listas.reduce((s, l) => s + l.filter((a) => a.nivel === 'vermelho').length, 0);

export function contagemDaFase(fase: Fase, r: Retrato, k: RetratoKit): Contagem {
  switch (fase) {
    case 'obra': {
      const novos = r.rede ? r.rede.vaos.filter((v) => v.situacao === 'novo').length : 0;
      const comTipo = r.rede ? r.rede.vaos.filter(contaNaRede).length : 0;
      return { texto: String(comTipo), pequeno: `/${novos} vãos`, progresso: novos === 0 ? 0 : comTipo / novos };
    }
    case 'caso': {
      if (r.bloqueio) return { texto: 'resolva o vermelho da rede', progresso: 0 };
      if (!r.caso) return { texto: 'depois da rede', progresso: 0 };
      const n = vermelhos(r.caso.avisos, r.avisosEmArea, r.avisosFaixa, k.avisosDados);
      return n === 0 ? { texto: 'pronto', progresso: 1 } : { texto: String(n), pequeno: ' a resolver', progresso: 0 };
    }
    case 'documentos': {
      if (!r.caso) return { texto: 'falta o caso', progresso: 0 };
      const n = vermelhos(r.caso.avisos, r.avisosArvores, r.avisosEmArea, r.avisosFaixa, k.avisosDados);
      if (n === 0 && r.appsPendentes > 0) return { texto: 'responda as APPs', progresso: 0 };
      if (n === 0 && r.arvoresSemPonto > 0) return { texto: 'árvore sem ponto', progresso: 0 };
      if (n === 0) return { texto: 'pronto para baixar', progresso: 1 };
      return { texto: n === 1 ? '1 vermelho trava' : `${n} vermelhos travam`, progresso: 0 };
    }
    case 'kit': {
      // conferência só com item KIT (papel ou regional faltando) é recusa antes de conferir: conta como sem conferência
      const conferida = k.conferencia && !k.conferencia.some((i) => i.codigo === 'KIT') ? k.conferencia : null;
      if (!conferida) {
        if (k.soltos.length === 0) return { texto: 'não conferido', progresso: 0 };
        // sem conferência ainda: quantos dos 9 documentos obrigatórios já chegaram (dois CAD em PDF contam um)
        const chegaram = OBRIGATORIOS.filter((p) => k.soltos.some((s) => s.papel === p)).length;
        return { texto: String(chegaram), pequeno: `/${OBRIGATORIOS.length} recebidos`, progresso: chegaram / OBRIGATORIOS.length };
      }
      const total = conferida.length;
      const verdes = conferida.filter((i) => i.nivel === 'verde').length;
      return { texto: String(verdes), pequeno: `/${total} conferidos`, progresso: total === 0 ? 0 : verdes / total };
    }
  }
}

/** A fase guardada se existe e não está travada; senão a primeira livre; 'obra' se nada. */
export function faseInicial(guardada: string | null, passos: SituacaoPasso[]): Fase {
  const livre = (f: Fase) => faseTravada(f, passos) === null;
  const g = FASES.find((f) => f.id === guardada);
  if (g && livre(g.id)) return g.id;
  return FASES.find((f) => livre(f.id))?.id ?? 'obra';
}
