import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// What nginx does with the live site (infra/nginx): the game, started with `bun run start` in its repository, and WouID.
const game = 'http://127.0.0.1:4100', strip = (path) => path.replace('/play', '');
const proxy = {
  '^/play/(ws|api/.*|(art|assets|audio|avatars|commanders|fonts|icons|leagues|models|ui)/.*)?(\\?.*)?$': { target: game, ws: true, rewrite: strip },
  '/id': { target: 'https://id.worldofunreal.com', changeOrigin: true, rewrite: (path) => path.replace('/id', '') },
};

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
    server: { proxy },
  },
  devToolbar: { enabled: false },
  output: 'static'
});
