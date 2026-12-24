import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imagetools } from 'vite-imagetools'

// "?photo" on an image import produces small AVIF and WebP copies in several widths.
const photoDirectives = (url) =>
  url.searchParams.has('photo')
    ? new URLSearchParams({ w: '400;640;960;1280;1900', format: 'avif;webp', quality: '50', as: 'picture' })
    : new URLSearchParams()

export default defineConfig({
  // Folder the site is served from. "/" for a domain of its own.
  base: process.env.BASE_PATH || '/',
  plugins: [react(), imagetools({ defaultDirectives: photoDirectives })],
})
