import React from 'react'
import { User, Building2, Bike, Package, Brain, ArrowRight, ExternalLink } from 'lucide-react'
import { SITE } from '../site'

const userGroups = [
  {
    icon: <User size={22} />,
    title: 'Patients',
    desc: 'Search medicines, upload prescriptions, consult pharmacists, pay via MoMo or card, and track delivery — on web and Android.',
    link: SITE.farumasi.patient,
  },
  {
    icon: <Building2 size={22} />,
    title: 'Pharmacies',
    desc: 'Manage inventory, receive orders, verify prescriptions, and fulfil through the partner portal at pharmacy.farumasi.com.',
    link: SITE.farumasi.pharmacy,
  },
  {
    icon: <Bike size={22} />,
    title: 'Delivery Riders',
    desc: 'Accept delivery tasks, navigate routes, and update order status in real time via the rider portal.',
    link: SITE.farumasi.rider,
  },
  {
    icon: <Package size={22} />,
    title: 'Suppliers & Manufacturers',
    desc: 'Enter Rwanda through E-Pharma market-entry services and connect with onboarded pharmacies for distribution.',
    link: '#market-entry',
  },
  {
    icon: <Brain size={22} />,
    title: 'Platform Operations',
    desc: 'Super-admin tools for catalogue, compliance, payments, content, and nationwide pharmacy onboarding.',
    link: SITE.farumasi.admin,
  },
]

export default function Farumasi() {
  return (
    <section id="farumasi" className="section-pad bg-white border-t border-gray-200">
      <div className="container-xl">
        <div className="text-center mb-20 max-w-4xl mx-auto">
          <div className="inline-flex items-center text-gray-500 font-bold text-xs tracking-[0.2em] uppercase mb-6">
            Flagship Digital Initiative
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-gray-900 leading-[1.1] tracking-tight mb-8">
            {SITE.product} Platform
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed font-normal">
            A live pharmaceutical access platform connecting patients, pharmacies, delivery networks, and suppliers — improving medicine availability, pharmacist consultation, and last-mile delivery across Rwanda.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 mb-24 items-start">
          <div className="lg:col-span-8 flex flex-col pt-8">
            <div className="text-gray-900 font-bold text-xs uppercase tracking-widest mb-4">
              Patient portal — desktop
            </div>
            <div className="flex flex-col items-center h-full">
              <div className="bg-gray-100 rounded-xl border border-gray-300 shadow-xl overflow-hidden flex flex-col w-full">
                <div className="bg-gray-200 border-b border-gray-300 py-3 px-4 flex items-center gap-2 shrink-0">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                  <div className="mx-auto bg-white border border-gray-300 h-6 w-1/2 rounded text-[10px] text-gray-400 flex items-center justify-center font-mono">
                    www.farumasi.com
                  </div>
                </div>
                <div className="relative group flex-1 bg-white border-b-[16px] border-gray-200 overflow-hidden flex items-start justify-center">
                  <img
                    src="/web loyout.png"
                    alt="FARUMASI patient portal on desktop"
                    className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
              </div>
              <div className="w-24 h-12 bg-gradient-to-b from-gray-300 to-gray-200 border-x border-gray-400 shadow-inner" />
              <div className="w-48 sm:w-64 h-3 bg-gray-300 border border-gray-400 rounded-t-lg shadow-md" />
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col pt-8">
            <div className="text-gray-900 font-bold text-xs uppercase tracking-widest mb-4">
              Patient app — mobile
            </div>
            <div className="flex justify-center h-full">
              <div className="relative w-full max-w-[280px] bg-gray-900 rounded-[2.5rem] border-[10px] border-gray-900 shadow-2xl overflow-hidden group h-full">
                <div className="absolute top-0 inset-x-0 h-6 bg-gray-900 z-20 rounded-b-xl mx-auto w-[40%]" />
                <div className="relative w-full h-full bg-white overflow-hidden rounded-[2rem] flex items-start justify-center">
                  <img
                    src="/app loyout.jpeg"
                    alt="FARUMASI patient mobile app"
                    className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6 border-t border-gray-200 pt-20">
          <div className="inline-flex items-center gap-4 mb-12">
            <div className="w-12 h-px bg-gray-900" />
            <h3 className="font-bold text-[11px] tracking-[0.2em] uppercase text-gray-900">
              Multi-Stakeholder Ecosystem
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-0 divide-y sm:divide-y-0 lg:divide-x divide-gray-200 border-x border-gray-200 mt-8">
            {userGroups.map((group) => (
              <a
                key={group.title}
                href={group.link}
                target={group.link.startsWith('http') ? '_blank' : undefined}
                rel={group.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="bg-white p-8 hover:bg-gray-50 transition-colors duration-300 block group/card"
              >
                <div className="w-12 h-12 bg-gray-900 flex items-center justify-center text-white mb-8 group-hover/card:bg-green-700 transition-colors">
                  {group.icon}
                </div>
                <div className="font-display font-bold text-gray-900 text-sm mb-3 uppercase tracking-wide flex items-center gap-1">
                  {group.title}
                  {group.link.startsWith('http') && <ExternalLink size={12} className="opacity-40" />}
                </div>
                <p className="text-gray-500 text-xs leading-relaxed">{group.desc}</p>
              </a>
            ))}
          </div>
        </div>

        <div className="text-center mt-20 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#features" className="btn-primary px-8 py-4">
            Platform capabilities
            <ArrowRight size={16} />
          </a>
          <a
            href={SITE.farumasi.patient}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-gray-700 font-bold text-xs uppercase tracking-widest hover:text-green-700 transition-colors"
          >
            Open live store
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
