import { useEffect } from 'react'

// Revela os elementos .rv ao rolar nos navegadores sem animation-timeline.
// Nos demais, o CSS cuida disso sozinho.
export function useReveal() {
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
  }, [])
}
