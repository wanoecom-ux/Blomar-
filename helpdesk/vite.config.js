import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  root: 'web',
  plugins: [react()],
  build: { outDir: '../dist', emptyOutDir: true },
  server: { proxy: Object.fromEntries(['/api', '/chat', '/oauth', '/widget.js'].map(p => [p, 'http://localhost:3000'])) },
});
