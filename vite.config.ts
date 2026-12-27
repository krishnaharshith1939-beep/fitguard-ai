import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  // GitHub Pages serves this repository under /fitguard-ai/; keep local dev at /.
  base: command === 'serve' ? '/' : '/fitguard-ai/',
  plugins: [react()],
}));
