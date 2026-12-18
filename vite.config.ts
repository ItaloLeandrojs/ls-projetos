import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: '/ls-projetos/',
  test: {
    globals: true,
    include: ['tests/**/*.test.ts'],
  },
});
