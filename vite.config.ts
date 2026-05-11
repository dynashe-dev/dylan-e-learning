import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    port: 5173,
    open: true,
    hot: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    target: 'ES2020',
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
})
