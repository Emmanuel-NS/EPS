import React from 'react'
import { Cpu, Users, Handshake, Package, Rocket, ArrowRight } from 'lucide-react'
import { SITE } from '../site'

const tractionItems = [
  {
    icon: <Cpu size={24} />,
    category: 'Technology',
    headline: 'Live multi-portal platform',
    detail: `${SITE.product} is deployed in production — patient store, pharmacy partner portal, rider app, and super-admin operations — on farumasi.com.`,
    tag: 'Live product',
    tagColor: 'bg-green-100 text-green-700',
  },
  {
    icon: <Users size={24} />,
    category: 'Pharmacy network',
    headline: 'Partner onboarding in progress',
    detail: 'Licensed pharmacies are joining the ecosystem through the partner portal, expanding inventory visibility and fulfilment capacity across Kigali.',
    tag: 'Market adoption',
    tagColor: 'bg-blue-100 text-blue-700',
  },
  {
    icon: <Handshake size={24} />,
    category: 'International pipeline',
    headline: 'OMC Group (UK) — contract-stage discussions',
    detail: 'Active business development with OMC Group to explore a structured market-entry pathway for international health products into Rwanda.',
    tag: 'In discussion',
    tagColor: 'bg-purple-100 text-purple-700',
  },
  {
    icon: <Package size={24} />,
    category: 'Supply chain',
    headline: 'Carbamide Forte (India) — active discussions',
    detail: 'Ongoing conversations with Carbamide Forte on portfolio integration and responsible distribution through the FARUMASI network.',
    tag: 'In discussion',
    tagColor: 'bg-orange-100 text-orange-700',
  },
  {
    icon: <Rocket size={24} />,
    category: 'Operations',
    headline: 'End-to-end fulfilment workflow',
    detail: 'Prescription upload, pharmacist review, checkout, delivery assignment, and order tracking are operational — built for scale across Rwanda.',
    tag: 'Execution',
    tagColor: 'bg-teal-100 text-teal-700',
  },
]

export default function Traction() {
  return (
    <section id="traction" className="section-pad bg-gray-50 relative overflow-hidden border-y border-gray-200">
      <div className="container-xl relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center text-green-700 font-bold text-xs tracking-widest uppercase mb-6">
            Progress &amp; Pipeline
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-[1.1] tracking-tight mb-8">
            Live Platform, <br />Growing Pipeline
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-normal">
            We pair a production-ready digital health stack with disciplined market-entry work — transparent about what is live today and what is in active discussion.
          </p>
        </div>

        <div className="space-y-6 max-w-4xl mx-auto">
          {tractionItems.map((item, i) => (
            <div
              key={i}
              className="group relative rounded-xl p-8 md:p-10 bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="relative flex flex-col md:flex-row md:items-start gap-6 md:gap-8">
                <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center text-green-700 shrink-0">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-4 flex-wrap mb-4">
                    <div className="text-green-700 text-xs font-bold tracking-widest uppercase">{item.category}</div>
                    <span className={`text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded border ${
                      item.tagColor.includes('green') ? 'bg-green-50 text-green-700 border-green-200' :
                      item.tagColor.includes('blue') ? 'bg-blue-50 text-blue-700 border-blue-200' :
                      item.tagColor.includes('purple') ? 'bg-purple-50 text-purple-700 border-purple-200' :
                      item.tagColor.includes('orange') ? 'bg-orange-50 text-orange-700 border-orange-200' :
                      'bg-teal-50 text-teal-700 border-teal-200'
                    }`}>
                      {item.tag}
                    </span>
                  </div>
                  <div className="text-gray-900 font-bold text-xl md:text-2xl mb-3">{item.headline}</div>
                  <p className="text-gray-600 text-base md:text-lg leading-relaxed font-normal">{item.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16 flex flex-wrap items-center justify-center gap-4">
          <a href={SITE.farumasi.patient} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 bg-green-700 text-white font-bold px-10 py-4 rounded hover:bg-green-800 transition-colors duration-200">
            Visit {SITE.product}
            <ArrowRight size={20} />
          </a>
          <a href="#contact" className="inline-flex items-center justify-center gap-3 bg-gray-900 text-white font-bold px-10 py-4 rounded hover:bg-gray-800 transition-colors duration-200">
            Join our pipeline
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}
