// Tabelas de flecha da norma Enel CNS-OMBR-MAT-19-0285-EDBR Rev.05 (31/03/2022) e catálogo dos cabos da travessia.
// Só números de norma e de catálogo: nenhum dado de obra. O que não foi achado numa fonte fica sem valor (undefined), nunca chutado.

/** Tabela de flecha de UM cabo: cm[i][j] = flecha em CENTÍMETROS na temperatura temps[i] (°C) e no vão vaos[j] (m). */
export interface TabelaFlecha {
  readonly temps: readonly number[];
  readonly vaos: readonly number[];
  readonly cm: readonly (readonly number[])[];
}

// Tabela A.1 (norma 0285 Rev.05, p. 71): BT multiplexado 3x35+54,6, 3x50+54,6, 3x95+54,6 e 3x150+80 mm². A norma dá UMA tabela para os quatro.
export const FLECHA_A1: TabelaFlecha = {
  temps: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50],
  vaos: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60],
  cm: [
    [1, 4, 10, 17, 27, 39, 53, 69, 87, 108, 131, 155],
    [1, 5, 11, 19, 30, 42, 56, 73, 91, 112, 135, 160],
    [2, 6, 13, 22, 32, 45, 60, 76, 95, 116, 139, 164],
    [2, 7, 15, 24, 35, 48, 63, 80, 99, 120, 143, 168],
    [3, 9, 17, 26, 38, 51, 66, 83, 102, 123, 147, 172],
    [4, 10, 18, 28, 40, 54, 69, 87, 106, 127, 151, 176],
    [5, 12, 20, 31, 43, 57, 72, 90, 109, 131, 154, 180],
    [6, 13, 22, 33, 45, 59, 75, 93, 113, 134, 158, 184],
    [6, 14, 24, 35, 48, 62, 78, 96, 116, 138, 162, 188],
    [7, 16, 26, 37, 50, 65, 81, 99, 120, 141, 165, 191],
    [8, 17, 27, 39, 52, 67, 84, 102, 123, 145, 169, 195],
  ],
};

// Tabela A.2 (p. 72): condutores de rede aérea nua, flechas em cm. A norma não nomeia o cabo da A.2 (o título é só "Condutores de Rede Aérea Nua"):
// ela é usada para todo condutor nu do catálogo (suposição, conferida na prova contra a planilha de tração).
// Copiados só os vãos de 10 a 160 m (p. 72); os vãos de 180 a 540 m das p. 73 ficam de fora.
export const FLECHA_A2: TabelaFlecha = {
  temps: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50],
  vaos: [10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 100, 120, 140, 160],
  cm: [
    [1.07, 2.42, 4.30, 6.71, 9.67, 13.16, 17.19, 21.75, 26.86, 32.50, 38.67, 45.39, 52.64, 60.43, 68.76, 107.43, 154.70, 210.56, 275.02],
    [1.32, 2.95, 5.21, 8.09, 11.56, 15.61, 20.22, 25.38, 31.08, 37.31, 44.07, 51.34, 59.13, 67.44, 76.26, 116.66, 165.30, 222.23, 287.53],
    [1.69, 3.75, 6.54, 10.00, 14.08, 18.75, 23.98, 29.73, 36.01, 42.79, 50.07, 57.84, 66.11, 74.87, 84.11, 126.02, 175.87, 233.78, 299.86],
    [2.33, 5.00, 8.46, 12.59, 17.32, 22.60, 28.40, 34.70, 41.48, 48.75, 56.49, 64.70, 73.38, 82.54, 92.16, 135.40, 186.34, 245.16, 311.99],
    [3.48, 6.92, 11.08, 15.85, 21.16, 26.97, 33.28, 40.05, 47.29, 54.98, 63.13, 71.72, 80.78, 90.28, 100.24, 144.70, 196.67, 256.35, 323.91],
    [5.28, 9.42, 14.19, 19.50, 25.31, 31.60, 38.35, 45.55, 53.19, 61.27, 69.79, 78.75, 88.14, 97.98, 108.26, 153.86, 206.82, 267.34, 335.61],
    [7.28, 12.05, 17.38, 23.20, 29.49, 36.23, 43.41, 51.01, 59.04, 67.49, 76.37, 85.66, 95.39, 105.54, 116.12, 162.84, 216.76, 278.11, 347.09],
    [9.11, 14.53, 20.42, 26.76, 33.53, 40.72, 48.31, 56.32, 64.73, 73.55, 82.77, 92.40, 102.45, 112.92, 123.80, 171.62, 226.49, 288.66, 358.36],
    [10.74, 16.79, 23.25, 30.11, 37.36, 44.99, 53.02, 61.42, 70.21, 79.40, 88.97, 98.94, 109.31, 120.09, 131.27, 180.18, 236.00, 299.00, 369.41],
    [12.21, 18.86, 25.87, 33.24, 40.97, 49.06, 57.50, 66.31, 75.48, 85.03, 94.95, 105.26, 115.95, 127.04, 138.52, 188.53, 245.29, 309.12, 380.25],
    [13.53, 20.77, 28.32, 36.19, 44.38, 52.91, 61.77, 70.98, 80.54, 90.45, 100.72, 111.36, 122.38, 133.77, 145.55, 196.65, 254.37, 319.03, 390.89],
  ],
};

