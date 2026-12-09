import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Two projects (ADR-017, test-matrix.md CI stages): `unit` runs in Node (S1), `ui` runs in jsdom (S2).
export default defineConfig({
  plugins: [react()],
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          environment: 'node',
          include: ['tests/**/*.test.{ts,mjs}'],
          exclude: ['tests/ui/**', 'tests/find-it/**'],
        },
      },
      {
        extends: true,
        test: {
          name: 'ui',
          environment: 'jsdom',
          include: ['tests/ui/**/*.test.{ts,tsx}', 'tests/find-it/**/*.test.{ts,tsx}'],
        },
      },
    ],
  },
});
