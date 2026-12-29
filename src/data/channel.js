import { subscribers as latest } from 'virtual:youtube-videos'

// Texto como o YouTube mostra ("114", "1,23 mil"). Começa com o valor do build
// (plugins/youtube-videos.js) e é trocado pelo atual, vindo de api/subscribers.js na Vercel.
// Onde essa função não existe (GitHub Pages, npm run dev), vale o número do build.
// Vazio quando o YouTube não responde: nesse caso o contador não aparece.
export let subscribers = latest

const listeners = new Set()

export function onSubscribersChange(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

async function updateSubscribers() {
  try {
    const response = await fetch('/api/subscribers')
    if (!response.ok) return
    const current = (await response.json()).subscribers
    if (!current || current === subscribers) return
    subscribers = current
    listeners.forEach((listener) => listener())
  } catch {
    // Sem a função ou sem rede: continua o número do build
  }
}

updateSubscribers()
