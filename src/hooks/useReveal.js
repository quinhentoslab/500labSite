import { useEffect } from 'react'

// Revela os elementos .rv ao rolar nos navegadores sem animation-timeline.
// Nos demais, o CSS cuida disso sozinho. Roda de novo a cada troca de página.
export function useReveal(page) {
  useEffect(() => {
    if (CSS.supports('animation-timeline: view()')) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('in')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.12 },
    )
    document.querySelectorAll('.rv').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [page])
}
