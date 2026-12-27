import ExternalLink from './ExternalLink.jsx'
import Icon from './Icon.jsx'
import { YOUTUBE_SUBSCRIBE } from '../data/links.js'

const sections = [
  { id: 'videos', label: 'Vídeos' },
  { id: 'temas', label: 'Temas' },
  { id: 'setup', label: 'Setup' },
  { id: 'wallpapers', label: 'Wallpapers' },
  { id: 'contato', label: 'Contato' },
  { id: 'sobre', label: 'Sobre' },
]

export default function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <a href="#inicio" className="logo">
          <span className="logo-500">500</span>
          <span className="logo-lab">LAB</span>
        </a>
        <div className="nav-links">
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className="nl">{label}</a>
          ))}
          <ExternalLink href={YOUTUBE_SUBSCRIBE} className="btn btn-primary">
            <Icon name="youtube" strokeWidth={2.4} />
            Inscreva-se
          </ExternalLink>
        </div>
      </nav>
    </header>
  )
}
