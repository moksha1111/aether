import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3536,
    // strictPort omitted on purpose: if 3536 is busy, Vite auto-picks the next free port.
  },
})
