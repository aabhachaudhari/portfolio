import Nav from './components/Nav'
import Hero from './components/Hero'
import { AboutEducation, Skills } from './components/About'
import Projects from './components/Projects'
import { Experience, Involvement, Research, Certifications, Contact, Footer } from './components/Sections'

export default function App() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <AboutEducation />
        <Skills />
        <Projects />
        <Experience />
        <Involvement />
        <Research />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
