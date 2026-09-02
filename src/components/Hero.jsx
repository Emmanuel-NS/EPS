import React from 'react'
import { Play, ArrowRight, ChevronDown, ExternalLink } from 'lucide-react'
import { SITE } from '../site'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col">
      <div className="relative flex-1 flex items-center justify-center overflow-hidden min-h-screen">
        <div className="absolute inset-0 z-0 overflow-hidden bg-gray-900">
          <iframe
            className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-80"
            src="https://www.youtube.com/embed/FZd9ve0tFBE?autoplay=1&mute=1&controls=0&loop=1&playlist=FZd9ve0tFBE&start=130&end=150&playsinline=1&modestbranding=1&rel=0&disablekb=1&iv_load_policy=3"
            allow="autoplay; encrypted-media"
            frameBorder="0"
            title="FARUMASI platform overview"
          />
          <div className="absolute inset-0 bg-gray-900/80" />
        </div>

        <div className="relative z-10 container-xl flex flex-col items-center text-center text-white pt-40 pb-32 px-4">
          <div className="max-w-5xl mx-auto flex flex-col items-center">
            <div className="inline-flex items-center gap-3 bg-green-700 text-white text-xs font-bold tracking-widest uppercase px-5 py-2.5 rounded-full mb-10 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-white" />
              Rwanda-Based Health-Tech
            </div>

            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold leading-[1.05] tracking-tight mb-8 animate-fade-up text-white">
              Redefining Healthcare <br className="hidden md:block" />
              <span className="text-green-400">Infrastructure</span> in Rwanda
            </h1>

            <p className="text-lg md:text-2xl text-gray-200 leading-relaxed font-normal mb-12 max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: '0.15s' }}>
              {SITE.company} bridges pharmaceutical market entry with {SITE.product} — our live digital platform connecting patients, verified pharmacies, delivery riders, and international suppliers.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-5 justify-center animate-fade-up w-full sm:w-auto" style={{ animationDelay: '0.3s' }}>
              <a
                href={SITE.farumasi.patient}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white text-gray-900 font-bold px-9 py-4 rounded-full hover:bg-gray-100 transition-colors duration-200 text-base"
              >
                <Play size={20} className="text-green-700" fill="currentColor" />
                Try {SITE.product} Live
                <ExternalLink size={16} className="opacity-60" />
              </a>
              <a href="#investors" className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-transparent border-2 border-white/40 text-white font-bold px-9 py-4 rounded-full hover:border-white hover:bg-white/10 transition-colors duration-200 text-base">
                For Investors
                <ArrowRight size={18} />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-white/60 text-sm animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <a href={SITE.farumasi.patient} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors font-mono text-green-300">
                www.farumasi.com
              </a>
              <span aria-hidden>·</span>
              <span>Patient · Pharmacy · Rider · Admin portals live</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/50 animate-bounce">
          <ChevronDown size={28} />
        </div>
      </div>
    </section>
  )
}
