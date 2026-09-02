import React from 'react'
import { Users, Target, Heart } from 'lucide-react'
import { SITE } from '../site'

const values = [
  {
    icon: <Users size={18} />,
    title: 'People-first',
    text: 'Healthcare access starts with understanding the needs of patients, pharmacists, and partners on the ground.',
  },
  {
    icon: <Target size={18} />,
    title: 'Purpose-driven',
    text: 'Every product decision and partnership is guided by measurable impact on access and quality of care.',
  },
  {
    icon: <Heart size={18} />,
    title: 'Built locally',
    text: 'Our teams combine technical depth with local knowledge — designing systems that work for Rwanda and the region.',
  },
]

export default function Leadership() {
  return (
    <section id="leadership" className="section-pad bg-white border-t border-gray-200">
      <div className="container-xl">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center text-gray-500 font-bold text-[10px] tracking-[0.2em] uppercase mb-6">
            Leadership &amp; Values
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 leading-[1.1] tracking-tight mb-8">
            Committed to better healthcare access.
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            {SITE.company} is led by a multidisciplinary team spanning software engineering, pharmacy, and business operations — united by a shared mission to strengthen pharmaceutical infrastructure in Africa.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-0 border border-gray-200 max-w-5xl mx-auto">
          {values.map((item) => (
            <div key={item.title} className="p-10 bg-white hover:bg-gray-50 transition-colors border-b md:border-b-0 md:border-r last:border-r-0 border-gray-200">
              <div className="w-10 h-10 bg-gray-900 flex items-center justify-center text-white mb-6">
                {item.icon}
              </div>
              <h3 className="font-display font-bold text-gray-900 text-lg mb-3">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
