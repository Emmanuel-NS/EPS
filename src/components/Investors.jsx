import React from 'react'
import { TrendingUp, Layers, Shield, Wallet, ArrowRight, ExternalLink } from 'lucide-react'
import { SITE } from '../site'

const highlights = [
  {
    icon: <TrendingUp size={22} />,
    title: 'Large, underserved market',
    desc: 'Medicine access in Rwanda remains fragmented — patients lack price transparency, stock visibility, and reliable delivery. FARUMASI addresses this with a digital marketplace and fulfilment layer.',
  },
  {
    icon: <Layers size={22} />,
    title: 'Dual revenue engine',
    desc: 'E-Pharma Services earns through (1) pharmaceutical market-entry and distribution partnerships for international brands, and (2) platform commission on medicine orders fulfilled through FARUMASI.',
  },
  {
    icon: <Shield size={22} />,
    title: 'Regulatory-aware by design',
    desc: 'Prescription workflows, licensed pharmacy partners, RFDA-aligned onboarding, and pharmacist review are built into the platform — not bolted on after launch.',
  },
  {
    icon: <Wallet size={22} />,
    title: 'Live multi-portal stack',
    desc: 'Patient web & Android app, pharmacy partner portal, rider portal, pharmacist tools, and super-admin ops — deployed on production infrastructure at farumasi.com.',
  },
]

const seeking = [
  'Seed / pre-seed capital to accelerate pharmacy onboarding and last-mile delivery',
  'Strategic investors with health-tech or SSA distribution experience',
  'International pharma & supplement brands entering Rwanda via EPS market-entry services',
  'Incubator, accelerator, and grant programmes aligned with digital health in Africa',
]

export default function Investors() {
  return (
    <section id="investors" className="section-pad bg-gray-900 text-white border-t border-gray-800">
      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <div className="inline-flex items-center text-green-400 font-bold text-[10px] tracking-[0.2em] uppercase mb-6">
              For Investors &amp; Partners
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-8">
              A health-tech platform with a commercialisation layer.
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-10">
              {SITE.company} combines FARUMASI — a live digital pharmacy marketplace — with hands-on market-entry services for international healthcare brands entering Rwanda. One team, two complementary growth paths.
            </p>

            <div className="space-y-4 mb-10">
              {seeking.map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm text-gray-300">
                  <span className="w-1.5 h-1.5 bg-green-500 mt-2 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 font-bold px-8 py-4 text-xs uppercase tracking-widest hover:bg-gray-100 transition-colors">
                Request investor deck
                <ArrowRight size={14} />
              </a>
              <a
                href={SITE.farumasi.patient}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-bold px-8 py-4 text-xs uppercase tracking-widest hover:bg-white/10 transition-colors"
              >
                Try live FARUMASI
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            {highlights.map((item) => (
              <div key={item.title} className="bg-white/5 border border-white/10 p-6 hover:border-green-500/30 transition-colors">
                <div className="w-11 h-11 bg-green-600/20 text-green-400 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}

            <div className="bg-green-600/10 border border-green-500/20 p-6">
              <div className="text-green-400 font-bold text-[10px] uppercase tracking-widest mb-3">Live product</div>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                FARUMASI is operational — patients can browse medicines, upload prescriptions, checkout with mobile money or card, and track delivery. Pharmacies onboard through the partner portal.
              </p>
              <div className="flex flex-wrap gap-2">
                {SITE.portals.map((p) => (
                  <a
                    key={p.url}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 border border-white/20 text-gray-300 hover:text-white hover:border-white/40 transition-colors"
                  >
                    {p.role}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
