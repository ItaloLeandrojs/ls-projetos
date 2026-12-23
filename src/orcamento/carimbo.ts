// Cidade da obra, pelo carimbo da prancha: o texto à direita de "MUNICÍPIO:".
import type { DxfGeo, TextoDxf } from '../nucleo/dxf.ts';

const texto = (t: TextoDxf): string => t.linhas.join(' ').trim();
const semAcento = (c: string): string => c.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();

/** null = sem carimbo, campo vazio ou pranchas com cidades diferentes (a pessoa escolhe na tela). */
export function cidadeDoCarimbo(d: DxfGeo): string | null {
  const achadas = new Map<string, string>();
  for (const r of d.textos) {
    if (!/^MUNICIPIO ?:?$/.test(semAcento(texto(r)))) continue;
    let melhor: { distancia: number; valor: string } | null = null;
    for (const t of d.textos) {
      const dx = t.ponto[0] - r.ponto[0], dy = Math.abs(t.ponto[1] - r.ponto[1]);
      const valor = texto(t);
      // o carimbo tem uns 3,5 m entre linhas; a cidade começa uns 12 m à direita do rótulo
      if (dx < 3 || dx > 45 || dy > 1.6 || !/^[^\d:]{3,}$/.test(valor)) continue;
      const distancia = dx + 3 * dy;
      if (!melhor || distancia < melhor.distancia) melhor = { distancia, valor };
    }
    if (melhor) achadas.set(semAcento(melhor.valor), melhor.valor);
  }
  return achadas.size === 1 ? [...achadas.values()][0] : null;
}
