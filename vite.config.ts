import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react from '@vitejs/plugin-react';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import { nitro } from 'nitro/vite';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';

function latestCommitDay() {
  try {
    return execSync('git log -1 --format=%cs', {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return '';
  }
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const updatedModule = path.resolve(__dirname, 'src/lib/updated.ts');
const updatedSource = `export const updatedISO = ${JSON.stringify(latestCommitDay())}\n`;
fs.mkdirSync(path.dirname(updatedModule), { recursive: true });
if (!fs.existsSync(updatedModule) || fs.readFileSync(updatedModule, 'utf8') !== updatedSource) {
  fs.writeFileSync(updatedModule, updatedSource);
}

export default defineConfig({
  plugins: [nitro(), tailwindcss(), tanstackStart(), react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@data': path.resolve(__dirname, './data'),
      '@lib': path.resolve(__dirname, './src/lib'),
      '@assets': path.resolve(__dirname, './src/assets'),
    },
  },
});
