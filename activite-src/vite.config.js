import { defineConfig } from 'vite';
// base './' : les fichiers sont chargés en relatif, pour passer par le proxy Discord.
export default defineConfig({ base: './', build: { outDir: 'dist', assetsInlineLimit: 0 } });
