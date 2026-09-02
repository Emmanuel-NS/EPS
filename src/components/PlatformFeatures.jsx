import React from 'react'
import { Search, Upload, MessageSquare, ShoppingCart, MapPin, LayoutDashboard, Bike, ShieldCheck, Brain, ArrowRight, ExternalLink } from 'lucide-react'
import { SITE } from '../site'

const features = [
  {
    icon: <Search size={22} />,
    title: 'Medicine search & store',
    desc: 'Patients browse medicines, categories, and pharmacy inventory in real time on www.farumasi.com.',
    status: 'live',
    href: `${SITE.farumasi.patient}/store`,
  },
  {
    icon: <Upload size={22} />,
    title: 'Prescription upload',
    desc: 'Secure prescription submission and pharmacist verification before dispensing.',
    status: 'live',
    href: SITE.farumasi.patient,
  },
  {
    icon: <MessageSquare size={22} />,
    title: 'Pharmacist consultation',
    desc: 'In-platform consult workflow connecting patients with licensed pharmacists.',
    status: 'live',
    href: SITE.farumasi.patient,
  },
  {
    icon: <ShoppingCart size={22} />,
    title: 'Checkout & payments',
    desc: 'Cart, order placement, and integrated payment flows for patients and pharmacies.',
    status: 'live',
    href: SITE.farumasi.patient,
  },
  {
    icon: <MapPin size={22} />,
    title: 'Delivery tracking',
    desc: 'Order status and rider assignment from pharmacy dispatch to doorstep.',
    status: 'live',
    href: SITE.farumasi.rider,
  },
  {
    icon: <LayoutDashboard size={22} />,
    title: 'Pharmacy partner portal',
    desc: 'Inventory, orders, staff, and customer management at pharmacy.farumasi.com.',
    status: 'live',
    href: SITE.farumasi.pharmacy,
  },
  {
    icon: <Bike size={22} />,
    title: 'Rider portal',
    desc: 'Delivery task management and route guidance for the logistics network.',
    status: 'live',
    href: SITE.farumasi.rider,
  },
  {
    icon: <ShieldCheck size={22} />,
    title: 'Super admin',
    desc: 'Platform-wide oversight, content, partners, and operational analytics.',
    status: 'live',
    href: SITE.farumasi.admin,
  },
  {
    icon: <Brain size={22} />,
    title: 'AI demand forecasting',
    desc: 'Planned analytics for inventory planning and supply optimisation across the network.',
    status: 'roadmap',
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
            {SITE.product} is a comprehensive platform — not a single-use app — serving every actor in Rwanda&apos;s pharmaceutical supply chain.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-0 border border-gray-200 bg-white shadow-sm">
          {features.map((feature, i) => {
            const inner = (
              <>
                <div className="absolute top-6 right-6">
                  {feature.status === 'live' ? (
                    <span className="inline-flex items-center border border-gray-300 text-gray-500 text-[10px] font-bold uppercase tracking-widest px-3 py-1 group-hover:border-white/20 group-hover:text-gray-400 transition-colors">
                      <span className="w-1.5 h-1.5 bg-gray-400 group-hover:bg-white mr-2 transition-colors" />
                      Live
                    </span>
                  ) : (
                    <span className="inline-flex items-center border border-gray-300 text-gray-500 text-[10px] font-bold uppercase tracking-widest px-3 py-1 group-hover:border-white/20 group-hover:text-gray-400 transition-colors">
                      Roadmap
                    </span>
                  )}
                </div>

                <div className="w-12 h-12 bg-gray-50 flex items-center justify-center text-gray-900 border border-gray-200 mb-6 group-hover:bg-white/10 group-hover:border-white/20 group-hover:text-white transition-colors duration-500">
                  {feature.icon}
                </div>
                <h3 className="font-display font-bold text-gray-900 text-lg mb-3 pr-16 group-hover:text-white transition-colors duration-500 flex items-center gap-2">
                  {feature.title}
                  {feature.href && (
                    <ExternalLink size={14} className="opacity-0 group-hover:opacity-60 transition-opacity shrink-0" />
                  )}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors duration-500">{feature.desc}</p>
              </>
            )

            const className = `group relative p-8 lg:p-10 hover:bg-gray-900 transition-colors duration-500 border-gray-200
                ${(i + 1) % 3 !== 0 && 'lg:border-r'}
                ${(i + 1) % 2 !== 0 && 'sm:border-r lg:border-r-0'}
                ${i < 6 ? 'border-b' : ''}
              `

            if (feature.href) {
              return (
                <a
                  key={i}
                  href={feature.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                >
                  {inner}
                </a>
              )
            }

            return (
              <div key={i} className={className}>
                {inner}
              </div>
            )
          })}
        </div>

        <div className="text-center mt-16 flex flex-wrap items-center justify-center gap-4">
          <a href={SITE.farumasi.patient} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-green-700 text-white font-bold px-8 py-4 hover:bg-green-800 transition-colors duration-300 text-xs uppercase tracking-widest">
            Open patient store
            <ExternalLink size={14} />
          </a>
          <a href="#contact" className="inline-flex items-center gap-3 bg-gray-900 text-white font-bold px-8 py-4 hover:bg-gray-800 transition-colors duration-300 text-xs uppercase tracking-widest">
            Request a demo
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
