import React from 'react'
import { Clock, Eye, TimerOff, ClipboardList, Network, LineChart } from 'lucide-react'

const impacts = [
  {
    icon: <Clock size={22} />,
    stat: 'Faster',
    label: 'Access to Medicines',
    desc: 'Patients find and receive medicines more quickly through a connected search, order, and delivery flow.',
  },
  {
    icon: <Eye size={22} />,
    stat: 'Better',
    label: 'Pharmacy Visibility',
    desc: 'Pharmacies gain online presence and exposure to a wider patient base through the FARUMASI network.',
  },
  {
    icon: <TimerOff size={22} />,
    stat: 'Reduced',
    label: 'Medicine Search Time',
    desc: 'Patients spend less time visiting multiple pharmacies — one platform shows real-time availability across locations.',
  },
  {
    icon: <ClipboardList size={22} />,
    stat: 'Improved',
    label: 'Inventory Planning',
    desc: 'Pharmacy dashboards and future AI analytics help pharmacies manage stock more intelligently and reduce waste.',
  },
  {
    icon: <Network size={22} />,
    stat: 'Stronger',
    label: 'Distribution Ecosystem',
    desc: 'By connecting suppliers, pharmacies, and delivery networks, FARUMASI strengthens the overall pharmaceutical supply chain.',
  },
  {
    icon: <LineChart size={22} />,
    stat: 'Data-Driven',
    label: 'Healthcare Planning',
    desc: 'Aggregated platform data creates a foundation for informed pharmaceutical procurement, policy planning, and health system intelligence.',
  },
]

export default function Impact() {
  return (
    <section id="impact" className="section-pad bg-gray-50 border-t border-gray-200">
      <div className="container-xl">
        <div className="text-center mb-20 max-w-4xl mx-auto">
          <div className="inline-flex items-center text-gray-500 font-bold text-xs tracking-[0.2em] uppercase mb-6">
            Expected Impact
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 leading-[1.1] tracking-tight mb-8">
            What Changes When<br />FARUMASI Scales.
          </h2>
          <div className="w-12 h-px bg-gray-900 mx-auto mb-8"></div>
          <p className="text-gray-600 text-lg leading-relaxed font-normal">
            Our platform is designed to generate meaningful improvements across the entire pharmaceutical access chain — for patients, pharmacies, suppliers, and the health system at large.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border border-gray-200 bg-white">
          {impacts.map((item, i) => (
            <div 
              key={i} 
              className={`bg-white group p-8 lg:p-10 border-gray-200 hover:bg-gray-900 transition-colors duration-500 relative
                ${(i + 1) % 3 !== 0 ? 'lg:border-r' : ''}
                ${i < 3 ? 'lg:border-b' : ''}
                ${(i + 1) % 2 !== 0 ? 'md:border-r lg:border-r-0 lg:border-r-auto' : ''}
                ${i < 4 ? 'md:border-b lg:border-b-0' : ''}
              `}
            >
              {/* Highlight bar that activates on hover */}
              <div className="absolute top-0 left-0 w-full h-1 bg-green-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-900 group-hover:bg-white/10 group-hover:border-white/20 group-hover:text-white transition-colors duration-500 shrink-0">
                  {item.icon}
                </div>
                <div className="font-display font-bold text-gray-900 text-2xl group-hover:text-white tracking-tighter transition-colors duration-500">{item.stat}</div>
              </div>
              <div className="font-bold text-gray-900 text-[10px] tracking-[0.2em] uppercase mb-4 opacity-60 group-hover:text-gray-400 transition-colors duration-500">{item.label}</div>
              <div className="w-6 h-[2px] bg-gray-900 mb-6 opacity-20 group-hover:bg-white group-hover:opacity-40 transition-colors duration-500"></div>
              <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 font-normal transition-colors duration-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
