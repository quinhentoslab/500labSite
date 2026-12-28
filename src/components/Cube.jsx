// Cubo 3D em CSS: recebe o conteúdo das seis faces (frente, direita, trás, esquerda, topo, base)
export default function Cube({ faces, className = '' }) {
  return (
    <div className={`cube ${className}`} aria-hidden="true">
      {faces.map((face, i) => <span key={i} className="cube-face">{face}</span>)}
    </div>
  )
}
