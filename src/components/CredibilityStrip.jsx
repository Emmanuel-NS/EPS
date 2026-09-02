import React from 'react'
import { MapPin, Building2, Globe, Shield } from 'lucide-react'

const creds = [
  {
    icon: <MapPin size={20} />,
    label: 'Rwanda Headquarters',
    desc: 'Operating from Kigali with deep local market expertise',
  },
  {
    icon: <Building2 size={20} />,
    label: 'Integrated Services',
    desc: 'Healthcare consultation and digital health infrastructure under one roof',
  },
  {
    icon: <Globe size={20} />,
    label: 'Regional Focus',
    desc: 'Built for Rwanda, designed to scale across East Africa',
  },
  {
    icon: <Shield size={20} />,
    label: 'Compliance-First',
    desc: 'Regulatory-aware operations aligned with national health standards',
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
              <div className="text-gray-400 shrink-0">{item.icon}</div>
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
