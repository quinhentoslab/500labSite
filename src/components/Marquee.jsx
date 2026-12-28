import Icon from './Icon.jsx'

const items = [
  ['terminal', 'Linux'],
  ['laptop', 'macOS'],
  ['laptop', 'Windows'],
  ['server', 'Servidores'],
  ['server', 'Homelab'],
  ['star', 'Inteligência artificial'],
  ['terminal', 'Hyprland'],
]

// A lista aparece duas vezes para a volta da animação não ter emenda
export default function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1}>
            {items.map(([icon, text]) => (
              <li key={text}><Icon name={icon} size={22} strokeWidth={2.4} />{text}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
