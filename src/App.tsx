import { useCallback, useRef, useState } from "react"
import AboutSection from "./components/AboutSection.tsx"
import ContactModal from "./components/ContactModal.tsx"
import ContactSection from "./components/ContactSection.tsx"
import CreateBand from "./components/CreateBand.tsx"
import ExperienceSection from "./components/ExperienceSection.tsx"
import Hero from "./components/Hero.tsx"
import { ArrowRight } from "./components/icons.tsx"
import Navbar from "./components/Navbar.tsx"
import PageLoader from "./components/PageLoader.tsx"
import ProjectSection from "./components/ProjectSection.tsx"
import SkillSection from "./components/SkillSection.tsx"
import StatsSection from "./components/StatsSection.tsx"
import { experiences, projects, skills } from "./cv"
import useInView from "./hooks/useInView.ts"
import useReveal from "./hooks/useReveal.ts"
import { openDialog, reducedMotion, syncScroll } from "./scroll.ts"

function App() {
  const [ready, setReady] = useState(reducedMotion)
  const contactRef = useRef<HTMLDialogElement>(null)
  const heroVisible = useInView("hero", true)
  useReveal(ready)

  const onLoaded = useCallback(() => {
    setReady(true)
    syncScroll()
  }, [])
  const openContact = () => openDialog(contactRef.current)

  return (
    <>
      {!ready && <PageLoader onDone={onLoaded} />}
      <div inert={!ready}>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-control focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white">Skip to content</a>
        <Navbar onContact={openContact} />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero onContact={openContact} />
          <AboutSection />
          <CreateBand />
          <ExperienceSection experiences={experiences} />
          <ProjectSection projects={projects} />
          <SkillSection skills={skills} />
          <StatsSection />
        </main>
        <ContactSection onContact={openContact} />
        <a href="#hero" aria-label="Back to top" className={`fixed right-5 bottom-5 z-40 size-11 grid place-items-center rounded-full bg-accent text-white shadow-lg transition-all duration-300 ${heroVisible ? "opacity-0 translate-y-4 invisible" : ""}`}>
          <ArrowRight className="-rotate-90 text-lg" />
        </a>
        <ContactModal ref={contactRef} />
      </div>
    </>
  )
}
export default App