// Tabela A.4 (p. 74): rede spacer 15 kV, cabo mensageiro. A norma dá em METROS (0,0181 m); aqui já em CENTÍMETROS (1,81 cm), como A.1 e A.2.
export const FLECHA_A4: TabelaFlecha = {
  temps: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50],
  vaos: [5, 10, 15, 20, 25, 30, 35, 40],
  cm: [
    [1.81, 6.2, 12.15, 19.22, 27.22, 36.03, 45.57, 55.8],
    [2.06, 6.78, 12.98, 20.27, 28.47, 37.46, 47.17, 57.55],
    [2.37, 7.39, 13.84, 21.35, 29.74, 38.9, 48.78, 59.32],
    [2.72, 8.05, 14.73, 22.45, 31.02, 40.36, 50.4, 61.1],
    [3.12, 8.73, 15.64, 23.56, 32.32, 41.83, 52.03, 62.88],
    [3.55, 9.43, 16.57, 24.68, 33.62, 43.31, 53.67, 64.67],
    [4, 10.14, 17.5, 25.81, 34.93, 44.78, 55.3, 66.46],
    [4.44, 10.84, 18.42, 26.93, 36.23, 46.25, 56.93, 68.24],
    [4.88, 11.55, 19.35, 28.05, 37.53, 47.72, 58.56, 70.02],
    [5.3, 12.24, 20.26, 29.16, 38.83, 49.18, 60.18, 71.79],
    [5.71, 12.92, 21.16, 30.26, 40.11, 50.63, 61.79, 73.55],
  ],
};

export interface CaboTravessia {
  codigo: string;
  tensao: 'BT' | 'MT';
  material: string;
  formacao: string;
  secao: string;
  /** diâmetro externo total no multiplexado (Tabela 9 da norma) e o do condutor nos cabos nus (planilha) */
  diametroMm: number;
  pesoKgM: number;
  /** kgf; vazio quando nenhuma fonte à mão traz o número (a tela pede) */
  rupturaKgf?: number;
  /** módulo de elasticidade, kgf/mm² (planilha de tração) */
  E?: number;
  /** seção, mm² (planilha de tração) */
  S?: number;
  /** coeficiente de dilatação, 1/°C (planilha de tração) */
  alfa?: number;
  tabela: 'A1' | 'A2' | 'A4';
  fonte: string;
}

