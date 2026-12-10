// PDF 1.4 mínimo, só texto (Helvetica WinAnsi), para testar a leitura sem arquivo real.
import { lerComPdfjs, lerConteudoComPdfjs, lerItensComPdfjs, type LerConteudoPdf, type LerItensPdf, type LerPdf } from '../../src/nucleo/pdf-texto';

const escapar = (s: string): string => s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

// WinAnsi: Latin-1 coincide com os códigos de 0 a 255 para as letras acentuadas usadas aqui.
const latin1 = (s: string): Uint8Array => Uint8Array.from(s, (c) => c.charCodeAt(0) & 0xff);

// Texto solto (linha após linha) ou posicionado (x, y em pontos, y de baixo para cima, página de 595 x 842).
export interface TextoNaPagina { t: string; x: number; y: number }

export function pdfDeTexto(paginas: (string | TextoNaPagina)[][]): Uint8Array {
  const partes: Uint8Array[] = [];
  let tamanho = 0;
  const offsets: number[] = [];
  const empurrar = (s: string): void => {
    const b = latin1(s);
    partes.push(b);
    tamanho += b.length;
  };
  const objeto = (n: number, corpo: string): void => {
    offsets[n] = tamanho;
    empurrar(`${n} 0 obj\n${corpo}\nendobj\n`);
  };
  const np = paginas.length;
  // objetos: 1 catálogo, 2 árvore de páginas, 3 fonte, depois (página, conteúdo) por página
  empurrar('%PDF-1.4\n');
  objeto(1, '<< /Type /Catalog /Pages 2 0 R >>');
  const filhos = paginas.map((_, i) => `${4 + i * 2} 0 R`).join(' ');
  objeto(2, `<< /Type /Pages /Kids [${filhos}] /Count ${np} >>`);
  objeto(3, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  paginas.forEach((linhas, i) => {
    const pn = 4 + i * 2;
    // uma linha por Td, 16 pt para baixo a cada uma
    const fluxo = [
      'BT',
      '/F1 12 Tf',
      '56 780 Td',
      ...linhas.map((l, k) =>
        typeof l === 'string' ? `${k === 0 ? '' : '0 -16 Td '}(${escapar(l)}) Tj` : `ET BT 1 0 0 1 ${l.x} ${l.y} Tm (${escapar(l.t)}) Tj`,
      ),
      'ET',
    ].join('\n');
    objeto(pn, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${pn + 1} 0 R >>`);
    objeto(pn + 1, `<< /Length ${fluxo.length} >>\nstream\n${fluxo}\nendstream`);
  });
  const total = 4 + np * 2;
  const xref = tamanho;
  let tabela = `xref\n0 ${total}\n0000000000 65535 f \n`;
  for (let n = 1; n < total; n++) tabela += `${String(offsets[n]).padStart(10, '0')} 00000 n \n`;
  empurrar(`${tabela}trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  const saida = new Uint8Array(tamanho);
  let p = 0;
  for (const b of partes) {
    saida.set(b, p);
    p += b.length;
  }
  return saida;
}

// Mesma leitura da tela, mas com a versão "legacy" do pdf.js, que roda no Node (sem worker de navegador).
export const lerPdfNoNode: LerPdf = async (bytes) => lerComPdfjs(await import('pdfjs-dist/legacy/build/pdf.mjs'), bytes);

// Os itens com posição (x, y), para a conferência da planta.
export const lerItensNoNode: LerItensPdf = async (bytes) => lerItensComPdfjs(await import('pdfjs-dist/legacy/build/pdf.mjs'), bytes);

// Texto e imagem da página (T6): a mesma leitura da tela, com o pdf.js legacy.
export const lerConteudoNoNode: LerConteudoPdf = async (bytes) => lerConteudoComPdfjs(await import('pdfjs-dist/legacy/build/pdf.mjs'), bytes);

// PDF de 1 página (595 x 842) com um texto e, se pedido, uma imagem 1x1 cinza (XObject) desenhada como `desenho` manda
// (padrão: 100 x 100 pt, cerca de 2% da página).
export function pdfComImagem(texto: string, comImagem: boolean, desenho = 'q 100 0 0 100 50 50 cm /Im1 Do Q'): Uint8Array {
  const fluxo = `BT /F1 12 Tf 56 780 Td (${escapar(texto)}) Tj ET${comImagem ? `\n${desenho}` : ''}`;
  const objs = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [4 0 R] /Count 1 >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >>${comImagem ? ' /XObject << /Im1 6 0 R >>' : ''} >> /Contents 5 0 R >>`,
    `<< /Length ${fluxo.length} >>\nstream\n${fluxo}\nendstream`,
    '<< /Type /XObject /Subtype /Image /Width 1 /Height 1 /ColorSpace /DeviceGray /BitsPerComponent 8 /Length 1 >>\nstream\n\u0080\nendstream',
  ];
  let s = '%PDF-1.4\n';
  const offs: number[] = [];
  objs.forEach((o, i) => { offs.push(s.length); s += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xref = s.length;
  s += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${offs.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}`;
  s += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return latin1(s);
}
