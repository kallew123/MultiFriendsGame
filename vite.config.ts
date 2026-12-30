import preact from '@preact/preset-vite';
import { VitePWA } from 'vite-plugin-pwa';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Caminhos relativos: o GitHub Pages publica o app em uma subpasta.
  base: './',
  plugins: [
    preact(),
    VitePWA({
      // 'prompt' sem aviso: a versão nova só entra quando o app é reaberto.
      // Recarregar sozinho apagaria os jogadores no meio da partida.
      registerType: 'prompt',
      injectRegister: 'script-defer',
      manifest: false,
      workbox: {
        globPatterns: ['**/*.{html,js,css,webp,mp3}'],
        clientsClaim: true,
      },
    }),
  ],
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.{ts,tsx}'],
  },
});
