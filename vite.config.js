import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import youtubeVideos from './plugins/youtube-videos.js'

export default defineConfig({
  // Caminhos relativos: funciona em /500lab-site/ (GitHub Pages) e na raiz (Vercel, Netlify)
  base: './',
  plugins: [react(), youtubeVideos()],
})
