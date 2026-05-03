import React from 'react'
import { Search, Upload, MessageSquare, ShoppingCart, MapPin, LayoutDashboard, Bike, ShieldCheck, Brain, ArrowRight } from 'lucide-react'

const features = [
  {
    icon: <Search size={22} />,
    title: 'Medicine Search',
    desc: 'Patients browse and search available medicines across connected pharmacies in real time.',
    status: 'live',
  },
  {
    icon: <Upload size={22} />,
    title: 'Prescription Upload',
    desc: 'Secure prescription submission and verification workflow between patients and licensed pharmacists.',
    status: 'live',
  },
  {
    icon: <MessageSquare size={22} />,
    title: 'Pharmacist Consultation',
    desc: 'In-platform consultation feature connecting patients directly with qualified pharmacists.',
    status: 'live',
  },
  {
    icon: <ShoppingCart size={22} />,
    title: 'Order Management',
    desc: 'Streamlined ordering, payment integration, and order status management for patients and pharmacies.',
    status: 'live',
  },
  {
    icon: <MapPin size={22} />,
    title: 'Delivery Tracking',
    desc: 'Real-time order tracking from pharmacy dispatch to patient doorstep via the rider network.',
    status: 'live',
  },
  {
    icon: <LayoutDashboard size={22} />,
    title: 'Pharmacy Dashboard',
    desc: 'Dedicated interface for pharmacies to manage inventory, orders, staff, and customer interactions.',
    status: 'live',
  },
  {
    icon: <Bike size={22} />,
    title: 'Rider Dashboard',
    desc: 'Purpose-built delivery interface for riders with task management and route guidance.',
    status: 'live',
  },
  {
    icon: <ShieldCheck size={22} />,
    title: 'Admin Control Center',
    desc: 'Super admin dashboard for platform-wide oversight, user management, and operational analytics.',
    status: 'live',
  },
  {
    icon: <Brain size={22} />,
    title: 'AI Demand Forecasting',
    desc: 'Planned AI-powered analytics for demand forecasting, inventory planning, and supply optimization.',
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
          <div className="w-12 h-px bg-gray-900 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg leading-relaxed">
            FARUMASI is designed as a comprehensive platform — not a single-use app — built to serve every actor in Rwanda's pharmaceutical supply chain.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-0 border border-gray-200 bg-white shadow-sm">
          {features.map((feature, i) => (
            <div
              key={i}
              className={`group relative p-8 lg:p-10 hover:bg-gray-900 transition-colors duration-500 border-gray-200
                ${(i + 1) % 3 !== 0 && 'lg:border-r'}
                ${(i + 1) % 2 !== 0 && 'sm:border-r lg:border-r-0'}
                ${i < 6 ? 'border-b' : ''}
              `}
            >
              {/* Status badge */}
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
              <h3 className="font-display font-bold text-gray-900 text-lg mb-3 pr-16 group-hover:text-white transition-colors duration-500">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors duration-500">{feature.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <a href="#contact" className="inline-flex items-center gap-3 bg-gray-900 text-white font-bold px-8 py-4 hover:bg-gray-800 transition-colors duration-300 text-xs uppercase tracking-widest">
            Request a Platform Demo
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
