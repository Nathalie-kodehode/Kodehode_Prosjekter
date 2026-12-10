
import { defineConfig } from 'vite';

export default defineConfig({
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
