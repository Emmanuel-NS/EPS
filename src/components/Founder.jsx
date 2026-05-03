import React from 'react'
import { Code2, Brain, Layers, Heart, ExternalLink } from 'lucide-react'

const highlights = [
  {
    icon: <Code2 size={18} />,
    text: 'Software engineer specialising in machine learning and health-tech solutions',
  },
  {
    icon: <Layers size={18} />,
    text: 'Technical lead behind FARUMASI\'s multi-role platform architecture',
  },
  {
    icon: <Brain size={18} />,
    text: 'Previously technical lead for RANDA Plus — a pan-African movie streaming platform',
  },
  {
    icon: <Heart size={18} />,
    text: 'Passionate about improving healthcare access through secure, scalable digital systems',
  },
]

export default function Founder() {
  return (
    <section id="founder" className="section-pad bg-white border-t border-gray-200">
      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center max-w-6xl mx-auto">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center text-gray-500 font-bold text-[10px] tracking-[0.2em] uppercase mb-6">
              Leadership
            </div>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 leading-[1.1] tracking-tight mb-8">
              Founded on Technical Depth &amp; Mission.
            </h2>
            <div className="w-12 h-px bg-gray-900 mb-8"></div>
            <p className="text-gray-600 leading-relaxed max-w-xl mb-12 text-lg font-normal">
              E-Pharma Services Rwanda was founded by a software engineer with a strong conviction that health systems in Africa deserve the same quality of digital infrastructure available elsewhere â€” built locally, for local needs.
            </p>

            <div className="space-y-6 mb-12 border-l border-gray-200 pl-6">
              {highlights.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gray-50 flex items-center justify-center text-gray-900 shrink-0 border border-gray-200">
                    {item.icon}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mt-1 font-medium">{item.text}</p>
                </div>
              ))}
            </div>

            <a href="#contact" className="inline-flex items-center gap-3 bg-gray-900 text-white font-bold px-8 py-4 hover:bg-gray-800 transition-colors duration-300 text-xs uppercase tracking-widest">
              Connect with Us
              <ExternalLink size={14} />
            </a>
          </div>

          {/* Founder card - Brutalist Profile Block */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="bg-gray-50 border border-gray-200 p-2 max-w-md w-full relative group">
              <div className="bg-white border border-gray-200 p-10 relative overflow-hidden transition-transform duration-500 group-hover:-translate-y-2 group-hover:-translate-x-2 group-hover:shadow-[8px_8px_0px_0px_rgba(17,24,39,1)]">
                {/* Avatar / Profile Image */}
                <div className="w-24 h-24 rounded-full overflow-hidden mb-8 bg-gray-100 shadow-sm border border-gray-200">
                  <img 
                    src="/profile.jpeg" 
                    alt="Emmanuel Nsabagasani" 
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="mb-2 font-display font-bold text-2xl tracking-tight text-gray-900">Emmanuel Nsabagasani</div>
                <div className="text-gray-900 font-bold text-xs uppercase tracking-widest mb-1 opacity-60">Founder &amp; Technical Lead</div>
                <div className="text-gray-500 text-[11px] uppercase tracking-wider mb-8">E-Pharma Services Rwanda / FARUMASI</div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-10 pb-8 border-b border-gray-200">
                  {['Machine Learning', 'Health-Tech', 'Platform Architecture', 'Rwanda'].map(tag => (
                    <span key={tag} className="border border-gray-200 bg-white text-gray-600 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider">{tag}</span>
                  ))}
                </div>

                {/* Quote */}
                <div className="bg-gray-900 p-6 relative">
                  <div className="absolute top-0 left-0 w-1 h-full bg-green-500"></div>
                  <div className="font-serif italic text-white text-base leading-snug mb-3">
                    "Healthcare access is not a luxury. FARUMASI is our contribution to making it a reality in Rwanda."
                  </div>
                  <div className="text-gray-400 font-bold text-[10px] uppercase tracking-widest">— Emmanuel Nsabagasani</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
