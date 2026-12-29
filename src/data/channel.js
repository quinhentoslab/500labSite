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

const INTERVAL = 30_000 // igual ao cache de api/subscribers.js
let timer

async function updateSubscribers() {
  clearTimeout(timer)
  try {
    const response = await fetch('/api/subscribers')
    // Aqui a função não existe: fica o número do build, sem tentar de novo
    if (response.status === 404 || response.headers.get('content-type')?.includes('text/html')) {
      document.removeEventListener('visibilitychange', onVisibilityChange)
      return
    }
    const current = response.ok && (await response.json()).subscribers
    if (current && current !== subscribers) {
      subscribers = current
      listeners.forEach((listener) => listener())
    }
  } catch {
    // Sem rede: mantém o número e tenta na próxima vez
  }
  clearTimeout(timer)
  if (!document.hidden) timer = setTimeout(updateSubscribers, INTERVAL)
}

// Aba em segundo plano não consulta nada; ao voltar, atualiza na hora
function onVisibilityChange() {
  if (document.hidden) clearTimeout(timer)
  else updateSubscribers()
}

document.addEventListener('visibilitychange', onVisibilityChange)
updateSubscribers()
