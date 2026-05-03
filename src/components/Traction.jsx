import React from 'react'
import { Cpu, Users, Handshake, Package, Rocket, ArrowRight } from 'lucide-react'

const tractionItems = [
  {
    icon: <Cpu size={24} />,
    category: 'Technology Base',
    headline: 'Scalable Platform Architecture',
    detail: 'FARUMASI operates on a robust digital ecosystem with dedicated, centralized interfaces for patients, pharmacists, logistics partners, and administrators.',
    tag: 'Infrastructure',
    tagColor: 'bg-green-100 text-green-700',
  },
  {
    icon: <Users size={24} />,
    category: 'Market Penetration',
    headline: 'Expanding Pharmacy Network',
    detail: 'Leading local pharmacies continuously integrate into our ecosystem, securing a reliable supply footprint and reinforcing sustained, data-backed market demand.',
    tag: 'Market Adoption',
    tagColor: 'bg-blue-100 text-blue-700',
  },
  {
    icon: <Handshake size={24} />,
    category: 'Strategic Alliances',
    headline: 'International Partnership Mechanisms',
    detail: 'We foster strategic alignments with global healthcare entities (e.g., OMC Group, UK) to construct secure, sustainable pipelines for cross-border market entry.',
    tag: 'Global Reach',
    tagColor: 'bg-purple-100 text-purple-700',
  },
  {
    icon: <Package size={24} />,
    category: 'Supply Chain',
    headline: 'Global Manufacturer Integration',
    detail: 'By cementing relationships with international manufacturers (e.g., Carbamide Forte, India), we consistently ensure a resilient, diverse portfolio of premium health products.',
    tag: 'Integration',
    tagColor: 'bg-orange-100 text-orange-700',
  },
  {
    icon: <Rocket size={24} />,
    category: 'Operations',
    headline: 'Continuous Platform Deployment',
    detail: 'Our operational framework supports systematic, scalable rollouts, optimizing end-to-end service delivery from sophisticated partner onboarding to live patient transactions.',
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
            Progress & Pipeline
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-[1.1] tracking-tight mb-8">
            Operational Excellence <br />& Proven Viability
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-normal">
            We bridge continuous innovation with rigorous market execution—coupling a scalable, robust technology ecosystem with expansive global networks to secure long-term operational impact.
          </p>
        </div>

        {/* Traction cards */}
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

        <div className="text-center mt-16">
          <a href="#contact" className="inline-flex items-center justify-center gap-3 bg-gray-900 text-white font-bold px-10 py-4 rounded hover:bg-gray-800 transition-colors duration-200">
            Join Our Pipeline
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}
