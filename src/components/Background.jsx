// Fundo animado, fixo atrás da página. O quadriculado é o body::before de styles.css.

// line: em qual linha do quadriculado o pulso corre (de 72 em 72 px)
const pulses = [
  { axis: 'y', line: 2, time: 9, delay: 0 },
  { axis: 'y', line: 4, time: 13, delay: -7 },
  { axis: 'y', line: 9, time: 11, delay: -3 },
  { axis: 'y', line: 14, time: 15, delay: -10 },
  { axis: 'y', line: 18, time: 10, delay: -5 },
  { axis: 'x', line: 3, time: 14, delay: -4 },
  { axis: 'x', line: 6, time: 18, delay: -12 },
  { axis: 'x', line: 9, time: 12, delay: -8 },
]

const symbols = [
  { text: '>_', left: 6, size: 34, time: 26, delay: -4 },
  { text: '{ }', left: 24, size: 26, time: 34, delay: -20 },
  { text: '500', left: 43, size: 30, time: 30, delay: -11 },
  { text: '$', left: 61, size: 38, time: 24, delay: -17 },
  { text: '~/', left: 78, size: 28, time: 36, delay: -28 },
  { text: '&&', left: 92, size: 26, time: 28, delay: -8 },
]

export default function Background() {
  return (
    <div className="background" aria-hidden="true">
      <div className="glow glow-a" />
      <div className="glow glow-b" />
      {/* Efeitos do mouse, movidos por hooks/useMouseEffects.js */}
      <div className="cursor-light"><div /></div>
      {Array.from({ length: 12 }, (_, i) => <span key={`cell${i}`} className="cell" />)}
      {pulses.map(({ axis, line, time, delay }) => (
        <span
          key={axis + line}
          className={`pulse pulse-${axis}`}
          style={{ '--line': line, animationDuration: `${time}s`, animationDelay: `${delay}s` }}
        />
      ))}
      {symbols.map(({ text, left, size, time, delay }) => (
        <span
          key={text}
          className="symbol"
          style={{ left: `${left}%`, fontSize: size, animationDuration: `${time}s`, animationDelay: `${delay}s` }}
        >
          {text}
        </span>
      ))}
    </div>
  )
}
