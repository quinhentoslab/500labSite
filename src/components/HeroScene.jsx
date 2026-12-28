import Cube from './Cube.jsx'
import Icon from './Icon.jsx'
import Laptop from './Laptop.jsx'

const repeat = (name) => Array.from({ length: 6 }, () => <Icon name={name} size={26} />)

function CursorTag({ className, children }) {
  return (
    <span className={`cursor-tag ${className}`}>
      <svg width="20" height="20" viewBox="0 0 20 20"><path d="M2 2l16 6-7 3-3 7z" fill="currentColor" /></svg>
      <span>{children}</span>
    </span>
  )
}

// Cena 3D do início. A inclinação segue o mouse por --px e --py (hooks/useMouseEffects.js).
export default function HeroScene() {
  return (
    <div className="scene">
      <div className="blob" />
      <div className="laptop-float">
        <Laptop />
      </div>
      <Cube className="cube-a" faces={repeat('server')} />
      <Cube className="cube-b" faces={repeat('terminal')} />
      <div aria-hidden="true">
        <CursorTag className="tag-a">Linux</CursorTag>
        <CursorTag className="tag-b">IA no terminal</CursorTag>
      </div>
    </div>
  )
}
