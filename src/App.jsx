import React, { useEffect } from 'react'
import { SITE } from './site'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CredibilityStrip from './components/CredibilityStrip'
import About from './components/About'
import TwoPillars from './components/TwoPillars'
import MarketEntry from './components/MarketEntry'
import Farumasi from './components/Farumasi'
import PlatformFeatures from './components/PlatformFeatures'
import Traction from './components/Traction'
import WhyRwanda from './components/WhyRwanda'
import Impact from './components/Impact'
import Founder from './components/Founder'
import Investors from './components/Investors'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  // Scroll reveal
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
        <MarketEntry />
        <Farumasi />
        <PlatformFeatures />
        <Traction />
        <Investors />
        <WhyRwanda />
        <Impact />
        <Founder />
        <Contact />
      </main>
      <Footer />

      {/* Sticky Social Icons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <a 
          href={SITE.social.linkedIn} 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-12 h-12 bg-[#0077b5] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300"
          aria-label="LinkedIn"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
          </svg>
        </a>
        <a 
          href={SITE.phones.whatsappHref} 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-12 h-12 bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300"
          aria-label="WhatsApp"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.322.101.144.453.712 1.053 1.205.776.637 1.36.812 1.503.898.144.086.231.072.317-.029l.355-.423c.115-.144.23-.116.361-.072.13.044.821.39 1.962.65.115.029.188.043.216.065.029.022.029.289-.115.694z"/>
            <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-.004 18.95c-1.218 0-2.408-.316-3.454-.913l-3.87 1.018 1.034-3.771c-.657-1.091-1.004-2.355-1.004-3.642 0-4.004 3.258-7.262 7.265-7.262 3.996 0 7.256 3.268 7.256 7.268.001 4.005-3.256 7.267-7.227 7.302z"/>
          </svg>
        </a>
      </div>
    </div>
  )
}
