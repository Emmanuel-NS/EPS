import React, { useState, useEffect } from 'react'
import { Menu, X, ChevronRight } from 'lucide-react'

import { SITE } from '../site'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Market Entry', href: '#market-entry' },
  { label: 'FARUMASI', href: '#farumasi' },
  { label: 'Investors', href: '#investors' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
          ? 'bg-white shadow-sm border-b border-gray-200'
          : 'bg-black/20'
    }`}>
      <div className="container-xl">
        <div className="flex items-center justify-between h-18 py-4">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3.5 group">
            {/* Modern Corporate Logo Mark */}
            <div className={`relative flex items-center justify-center w-11 h-11 transition-transform duration-300 group-hover:scale-105 ${scrolled ? 'bg-gray-900' : 'bg-white'}`}>
              {/* Structural accent corner */}
              <div className={`absolute top-0 right-0 w-2.5 h-2.5 transition-colors duration-300 ${scrolled ? 'bg-green-500' : 'bg-green-600'}`}></div>
              
              {/* EPS Typography */}
              <div className="flex items-center -space-x-[1px]">
                <span className={`text-[20px] font-sans font-black transition-colors duration-300 ${scrolled ? 'text-white' : 'text-gray-900'}`}>E</span>
                <span className={`text-[20px] font-sans font-black tracking-tighter transition-colors duration-300 ${scrolled ? 'text-green-500' : 'text-green-600'}`}>PS</span>
              </div>
            </div>

            {/* Corporate Wordmark */}
            <div className="leading-none flex flex-col justify-center">
              <div className={`font-sans font-extrabold text-[14px] tracking-wide transition-colors duration-300 ${scrolled ? 'text-gray-900' : 'text-white'}`}>
                E-PHARMA SERVICES
              </div>
              <div className="flex items-center gap-2 mt-1.5">
                <span className={`w-3 h-[2px] transition-colors duration-300 ${scrolled ? 'bg-green-600' : 'bg-green-500'}`}></span>
                <span className={`text-[9px] font-bold tracking-[0.25em] uppercase transition-colors duration-300 ${scrolled ? 'text-gray-500' : 'text-white/80'}`}>
                  Rwanda
                </span>
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-9">
            {navLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                className={`nav-link text-sm font-semibold tracking-wide transition-all duration-300 ${
                  scrolled ? 'text-gray-800 hover:text-green-600' : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a href="#contact" className={`text-sm py-3 px-7 rounded-full font-bold transition-all duration-300 backdrop-blur-md shadow-lg ${
              scrolled 
                ? 'bg-green-600 text-white hover:bg-green-700 hover:shadow-green-900/20' 
                : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
            }`}>
              Partner With Us
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'text-gray-800 hover:bg-gray-100' : 'text-white hover:bg-white/10'
            }`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`lg:hidden transition-all duration-300 overflow-hidden ${open ? 'max-h-96 pb-6' : 'max-h-0'}`}>
          <div className="flex flex-col gap-1 pt-2">
            {navLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                className="text-gray-700 hover:text-green-700 hover:bg-green-50 font-medium px-3 py-2.5 rounded-lg transition-colors"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" className="btn-primary mt-3 justify-center" onClick={() => setOpen(false)}>
              Partner With Us
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
