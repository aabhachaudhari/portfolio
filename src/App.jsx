import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import MarketAI from './components/MarketAI'
import Research from './components/Research'
import Projects from './components/Projects'
import { Skills, Experience, Education, Contact, Footer } from './components/Sections'

export default function App() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <MarketAI />
        <Research />
        <Projects />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
