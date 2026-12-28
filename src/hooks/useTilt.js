import { useEffect } from 'react'

const TILT = '.card, .vcard, .feat, .guide-cover'

// Efeito 3D do mouse: inclina o cartão sob o cursor (--rx, --ry) e a cena do início (--px, --py).
// Só com mouse e só para quem não pediu menos movimento no sistema.
export function useTilt() {
  useEffect(() => {
    const allowed = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)')
    let current = null
    let frame = 0
    let last = null

    const reset = () => {
      current?.style.removeProperty('--rx')
      current?.style.removeProperty('--ry')
      current = null
    }

    const update = () => {
      frame = 0
      const { target, clientX, clientY } = last

      const scene = document.querySelector('.scene')
      scene?.style.setProperty('--px', (clientX / window.innerWidth - 0.5).toFixed(3))
      scene?.style.setProperty('--py', (clientY / window.innerHeight - 0.5).toFixed(3))

      const el = target.closest?.(TILT) ?? null
      if (el !== current) reset()
      if (!el) return
      current = el
      const box = el.getBoundingClientRect()
      el.style.setProperty('--ry', ((clientX - box.left) / box.width - 0.5).toFixed(3))
      el.style.setProperty('--rx', (0.5 - (clientY - box.top) / box.height).toFixed(3))
    }

    const onMove = (event) => {
      if (event.pointerType !== 'mouse' || !allowed.matches) return
      last = event
      frame ||= requestAnimationFrame(update)
    }

    const root = document.documentElement
    window.addEventListener('pointermove', onMove, { passive: true })
    root.addEventListener('pointerleave', reset)
    return () => {
      window.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', reset)
      cancelAnimationFrame(frame)
      reset()
    }
  }, [])
}
