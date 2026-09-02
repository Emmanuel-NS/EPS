import React from 'react'
import { MapPin, Cpu, Users, Globe } from 'lucide-react'
import { SITE } from '../site'

const creds = [
  {
    icon: <MapPin size={20} />,
    label: 'Rwanda-based health-tech',
    desc: 'Headquartered in Kigali — built for East Africa\'s digital health opportunity',
  },
  {
    icon: <Cpu size={20} />,
    label: 'Production platform',
    desc: `${SITE.product} live at farumasi.com — patient, pharmacy, rider & admin portals`,
  },
  {
    icon: <Users size={20} />,
    label: 'Growing pharmacy network',
    desc: 'Licensed pharmacies onboarding through the partner portal',
  },
  {
    icon: <Globe size={20} />,
    label: 'International pipeline',
    desc: 'Market-entry discussions with UK and India health companies',
  },
]

export default function CredibilityStrip() {
  return (
    <section className="relative bg-gray-900 border-b border-gray-900 border-t-[0.5rem] border-white">
      <div
        className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1587393842940-025a40bf38f8?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center"
        style={{ opacity: 0.15, mixBlendMode: 'luminosity' }}
      />
      <div className="absolute inset-0 z-0 bg-gray-900/60 backdrop-blur-[2px]" />

      <div className="container-xl relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {creds.map((item, i) => (
            <div key={i} className="flex items-center gap-4 py-8 px-4 lg:px-10 hover:bg-white/5 transition-colors duration-300">
              <div className="text-gray-400 shrink-0">
                {item.icon}
              </div>
              <div className="flex flex-col justify-center">
                <div className="font-display font-bold text-white text-sm tracking-wide mb-1">{item.label}</div>
                <div className="text-gray-400 text-xs font-normal leading-snug line-clamp-2">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
