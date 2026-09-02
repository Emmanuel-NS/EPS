import React from 'react'
import { Globe, Smartphone, ArrowRight, CheckCircle2 } from 'lucide-react'

const pillars = [
  {
    icon: <Globe size={24} />,
    tag: 'Consultation Pillar',
    title: 'Healthcare Consultation',
    desc: 'Strategic advisory for international and regional healthcare companies navigating Rwanda\'s pharmaceutical and regulatory landscape.',
    features: [
      'Regulatory pathway guidance',
      'Go-to-market strategy & positioning',
      'Distribution pathway planning',
      'Local ecosystem onboarding',
    ],
    cta: { label: 'Learn More', href: '#consultation' },
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=2000'
  },
  {
    icon: <Smartphone size={24} />,
    tag: 'Digital Pillar',
    title: 'FARUMASI Platform',
    desc: 'Our flagship digital health platform — connecting patients to medicines, pharmacists, and the right pharmacy at the right time.',
    features: [
      'OTC & prescription medicine discovery',
      'Pharmacist consultation & digital labeling',
      'AI-powered pharmacy matching',
      'Health education & accessible design',
    ],
    cta: { label: 'Explore Platform', href: '#farumasi' },
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=2000'
  },
]

export default function TwoPillars() {
  return (
    <section id="pillars" className="section-pad bg-gray-50 border-t border-gray-200">
      <div className="container-xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center text-gray-500 font-bold text-xs tracking-widest uppercase mb-4">
            Our Business Model
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-none tracking-tight mb-6">
            Two Pillars.
            <br />One Ecosystem.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {pillars.map((pillar, i) => (
            <div
              key={i}
              className="group relative bg-gray-900 overflow-hidden shadow-xl min-h-[650px] flex flex-col justify-end"
            >
              {/* Real Photographic Background */}
              <div 
                className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{ backgroundImage: `url(${pillar.image})` }}
              ></div>
              {/* Complex overlay for legibility */}
              <div className="absolute inset-0 z-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-gray-900/10 transition-opacity duration-500 group-hover:opacity-90"></div>

              {/* Content Block overlay */}
              <div className="relative z-10 p-10 lg:p-14 text-white">
                <div className="flex items-center justify-between border-b border-white/20 pb-6 mb-8">
                  <div className="flex items-center gap-4">
                    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-none text-white">
                      {pillar.icon}
                    </div>
                    <span className="text-xs font-bold tracking-[0.2em] uppercase text-white/70">{pillar.tag}</span>
                  </div>
                </div>

                <h3 className="text-3xl font-display font-bold text-white mb-4 tracking-tight drop-shadow-md">{pillar.title}</h3>
                <p className="text-gray-300 leading-relaxed text-sm mb-8 font-normal max-w-sm">{pillar.desc}</p>

                <div className="space-y-3 mb-10">
                  {pillar.features.map((feat, j) => (
                    <div key={j} className="flex items-start gap-4">
                      {/* Heavy architectural structural line */}
                      <div className="w-2 h-[2px] bg-white mt-2.5 opacity-50 shrink-0"></div>
                      <span className="text-gray-100 text-sm font-normal">{feat}</span>
                    </div>
                  ))}
                </div>

                <a href={pillar.cta.href} className="inline-flex items-center gap-3 bg-white text-gray-900 font-bold px-8 py-4 hover:bg-gray-100 transition-colors duration-300 text-xs uppercase tracking-widest">
                  {pillar.cta.label}
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
