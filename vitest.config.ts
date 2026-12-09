import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { featureDefines } from './src/app/features.ts';

// Projects (ADR-017, test-matrix.md CI stages): `unit` runs in Node (S1), `ui` runs in jsdom (S2), `build` builds the
// production bundle and checks it (S4: T-177, T-178, T-201).
export default defineConfig({
  plugins: [react()],
  define: featureDefines(),
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          environment: 'node',
          include: ['tests/**/*.test.{ts,mjs}'],
          exclude: ['tests/ui/**', 'tests/find-it/**', 'tests/build/**'],
        },
      },
      {
        extends: true,
        test: {
          name: 'ui',
          environment: 'jsdom',
          include: ['tests/ui/**/*.test.{ts,tsx}', 'tests/find-it/**/*.test.{ts,tsx}'],
          setupFiles: ['tests/ui/setup.ts'],
        },
      },
      {
        extends: true,
        test: {
          name: 'build',
          environment: 'node',
          include: ['tests/build/**/*.test.ts'],
          testTimeout: 120_000,
          hookTimeout: 120_000,
        },
      },
    ],
  },
});
