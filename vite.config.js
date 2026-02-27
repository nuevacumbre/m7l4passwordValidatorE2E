import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  test: {
    globals: true, // Permite usar describe/it sin importarlos
    environment: 'jsdom', // Simula el navegador
    transformMode: {
      web: [/\.[jt]sx$/] // Transforma archivos Vue
    }
  }
})