import { useEffect, useState } from 'react'

const KEY = 'theme'
const systemDark = window.matchMedia('(prefers-color-scheme: dark)')

function getSaved() {
  try {
    const theme = localStorage.getItem(KEY)
    return theme === 'light' || theme === 'dark' ? theme : null
  } catch {
    return null // armazenamento bloqueado pelo navegador
  }
}

const getTheme = () => getSaved() ?? (systemDark.matches ? 'dark' : 'light')

// Segue o tema do sistema até a pessoa escolher um pelo botão.
// O script do index.html aplica o tema antes da primeira pintura, para não piscar.
export function useTheme() {
  const [theme, setTheme] = useState(getTheme)

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', getComputedStyle(root).getPropertyValue('--bg').trim())
  }, [theme])

  useEffect(() => {
    const onChange = () => setTheme(getTheme())
    systemDark.addEventListener('change', onChange)
    return () => systemDark.removeEventListener('change', onChange)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem(KEY, next)
    } catch {
      // sem armazenamento, a escolha vale só para esta visita
    }
    setTheme(next)
  }

  return { theme, toggleTheme }
}
