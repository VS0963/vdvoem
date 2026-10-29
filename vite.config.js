import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

function handleModuleDirectivesPlugin() {
  return {
    name: 'handle-module-directives-plugin',
    transform(code, id) {
      if (id.includes('@vkontakte/icons')) {
        code = code.replace(/"use-client";?/g, '');
      }
      return { code };
    },
  };
}

// Плагин: после сборки копирует build/index.html → build/404.html
function copyIndexTo404() {
  return {
    name: 'copy-index-to-404',
    closeBundle() {
      const indexPath = path.resolve(__dirname, 'build/index.html');
      const notFoundPath = path.resolve(__dirname, 'build/404.html');
      if (fs.existsSync(indexPath)) {
        fs.copyFileSync(indexPath, notFoundPath);
        console.log('✅ Copied index.html → 404.html');
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [
    react(),
    handleModuleDirectivesPlugin(),
    copyIndexTo404(),
  ],
  optimizeDeps: {
    force: true,
  },
  build: {
    outDir: 'build',
    emptyOutDir: true,
  },
});