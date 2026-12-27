import SectionHeading from './SectionHeading.jsx'
import { wallpapers } from '../data/wallpapers.js'

export default function WallpapersTeaser() {
  return (
    <section className="bordered">
      <div className="container wallpapers-teaser">
        <SectionHeading label="// wallpapers" title="Deixe seu sistema com a cara do meu">
          <p className="setup-intro">
            Os papéis de parede que eu uso no meu sistema, liberados para você baixar.
          </p>
        </SectionHeading>
        <div className="grid grid-videos">
          {wallpapers.slice(0, 3).map(({ file, image, alt, name }) => (
            <a key={file} href="#wallpapers" className="vcard rv">
              <div className="zoom"><img loading="lazy" src={image} alt={alt} /></div>
              <span className="vt">{name}</span>
            </a>
          ))}
        </div>
        <a href="#wallpapers" className="btn btn-primary">
          Ver todos os {wallpapers.length} papéis de parede
        </a>
      </div>
    </section>
  )
}
