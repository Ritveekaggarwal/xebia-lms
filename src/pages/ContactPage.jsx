import { useState } from 'react'
import { Eyebrow } from '../components/UI'
import { CheckCircle, Send, MapPin, Phone } from '../components/Icons'
import { CONTACT_INFO, CHANNELS, OFFICES } from '../data'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', org: '', phone: '', inquiry: 'Sales', message: '' })
  const upd = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-[clamp(3rem,8vw,5rem)]">
        <div className="absolute inset-0 -z-10 bg-grad-mesh" />
        <div className="container-cx text-center">
          <Eyebrow>We reply in hours, not days</Eyebrow>
          <h1 className="mt-5 font-display text-[clamp(2rem,4vw,3rem)] font-semibold tracking-tight text-ink">
            Let's talk about <span className="grad-text">learning</span>
          </h1>
          <p className="mx-auto mt-4 max-w-[480px] text-ink-soft leading-[1.7]">
            Tell us about your learning goals. Our team will match you with the right solution.
          </p>
        </div>
      </section>

      <div className="container-cx pb-20">
        {/* Info cards */}
        <div className="mb-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {CONTACT_INFO.map(c => {
            const Icon = c.icon
            return (
              <div key={c.t} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-5 shadow-card">
                <div
                  className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl"
                  style={{ background: `${c.hue}20` }}
                >
                  <Icon size={20} color={c.hue} />
                </div>
                <div>
                  <div className="text-xs text-ink-soft">{c.t}</div>
                  <div className="text-sm font-semibold text-ink">{c.d}</div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Main grid */}
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          {/* Form */}
          <div className="rounded-3xl border border-line bg-white p-8 shadow-card">
            {submitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-success/15">
                  <CheckCircle size={28} color="#01AC9F" />
                </div>
                <h3 className="font-display text-[22px] font-semibold text-ink">Thanks, we'll be in touch!</h3>
                <p className="mt-2 text-ink-soft">Expect a reply within a few hours.</p>
              </div>
            ) : (
              <>
                <h2 className="mb-6 font-display text-[22px] font-semibold text-ink">Send us a message</h2>

                {[
                  { k: 'name', label: 'Full name', type: 'text', placeholder: 'Your name' },
                  { k: 'email', label: 'Work email', type: 'email', placeholder: 'you@company.com' },
                  { k: 'org', label: 'Organisation', type: 'text', placeholder: 'Company / University' },
                  { k: 'phone', label: 'Phone (optional)', type: 'tel', placeholder: '+1 555 0000' },
                ].map(f => (
                  <div key={f.k} className="mb-4">
                    <label className="mb-1.5 block text-[13px] font-medium text-ink">{f.label}</label>
                    <input
                      type={f.type}
                      value={form[f.k]}
                      onChange={upd(f.k)}
                      placeholder={f.placeholder}
                      className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-primary"
                    />
                  </div>
                ))}

                <div className="mb-4">
                  <label className="mb-1.5 block text-[13px] font-medium text-ink">Inquiry type</label>
                  <select
                    value={form.inquiry}
                    onChange={upd('inquiry')}
                    className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none"
                  >
                    {['Sales', 'Training', 'Partnership', 'Support', 'Other'].map(o => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-6">
                  <label className="mb-1.5 block text-[13px] font-medium text-ink">Message</label>
                  <textarea
                    value={form.message}
                    onChange={upd('message')}
                    rows={4}
                    placeholder="Tell us about your learning goals…"
                    className="w-full resize-y rounded-xl border border-line px-3.5 py-2.5 font-[inherit] text-sm outline-none transition-colors focus:border-primary"
                  />
                </div>

                <button
                  onClick={() => setSubmitted(true)}
                  className="bg-grad-cta shadow-elegant inline-flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-[15px] font-semibold text-white border-none cursor-pointer"
                >
                  Send message <Send size={16} color="#fff" />
                </button>
              </>
            )}
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-6">
            {/* Support channels */}
            <div>
              <h3 className="mb-4 font-display text-lg font-semibold text-ink">Support channels</h3>
              <div className="flex flex-col gap-3">
                {CHANNELS.map(c => {
                  const Icon = c.icon
                  return (
                    <div key={c.t} className="flex gap-3 rounded-2xl border border-line bg-white p-4 shadow-card">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-accent">
                        <Icon size={18} color="#6C1D5F" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-semibold text-ink">{c.t}</span>
                          <span className="whitespace-nowrap rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-semibold text-success">
                            {c.time}
                          </span>
                        </div>
                        <p className="mt-1 text-[13px] text-ink-soft">{c.d}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Offices */}
            <div>
              <h3 className="mb-4 font-display text-lg font-semibold text-ink">Our offices</h3>
              <div className="flex flex-col gap-3">
                {OFFICES.map(o => (
                  <div key={o.city} className="rounded-2xl border border-line bg-white p-4 shadow-card">
                    <div className="font-display text-sm font-semibold text-ink">
                      {o.city} <span className="text-xs font-normal text-ink-soft">· {o.country}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-1.5 text-[13px] text-ink-soft">
                      <MapPin size={14} color="#6C1D5F" /> {o.addr}
                    </div>
                    <div className="mt-1.5 flex items-center gap-1.5 text-[13px] text-ink-soft">
                      <Phone size={14} color="#6C1D5F" /> {o.phone}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