const NORMA = 'Norma 0285 Rev.05';
const PLANILHA = 'Planilha Cálculo de tração de Condutores, aba BANCO DE DADOS (E kgf/mm², S mm², alfa 1/°C, peso kgf/m, diâmetro m, ruptura kgf)';
// Multiplexados: diâmetro e peso da Tabela 9 da norma 0285 Rev.05 (p. 40: diâmetro total em mm, massa total em kg/km).
// O código de material Enel dos de 3x50, 3x95 e 3x150 não está na norma 0285 e o GSCC-009 não foi achado no PC: o código é a formação
// até o Italo informar o de material. A ruptura do neutro também fica vazia nesses três.
export const CABOS_TRAVESSIA: readonly CaboTravessia[] = [
  {
    codigo: 'AM035T', tensao: 'BT', material: 'Alumínio multiplexado isolado', formacao: '3x35+1x54,6', secao: '3x35+54,6 mm²',
    diametroMm: 37, pesoKgM: 0.7, rupturaKgf: 1693, tabela: 'A1',
    fonte: `${NORMA} Tabela 9 (p. 40) para diâmetro e peso; ruptura do neutro 1.693 kgf: GSCC-009 Rev.02 p. 27 (valor já medido)`,
  },
  {
    codigo: '3x50+1x54,6', tensao: 'BT', material: 'Alumínio multiplexado isolado', formacao: '3x50+1x54,6', secao: '3x50+54,6 mm²',
    diametroMm: 37, pesoKgM: 0.765, tabela: 'A1',
    fonte: `${NORMA} Tabela 9 (p. 40): diâmetro 37 mm, massa 765 kg/km; ruptura e código de material não achados`,
  },
  {
    codigo: '3x95+1x54,6', tensao: 'BT', material: 'Alumínio multiplexado isolado', formacao: '3x95+1x54,6', secao: '3x95+54,6 mm²',
    diametroMm: 43, pesoKgM: 1.27, tabela: 'A1',
    fonte: `${NORMA} Tabela 9 (p. 40): diâmetro 43 mm, massa 1.270 kg/km; ruptura e código de material não achados`,
  },
  {
    codigo: '3x150+1x80', tensao: 'BT', material: 'Alumínio multiplexado isolado', formacao: '3x150+1x80', secao: '3x150+80 mm²',
    diametroMm: 51, pesoKgM: 1.878, tabela: 'A1',
    fonte: `${NORMA} Tabela 9 (p. 40): diâmetro 51 mm, massa 1.878 kg/km; ruptura e código de material não achados`,
  },
  // tensao 'MT' nos cabos da planilha: suposição, a planilha não informa a tensão
  {
    codigo: 'CAA 4', tensao: 'MT', material: 'Alumínio com alma de aço (CAA)', formacao: 'CAA 4 AWG', secao: '24,71 mm²',
    diametroMm: 6.36, pesoKgM: 0.0854, rupturaKgf: 843, E: 8000, S: 24.71, alfa: 0.0000191, tabela: 'A2', fonte: PLANILHA,
  },
  {
    codigo: 'CAA 1/0', tensao: 'MT', material: 'Alumínio com alma de aço (CAA)', formacao: 'CAA 1/0 AWG', secao: '62,47 mm²',
    diametroMm: 10.11, pesoKgM: 0.2163, rupturaKgf: 1904, E: 8061.16, S: 62.47, alfa: 0.0000191, tabela: 'A2', fonte: PLANILHA,
  },
  {
    codigo: 'CAA 266', tensao: 'MT', material: 'Alumínio com alma de aço (CAA)', formacao: 'CAA 266,8 MCM', secao: '208,16 mm²',
    diametroMm: 16.28, pesoKgM: 0.5466, rupturaKgf: 4936, E: 7142.8, S: 208.16, alfa: 0.0000189, tabela: 'A2', fonte: PLANILHA,
  },
  {
    codigo: 'CCN 25', tensao: 'MT', material: 'Cobre nu', formacao: 'CCN 25 mm²', secao: '25 mm²',
    diametroMm: 6.18, pesoKgM: 0.227, rupturaKgf: 830, E: 117000, S: 25, alfa: 0.00001692, tabela: 'A2', fonte: PLANILHA,
  },
  {
    codigo: 'FAZ 3,09', tensao: 'MT', material: 'Aço zincado (FAZ)', formacao: 'FAZ 3,09 mm', secao: '7,5 mm²',
    diametroMm: 3.09, pesoKgM: 0.059, rupturaKgf: 1060, E: 20000, S: 7.5, alfa: 0.0000115, tabela: 'A2', fonte: PLANILHA,
  },
];

const chave = (s: string): string => s.replace(/\s+/g, '').toUpperCase();

/** Acha o cabo pelo código, sem diferenciar maiúsculas nem espaços; null quando não está no catálogo. */
export function caboTravessia(codigo: string): CaboTravessia | null {
  const k = chave(codigo);
  return CABOS_TRAVESSIA.find((c) => chave(c.codigo) === k) ?? null;
}
