import { fileURLToPath } from 'url';
import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `root` is resolved relative to this config file's own location, not the
// CWD the CLI was invoked from - resolve it explicitly so `npm run build`/
// `npm run dev` work the same whether run from repo root or elsewhere.
const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: rootDir,
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/generate-docx': 'http://localhost:3000',
      '/generate-docx-waktu': 'http://localhost:3000',
    },
  },
  build: {
    outDir: path.resolve(rootDir, 'dist'),
    emptyOutDir: true,
  },
});
