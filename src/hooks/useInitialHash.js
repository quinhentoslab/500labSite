import { useEffect } from 'react'

// Ao abrir um link como /#setup, a seção ainda não existe quando o navegador
// tenta rolar até ela; rolamos depois que o React monta a página.
export function useInitialHash() {
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])
}
