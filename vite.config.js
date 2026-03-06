import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/Proyecto-ReactJS/',
  build: {
    outDir: 'docs'
  },
  plugins: [react()]
})
