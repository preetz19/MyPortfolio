import About from '../components/About'
import Achievements from '../components/Achievements'
import Certifications from '../components/Certifications'
import Contact from '../components/Contact'
import Education from '../components/Education'
import Experience from '../components/Experience'
import ExtraSections from '../components/ExtraSections'
import Hero from '../components/Hero'
import Languages from '../components/Languages'
import Projects from '../components/Projects'
import Skills from '../components/Skills'

function Home({ onOpenResume }) {
  return (
    <main className="flex-1">
      <Hero onOpenResume={onOpenResume} />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Certifications />
      <Achievements />
      <Languages />
      <ExtraSections />
      <Contact />
    </main>
  )
}

export default Home
