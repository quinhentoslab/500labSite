import { useEffect } from 'react'

const TILT = '.card, .vcard, .feat, .guide-cover' // inclinam em 3D
const LIGHT = '.card, .feat, .guide, .contact' // recebem a luz que segue o mouse
const MAGNET = '.btn' // são puxados pelo mouse
const PULL = 0.18 // quanto o botão acompanha o mouse (0 a 1)
const MAX_PULL = 8 // em px, para um botão não encostar no vizinho
const CELL = 72 // lado do quadriculado do fundo, igual ao de styles.css

const pull = (distance) => `${Math.max(-MAX_PULL, Math.min(MAX_PULL, distance * PULL)).toFixed(1)}px`

// Efeitos do mouse. O JavaScript só informa posições; o desenho fica em styles.css:
//   .scene         --px, --py  posição na janela (-0.5 a 0.5), gira o notebook
//   TILT           --rx, --ry  posição no cartão (-0.5 a 0.5)
//   LIGHT          --lx, --ly  posição no cartão, em px
//   MAGNET         --bx, --by  deslocamento do botão, em px
//   .cursor-light  --mx, --my  posição na janela, em px
//   .cell          acende na casa do quadriculado por onde o mouse passa
// Só com mouse e só para quem não pediu menos movimento no sistema.
export function useMouseEffects() {
  useEffect(() => {
    const allowed = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)')
    const light = document.querySelector('.cursor-light')
    const cells = [...document.querySelectorAll('.cell')]
    let nextCell = 0
    let lastCell = ''
    let frame = 0
    let last = null

    // Guarda o elemento sob o mouse em cada efeito e limpa o anterior ao trocar
    const follow = (selector, properties, measure) => {
      let current = null
      const clear = () => {
        for (const property of properties) current?.style.removeProperty(property)
        current = null
      }
      const update = ({ target, clientX, clientY }) => {
        const el = target.closest?.(selector) ?? null
        if (el !== current) clear()
        if (!el) return
        current = el
        const values = measure(el.getBoundingClientRect(), clientX, clientY, el)
        properties.forEach((property, i) => el.style.setProperty(property, values[i]))
      }
      return { update, clear }
    }

    const effects = [
      follow(TILT, ['--rx', '--ry'], (box, x, y) => [
        (0.5 - (y - box.top) / box.height).toFixed(3),
        ((x - box.left) / box.width - 0.5).toFixed(3),
      ]),
      follow(LIGHT, ['--lx', '--ly'], (box, x, y) => [`${Math.round(x - box.left)}px`, `${Math.round(y - box.top)}px`]),
      follow(MAGNET, ['--bx', '--by'], (box, x, y, el) => {
        // Desconta o deslocamento atual, senão o botão persegue a si mesmo e treme
        const [dx = 0, dy = 0] = getComputedStyle(el).translate.split(' ').map((value) => parseFloat(value) || 0)
        return [
          pull(x - (box.left - dx + box.width / 2)),
          pull(y - (box.top - dy + box.height / 2)),
        ]
      }),
    ]

    const lightCell = (x, y) => {
      const column = Math.floor(x / CELL)
      const row = Math.floor(y / CELL)
      if (lastCell === `${column},${row}`) return
      lastCell = `${column},${row}`
      const cell = cells[nextCell]
      nextCell = (nextCell + 1) % cells.length
      cell.style.transform = `translate(${column * CELL}px, ${row * CELL}px)`
      cell.getAnimations().forEach((animation) => animation.cancel())
      cell.animate({ opacity: [1, 0] }, { duration: 1100, easing: 'ease-out' })
    }

    const update = () => {
      frame = 0
      const { clientX, clientY } = last
      const scene = document.querySelector('.scene')
      scene?.style.setProperty('--px', (clientX / window.innerWidth - 0.5).toFixed(3))
      scene?.style.setProperty('--py', (clientY / window.innerHeight - 0.5).toFixed(3))
      light.style.setProperty('--mx', `${clientX}px`)
      light.style.setProperty('--my', `${clientY}px`)
      light.style.opacity = 1
      lightCell(clientX, clientY)
      effects.forEach((effect) => effect.update(last))
    }

    const onMove = (event) => {
      if (event.pointerType !== 'mouse' || !allowed.matches) return
      last = event
      frame ||= requestAnimationFrame(update)
    }

    const reset = () => {
      cancelAnimationFrame(frame)
      frame = 0
      light.style.opacity = 0
      effects.forEach((effect) => effect.clear())
    }

    const root = document.documentElement
    window.addEventListener('pointermove', onMove, { passive: true })
    root.addEventListener('pointerleave', reset)
    return () => {
      window.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', reset)
      reset()
    }
  }, [])
}
