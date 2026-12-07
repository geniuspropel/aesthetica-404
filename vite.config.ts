import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const previewHost = process.env.AESTHETICA_PREVIEW_HOST
const allowedHosts = previewHost ? [previewHost] : []

export default defineConfig({
  plugins: [react()],
  server: { allowedHosts },
  preview: { allowedHosts },
})
