// Coordenada da obra digitada ou colada: UTM 24 Sul (E e N) ou latitude e longitude (decimal ou graus, minutos e segundos).
import { lerCoordenadas, MOTIVO } from '../../nucleo/coordenadas.ts';
import type { Pt } from './tipos.ts';
import { paraUtm } from './utm.ts';

export const ERRO_COORDENADA = 'Não entendi a coordenada. Use UTM (492174, 9166581) ou latitude e longitude (-7,53931, -39,06889)';
const ERRO_FORA = 'Esta coordenada fica fora do Ceará. Confira os números';

const DECIMAL = /(?<!\d)-?\d{1,2}[.,]\d{4,}(?!\d)/g; // 4 casas ou mais: milhar (9.166.581) não entra
const GMS = /(\d{1,2})\s*[°º]\s*(\d{1,2})\s*['′’]\s*(\d{1,2}(?:[.,]\d+)?)?/g;

const numero = (s: string) => Number(s.replace(',', '.'));
const ehLat = (v: number) => v >= 2 && v <= 9;
const ehLon = (v: number) => v >= 36 && v <= 42;

export function lerLocalDaObra(texto: string): { ponto: Pt } | { erro: string } {
  const gms = [...texto.matchAll(GMS)].map((m) => Number(m[1]) + Number(m[2]) / 60 + numero(m[3] ?? '0') / 3600);
  // no Ceará a latitude é sempre sul e a longitude oeste: o sinal que faltar não muda nada
  const graus = gms.length ? gms : [...texto.matchAll(DECIMAL)].map((m) => Math.abs(numero(m[0])));
  if (graus.length === 2) {
    const lat = graus.find(ehLat), lon = graus.find(ehLon);
    return lat !== undefined && lon !== undefined ? { ponto: paraUtm(-lon, -lat) } : { erro: ERRO_FORA };
  }
  // E e N em duas linhas também valem
  const { pontos, erros } = lerCoordenadas(texto.trim().replace(/\s*\n\s*/g, ' '));
  if (pontos.length === 1) return { ponto: [pontos[0].e, pontos[0].n] };
  const motivo = erros[0]?.motivo;
  return { erro: motivo && motivo !== MOTIVO.graus && motivo !== MOTIVO.fora ? motivo : ERRO_COORDENADA };
}
