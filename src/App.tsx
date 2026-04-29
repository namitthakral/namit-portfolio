import TechUniverse from "./components/tech-universe/tech-universe"
import { Starfield } from "./components/starfield/starfield"
import { GlobalParticles } from "./components/global-particles/global-particles"
import { Hero } from "./components/hero/hero"
import { About } from "./components/about/about"
import { Projects } from "./components/projects/projects"
import { Contact } from "./components/contact/contact"

import "./App.css"

function App() {
  return (
    <div className="app">
      <Starfield />
      <GlobalParticles />
      <Hero />
      <About />
      <TechUniverse />
      <Projects />
      <Contact />
    </div>
  )
}

export default App
