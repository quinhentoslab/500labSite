const results = ['Linux · Noctalia · Hyprland', 'macOS · Windows', 'servidores e homelab', 'IA no terminal']

// Os atrasos da animação de cada linha estão em styles.css (.tl:nth-child)
export default function Terminal() {
  return (
    <div className="term">
      <div className="term-window">
        <div className="term-bar">
          <span className="term-dot red" />
          <span className="term-dot yellow" />
          <span className="term-dot green" />
          <span className="term-title">500lab@laboratorio: ~</span>
        </div>
        <div className="term-body">
          <div><span className="accent">$</span> <span className="typed">./testar --tudo</span></div>
          <div className="tl muted">→ instalando distro nova…</div>
          {results.map((result) => (
            <div key={result} className="tl"><span className="accent">✓</span> {result}</div>
          ))}
          <div className="tl muted">→ resultado: vídeo novo no canal</div>
          <div className="tl"><span className="accent">$</span> <span className="cursor" /></div>
        </div>
      </div>
    </div>
  )
}
