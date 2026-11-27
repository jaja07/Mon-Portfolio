import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import Icons from 'unplugin-icons/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 3001,
  },
  // Icons : importe les logos Iconify (`~icons/<jeu>/<icône>`) comme composants React, intégrés au build.
  plugins: [react(), tailwindcss(), Icons({ compiler: 'jsx', jsx: 'react' })],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})