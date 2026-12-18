import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { defineConfig } from 'vitest/config';

// impressão digital da base do mapa (public/base inteira): a base guardada no navegador é presa a ela, então
// qualquer mudança nos arquivos da base faz o site baixar a nova, mesmo com a mesma data no índice
function versaoDaBase(): string {
  const raiz = join(import.meta.dirname, 'public', 'base');
  const h = createHash('sha1');
  const andar = (pasta: string): void => {
    for (const e of readdirSync(pasta, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
      const c = join(pasta, e.name);
      if (e.isDirectory()) andar(c);
      else h.update(relative(raiz, c).replaceAll('\\', '/')).update('\0').update(readFileSync(c)).update('\0');
    }
  };
  andar(raiz);
  return h.digest('hex').slice(0, 12);
}

export default defineConfig({
  base: '/ls-projetos/',
  define: { __VERSAO_BASE__: JSON.stringify(versaoDaBase()) },
  test: {
    globals: true,
    include: ['tests/**/*.test.ts'],
  },
});
