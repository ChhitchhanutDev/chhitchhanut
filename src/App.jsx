import Navbar from './features/navbar'
import Hero from './features/hero'
import About from './features/about'
import Experience from './features/experience'
import Projects from './features/projects'
import Credentials from './features/credentials'
import Contact from './features/contact'
import Footer from './features/footer'
import { SECTIONS, stageOf } from './config/sections'

// Section order, ids and nav labels live in config/sections.js.
const COMPONENTS = {
  home: Hero,
  about: About,
  experience: Experience,
  projects: Projects,
  credentials: Credentials,
  contact: Contact,
}

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[6px] focus:border-[1.5px] focus:border-ink focus:bg-folder focus:px-3 focus:py-2 focus:font-mono focus:text-sm"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="mx-auto flex max-w-6xl flex-col gap-20 px-4 pt-8 sm:gap-24 sm:px-6 sm:pt-10">
        {SECTIONS.map(({ id }, i) => {
          const Section = COMPONENTS[id]
          return <Section key={id} id={id} stage={stageOf(i)} />
        })}
      </main>
      <Footer />
    </>
  )
}
