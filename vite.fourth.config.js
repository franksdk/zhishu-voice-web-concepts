import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist-v4',
    emptyOutDir: true,
    rollupOptions: {
      input: { integrated: resolve(import.meta.dirname, 'integrated.html') }
    }
  }
})
