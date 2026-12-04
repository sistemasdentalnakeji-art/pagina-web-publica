import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  // dist/.vite/manifest.json: el prerender lo lee para precargar el paquete de cada página diferida.
  // El build SSR (dist-server) no necesita fotos ni videos: no copia public/.
  build: { manifest: true, copyPublicDir: !isSsrBuild },
  resolve: {
    // "@/..." apunta a src/ (p. ej. import { SITE } from '@/config/site').
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
}))
