import ExternalLink from './ExternalLink.jsx'
import Icon from './Icon.jsx'
import HeroScene from './HeroScene.jsx'
import { subscribers, subscribersLabel } from '../data/channel.js'
import { YOUTUBE } from '../data/links.js'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-text">
        <span className="selection a-up d1">Laboratório de tecnologia</span>
        <h1 className="a-up d2">Tecnologia testada na prática.</h1>
        <p className="a-up d3">
          Linux, macOS, Windows, servidores e IA. Eu instalo, configuro, quebro, conserto e te
          conto o que realmente funciona.
        </p>
        <div className="hero-actions a-up d4">
          <ExternalLink href={YOUTUBE} className="btn btn-cta">
            Assistir no YouTube
            <span className="btn-dot"><Icon name="play" size={16} /></span>
          </ExternalLink>
          <a href="#videos" className="btn btn-o">Ver últimos vídeos</a>
        </div>
        {subscribers && (
          <ExternalLink href={YOUTUBE} className="subscribers a-up d4">
            <span className="subscribers-icon"><Icon name="youtube" size={24} /></span>
            <strong>{subscribers}</strong>
            <span>{subscribersLabel}</span>
          </ExternalLink>
        )}
      </div>
      <HeroScene />
    </section>
  )
}
