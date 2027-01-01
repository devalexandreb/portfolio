import { cpSync, existsSync, mkdirSync } from 'node:fs';

// Os assets já vivem em assets/ na raiz do repositório (versão HTML):
// avatar.jpg e vercel-insights.js. Copia para dist/assets para o
// build React servi-los em /assets/*.
if (existsSync('assets')) {
  mkdirSync('dist/assets', { recursive: true });
  cpSync('assets', 'dist/assets', { recursive: true });
}
