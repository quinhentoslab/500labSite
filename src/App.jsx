import { useRef } from 'react'
import Background from './components/Background.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Topics from './components/Topics.jsx'
import Videos from './components/Videos.jsx'
import Guide from './components/Guide.jsx'
import Setup from './components/Setup.jsx'
import WallpapersTeaser from './components/WallpapersTeaser.jsx'
import Wallpapers from './components/Wallpapers.jsx'
import Contact from './components/Contact.jsx'
import About from './components/About.jsx'
import Footer from './components/Footer.jsx'
import Shell from './components/Shell.jsx'
import { useReveal } from './hooks/useReveal.js'
import { useTheme } from './hooks/useTheme.js'
import { useMouseEffects } from './hooks/useMouseEffects.js'
import { usePage } from './hooks/usePage.js'

export default function App() {
  const page = usePage()
  const themeState = useTheme()
  const shell = useRef(null)
  useReveal(page)
  useMouseEffects()

  return (
    <>
      <Background />
      <Header {...themeState} openTerminal={() => shell.current.open()} />
      <main>
        {page === 'wallpapers' ? (
          <Wallpapers />
        ) : (
          <>
            <Hero />
            <Marquee />
            <Topics />
            <Videos />
            <Guide />
            <Setup />
            <WallpapersTeaser />
            <Contact />
            <About />
          </>
        )}
      </main>
      <Footer />
      <Shell ref={shell} {...themeState} />
    </>
  )
}
