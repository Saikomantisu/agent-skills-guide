import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

import { installedSkills } from './discovery/vite-plugin.ts'

export default defineConfig({
  plugins: [react(), tailwindcss(), installedSkills()],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
})
