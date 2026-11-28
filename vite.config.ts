/* Vite: base './' perché il sito va sia alla radice (Cloudflare Pages) sia in /learning-it/ (GitHub Pages).
   Durante la migrazione il sito vecchio viene copiato in dist/legacy, così la versione pubblicata ha sempre
   tutte le missioni (docs/migrazione-react.md). */
import { cpSync } from 'node:fs';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react(), {
    name: 'copia-legacy',
    apply: 'build',
    closeBundle() {
      for (const p of ['index.html', 'css', 'src']) cpSync(`legacy/${p}`, `dist/legacy/${p}`, { recursive: true });
    },
  }],
  test: { include: ['src/**/*.test.ts', 'src/**/*.test.tsx'] },
});
