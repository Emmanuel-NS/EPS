import React from 'react'
import { Globe, FileSearch, Users, Truck, BarChart3, ShieldCheck, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: <Globe size={22} />,
    title: 'Local Market Intelligence',
    desc: 'In-depth analysis of Rwanda\'s pharmaceutical landscape, consumer behaviour, pharmacy networks, and healthcare infrastructure.',
  },
  {
    icon: <FileSearch size={22} />,
    title: 'Regulatory Pathway Guidance',
    desc: 'Consultation on the local regulatory environment and preparation for engagement with the RFDA and relevant authorities.',
  },
  {
    icon: <Users size={22} />,
    title: 'Partner & Pharmacy Engagement',
    desc: 'Facilitated introductions and coordination with local pharmacies, distributors, and healthcare stakeholders.',
  },
  {
    icon: <Truck size={22} />,
    title: 'Distribution Pathway Planning',
    desc: 'Structured advice on distribution channels and supply chain design for your product category.',
  },
  {
    icon: <BarChart3 size={22} />,
    title: 'Product Onboarding Strategy',
    desc: 'Portfolio assessment, market-fit advisory, and support on positioning and pricing strategy.',
  },
  {
    icon: <ShieldCheck size={22} />,
    title: 'Compliance-led Advisory',
    desc: 'We prioritise regulatory integrity and local ecosystem alignment. We advise and prepare — official authorities retain regulatory authority.',
  },
]

const targetSectors = [
  'Pharmaceutical Manufacturers',
  'Supplement Companies',
  'Health-Tech Platforms',
  'Medical Device Distributors',
  'Healthcare Product Brands',
  'Nutraceutical Producers',
]

export default function Consultation() {
  return (
    <section id="consultation" className="section-pad bg-gray-50 border-t border-gray-200">
      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-end mb-20">
          <div>
            <div className="inline-flex items-center text-gray-500 font-bold text-xs tracking-[0.2em] uppercase mb-6">
              Consultation Services
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-[1.1] tracking-tight">
              Expert guidance for<br />Rwanda&apos;s healthcare market.
            </h2>
          </div>
          <div>
            <div className="w-12 h-px bg-gray-900 mb-6" />
            <p className="text-gray-600 leading-relaxed text-lg mb-6 font-normal">
              We provide strategic pharmaceutical and healthcare consultation for international and regional companies exploring Rwanda — from regulatory readiness to partner engagement and go-to-market planning.
            </p>
            <div className="bg-white border-l-4 border-gray-900 p-6 shadow-sm">
              <p className="text-gray-900 text-sm leading-relaxed font-semibold">
                &ldquo;Our role is advisory. We bring local insight, preparation, and operational coordination so your organisation can engage the Rwandan market responsibly and with confidence.&rdquo;
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-gray-200 bg-white mb-20">
          {services.map((svc, i) => (
            <div
              key={i}
              className={`group p-8 lg:p-10 hover:bg-gray-900 transition-colors duration-500 border-gray-200
                ${i !== 0 && i !== 3 ? 'md:border-l' : ''}
                ${i < 3 ? 'border-b' : ''}
              `}
            >
              <div className="w-12 h-12 bg-gray-50 flex items-center justify-center text-gray-900 group-hover:bg-white/10 group-hover:text-white transition-colors duration-500 mb-6 border border-gray-200 group-hover:border-white/20">
                {svc.icon}
              </div>
              <h3 className="font-display font-bold text-gray-900 text-xl tracking-tight mb-4 group-hover:text-white transition-colors duration-500">{svc.title}</h3>
              <div className="w-6 h-[2px] bg-gray-900 mb-4 opacity-20 group-hover:bg-white group-hover:opacity-40 transition-all duration-500" />
              <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors duration-500 font-normal">{svc.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-gray-900 p-10 md:p-16 text-white relative overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-gray-400 font-bold text-[10px] tracking-[0.2em] uppercase mb-4">Industries we advise</div>
              <h3 className="font-display font-bold text-3xl lg:text-4xl text-white mb-6 tracking-tight">Who we consult for.</h3>
              <p className="text-gray-400 text-sm lg:text-base leading-relaxed mb-10 max-w-md font-normal">
                We work with international and regional organisations across health-related sectors seeking informed, structured guidance on operating in Rwanda.
              </p>
              <a href="#contact" className="inline-flex items-center gap-3 bg-white text-gray-900 font-bold px-8 py-4 hover:bg-gray-200 transition-colors duration-300 text-xs uppercase tracking-widest">
                Book a consultation
                <ArrowRight size={14} />
              </a>
            </div>
            <div className="flex flex-wrap gap-2">
              {targetSectors.map((sector, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-bold uppercase tracking-wider px-5 py-3 hover:bg-white hover:text-gray-900 transition-colors duration-300 cursor-default">
                  {sector}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
