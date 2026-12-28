import Icon from './Icon.jsx'

export default function ThemeToggle({ theme, toggleTheme }) {
  const label = theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'

  return (
    <button type="button" className="btn btn-o btn-icon" onClick={toggleTheme} aria-label={label} title={label}>
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={20} />
    </button>
  )
}
