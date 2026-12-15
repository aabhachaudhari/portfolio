import Nav from './components/Nav'
import Hero from './components/Hero'
import { About, Education, Skills } from './components/About'
import Projects from './components/Projects'
import { Experience, Involvement, Certifications, Contact, Footer } from './components/Sections'

export default function App() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Experience />
        <Involvement />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
