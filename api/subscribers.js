// Função da Vercel: entrega o número de inscritos atual em /api/subscribers.
// A resposta fica 30 segundos no cache da Vercel: o número sai quase na hora e o YouTube
// recebe poucas consultas, não importa quantas pessoas estejam no site.
import { fetchSubscribers } from '../plugins/youtube-videos.js'

export async function GET() {
  try {
    const subscribers = await fetchSubscribers()
    return Response.json({ subscribers }, {
      headers: { 'Cache-Control': 'public, max-age=0, s-maxage=30' },
    })
  } catch (error) {
    console.error(`Número de inscritos indisponível: ${error.message}`)
    return Response.json({ error: 'indisponível' }, { status: 502, headers: { 'Cache-Control': 'no-store' } })
  }
}
