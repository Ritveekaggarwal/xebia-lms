import { useState } from 'react'
import { Eyebrow } from '../components/UI'
import { Search, ChevronDown, ArrowRight } from '../components/Icons'
import { FAQS, FAQ_CATS } from '../data'

export default function FaqPage({ setPage }) {
  const [active, setActive] = useState('all')
  const [query, setQuery] = useState('')
  const [openIdx, setOpenIdx] = useState(0)

  const filtered = FAQS.filter(f => {
    const mc = active === 'all' || f.cat === active
    const q = query.trim().toLowerCase()
    const mq = !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)
    return mc && mq
  })

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-[clamp(3rem,8vw,5rem)]">
        <div className="absolute inset-0 -z-10 bg-grad-mesh" />
        <div className="container-cx text-center">
          <Eyebrow>Frequently asked questions</Eyebrow>
          <h1 className="mt-5 font-display text-[clamp(2rem,4vw,3rem)] font-semibold tracking-tight text-ink">
            Everything you need to <span className="grad-text">know</span>
          </h1>
          <p className="mx-auto mt-4 max-w-[500px] text-ink-soft leading-[1.7]">
            Answers for learners, trainers and organizations about Xebia LMS.
          </p>
          {/* Search */}
          <div className="relative mx-auto mt-8 flex max-w-[480px] items-center">
            <Search size={16} color="#5A5A5A" className="absolute left-3.5" style={{ position: 'absolute', left: 14 }} />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search FAQs…"
              className="w-full rounded-xl border border-line bg-white py-3 pl-10 pr-4 text-sm shadow-card outline-none focus:border-primary"
            />
          </div>
        </div>
      </section>

      <div className="container-cx pb-20">
        {/* Category tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {FAQ_CATS.map(c => {
            const Icon = c.icon
            return (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium cursor-pointer transition-all duration-150"
                style={{
                  borderColor: active === c.id ? '#6C1D5F' : '#DEDEDE',
                  background: active === c.id ? '#6C1D5F' : '#fff',
                  color: active === c.id ? '#fff' : '#5A5A5A',
                }}
              >
                <Icon size={13} color={active === c.id ? '#fff' : '#5A5A5A'} /> {c.label}
              </button>
            )
          })}
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {filtered.length === 0 && (
            <div className="py-12 text-center text-ink-soft">No results found. Try a different search term.</div>
          )}
          {filtered.map((f, i) => (
            <div
              key={f.q}
              className="overflow-hidden rounded-2xl border bg-white shadow-card transition-colors duration-200"
              style={{ borderColor: openIdx === i ? '#6C1D5F' : '#DEDEDE' }}
            >
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="flex w-full items-center justify-between border-none bg-transparent px-5 py-4 cursor-pointer text-left"
              >
                <span className="font-display text-[15px] font-semibold text-ink">{f.q}</span>
                <span
                  className="ml-3 flex-shrink-0 transition-transform duration-200"
                  style={{ transform: openIdx === i ? 'rotate(180deg)' : 'none' }}
                >
                  <ChevronDown size={16} color="#6C1D5F" />
                </span>
              </button>
              {openIdx === i && (
                <div
                  className="px-5 pb-5 text-sm text-ink-soft leading-[1.7]"
                  style={{ animation: 'fadeIn .25s ease' }}
                >
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="relative mt-16 overflow-hidden rounded-3xl bg-primary-deep p-8 md:p-12 text-center">
          <div className="pointer-events-none absolute inset-0 bg-grad-mesh opacity-50" />
          <div className="relative">
            <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-semibold text-white">Still have questions?</h2>
            <p className="mt-3 text-white/70 leading-[1.7]">Our team typically replies within a few hours.</p>
            <button
              onClick={() => setPage('contact')}
              className="bg-grad-cta shadow-elegant mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white border-none cursor-pointer"
            >
              Contact us <ArrowRight size={16} color="#fff" />
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
