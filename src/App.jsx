import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Topics from './components/Topics.jsx'
import Videos from './components/Videos.jsx'
import Setup from './components/Setup.jsx'
import WallpapersTeaser from './components/WallpapersTeaser.jsx'
import Wallpapers from './components/Wallpapers.jsx'
import Contact from './components/Contact.jsx'
import About from './components/About.jsx'
import Footer from './components/Footer.jsx'
import { useReveal } from './hooks/useReveal.js'
import { usePage } from './hooks/usePage.js'

export default function App() {
  const page = usePage()
  useReveal(page)

  return (
    <>
      <Header />
      <main>
        {page === 'wallpapers' ? (
          <Wallpapers />
        ) : (
          <>
            <Hero />
            <Topics />
            <Videos />
            <Setup />
            <WallpapersTeaser />
            <Contact />
            <About />
          </>
        )}
      </main>
      <Footer />
    </>
  )
}
