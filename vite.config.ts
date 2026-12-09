import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Served from the repository's GitHub Pages path (ADR-018).
export default defineConfig({
  base: '/RitM/',
  plugins: [react()],
});
