import React from 'react'
import { Search, MessageSquare, Tags, Sparkles, BookOpen, Accessibility, ArrowRight } from 'lucide-react'
import { SITE } from '../site'

const features = [
  {
    icon: <Search size={22} />,
    title: 'Medicine discovery',
    desc: 'Find OTC and prescription-required medicines in one place — search by name, category, or need across verified pharmacy partners.',
  },
  {
    icon: <MessageSquare size={22} />,
    title: 'Pharmacist consultation',
    desc: 'Speak with licensed pharmacists for professional guidance on medicines, dosages, alternatives, and safe use.',
  },
  {
    icon: <Tags size={22} />,
    title: 'Digital labeling',
    desc: 'Clear, structured product information — ingredients, directions, warnings, and regulatory details — available before you order.',
  },
  {
    icon: <Sparkles size={22} />,
    title: 'Smart pharmacy matching',
    desc: 'Intelligent recommendations connect you with the best-match pharmacy for stock availability, location, and fulfilment speed.',
  },
  {
    icon: <BookOpen size={22} />,
    title: 'Health education & messaging',
    desc: 'Timely health tips, medicine reminders, and educational content to support informed decisions beyond the checkout.',
  },
  {
    icon: <Accessibility size={22} />,
    title: 'Accessible by design',
    desc: 'Built for inclusive access — including screen-reader support — so more patients can navigate care independently.',
  },
]

export default function PlatformFeatures() {
  return (
    <section id="features" className="section-pad bg-gray-50 border-t border-gray-200">
      <div className="container-xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center text-gray-500 font-bold text-xs tracking-[0.2em] uppercase mb-6">
            What {SITE.product} Delivers
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            Care that goes beyond the counter.
          </h2>
          <div className="w-12 h-px bg-gray-900 mx-auto mb-6" />
          <p className="text-gray-600 text-lg leading-relaxed">
            {SITE.product} is designed around what patients and partners need most — discovery, guidance, clarity, and access.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-0 border border-gray-200 bg-white shadow-sm">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`group relative p-8 lg:p-10 hover:bg-gray-900 transition-colors duration-500 border-gray-200
                ${(i + 1) % 3 !== 0 && 'lg:border-r'}
                ${(i + 1) % 2 !== 0 && 'sm:border-r lg:border-r-0'}
                ${i < 3 ? 'border-b' : ''}
              `}
            >
              <div className="w-12 h-12 bg-gray-50 flex items-center justify-center text-gray-900 border border-gray-200 mb-6 group-hover:bg-white/10 group-hover:border-white/20 group-hover:text-white transition-colors duration-500">
                {feature.icon}
              </div>
              <h3 className="font-display font-bold text-gray-900 text-lg mb-3 group-hover:text-white transition-colors duration-500">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors duration-500">{feature.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <a href="#contact" className="inline-flex items-center gap-3 bg-gray-900 text-white font-bold px-8 py-4 hover:bg-gray-800 transition-colors duration-300 text-xs uppercase tracking-widest">
            Request information
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
