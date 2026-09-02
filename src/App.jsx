import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CredibilityStrip from './components/CredibilityStrip'
import About from './components/About'
import TwoPillars from './components/TwoPillars'
import Consultation from './components/Consultation'
import Farumasi from './components/Farumasi'
import PlatformFeatures from './components/PlatformFeatures'
import Traction from './components/Traction'
import WhyRwanda from './components/WhyRwanda'
import Impact from './components/Impact'
import Leadership from './components/Leadership'
import Partners from './components/Partners'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.12 }
    )

    const revealEls = document.querySelectorAll('.reveal')
    revealEls.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <CredibilityStrip />
        <About />
        <TwoPillars />
        <Consultation />
        <Farumasi />
        <PlatformFeatures />
        <Traction />
        <Partners />
        <WhyRwanda />
        <Impact />
        <Leadership />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
