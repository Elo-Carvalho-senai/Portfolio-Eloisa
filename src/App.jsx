import SkipLink from './components/SkipLink'
import SideNav from './components/SideNav'
import HeroSection from './components/HeroSection'
import ProjectsSection from './components/ProjectsSection'
import LaboratorySection from './components/LaboratorySection'
import SkillsSection from './components/SkillsSection'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'

function App() {
  return (
    <div className="paper-grain min-h-screen bg-paper text-ink">
      <SkipLink />
      <SideNav />

      <main
        id="conteudo-principal"
        tabIndex={-1}
        className="mx-auto max-w-6xl px-6 focus:outline-none sm:px-10 md:pl-24 md:pr-12 lg:pl-28 lg:pr-16"
      >
        <HeroSection />
        <ProjectsSection />
        <LaboratorySection />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>
    </div>
  )
}

export default App
