import samuraiNaColina from '../assets/wallpapers/samurai-na-colina.webp'
import bancadaHacker from '../assets/wallpapers/bancada-hacker.webp'
import estacaoCyberpunk from '../assets/wallpapers/estacao-cyberpunk.webp'
import rioDeJaneiro from '../assets/wallpapers/rio-de-janeiro.webp'
import cerejeirasANoite from '../assets/wallpapers/cerejeiras-a-noite.webp'
import veleiroAoEntardecer from '../assets/wallpapers/veleiro-ao-entardecer.webp'
import ilhaERuinas from '../assets/wallpapers/ilha-e-ruinas.webp'
import cidadeNaArvore from '../assets/wallpapers/cidade-na-arvore.webp'
import dragaoNoLago from '../assets/wallpapers/dragao-no-lago.webp'
import jardimDeAzaleias from '../assets/wallpapers/jardim-de-azaleias.webp'
import ceuDeVerao from '../assets/wallpapers/ceu-de-verao.webp'

// file: imagem original em public/wallpapers/ (é ela que o visitante baixa)
// image: miniatura leve, com 800 px de largura, em src/assets/wallpapers/
// Os três primeiros aparecem na página inicial
export const wallpapers = [
  {
    file: 'samurai-na-colina.png',
    image: samuraiNaColina,
    alt: 'Samurai de chapéu de palha em um campo verde, olhando as montanhas',
    name: 'Samurai na colina',
    resolution: '2048 × 1152',
    size: '3,2 MB',
  },
  {
    file: 'bancada-hacker.jpg',
    image: bancadaHacker,
    alt: 'Bancada cheia de monitores com código em verde',
    name: 'Bancada hacker',
    resolution: '3000 × 1686',
    size: '5,0 MB',
  },
  {
    file: 'estacao-cyberpunk.jpg',
    image: estacaoCyberpunk,
    alt: 'Estação de trabalho futurista com várias telas azuis no escuro',
    name: 'Estação cyberpunk',
    resolution: '3000 × 1600',
    size: '4,9 MB',
  },
  {
    file: 'rio-de-janeiro.jpg',
    image: rioDeJaneiro,
    alt: 'Ilustração do Cristo Redentor e do Pão de Açúcar ao pôr do sol',
    name: 'Rio de Janeiro',
    resolution: '1920 × 1077',
    size: '0,8 MB',
  },
  {
    file: 'cerejeiras-a-noite.jpg',
    image: cerejeirasANoite,
    alt: 'Caminho entre cerejeiras lilás com lanternas acesas',
    name: 'Cerejeiras à noite',
    resolution: '2560 × 1440',
    size: '4,7 MB',
  },
  {
    file: 'veleiro-ao-entardecer.png',
    image: veleiroAoEntardecer,
    alt: 'Veleiro no mar entre torres em ruínas, com o sol se pondo',
    name: 'Veleiro ao entardecer',
    resolution: '3840 × 2160',
    size: '8,7 MB',
  },
  {
    file: 'ilha-e-ruinas.jpg',
    image: ilhaERuinas,
    alt: 'Pequena ilha com uma torre e ruínas verdes debaixo da água',
    name: 'Ilha e ruínas submersas',
    resolution: '3840 × 2159',
    size: '2,8 MB',
  },
  {
    file: 'cidade-na-arvore.jpg',
    image: cidadeNaArvore,
    alt: 'Prédio iluminado entre galhos de uma árvore gigante, à noite',
    name: 'Cidade na árvore',
    resolution: '3840 × 1634',
    size: '2,8 MB',
  },
  {
    file: 'dragao-no-lago.jpg',
    image: dragaoNoLago,
    alt: 'Barco em um lago verde cercado por um dragão feito de peixes',
    name: 'Dragão no lago',
    resolution: '6000 × 3375',
    size: '10,2 MB',
  },
  {
    file: 'jardim-de-azaleias.jpg',
    image: jardimDeAzaleias,
    alt: 'Gansos à beira de um lago sob flores cor-de-rosa',
    name: 'Jardim de azaleias',
    resolution: '4124 × 2626',
    size: '7,1 MB',
  },
  {
    file: 'ceu-de-verao.png',
    image: ceuDeVerao,
    alt: 'Céu azul com nuvens, semáforo e sinal de trem em estilo anime',
    name: 'Céu de verão',
    resolution: '1920 × 1080',
    size: '3,3 MB',
  },
]
