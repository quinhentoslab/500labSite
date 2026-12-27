import ExternalLink from './ExternalLink.jsx'
import Terminal from './Terminal.jsx'
import { YOUTUBE } from '../data/links.js'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-text">
        <span className="label a-up d1">{'// laboratório de tecnologia'}</span>
        <h1 className="a-up d2">Tecnologia testada na prática.</h1>
        <p className="a-up d3">
          Linux, macOS, Windows, servidores e IA. Eu instalo, configuro, quebro, conserto e te
          conto o que realmente funciona.
        </p>
        <div className="hero-actions a-up d4">
          <ExternalLink href={YOUTUBE} className="btn btn-primary">Assistir no YouTube</ExternalLink>
          <a href="#videos" className="btn btn-o">Ver últimos vídeos</a>
        </div>
      </div>
      <Terminal />
    </section>
  )
}
