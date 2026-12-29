// Função da Vercel: entrega o número de inscritos atual em /api/subscribers.
// A resposta fica 1 hora no cache da Vercel, então o YouTube não é consultado a cada visita.
import { fetchSubscribers } from '../plugins/youtube-videos.js'

export async function GET() {
  try {
    const subscribers = await fetchSubscribers()
    return Response.json({ subscribers }, {
      headers: { 'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' },
    })
  } catch (error) {
    console.error(`Número de inscritos indisponível: ${error.message}`)
    return Response.json({ error: 'indisponível' }, { status: 502, headers: { 'Cache-Control': 'no-store' } })
  }
}
