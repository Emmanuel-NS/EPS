import React, { useState } from 'react'
import { Mail, Phone, Send, CheckCircle2, MapPin, Globe } from 'lucide-react'
import { SITE } from '../site'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '', website: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch(`${SITE.api.base}/public/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          company: form.company,
          message: form.message,
          source: 'eps-website',
          website: form.website,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        const detail = data.detail
        const message =
          typeof detail === 'string'
            ? detail
            : Array.isArray(detail)
              ? detail.map((item) => item.msg || item).join(' ')
              : 'Could not send your message.'
        throw new Error(message)
      }
      setSubmitted(true)
    } catch (err) {
      const msg = err instanceof Error ? err.message : ''
      setError(
        msg === 'Failed to fetch'
          ? `Could not reach our server. Please email us directly at ${SITE.emails.contact} or call ${SITE.phones.display}.`
          : msg || `Could not send your message. Please email us at ${SITE.emails.contact}.`,
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="section-pad bg-gray-900 border-t border-white text-white">
      <div className="container-xl">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <div className="inline-flex items-center text-gray-500 font-bold text-[10px] tracking-[0.2em] uppercase mb-6">
            Contact
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white leading-[1.1] tracking-tight mb-8">
            Let's start a conversation.
          </h2>
          <div className="w-12 h-px bg-white/20 mx-auto mb-8" />
          <p className="text-gray-400 text-lg leading-relaxed font-normal">
            Whether you represent a healthcare company, pharmacy network, or institutional partner — we'd welcome hearing from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-0 items-stretch max-w-6xl mx-auto bg-white border border-gray-200">
          <div className="lg:col-span-2 bg-gray-50 border-b lg:border-b-0 lg:border-r border-gray-200 p-10 flex flex-col justify-between">
            <div className="space-y-12">
              <div>
                <div className="text-gray-900 font-bold text-xs uppercase tracking-[0.2em] mb-6">Get in touch</div>
                <div className="space-y-6">
                  <a href={`mailto:${SITE.emails.contact}`} className="flex items-start gap-4 group">
                    <div className="w-10 h-10 bg-white border border-gray-200 flex items-center justify-center text-gray-900 shrink-0 group-hover:bg-gray-900 group-hover:text-white transition-colors duration-300">
                      <Mail size={16} />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-1">Email</div>
                      <div className="text-gray-900 text-sm font-semibold group-hover:text-green-600 transition-colors break-all">{SITE.emails.contact}</div>
                    </div>
                  </a>
                  <a href={SITE.phones.tel} className="flex items-start gap-4 group">
                    <div className="w-10 h-10 bg-white border border-gray-200 flex items-center justify-center text-gray-900 shrink-0 group-hover:bg-gray-900 group-hover:text-white transition-colors duration-300">
                      <Phone size={16} />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-1">Phone</div>
                      <div className="text-gray-900 text-sm font-semibold group-hover:text-green-600 transition-colors">{SITE.phones.display}</div>
                    </div>
                  </a>
                </div>
              </div>

              <div>
                <div className="text-gray-900 font-bold text-xs uppercase tracking-[0.2em] mb-6">Company</div>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white border border-gray-200 flex items-center justify-center text-gray-900 shrink-0">
                      <MapPin size={16} />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-1">Headquarters</div>
                      <div className="text-gray-800 text-sm font-medium">{SITE.location}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white border border-gray-200 flex items-center justify-center text-gray-900 shrink-0">
                      <Globe size={16} />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-1">Markets</div>
                      <div className="text-gray-800 text-sm font-medium">{SITE.focus}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 bg-gray-900 p-8 text-white relative">
              <div className="absolute top-0 left-0 w-1 h-full bg-green-500" />
              <p className="text-gray-300 text-sm leading-relaxed">
                We typically respond to partnership and business inquiries within two business days.
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 p-10 lg:p-16 text-gray-900">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-gray-50 border border-gray-200">
                <div className="w-16 h-16 bg-gray-900 flex items-center justify-center text-white mb-6">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="font-display font-bold text-3xl text-gray-900 mb-4 tracking-tight">Thank you</h3>
                <div className="w-8 h-[2px] bg-gray-900 mb-4" />
                <p className="text-gray-600 text-base max-w-sm">
                  Your message was sent to our team. We will be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {error && (
                  <p className="text-red-600 text-sm bg-red-50 border border-red-100 px-4 py-3">{error}</p>
                )}
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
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
                  <label className="block font-bold text-[10px] uppercase tracking-widest text-gray-500 mb-2">Organisation</label>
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
                  <label className="block font-bold text-[10px] uppercase tracking-widest text-gray-500 mb-2">Message *</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your interest or inquiry…"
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
                      Send Message
                      <Send size={16} />
                    </>
                  )}
                </button>
                <p className="text-gray-400 text-[10px] uppercase tracking-wider text-center mt-6">
                  Messages are delivered to {SITE.emails.contact}. Your information is handled in accordance with our privacy policy.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
