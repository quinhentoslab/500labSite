// Frasco da logo do canal. O vidro usa a cor do texto em volta (currentColor),
// para aparecer nos dois temas. O favicon.svg tem uma cópia deste desenho.
export function Flask({ className = '' }) {
  return (
    <svg className={`flask ${className}`} viewBox="100 65 580 726" aria-hidden="true">
      <path d="M230 509L139 693C120 733 138 761 180 761H600C642 761 660 733 641 693L550 509Z" fill="#B6F23C" />
      <g fill="none" stroke="currentColor" strokeWidth="42">
        <path d="M250 96H530" strokeLinecap="round" />
        <path d="M320 96V326L139 693C120 733 138 761 180 761H600C642 761 660 733 641 693L460 326V96" />
        <circle className="flask-bubble" cx="390" cy="411" r="17.5" strokeWidth="14" />
      </g>
      <g className="flask-eyes" fill="#0E1116">
        <ellipse cx="327" cy="628" rx="24.5" ry="35" />
        <ellipse cx="453" cy="628" rx="24.5" ry="35" />
      </g>
    </svg>
  )
}

export default function Logo() {
  return (
    <>
      <Flask />
      <span className="logo-text">
        <span className="logo-500">500</span>
        <span className="logo-lab">LAB</span>
      </span>
    </>
  )
}
