
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/Kodehode_Prosjekter/',
  server: {
    proxy: {
      '/fruityvice': {
        target: 'https://www.fruityvice.com',
        changeOrigin: true,
        rewrite: (path) =>
          path.replace(/^\/fruityvice/, '/api/fruit')
      }
    }
  }
});
