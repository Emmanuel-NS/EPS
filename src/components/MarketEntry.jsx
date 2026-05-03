import React from 'react'
import { Globe, FileSearch, Users, Truck, BarChart3, ShieldCheck, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: <Globe size={22} />,
    title: 'Local Market Intelligence',
    desc: 'Deep understanding of Rwanda\'s pharmaceutical landscape, consumer behaviour, pharmacy networks, and healthcare infrastructure.',
  },
  {
    icon: <FileSearch size={22} />,
    title: 'Regulatory Pathway Guidance',
    desc: 'We support companies in understanding the local regulatory environment and preparing for engagement with the RFDA and relevant authorities.',
  },
  {
    icon: <Users size={22} />,
    title: 'Partner & Pharmacy Engagement',
    desc: 'We facilitate introductions and coordinate with local pharmacies, distributors, and healthcare stakeholders on your behalf.',
  },
  {
    icon: <Truck size={22} />,
    title: 'Distribution Pathway Planning',
    desc: 'We map available distribution channels and help structure a realistic supply chain approach for your product category.',
  },
  {
    icon: <BarChart3 size={22} />,
    title: 'Product Onboarding Strategy',
    desc: 'We assess your product portfolio, advise on market fit, and support the onboarding process including positioning and pricing strategy.',
  },
  {
    icon: <ShieldCheck size={22} />,
    title: 'Responsible Market Entry',
    desc: 'We prioritise compliance and local ecosystem integrity. We do not replace official regulatory authorities — we prepare you to engage with them responsibly.',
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

export default function MarketEntry() {
  return (
    <section id="market-entry" className="section-pad bg-gray-50 border-t border-gray-200">
      <div className="container-xl">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-end mb-20">
          <div>
            <div className="inline-flex items-center text-gray-500 font-bold text-xs tracking-[0.2em] uppercase mb-6">
              Market Entry Support
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-[1.1] tracking-tight">
              Your Gateway into<br />the Rwandan Market.
            </h2>
          </div>
          <div>
            <div className="w-12 h-px bg-gray-900 mb-6"></div>
            <p className="text-gray-600 leading-relaxed text-lg mb-6 font-normal">
              Rwanda represents a growing opportunity for health-tech, pharmaceutical, and healthcare product companies seeking a foothold in Sub-Saharan Africa. We help you enter responsibly, efficiently, and with local credibility.
            </p>
            <div className="bg-white border-l-4 border-gray-900 p-6 shadow-sm">
              <p className="text-gray-900 text-sm leading-relaxed font-semibold">
                "We do not replace official regulatory authorities â€” we provide the necessary local insight, preparation, and operational coordination to ensure your market entry is responsible and completely compliant."
              </p>
            </div>
          </div>
        </div>

        {/* Services grid - Brutalist */}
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
              <div className="w-6 h-[2px] bg-gray-900 mb-4 opacity-20 group-hover:bg-white group-hover:opacity-40 transition-all duration-500"></div>
              <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors duration-500 font-normal">{svc.desc}</p>
            </div>
          ))}
        </div>

        {/* Target sectors - Brutalist block */}
        <div className="bg-gray-900 p-10 md:p-16 text-white relative overflow-hidden">
          {/* Subtle architectural grid pattern background */}
          <div className="absolute inset-0 z-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-gray-400 font-bold text-[10px] tracking-[0.2em] uppercase mb-4">Target Verticals</div>
              <h3 className="font-display font-bold text-3xl lg:text-4xl text-white mb-6 tracking-tight">Who We Work With.</h3>
              <p className="text-gray-400 text-sm lg:text-base leading-relaxed mb-10 max-w-md font-normal">
                We welcome discussions with international and regional companies across a wide range of health-related sectors who are serious about Rwanda as a high-growth market destination.
              </p>
              <a href="#contact" className="inline-flex items-center gap-3 bg-white text-gray-900 font-bold px-8 py-4 hover:bg-gray-200 transition-colors duration-300 text-xs uppercase tracking-widest">
                Start a Conversation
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
