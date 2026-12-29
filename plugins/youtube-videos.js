// Busca os últimos vídeos e o número de inscritos do canal durante o build e os entrega em 'virtual:youtube-videos'.
// O navegador não consegue ler o feed do YouTube direto (CORS), por isso a busca é feita aqui.

const CHANNEL_ID = 'UC0rxiKU8inRWfUNsoJmjCWA'
const FEED = 'https://www.youtube.com/feeds/videos.xml'
// Playlist automática do YouTube só com vídeos longos. Não é documentada,
// então o feed geral do canal (filtrado em isLongVideo) fica de reserva.
const FEEDS = [
  `${FEED}?playlist_id=UULF${CHANNEL_ID.slice(2)}`,
  `${FEED}?channel_id=${CHANNEL_ID}`,
]
const TOTAL = 4 // 1 destaque + 3 cards
const NEW_FOR_DAYS = 14
const TIMEOUT = 10_000

const TAGS = {
  LINUX: /linux|ubuntu|\bmint\b|omarchy|noctalia|gnome|\bkde\b|debian|fedora|distro/i,
  MACOS: /mac ?os|macbook|\bmac\b/i,
  WINDOWS: /windows|\bwsl\b/i,
  SETUP: /setup/i,
  SERVIDORES: /servidor|docker|homelab|\bvps\b/i,
  IA: /\bIA\b|claude|chatgpt|\bLLM\b/i,
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }

const decode = (text) =>
  text.replace(/&(?:#x([\da-f]+)|#(\d+)|(amp|lt|gt|quot|apos));/gi, (_, hex, dec, name) =>
    name ? ENTITIES[name.toLowerCase()] : String.fromCodePoint(hex ? parseInt(hex, 16) : Number(dec)))

const pick = (xml, regex) => decode(xml.match(regex)?.[1] ?? '').trim()

// Usa o assunto que aparece primeiro no texto
function findTag(text) {
  return Object.entries(TAGS)
    .map(([tag, regex]) => ({ tag, index: text.search(regex) }))
    .filter(({ index }) => index >= 0)
    .sort((a, b) => a.index - b.index)[0]?.tag
}

function summarize(description) {
  const text = description
    .split(/\n\s*\n/)[0]
    .replace(/[\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u200D]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
  return text.length <= 200 ? text : `${text.slice(0, 200).replace(/\s+\S*$/, '')}…`
}

function parseFeed(xml) {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, entry]) => {
    const title = pick(entry, /<title>([\s\S]*?)<\/title>/)
    const description = pick(entry, /<media:description>([\s\S]*?)<\/media:description>/)
    return {
      id: pick(entry, /<yt:videoId>([\w-]+)<\/yt:videoId>/),
      url: pick(entry, /<link rel="alternate" href="([^"]+)"/),
      published: pick(entry, /<published>([^<]+)<\/published>/),
      title,
      tag: findTag(title) ?? findTag(description) ?? 'VÍDEO',
      text: summarize(description),
    }
  })
}

const isLongVideo = ({ id, url, title }) =>
  id && title && !url.includes('/shorts/') && !/🔴|ao vivo/i.test(title)

// Nem todo vídeo tem a capa em alta resolução
async function findThumbnail(id) {
  const large = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`
  const response = await fetch(large, { method: 'HEAD', signal: AbortSignal.timeout(TIMEOUT) }).catch(() => null)
  return response?.ok ? large : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
}

async function fetchVideos() {
  const errors = []
  for (const feed of FEEDS) {
    try {
      const response = await fetch(feed, { signal: AbortSignal.timeout(TIMEOUT) })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const latest = parseFeed(await response.text())
        .filter(isLongVideo)
        .sort((a, b) => Date.parse(b.published) - Date.parse(a.published))
        .slice(0, TOTAL)
      if (latest.length < TOTAL) throw new Error(`só ${latest.length} vídeo(s) encontrado(s)`)
      return await Promise.all(latest.map(async ({ id, published, ...video }, index) => {
        const isNew = index === 0 && Date.now() - Date.parse(published) < NEW_FOR_DAYS * 86_400_000
        return {
          ...video,
          tag: isNew ? `${video.tag} · NOVO` : video.tag,
          image: await findThumbnail(id),
          alt: `Capa do vídeo: ${video.title}`,
          position: 'center',
        }
      }))
    } catch (error) {
      errors.push(`${feed}: ${error.message}`)
    }
  }
  throw new Error(errors.join('\n'))
}

// O número de inscritos não vem no feed: é lido da página pública do canal, já arredondado
// pelo YouTube (ex.: "114 inscritos", "1,23 mil inscritos", "1 mi de inscritos").
export const parseSubscribers = (html) =>
  html.match(/"([\d.,]+(?:\s(?:mil|mi|bi))?)(?:\sde)?\sinscritos?\b/)?.[1].replace(/\s/g, ' ') ?? ''

export async function fetchSubscribers() {
  const response = await fetch(`https://www.youtube.com/channel/${CHANNEL_ID}?hl=pt-BR`, {
    headers: { 'Accept-Language': 'pt-BR' },
    signal: AbortSignal.timeout(TIMEOUT),
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const subscribers = parseSubscribers(await response.text())
  if (!subscribers) throw new Error('número não encontrado na página do canal')
  return subscribers
}

export default function youtubeVideos() {
  const name = 'virtual:youtube-videos'
  const resolved = `\0${name}`
  return {
    name: 'youtube-videos',
    resolveId: (id) => (id === name ? resolved : undefined),
    async load(id) {
      if (id !== resolved) return
      // Sem o número, o site só esconde o contador; isso nunca interrompe a publicação
      const subscribersRequest = fetchSubscribers().catch((error) => {
        this.warn(`Número de inscritos indisponível, o contador não vai aparecer: ${error.message}`)
        return ''
      })
      let videos = []
      try {
        videos = await fetchVideos()
      } catch (error) {
        // No build agendado, falhar mantém no ar a última versão publicada
        if (process.env.REQUIRE_YOUTUBE === 'true') throw error
        this.warn(`YouTube indisponível, usando a lista reserva de src/data/videos.js\n${error.message}`)
      }
      const subscribers = await subscribersRequest
      return `export default ${JSON.stringify(videos)}\nexport const subscribers = ${JSON.stringify(subscribers)}`
    },
  }
}
