import React from 'react'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { SITE } from '../site'

const points = [
  'Bridge between international health innovation and the Rwandan market.',
  'Live digital infrastructure connecting patients, pharmacies, and delivery.',
  'Multi-stakeholder connectivity across pharmacies, riders, and regulators.',
  'Locally grounded operations with Sub-Saharan expansion in scope.',
]

export default function About() {
  return (
    <section id="about" className="section-pad bg-white">
      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="shadow-[0_8px_30px_rgb(0,0,0,0.08)] bg-white p-2 border border-gray-100">
              <img
                src="/Team.jpeg"
                alt="E-Pharma Services Rwanda core team"
                className="w-full h-[500px] object-cover bg-gray-100 grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-gray-900 rounded-none shadow-xl p-8 max-w-[320px] text-white">
              <div className="text-gray-400 font-bold text-[10px] tracking-[0.2em] uppercase mb-4 border-b border-gray-700 pb-2">Team Composition</div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-white font-display font-bold">02</span>
                  <span className="text-gray-300 text-xs leading-tight">Software Engineers<br /><span className="text-gray-500">Machine learning &amp; platform</span></span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-white font-display font-bold">01</span>
                  <span className="text-gray-300 text-xs leading-tight">Licensed Pharmacist<br /><span className="text-gray-500">Clinical &amp; regulatory lead</span></span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-white font-display font-bold">01</span>
                  <span className="text-gray-300 text-xs leading-tight">Business Analyst<br /><span className="text-gray-500">Strategy &amp; operations</span></span>
                </li>
              </ul>
            </div>
          </div>

          <div className="order-1 lg:order-2 pl-0 lg:pl-16">
            <div className="inline-flex items-center gap-4 mb-8">
              <div className="w-12 h-px bg-gray-900" />
              <div className="text-gray-900 font-bold text-[11px] tracking-[0.2em] uppercase">Corporate Overview</div>
            </div>

            <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 leading-[1.1] tracking-tight mb-8">
              Bridging Global Health Innovation &amp; Local Access.
            </h2>

            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 mb-10">
              <div className="text-gray-900 font-bold text-xs uppercase tracking-[0.2em] mb-4">Our Mission</div>
              <p className="text-gray-800 text-base md:text-lg leading-relaxed font-medium">
                To advance healthcare access in Rwanda through purpose-built digital solutions, operational innovation, and strategic partnerships — enabling patients, pharmacies, and healthcare organisations to connect, collaborate, and thrive.
              </p>
            </div>

            <ul className="space-y-4 mb-10">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-gray-600 text-sm leading-relaxed">
                  <CheckCircle2 size={18} className="text-green-600 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="grid sm:grid-cols-2 gap-8 mb-10">
              <div className="border-l border-gray-200 pl-5">
                <div className="text-gray-900 font-bold text-[10px] uppercase tracking-widest mb-2">The Infrastructure</div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {SITE.product} — the live platform at farumasi.com — is the digital and logistical foundation for smarter pharmaceutical operations in Rwanda.
                </p>
              </div>
              <div className="border-l border-gray-200 pl-5">
                <div className="text-gray-900 font-bold text-[10px] uppercase tracking-widest mb-2">The Strategy</div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  E-Pharma Services guides international health companies to enter and integrate within the Rwandan ecosystem responsibly.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 flex flex-wrap items-center gap-4">
              <a href="#farumasi" className="btn-primary px-8 py-3 text-sm">
                Discover {SITE.product}
                <ArrowRight size={16} />
              </a>
              <a href="#investors" className="text-gray-700 font-bold text-xs uppercase tracking-widest hover:text-green-700 transition-colors">
                Investor overview →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
