import React from 'react'
import { Cpu, Users, Handshake, Package, Rocket, ArrowRight } from 'lucide-react'
import { SITE } from '../site'

const pillars = [
  {
    icon: <Cpu size={24} />,
    category: 'Technology',
    headline: 'Integrated digital platform',
    detail: `${SITE.product} delivers a unified experience for patients, pharmacy partners, and logistics — built for reliability at scale.`,
  },
  {
    icon: <Users size={24} />,
    category: 'Network',
    headline: 'Expanding partner ecosystem',
    detail: 'We continue to grow our network of licensed pharmacies and healthcare partners across Rwanda.',
  },
  {
    icon: <Handshake size={24} />,
    category: 'Partnerships',
    headline: 'International collaboration',
    detail: 'We work with global healthcare companies seeking responsible, structured entry into the Rwandan market.',
  },
  {
    icon: <Package size={24} />,
    category: 'Supply chain',
    headline: 'End-to-end fulfilment',
    detail: 'From product discovery and prescription management to delivery — a complete pharmaceutical access workflow.',
  },
  {
    icon: <Rocket size={24} />,
    category: 'Operations',
    headline: 'Continuous improvement',
    detail: 'Our teams invest in platform quality, partner success, and service delivery across every touchpoint.',
  },
]

export default function Traction() {
  return (
    <section id="traction" className="section-pad bg-gray-50 relative overflow-hidden border-y border-gray-200">
      <div className="container-xl relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center text-green-700 font-bold text-xs tracking-widest uppercase mb-6">
            What We Deliver
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-[1.1] tracking-tight mb-8">
            Built for Impact, <br />Designed to Scale
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-normal">
            A disciplined approach to pharmaceutical access — combining technology, partnerships, and operational excellence.
          </p>
        </div>

        <div className="space-y-6 max-w-4xl mx-auto">
          {pillars.map((item, i) => (
            <div
              key={i}
              className="group relative rounded-xl p-8 md:p-10 bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="relative flex flex-col md:flex-row md:items-start gap-6 md:gap-8">
                <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center text-green-700 shrink-0">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <div className="text-green-700 text-xs font-bold tracking-widest uppercase mb-4">{item.category}</div>
                  <div className="text-gray-900 font-bold text-xl md:text-2xl mb-3">{item.headline}</div>
                  <p className="text-gray-600 text-base md:text-lg leading-relaxed font-normal">{item.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <a href="#contact" className="inline-flex items-center justify-center gap-3 bg-gray-900 text-white font-bold px-10 py-4 rounded hover:bg-gray-800 transition-colors duration-200">
            Start a Conversation
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}
