import React from 'react'
import { Mail, MapPin, Phone, ArrowRight } from 'lucide-react'
import { SITE } from '../site'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Consultation', href: '#consultation' },
  { label: 'FARUMASI', href: '#farumasi' },
  { label: 'Platform', href: '#features' },
  { label: 'Partners', href: '#partners' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 text-white mt-auto">
      <div className="border-b border-gray-800">
        <div className="container-xl py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="font-display text-4xl lg:text-5xl font-bold tracking-tight mb-2">Ready to connect?</div>
              <p className="text-gray-400 text-lg">We work with healthcare companies, pharmacy networks, and institutional partners.</p>
            </div>
            <a href="#contact" className="bg-white text-gray-900 font-bold px-8 py-5 hover:bg-gray-100 transition-colors duration-300 text-xs uppercase tracking-widest shrink-0 flex items-center gap-3">
              Contact Us
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>

      <div className="container-xl py-20 pb-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8 mb-16 border-b border-gray-800 pb-16">
          <div>
            <div className="flex items-center gap-3.5 mb-8">
              <div className="relative flex items-center justify-center w-12 h-12 bg-white">
                <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-gray-900 border-b border-l border-gray-200" />
                <div className="flex items-center -space-x-[1px]">
                  <span className="text-[22px] font-sans font-black text-gray-900">E</span>
                  <span className="text-[22px] font-sans font-black tracking-tighter text-gray-400">PS</span>
                </div>
              </div>
              <div className="leading-none flex flex-col justify-center">
                <div className="font-sans font-extrabold text-[15px] tracking-wide text-white">E-PHARMA SERVICES</div>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="w-3 h-[2px] bg-white" />
                  <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-gray-400">Rwanda</span>
                </div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-sm">{SITE.tagline}</p>
            <div className="flex flex-col gap-2.5">
              <a href={`mailto:${SITE.emails.contact}`} className="flex items-center gap-2 text-gray-400 hover:text-white text-xs transition-colors">
                <Mail size={14} />
                {SITE.emails.contact}
              </a>
              <a href={SITE.phones.tel} className="flex items-center gap-2 text-gray-400 hover:text-white text-xs transition-colors">
                <Phone size={14} />
                {SITE.phones.display}
              </a>
              <div className="flex items-center gap-2 text-gray-400 text-xs">
                <MapPin size={14} />
                {SITE.location}
              </div>
            </div>
          </div>

          <div>
            <div className="font-bold text-white text-[10px] uppercase tracking-widest mb-6 border-b border-gray-800 pb-4">Company</div>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors uppercase tracking-wider text-[11px] font-medium">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-bold text-white text-[10px] uppercase tracking-widest mb-6 border-b border-gray-800 pb-4">{SITE.product}</div>
            <p className="text-gray-400 text-xs leading-relaxed mb-4">
              Our flagship digital health platform for pharmaceutical access in Rwanda.
            </p>
            <a
              href={SITE.farumasi.home}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors uppercase tracking-wider text-[11px] font-medium"
            >
              Visit farumasi.com →
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-gray-500 text-xs">
          <p className="font-medium tracking-wide text-gray-400">
            &copy; {new Date().getFullYear()} E-Pharma Services Rwanda. All rights reserved.
          </p>
          <div className="flex items-center gap-6 font-medium uppercase tracking-widest text-[10px]">
            <a href={SITE.farumasi.privacy} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">Privacy</a>
            <a href={SITE.farumasi.terms} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
