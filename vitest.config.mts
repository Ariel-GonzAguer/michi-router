import { defineConfig } from 'vitest/config';

// Fuerza NODE_ENV=test: si la máquina tiene NODE_ENV=production global, React
// resuelve su build de producción y Testing Library falla con act().
process.env.NODE_ENV = 'test';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    coverage: {
      provider: 'v8',
      include: ['src/michi-router/**'],
      exclude: ['src/**/__tests__/**', 'src/michi-router/index.ts', 'src/michi-router/types.ts'],
      thresholds: {
        lines: 93,
        functions: 92,
        branches: 84,
        statements: 89,
      },
    },
  },
});
