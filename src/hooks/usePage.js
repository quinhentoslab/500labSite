import { useEffect, useState } from 'react'

const getPage = () => (window.location.hash === '#wallpapers' ? 'wallpapers' : 'home')

const titles = {
  home: document.title,
  wallpapers: 'Wallpapers – 500 Lab',
}

// #wallpapers abre a galeria; qualquer outro link com # é uma seção da página inicial.
export function usePage() {
  const [page, setPage] = useState(getPage)

  useEffect(() => {
    const onHashChange = () => setPage(getPage())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // A seção do link ainda não existe quando o navegador tenta rolar até ela;
  // rolamos depois que o React monta a página.
  useEffect(() => {
    document.title = titles[page]
    const section = document.getElementById(window.location.hash.slice(1))
    if (section) section.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [page])

  return page
}
