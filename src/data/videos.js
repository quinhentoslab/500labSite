import latest from 'virtual:youtube-videos'
import mole from '../assets/img/video-mole-7gb.png'
import setup from '../assets/img/setup.jpg'
import mint from '../assets/img/video-mint.png'
import linuxBr from '../assets/img/video-linux-br.jpg'
import { YOUTUBE_VIDEOS } from './links.js'

// Os vídeos vêm do canal, buscados no build por plugins/youtube-videos.js.
// A lista abaixo é a reserva, usada só quando o YouTube não responde.
// position: parte da imagem que aparece no recorte 16:9
const fallbackFeatured = {
  url: YOUTUBE_VIDEOS,
  image: mole,
  alt: 'Resultado do Mole no terminal: 7,18 GB removidos',
  position: 'bottom',
  tag: 'MACOS · NOVO',
  title: 'Liberei mais de 7 GB no macOS com apenas 1 comando',
  text: 'CleanMyMac pago x Mole open source: instalei, rodei a limpeza no terminal e mostrei quanto espaço voltou de verdade.',
}

const fallbackVideos = [
  {
    url: YOUTUBE_VIDEOS,
    image: setup,
    alt: 'Setup com monitor ultrawide, tela portátil e teclado mecânico',
    position: 'center',
    tag: 'SETUP',
    title: 'Meu SETUP 2026/2027: ultrawide, tela extra e Linux',
  },
  {
    url: YOUTUBE_VIDEOS,
    image: mint,
    alt: 'Informações do sistema do Linux Mint 27',
    position: 'top',
    tag: 'LINUX',
    title: 'Distro hopping acabou: o Mint venceu',
  },
  {
    url: YOUTUBE_VIDEOS,
    image: linuxBr,
    alt: 'Área de trabalho de uma distro brasileira com um passarinho',
    position: 'left',
    tag: 'LINUX',
    title: 'Mais um Linux brasileiro',
  },
]

export const [featuredVideo, ...videos] = latest.length ? latest : [fallbackFeatured, ...fallbackVideos]
