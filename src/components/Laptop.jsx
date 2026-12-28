import { Flask } from './Logo.jsx'
import Terminal from './Terminal.jsx'

// Notebook 3D em CSS. O tamanho vem de --w, definido por quem o usa (styles.css).
export default function Laptop() {
  return (
    <div className="laptop">
      <div className="lid">
        <Terminal />
        <div className="lid-back" aria-hidden="true"><Flask /></div>
      </div>
      <div className="base" aria-hidden="true">
        <div className="keys" />
        <div className="trackpad" />
        <div className="edge edge-front" />
        <div className="edge edge-back" />
        <div className="edge edge-left" />
        <div className="edge edge-right" />
      </div>
    </div>
  )
}
