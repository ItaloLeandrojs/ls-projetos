// @vitest-environment happy-dom
// LS Projetos mora em /ls-projetos/; o link antigo /kit-ambiental/ leva sozinho para o novo.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const raiz = process.cwd();
const ler = (...p: string[]) => readFileSync(join(raiz, ...p), 'utf8');
const NOVO = 'https://italoleandrojs.github.io/ls-projetos/';

function arquivos(pasta: string): string[] {
  return readdirSync(pasta).flatMap((n) => {
    const p = join(pasta, n);
    return statSync(p).isDirectory() ? arquivos(p) : [p];
  });
}

describe('endereço do LS Projetos', () => {
  it('o site é montado para /ls-projetos/', () => {
    expect(ler('vite.config.ts')).toContain("base: '/ls-projetos/'");
  });

  it('nenhum arquivo do site tem o endereço antigo escrito', () => {
    const comAntigo = arquivos(join(raiz, 'src')).filter((p) => /\/kit-ambiental\//.test(readFileSync(p, 'utf8')));
    expect(comAntigo).toEqual([]);
  });

  it('o LEIAME aponta o endereço novo', () => {
    expect(ler('LEIAME.md')).toContain(NOVO);
  });
});

describe('página do link antigo', () => {
  const html = ler('redirecionar-kit-ambiental', 'index.html');

  it('não aparece no Google, leva ao novo na hora e explica se não pular', () => {
    expect(html).toContain('<meta name="robots" content="noindex">');
    expect(html).toContain(`<meta http-equiv="refresh" content="0; url=${NOVO}">`);
    expect(html).toContain('O Kit Ambiental agora é LS Projetos.');
    expect(html).toContain(`href="${NOVO}"`);
  });

  it('o script leva junto o que vem depois do # e do ?', () => {
    const script = /<script>([\s\S]*?)<\/script>/.exec(html)![1];
    let destino = '';
    const local = { search: '?a=1', hash: '#x', replace: (u: string) => { destino = u; } };
    new Function('location', script)(local);
    expect(destino).toBe(`${NOVO}?a=1#x`);
  });
});

describe('prévia do link', () => {
  const html = ler('index.html');
  const meta = (p: string) => new RegExp(`<meta property="${p}" content="([^"]+)">`).exec(html)?.[1];

  it('a imagem tem endereço completo, existe e tem o tamanho anunciado', () => {
    const url = meta('og:image')!;
    expect(url.startsWith(NOVO)).toBe(true);
    const png = readFileSync(join(raiz, 'public', url.slice(NOVO.length)));
    expect(String(png.readUInt32BE(16))).toBe(meta('og:image:width'));
    expect(String(png.readUInt32BE(20))).toBe(meta('og:image:height'));
    expect(png.length).toBeLessThan(300_000); // acima disso o WhatsApp pode não mostrar
  });
});
