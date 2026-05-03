import React from 'react'
import { Mail, MapPin, ArrowRight } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Market Entry', href: '#market-entry' },
  { label: 'FARUMASI', href: '#farumasi' },
  { label: 'Platform Features', href: '#features' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 text-white mt-auto">
      {/* CTA Strip */}
      <div className="border-b border-gray-800">
        <div className="container-xl py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="font-display text-4xl lg:text-5xl font-bold tracking-tight mb-2">Ready to partner with us?</div>
              <p className="text-gray-400 text-lg">Investors, pharmacies, international companies, and ecosystem stakeholders are welcome.</p>
            </div>
            <a href="#contact" className="bg-white text-gray-900 font-bold px-8 py-5 hover:bg-gray-100 transition-colors duration-300 text-xs uppercase tracking-widest shrink-0 flex items-center gap-3">
              Partner With Us
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-xl py-20 pb-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16 border-b border-gray-800 pb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3.5 mb-8">
              {/* Modern Corporate Logo Mark (Footer version) */}
              <div className="relative flex items-center justify-center w-12 h-12 bg-white">
                {/* Structural accent corner */}
                <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-gray-900 border-b border-l border-gray-200"></div>
                
                {/* EPS Typography */}
                <div className="flex items-center -space-x-[1px]">
                  <span className="text-[22px] font-sans font-black text-gray-900">E</span>
                  <span className="text-[22px] font-sans font-black tracking-tighter text-gray-400">PS</span>
                </div>
              </div>

              {/* Corporate Wordmark */}
              <div className="leading-none flex flex-col justify-center">
                <div className="font-sans font-extrabold text-[15px] tracking-wide text-white">
                  E-PHARMA SERVICES
                </div>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="w-3 h-[2px] bg-white"></span>
                  <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-gray-400">
                    Rwanda
                  </span>
                </div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-sm">
              Building smarter healthcare access and pharmaceutical market-entry pathways in Rwanda — powered by FARUMASI.
            </p>
            <div className="flex flex-col gap-2.5">
              <a href="mailto:e.nsabagasa@alustudent.com" className="flex items-center gap-2 text-gray-400 hover:text-white text-xs transition-colors">
                <Mail size={14} />
                e.nsabagasa@alustudent.com
              </a>
              <a href="mailto:nsabagasaniemm3@gmail.com" className="flex items-center gap-2 text-gray-400 hover:text-white text-xs transition-colors">
                <Mail size={14} />
                nsabagasaniemm3@gmail.com
              </a>
              <div className="flex items-center gap-2 text-gray-400 text-xs">
                <MapPin size={14} />
                Kigali, Rwanda
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <div className="font-bold text-white text-[10px] uppercase tracking-widest mb-6 border-b border-gray-800 pb-4">Quick Links</div>
            <ul className="space-y-4">
              {navLinks.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors uppercase tracking-wider text-[11px] font-medium"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div>
            <div className="font-bold text-white text-[10px] uppercase tracking-widest mb-6 border-b border-gray-800 pb-4">FARUMASI Platform</div>
            <ul className="space-y-4">
              {['Medicine Search', 'Prescription Upload', 'Pharmacist Consultation', 'Order Tracking', 'Pharmacy Dashboard', 'Rider Dashboard', 'Admin Center'].map(item => (
                <li key={item} className="text-gray-400 transition-colors uppercase tracking-wider text-[11px] font-medium">{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-gray-500 text-xs">
          <p className="font-medium tracking-wide text-gray-400">
            &copy; {new Date().getFullYear()} E-PHARMA SERVICES RWANDA. BUILT FOR RWANDA. DESIGNED FOR AFRICA.
          </p>
          <div className="flex items-center gap-6 font-medium uppercase tracking-widest text-[10px]">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
