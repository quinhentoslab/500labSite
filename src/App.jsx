import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Topics from './components/Topics.jsx'
import Videos from './components/Videos.jsx'
import Setup from './components/Setup.jsx'
import Contact from './components/Contact.jsx'
import About from './components/About.jsx'
import Footer from './components/Footer.jsx'
import { useReveal } from './hooks/useReveal.js'
import { useInitialHash } from './hooks/useInitialHash.js'

export default function App() {
  useReveal()
  useInitialHash()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Topics />
        <Videos />
        <Setup />
        <Contact />
        <About />
      </main>
      <Footer />
    </>
  )
}
