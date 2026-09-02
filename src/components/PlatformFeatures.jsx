import React from 'react'
import { Search, Upload, MessageSquare, ShoppingCart, MapPin, LayoutDashboard, Bike, Brain, ArrowRight } from 'lucide-react'
import { SITE } from '../site'

const features = [
  {
    icon: <Search size={22} />,
    title: 'Medicine discovery',
    desc: 'Search and browse medicines and health products across connected pharmacy partners.',
  },
  {
    icon: <Upload size={22} />,
    title: 'Prescription management',
    desc: 'Secure prescription submission and pharmacist verification workflows.',
  },
  {
    icon: <MessageSquare size={22} />,
    title: 'Pharmacist consultation',
    desc: 'Professional guidance connecting patients with licensed pharmacists.',
  },
  {
    icon: <ShoppingCart size={22} />,
    title: 'Ordering & payments',
    desc: 'Integrated checkout and payment options for a seamless patient experience.',
  },
  {
    icon: <MapPin size={22} />,
    title: 'Delivery coordination',
    desc: 'Order tracking and last-mile delivery from pharmacy to patient.',
  },
  {
    icon: <LayoutDashboard size={22} />,
    title: 'Pharmacy management',
    desc: 'Tools for inventory, orders, and customer management at partner pharmacies.',
  },
  {
    icon: <Bike size={22} />,
    title: 'Logistics network',
    desc: 'Delivery partner interface for efficient fulfilment across Rwanda.',
  },
  {
    icon: <Brain size={22} />,
    title: 'Intelligent analytics',
    desc: 'Data-driven insights for inventory planning and supply optimisation.',
  },
]

export default function PlatformFeatures() {
  return (
    <section id="features" className="section-pad bg-gray-50 border-t border-gray-200">
      <div className="container-xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center text-gray-500 font-bold text-xs tracking-[0.2em] uppercase mb-6">
            Platform Capabilities
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            Everything the Ecosystem Needs.
          </h2>
          <div className="w-12 h-px bg-gray-900 mx-auto mb-6" />
          <p className="text-gray-600 text-lg leading-relaxed">
            {SITE.product} is a comprehensive platform serving every actor in Rwanda&apos;s pharmaceutical supply chain.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-gray-200 bg-white shadow-sm">
          {features.map((feature, i) => (
            <div
              key={i}
              className={`group relative p-8 lg:p-10 hover:bg-gray-900 transition-colors duration-500 border-gray-200
                ${(i + 1) % 4 !== 0 && 'lg:border-r'}
                ${(i + 1) % 2 !== 0 && 'sm:border-r lg:border-r-0'}
                ${i < 4 ? 'border-b lg:border-b' : ''}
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
