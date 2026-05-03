import React from 'react'
import { Play, ArrowRight, ChevronDown } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col">
      {/* Video background */}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden min-h-screen">
        {/* Video */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-gray-900">
          <iframe 
            className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-80"
            src="https://www.youtube.com/embed/FZd9ve0tFBE?autoplay=1&mute=1&controls=0&loop=1&playlist=FZd9ve0tFBE&start=130&end=150&playsinline=1&modestbranding=1&rel=0&disablekb=1&iv_load_policy=3"
            allow="autoplay; encrypted-media"
            frameBorder="0"
            title="Background Video"
          ></iframe>
          {/* Solid dark overlay for premium contrast */}
          <div className="absolute inset-0 bg-gray-900/80" />
        </div>

        {/* Hero content */}
        <div className="relative z-10 container-xl flex flex-col items-center text-center text-white pt-40 pb-32 px-4">
          <div className="max-w-5xl mx-auto flex flex-col items-center">
            {/* Solid Corporate Badge */}
            <div className="inline-flex items-center gap-3 bg-green-700 text-white text-xs font-bold tracking-widest uppercase px-5 py-2.5 rounded-full mb-10 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-white"></span>
              Rwanda-Based Health-Tech
            </div>

            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold leading-[1.05] tracking-tight mb-8 animate-fade-up text-white">
              Redefining Healthcare <br className="hidden md:block" />
              <span className="text-green-400">Infrastructure</span> in Rwanda
            </h1>

            <p className="text-lg md:text-2xl text-gray-200 leading-relaxed font-normal mb-12 max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: '0.15s' }}>
              Bridging robust pharmaceutical market entry with FARUMASI — our comprehensive AI-driven ecosystem connecting patients, pharmacies, and global suppliers.
            </p>

            {/* Solid CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-5 justify-center animate-fade-up w-full sm:w-auto" style={{ animationDelay: '0.3s' }}>
              <a href="#farumasi" className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white text-gray-900 font-bold px-9 py-4 rounded-full hover:bg-gray-100 transition-colors duration-200 text-base">
                <Play size={20} className="text-green-700" fill="currentColor" />
                Experience FARUMASI
              </a>
              <a href="#contact" className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-transparent border-2 border-white/40 text-white font-bold px-9 py-4 rounded-full hover:border-white hover:bg-white/10 transition-colors duration-200 text-base">
                Partner With Us
              </a>
            </div>

            {/* Platform label */}
            <div className="mt-8 inline-flex items-center gap-2 text-white/60 text-sm animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <span className="font-mono text-green-300">FARUMASI</span>
              <span>demo preview above</span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/50 animate-bounce">
          <ChevronDown size={28} />
        </div>
      </div>
    </section>
  )
}
