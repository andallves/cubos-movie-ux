import { defineConfig } from 'vitest/config';

// Configuração dos testes separada do vite.config.ts (o Vite 6 e o Vitest 2 têm tipos diferentes)
export default defineConfig({
  esbuild: { jsx: 'automatic' },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
});
