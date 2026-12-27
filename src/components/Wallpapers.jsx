import ExternalLink from './ExternalLink.jsx'
import Icon from './Icon.jsx'
import SectionHeading from './SectionHeading.jsx'
import { wallpapers } from '../data/wallpapers.js'

function WallpaperCard({ file, image, alt, name, resolution, size }) {
  const url = `${import.meta.env.BASE_URL}wallpapers/${file}`

  return (
    <div className="card wallpaper rv">
      <ExternalLink href={url} className="zoom" title="Ver em tamanho real">
        <img loading="lazy" src={image} alt={alt} />
      </ExternalLink>
      <div className="wallpaper-info">
        <div>
          <h3>{name}</h3>
          <span className="tag muted">{resolution} · {size}</span>
        </div>
        <a href={url} download={`500lab-${file}`} className="btn btn-primary" aria-label={`Baixar ${name}`}>
          <Icon name="download" strokeWidth={2.4} />
          Baixar
        </a>
      </div>
    </div>
  )
}

export default function Wallpapers() {
  return (
    <section className="container wallpapers-page">
      <SectionHeading className="a-up" label="// wallpapers" title="Os papéis de parede que eu uso">
        <p className="setup-intro">
          São os mesmos que aparecem no meu sistema nos vídeos. Escolha o seu e baixe de graça, na
          resolução original.
        </p>
      </SectionHeading>
      <div className="grid grid-wallpapers">
        {wallpapers.map((wallpaper) => <WallpaperCard key={wallpaper.file} {...wallpaper} />)}
      </div>
      <p className="disclaimer">
        As artes pertencem aos seus autores. Se você é autor de alguma e quer crédito ou remoção,
        fale comigo pelo <a href="#contato">contato</a>.
      </p>
    </section>
  )
}
