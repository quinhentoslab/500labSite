import { subscribers as latest } from 'virtual:youtube-videos'

// Texto como o YouTube mostra ("114", "1,23 mil"), buscado no build por plugins/youtube-videos.js.
// Vazio quando o YouTube não responde: nesse caso o contador não aparece.
export const subscribers = latest
export const subscribersLabel = latest === '1' ? 'inscrito no canal' : 'inscritos no canal'
