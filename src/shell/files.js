import { about } from '../data/about.js'
import { guide } from '../data/guide.js'
import { EMAIL, GITHUB, YOUTUBE } from '../data/links.js'
import { setupItems } from '../data/setup.js'
import { topics } from '../data/topics.js'
import { featuredVideo, videos } from '../data/videos.js'
import { wallpapers } from '../data/wallpapers.js'

// Ignora maiúsculas e acentos: "Vídeos" e "videos" são a mesma pasta
export const normalize = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

const slug = (text) =>
  normalize(text).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40).replace(/-$/, '')

const aboutText = [
  about.intro,
  about.steps.map(({ title, text }) => `• ${title}: ${text}`).join('\n'),
  about.live,
].join('\n\n')

// As pastas do terminal saem dos mesmos dados das seções do site.
// Cada arquivo: name, title e, se houver, tag, text e url (o que o comando open abre).
// sponsored marca os links de afiliado.
export const folders = {
  videos: {
    title: 'Últimos vídeos do canal',
    files: [featuredVideo, ...videos].map(({ title, tag, text, url }) => ({
      name: `${slug(title)}.mp4`, title, tag, text, url,
    })),
  },
  temas: {
    title: 'O que rola no canal',
    files: topics.map(({ title, text }) => ({ name: `${slug(title)}.md`, title, text })),
  },
  guia: {
    title: guide.title,
    files: [{
      name: 'guia-linux.pdf',
      title: guide.title,
      tag: guide.checkoutUrl ? guide.price : 'EM BREVE',
      text: [guide.text, ...guide.items.map((item) => `• ${item}`), guide.format].join('\n'),
      url: guide.checkoutUrl,
    }],
  },
  setup: {
    title: 'O que eu uso para testar e gravar (alguns links são de afiliado)',
    files: setupItems.map(({ name, tag, text, url }) => ({ name: `${slug(name)}.md`, title: name, tag, text, url, sponsored: true })),
  },
  wallpapers: {
    title: 'Papéis de parede para baixar',
    files: wallpapers.map(({ file, name, resolution, size }) => ({
      name: file,
      title: name,
      text: `${resolution} · ${size}`,
      url: `${import.meta.env.BASE_URL}wallpapers/${file}`,
    })),
  },
  contato: {
    title: 'Parcerias, publicidade e projetos',
    files: [
      { name: 'email.txt', title: EMAIL, tag: 'E-MAIL', url: `mailto:${EMAIL}` },
      { name: 'youtube.txt', title: YOUTUBE, tag: 'YOUTUBE', url: YOUTUBE },
      { name: 'github.txt', title: GITHUB, tag: 'GITHUB', url: GITHUB },
    ],
  },
  sobre: {
    title: 'Sobre o 500 Lab',
    files: [{ name: 'leia-me.txt', title: about.title, text: aboutText }],
  },
}
