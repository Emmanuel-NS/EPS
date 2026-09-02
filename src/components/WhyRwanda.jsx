import React from 'react'
import { TrendingUp, Wifi, Stethoscope, Globe2 } from 'lucide-react'

const reasons = [
  {
    icon: <TrendingUp size={24} />,
    title: 'Rwanda\'s Digital Innovation Environment',
    desc: 'Rwanda has consistently demonstrated a strong environment for digital innovation, technology adoption, and health-tech experimentation — supported by a forward-thinking regulatory and government ecosystem.',
  },
  {
    icon: <Stethoscope size={24} />,
    title: 'Fragmented Pharmaceutical Supply',
    desc: 'Medicine access and pharmaceutical supply remain fragmented across Rwanda. Patients face inconsistent availability, limited price transparency, and inefficient distribution chains — a problem FARUMASI is designed to solve.',
  },
  {
    icon: <Wifi size={24} />,
    title: 'Growing Digital Health Acceptance',
    desc: 'Rising smartphone adoption, improved internet connectivity, and increasing consumer comfort with digital services create ideal conditions for a platform-based pharmaceutical access solution.',
  },
  {
    icon: <Globe2 size={24} />,
    title: 'Gateway to Sub-Saharan Africa',
    desc: 'FARUMASI is designed to begin in Rwanda and scale. The platform architecture and consultation framework are built for regional expansion across Sub-Saharan Africa.',
  },
]

const stats = [
  { value: '~14M', label: 'Rwanda Population', sub: 'Growing urban middle class' },
  { value: '75%+', label: 'Mobile Penetration', sub: 'Rising smartphone adoption' },
  { value: 'Top 3', label: 'Africa Innovation Hub', sub: 'Consistently ranked' },
  { value: 'SSA', label: 'Expansion Target', sub: 'Platform built for scale' },
]

export default function WhyRwanda() {
  return (
    <section id="why-rwanda" className="section-pad bg-white border-t border-gray-200">
      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center text-gray-500 font-bold text-[10px] tracking-[0.2em] uppercase mb-6">
              Why Rwanda, Why Now
            </div>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 leading-[1.1] tracking-tight mb-6">
              The Right Country.<br />The Right Moment.
            </h2>
            <div className="w-12 h-px bg-gray-900 mb-8"></div>
            <p className="text-gray-600 leading-relaxed mb-12 text-lg">
              Rwanda offers a unique convergence of digital readiness, healthcare need, and an enabling environment for innovation-led solutions — making it an ideal launchpad for FARUMASI.
            </p>

            <div className="space-y-8 border-l border-gray-200 pl-6">
              {reasons.map((reason, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-900 shrink-0 mt-1">
                    {reason.icon}
                  </div>
                  <div>
                    <div className="font-display font-bold text-gray-900 mb-2 text-base tracking-tight">{reason.title}</div>
                    <p className="text-gray-600 text-sm leading-relaxed">{reason.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats grid */}
          <div className="order-1 lg:order-2">
            <div className="grid grid-cols-2 gap-0 border border-gray-200 bg-gray-50">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className={`bg-white p-8 text-center border-gray-200 hover:bg-gray-900 hover:text-white transition-colors duration-500 group
                    ${(i + 1) % 2 !== 0 ? 'border-r' : ''}
                    ${i < 2 ? 'border-b' : ''}
                  `}
                >
                  <div className="font-display font-bold text-4xl md:text-5xl text-gray-900 group-hover:text-white mb-2 transition-colors duration-500 tracking-tighter">{stat.value}</div>
                  <div className="font-bold text-[11px] uppercase tracking-widest text-gray-500 group-hover:text-gray-400 mb-1 transition-colors duration-500">{stat.label}</div>
                  <div className="text-gray-400 group-hover:text-gray-500 text-[10px] mt-2 transition-colors duration-500">{stat.sub}</div>
                </div>
              ))}
            </div>

            {/* Quote card */}
            <div className="mt-8 bg-gray-900 p-8 lg:p-10 text-white relative">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gray-400"></div>
              <div className="font-display text-2xl font-bold mb-4 tracking-tight leading-snug">
                "Built in Rwanda. Designed for Africa."
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                FARUMASI&apos;s architecture and E-Pharma&apos;s consultation services are built for regional scalability — starting strong in Rwanda, with a clear vision for Sub-Saharan Africa expansion.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
