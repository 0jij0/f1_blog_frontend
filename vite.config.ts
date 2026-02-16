import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    // Allow the ngrok URL to access the dev server
    allowedHosts: [
      'lavonne-innovative-katherin.ngrok-free.dev'
    ],
    hmr: {
      host: 'lavonne-innovative-katherin.ngrok-free.dev',
      protocol: 'wss'
    },
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true
      }
    }
  }
})