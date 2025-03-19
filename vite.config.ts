import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    proxy: {
      '/h5/api': {
        // target: 'http://localhost:3033',
        target: 'http://t.seawaysbio.com/h5/api',
        changeOrigin: true,
        rewrite: (path) => path.replace(new RegExp(`^/h5/api`), ''),
      },
    },
    open: true, // 项目启动后，自动打开
    warmup: {
      clientFiles: ['./index.html', './src/{views,components}/*'],
    },
    host: '0.0.0.0',
  }
})
