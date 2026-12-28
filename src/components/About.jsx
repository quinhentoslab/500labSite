import ExternalLink from './ExternalLink.jsx'
import Icon from './Icon.jsx'
import Laptop from './Laptop.jsx'
import SectionHeading from './SectionHeading.jsx'
import { about } from '../data/about.js'
import { GITHUB, YOUTUBE } from '../data/links.js'

const orbit = ['laptop', 'server', 'star']

export default function About() {
  return (
    <div className="band band-lime">
      <section id="sobre" className="container about">
        <div className="about-art" aria-hidden="true">
          <div className="about-stage">
            <Laptop />
            {orbit.map((icon) => (
              <span key={icon} className="orbit-item"><Icon name={icon} size={26} /></span>
            ))}
          </div>
        </div>
        <div className="about-text">
          <SectionHeading label="Sobre" title={about.title}>
            <p>{about.intro}</p>
          </SectionHeading>
          <ol className="grid steps">
            {about.steps.map(({ icon, title, text }) => (
              <li key={title} className="card step rv">
                <span className="topic-icon"><Icon name={icon} size={22} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <p className="rv">{about.live}</p>
          <div className="about-actions rv">
            <ExternalLink href={YOUTUBE} className="btn btn-cta">
              Conhecer o canal
              <span className="btn-dot"><Icon name="play" size={16} /></span>
            </ExternalLink>
            <ExternalLink href={GITHUB} className="btn btn-o">
              Ver o GitHub
              <Icon name="external" strokeWidth={2.4} />
            </ExternalLink>
          </div>
        </div>
      </section>
    </div>
  )
}
