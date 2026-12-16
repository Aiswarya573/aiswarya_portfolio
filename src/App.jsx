import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ProjectDetails from './pages/ProjectDetails.jsx'
import Certificates from './components/Certificates.jsx'
import Achievements from './components/Achievements.jsx'

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Certificates />
      <Achievements />
      <Contact />
    </>
  )
}

export default function App() {
  const [theme, setTheme] = useState('dark')

  return (
    <div data-theme={theme} className="min-h-screen">
      <Navbar theme={theme} setTheme={setTheme} />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}
