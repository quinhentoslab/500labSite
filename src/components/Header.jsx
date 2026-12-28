import Icon from './Icon.jsx'
import Logo from './Logo.jsx'
import ThemeToggle from './ThemeToggle.jsx'

const sections = [
  { id: 'videos', label: 'Vídeos' },
  { id: 'setup', label: 'Setup' },
  { id: 'wallpapers', label: 'Wallpapers' },
  { id: 'contato', label: 'Contato' },
]

export default function Header({ theme, toggleTheme, openTerminal }) {
  return (
    <header className="header">
      <nav className="nav">
        <a href="#inicio" className="logo">
          <Logo />
        </a>
        <div className="nav-links">
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className="nl">{label}</a>
          ))}
        </div>
        <div className="nav-actions">
          <button
            type="button"
            className="btn btn-o btn-icon"
            onClick={openTerminal}
            aria-haspopup="dialog"
            aria-label="Abrir terminal"
            title="Abrir terminal"
          >
            <Icon name="terminal" size={20} />
          </button>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>
      </nav>
    </header>
  )
}
