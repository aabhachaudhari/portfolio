import Nav from './components/Nav'
import Hero from './components/Hero'
import { About, Education, Skills } from './components/About'
import Projects from './components/Projects'
import Research from './components/Research'
import { Experience, Involvement, Certifications, Contact, Footer } from './components/Sections'

// Section order follows how a recruiter reads a profile:
// who → education → skills → projects → experience → involvement → research → certifications → contact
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
        <Research />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
