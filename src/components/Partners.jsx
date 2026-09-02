import React from 'react'
import { TrendingUp, Layers, Shield, Globe, ArrowRight } from 'lucide-react'
import { SITE } from '../site'

const highlights = [
  {
    icon: <TrendingUp size={22} />,
    title: 'Market opportunity',
    desc: 'Rwanda presents a growing opportunity for digital health and pharmaceutical distribution — with strong government support for innovation.',
  },
  {
    icon: <Layers size={22} />,
    title: 'Dual capability',
    desc: 'Market-entry advisory and a proprietary digital platform give partners a single point of contact for entering and operating in Rwanda.',
  },
  {
    icon: <Shield size={22} />,
    title: 'Regulatory alignment',
    desc: 'Prescription workflows, licensed pharmacy partnerships, and compliance-aware onboarding are core to how we operate.',
  },
  {
    icon: <Globe size={22} />,
    title: 'Regional vision',
    desc: 'Our infrastructure and partnerships are designed with Rwanda as the foundation and East Africa as the horizon.',
  },
]

export default function Partners() {
  return (
    <section id="partners" className="section-pad bg-gray-900 text-white border-t border-gray-800">
      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <div className="inline-flex items-center text-green-400 font-bold text-[10px] tracking-[0.2em] uppercase mb-6">
              Partners &amp; Stakeholders
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-8">
              Working together to expand access.
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-10">
              {SITE.company} collaborates with international healthcare companies, pharmacy networks, and ecosystem partners who share our commitment to responsible, scalable pharmaceutical access in Rwanda.
            </p>

            <a href="#contact" className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 font-bold px-8 py-4 text-xs uppercase tracking-widest hover:bg-gray-100 transition-colors">
              Partner with us
              <ArrowRight size={14} />
            </a>
          </div>

          <div className="space-y-6">
            {highlights.map((item) => (
              <div key={item.title} className="bg-white/5 border border-white/10 p-6 hover:border-green-500/30 transition-colors">
                <div className="w-11 h-11 bg-green-600/20 text-green-400 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
