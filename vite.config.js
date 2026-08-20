import { defineConfig } from 'vite'

export default defineConfig({
  // GLSL files are imported with the `?raw` suffix — no plugin needed.
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  },
  server: {
    port: 3000,
    open: true
  }
})
