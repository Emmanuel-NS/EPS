import React, { useState } from 'react'
import { Mail, Send, CheckCircle2, MapPin, Globe } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  return (
    <section id="contact" className="section-pad bg-gray-900 border-t border-white text-white">
      <div className="container-xl">
        {/* Header */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <div className="inline-flex items-center text-gray-500 font-bold text-[10px] tracking-[0.2em] uppercase mb-6">
            Get In Touch
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white leading-[1.1] tracking-tight mb-8">
            Partner With Us to Build Smarter Healthcare Access in Rwanda.
          </h2>
          <div className="w-12 h-px bg-white/20 mx-auto mb-8"></div>
          <p className="text-gray-400 text-lg leading-relaxed font-normal">
            Whether you are an investor, incubator, international company, pharmacy, or healthcare stakeholder — we would love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-0 items-stretch max-w-6xl mx-auto bg-white border border-gray-200">
          {/* Contact info - Brutalist Left Pillar */}
          <div className="lg:col-span-2 bg-gray-50 border-b lg:border-b-0 lg:border-r border-gray-200 p-10 flex flex-col justify-between">
            <div className="space-y-12">
              <div>
                <div className="text-gray-900 font-bold text-xs uppercase tracking-[0.2em] mb-6">Direct Contact</div>
                <div className="space-y-6">
                  <a href="mailto:e.nsabagasa@alustudent.com" className="flex items-start gap-4 group">
                    <div className="w-10 h-10 bg-white border border-gray-200 flex items-center justify-center text-gray-900 shrink-0 group-hover:bg-gray-900 group-hover:text-white transition-colors duration-300">
                      <Mail size={16} />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-1">Primary</div>
                      <div className="text-gray-900 text-sm font-semibold group-hover:text-green-600 transition-colors break-all">e.nsabagasa@alustudent.com</div>
                    </div>
                  </a>
                  <a href="mailto:nsabagasaniemm3@gmail.com" className="flex items-start gap-4 group">
                    <div className="w-10 h-10 bg-white border border-gray-200 flex items-center justify-center text-gray-900 shrink-0 group-hover:bg-gray-900 group-hover:text-white transition-colors duration-300">
                      <Mail size={16} />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-1">Alternative</div>
                      <div className="text-gray-900 text-sm font-semibold group-hover:text-green-600 transition-colors break-all">nsabagasaniemm3@gmail.com</div>
                    </div>
                  </a>
                </div>
              </div>

              <div>
                <div className="text-gray-900 font-bold text-xs uppercase tracking-[0.2em] mb-6">Details</div>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white border border-gray-200 flex items-center justify-center text-gray-900 shrink-0">
                      <MapPin size={16} />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-1">Location</div>
                      <div className="text-gray-800 text-sm font-medium">Kigali, Rwanda</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white border border-gray-200 flex items-center justify-center text-gray-900 shrink-0">
                      <Globe size={16} />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-1">Focus</div>
                      <div className="text-gray-800 text-sm font-medium">Rwanda & Sub-Saharan Africa</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Who can reach us */}
            <div className="mt-12 bg-gray-900 p-8 text-white relative">
              <div className="absolute top-0 left-0 w-1 h-full bg-green-500"></div>
              <div className="font-bold uppercase text-[10px] tracking-widest mb-4 opacity-60">We welcome outreach from:</div>
              <ul className="space-y-3 text-white text-xs font-normal">
                {['Investors & innovation programs', 'Incubators & accelerators', 'International pharma & supplement companies', 'Pharmacies in Rwanda', 'Healthcare ecosystem stakeholders', 'Regulatory & government bodies'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-green-500 shrink-0" />
                    <span className="opacity-90">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 p-10 lg:p-16 text-gray-900">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-gray-50 border border-gray-200">
                <div className="w-16 h-16 bg-gray-900 flex items-center justify-center text-white mb-6">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="font-display font-bold text-3xl text-gray-900 mb-4 tracking-tight">Message Received</h3>
                <div className="w-8 h-[2px] bg-gray-900 mb-4"></div>
                <p className="text-gray-600 text-base max-w-sm">Thank you for reaching out. We will be in touch with you shortly to explore how we can work together.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <label className="block font-bold text-[10px] uppercase tracking-widest text-gray-500 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full bg-transparent border-b-2 border-gray-200 py-3 text-sm focus:outline-none focus:border-gray-900 transition-colors rounded-none placeholder-gray-400"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-[10px] uppercase tracking-widest text-gray-500 mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full bg-transparent border-b-2 border-gray-200 py-3 text-sm focus:outline-none focus:border-gray-900 transition-colors rounded-none placeholder-gray-400"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-bold text-[10px] uppercase tracking-widest text-gray-500 mb-2">Company / Organisation</label>
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Your company or organisation"
                    className="w-full bg-transparent border-b-2 border-gray-200 py-3 text-sm focus:outline-none focus:border-gray-900 transition-colors rounded-none placeholder-gray-400"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[10px] uppercase tracking-widest text-gray-500 mb-2">How Can We Work Together? *</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your interest..."
                    className="w-full bg-transparent border-b-2 border-gray-200 py-3 text-sm focus:outline-none focus:border-gray-900 transition-colors rounded-none placeholder-gray-400 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-gray-900 text-white font-bold w-full py-5 hover:bg-gray-800 transition-colors duration-300 text-xs uppercase tracking-widest flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 rounded-none border-2 border-white border-t-transparent animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Secure Message
                      <Send size={16} />
                    </>
                  )}
                </button>
                <p className="text-gray-400 text-[10px] uppercase tracking-wider text-center mt-6">
                  We respect your privacy. Your information will only be used to respond to your inquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
