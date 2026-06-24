import { useState, useEffect } from 'react'
import { useInView } from '../hooks/useInView'
import { Eyebrow, Counter } from '../components/UI'
import DashboardMockup from '../components/DashboardMockup'
import {
  ArrowRight, CheckCircle, Compass, GraduationCap, UserCheck, Building2,
  Briefcase, BookOpen, Award, ClipboardCheck, BarChart3, Star, Trophy
} from '../components/Icons'
import {
  CATS, WHY, FEATURES, JOURNEY, TESTIMONIALS, ECOSYSTEM_NODES, STATS
} from '../data'

/* ── Hero ── */
function Hero({ setPage }) {
  const [ref, visible] = useInView(0)

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-grad-mesh" />
      {/* Particles */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {Array.from({ length: 10 }).map((_, i) => (
          <span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-secondary/35"
            style={{
              left: `${(i * 73) % 100}%`,
              top: `${(i * 47) % 100}%`,
              animation: `pulseDot ${4 + (i % 5)}s ease-in-out infinite`,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>

      <div className="container-cx hero-grid min-h-[calc(100vh-80px)] py-12 md:py-20 grid gap-12 items-center lg:grid-cols-2">
        <div
          ref={ref}
          className="flex flex-col gap-7"
          style={{ animation: visible ? 'fadeUp .8s ease forwards' : 'none', opacity: 0 }}
        >
          {/* <Eyebrow>The intelligent learning platform · v4.2</Eyebrow> */}
          <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.05] text-ink tracking-tight">
            Transform Learning Into{' '}
            <span className="grad-text">Measurable Growth</span>
          </h1>
          <p className="max-w-[560px] text-[clamp(.95rem,1.5vw,1.1rem)] text-ink-soft leading-[1.7]">
            Deliver courses, track progress, engage learners, manage trainers, issue certifications
            and build scalable learning experiences — all from one intelligent platform.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setPage('contact')}
              className="bg-grad-cta shadow-elegant inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white border-none cursor-pointer transition-[filter] hover:brightness-110"
            >
              Get started <ArrowRight size={16} color="#fff" />
            </button>
            <a
              href="#categories"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-primary-deep no-underline shadow-card transition-colors hover:bg-accent"
            >
              <Compass size={16} color="#4A1E47" /> Explore courses
            </a>
          </div>
          {/* <div className="fle x flex-wrap gap-x-6 gap-y-2 pt-3 text-xs text-ink-soft">
            {['SOC 2 Type II', 'GDPR ready', '99.99% uptime', 'SCORM & xAPI'].map(t => (
              <div key={t} className="flex items-center gap-1.5">
                <CheckCircle size={14} color="#01AC9F" />{t}
              </div>
            ))}
          </div> */}
        </div>
        <DashboardMockup />
      </div>
    </section>
  )
}

/* ── Ecosystem ── */
function Ecosystem() {
  const [ref, visible] = useInView()
  const R = 200

  return (
    <section className="section-py" id="ecosystem">
      <div className="container-cx">
        <div className="text-center max-w-[640px] mx-auto">
          {/* <Eyebrow>One connected learning ecosystem</Eyebrow> */}
          <h2 className="mt-4 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold text-ink">
            Everyone and everything that powers learning, in one place
          </h2>
          <p className="mt-3 text-ink-soft leading-[1.7]">
            Xebia LMS connects students, trainers, universities and enterprises with the content, assessments and analytics that drive measurable outcomes.
          </p>
        </div>

        {/* Desktop diagram */}
        <div
          ref={ref}
          className="eco-diagram relative mx-auto mt-16 w-[480px] h-[480px] max-w-full"
        >
          <svg viewBox="-240 -240 480 480" className="absolute inset-0 w-full h-full">
            <defs>
              <linearGradient id="lineg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#6C1D5F" />
                <stop offset="1" stopColor="#01AC9F" />
              </linearGradient>
            </defs>
            {ECOSYSTEM_NODES.map((n, i) => {
              const x = Math.cos(n.angle * Math.PI / 180) * R
              const y = Math.sin(n.angle * Math.PI / 180) * R
              return <line key={i} x1="0" y1="0" x2={x} y2={y} stroke="url(#lineg)" strokeWidth="1.2" opacity=".7" />
            })}
            {[90, 140, 200].map(r => (
              <circle key={r} r={r} cx="0" cy="0" fill="none" stroke="#DEDEDE" strokeDasharray="2 6" />
            ))}
          </svg>
          {/* Center */}
          <div className="bg-grad-primary shadow-glow absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl px-6 py-4 text-center text-white">
            <div className="font-display text-base font-semibold">Xebia LMS</div>
            <div className="text-[9px] uppercase tracking-[.2em] opacity-70">Learning core</div>
          </div>
          {/* Nodes */}
          {ECOSYSTEM_NODES.map((n, i) => {
            const x = Math.cos(n.angle * Math.PI / 180) * R
            const y = Math.sin(n.angle * Math.PI / 180) * R
            const Icon = n.icon
            return (
              <div
                key={n.label}
                className="absolute left-1/2 top-1/2 flex flex-col items-center gap-1 transition-all duration-500"
                style={{
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  opacity: visible ? 1 : 0,
                  scale: visible ? '1' : '0.6',
                  transitionDelay: `${0.3 + i * 0.06}s`,
                }}
              >
                <div className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl border border-line bg-white shadow-card">
                  <Icon size={20} color="#6C1D5F" />
                </div>
                <div className="whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-ink shadow-card">{n.label}</div>
              </div>
            )
          })}
        </div>

        {/* Mobile grid */}
        <div className="eco-mobile mt-12 grid-cols-2 gap-3">
          {ECOSYSTEM_NODES.map(n => {
            const Icon = n.icon
            return (
              <div key={n.label} className="flex items-center gap-2.5 rounded-2xl border border-line bg-white p-3 shadow-card">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-accent">
                  <Icon size={16} color="#6C1D5F" />
                </div>
                <span className="text-sm font-medium text-ink">{n.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ── Categories ── */
function Categories() {
  return (
    <section className="section-py bg-[#FAFAFA]" id="categories">
      <div className="container-cx">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Learning categories</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold text-ink">
              Curated learning paths for every team
            </h2>
            <p className="mt-3 max-w-[480px] text-ink-soft">
              Eight domains, hundreds of courses, thousands of assessments — designed by practitioners.
            </p>
          </div>
          <a href="#" className="inline-flex items-center gap-1 text-sm font-semibold text-primary-deep no-underline">
            Browse all <ArrowRight size={14} color="#4A1E47" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {CATS.map((c) => {
            const Icon = c.icon
            return (
              <div
                key={c.t}
                className="cat-card relative cursor-pointer overflow-hidden rounded-[18px] border border-line bg-white p-5 shadow-card"
              >
                <div className="flex items-start justify-between">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl shadow-[0_4px_16px_rgba(74,30,71,.3)]"
                    style={{ background: `linear-gradient(135deg,${c.hue},${c.hue}99)` }}
                  >
                    <Icon size={20} color="#fff" />
                  </div>
                  <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[.1em] text-primary-deep">
                    {c.count}+ courses
                  </span>
                </div>
                <div className="mt-4">
                  <div className="font-display text-[15px] font-semibold text-ink">{c.t}</div>
                  <p className="mt-1 text-xs text-ink-soft leading-[1.5]">Hands-on labs, expert instructors and assessment-graded paths.</p>
                </div>
                <svg className="relative mt-4 h-8 w-full" viewBox="0 0 200 32">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <circle key={i} cx={4 + i * 10} cy={16 + Math.sin(i) * 0.8 * 6} r="1.5" fill={c.hue} opacity={0.15 + (i % 5) * 0.1} />
                  ))}
                </svg>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ── Why ── */
function Why() {
  return (
    <section className="section-py">
      <div className="container-cx">
        <div className="mx-auto mb-12 max-w-[640px] text-center">
          <Eyebrow>Why choose Xebia LMS</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold text-ink">
            A learning platform built for outcomes, not admin
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map(w => {
            const Icon = w.icon
            return (
              <div
                key={w.t}
                className="why-card relative min-h-[140px] cursor-default overflow-hidden rounded-[18px] border border-line bg-white p-5 shadow-card"
                style={{
                  gridColumn: w.wide ? 'span 2' : 'span 1',
                  gridRow: w.big ? 'span 2' : 'span 1',
                }}
              >
                <div className="absolute -right-8 -top-8 h-[120px] w-[120px] rounded-full bg-secondary/10 blur-[20px]" />
                <div className="relative flex h-full flex-col">
                  <div className="flex h-[42px] w-[42px] items-center justify-center rounded-xl bg-accent">
                    <Icon size={18} color="#6C1D5F" />
                  </div>
                  <div className="mt-auto pt-6">
                    <div className="font-display text-[15px] font-semibold text-ink">{w.t}</div>
                    <p className="mt-1 text-xs text-ink-soft leading-[1.6]">{w.d}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ── Features ── */
function Features() {
  return (
    <section className="section-py bg-[#FAFAFA]">
      <div className="container-cx">
        <div className="mb-12 grid gap-4">
          <div>
            <Eyebrow>Platform features</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold text-ink">
              Everything you need to run learning at scale
            </h2>
          </div>
          <p className="text-ink-soft leading-[1.7]">
            From course authoring to certification — one consistent surface for learners, trainers and admins.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(f => {
            const Icon = f.icon
            return (
              <div key={f.t} className="feat-card cursor-pointer overflow-hidden rounded-[18px] border border-line bg-white shadow-card">
                {/* Preview area */}
                <div className="relative h-[120px] p-3" style={{ background: 'linear-gradient(135deg,#F5EAF2,#fff,#F5F2F4)' }}>
                  <div className="max-w-[160px] rounded-lg bg-white p-2 shadow-card">
                    <div className="flex gap-1">
                      {[0, 1, 2].map(i => <span key={i} className="h-1.5 w-1.5 rounded-full bg-line" />)}
                    </div>
                    <div className="mt-1.5 flex flex-col gap-1">
                      <div className="h-[5px] w-3/4 rounded-full bg-line" />
                      <div className="h-[5px] w-1/2 rounded-full bg-line" />
                    </div>
                    <div className="mt-1.5 grid grid-cols-3 gap-1">
                      <div className="h-5 rounded-md bg-primary/20" />
                      <div className="h-5 rounded-md bg-success/25" />
                      <div className="h-5 rounded-md bg-cta/20" />
                    </div>
                  </div>
                  <div className="bg-grad-primary shadow-glow absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-xl">
                    <Icon size={18} color="#fff" />
                  </div>
                </div>
                <div className="p-5">
                  <div className="font-display text-[15px] font-semibold text-ink">{f.t}</div>
                  <p className="mt-1 text-[13px] text-ink-soft leading-[1.5]">{f.d}</p>
                  <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary-deep">
                    Learn more <ArrowRight size={12} color="#4A1E47" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ── Journey ── */
function Journey() {
  const [ref, visible] = useInView()

  return (
    <section className="section-py">
      <div className="container-cx">
        <div className="mx-auto mb-16 max-w-[600px] text-center">
          <Eyebrow>The learning journey</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold text-ink">
            From discovery to certification — and what comes next
          </h2>
        </div>
        <div ref={ref} className="relative">
          {/* Connector line */}
          <div
            className="absolute left-0 right-0 top-7 h-0.5 origin-left transition-transform duration-[1400ms] ease-out"
            style={{
              background: 'linear-gradient(90deg,#4A1E47,#84117C,#01AC9F)',
              transform: `scaleX(${visible ? 1 : 0})`,
            }}
          />
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:grid-cols-7">
            {JOURNEY.map((s, i) => {
              const Icon = s.icon
              return (
                <div
                  key={s.t}
                  className="relative flex flex-col items-center text-center transition-all duration-500"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateY(0)' : 'translateY(20px)',
                    transitionDelay: `${0.3 + i * 0.08}s`,
                  }}
                >
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-white shadow-elegant">
                    <Icon size={22} color="#6C1D5F" />
                  </div>
                  <div className="mt-3 text-[10px] font-semibold uppercase tracking-[.2em] text-secondary">Step {i + 1}</div>
                  <div className="mt-1 font-display text-[13px] font-semibold text-ink">{s.t}</div>
                  <div className="mt-0.5 text-xs text-ink-soft">{s.d}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Testimonials ── */
function Testimonials() {
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setIdx(i => (i + 1) % TESTIMONIALS.length), 4500)
    return () => clearInterval(id)
  }, [paused])

  const t = TESTIMONIALS[idx]
  const initials = t.name.split(' ').map(p => p[0]).slice(0, 2).join('')

  return (
    <section className="section-py bg-[#FAFAFA]">
      <div className="container-cx">
        <div className="mx-auto mb-12 max-w-[600px] text-center">
          <Eyebrow>What learners and leaders say</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold text-ink">
            Trusted by students, trainers and enterprises
          </h2>
        </div>
        <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div
            key={idx}
            className="mx-auto max-w-[720px] rounded-3xl border border-line bg-white p-8 md:p-12 shadow-elegant"
            style={{ animation: 'fadeIn .5s ease' }}
          >
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} color="#FF6200" />)}
            </div>
            <p className="mt-5 font-display text-[clamp(1rem,2vw,1.3rem)] leading-[1.5] text-ink">
              "{t.quote}"
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="bg-grad-primary shadow-glow flex h-12 w-12 items-center justify-center rounded-full font-display text-[15px] font-semibold text-white">
                {initials}
              </div>
              <div>
                <div className="text-sm font-semibold text-ink">{t.name}</div>
                <div className="text-xs text-ink-soft">{t.role}</div>
              </div>
            </div>
          </div>
          {/* Dots */}
          <div className="mt-6 flex justify-center gap-1.5">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className="h-1.5 rounded-full border-none cursor-pointer transition-all duration-300"
                style={{
                  width: i === idx ? 32 : 8,
                  background: i === idx ? '#6C1D5F' : '#DEDEDE',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Stats ── */
function Stats() {
  return (
    <section className="section-py">
      <div className="container-cx">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-white p-8 md:p-12 shadow-card">
          <div className="pointer-events-none absolute inset-0 bg-grad-mesh opacity-50" />
          <div className="relative grid grid-cols-2 gap-8 md:grid-cols-5">
            {STATS.map(s => (
              <div key={s.label} className="text-center">
                <div className="grad-text font-display text-[clamp(2rem,4vw,3rem)] font-semibold">
                  <Counter to={s.v} suffix={s.suf} />
                </div>
                <div className="mt-2 text-[11px] font-semibold uppercase tracking-[.18em] text-ink-soft">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Final CTA ── */
function FinalCTA({ setPage }) {
  return (
    <section className="py-20">
      <div className="container-cx">
        <div className="relative overflow-hidden rounded-[28px] p-10 md:p-16 bg-primary-deep">
          <div className="pointer-events-none absolute inset-0 bg-grad-mesh opacity-50" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full bg-secondary/40 blur-[60px]" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-[250px] w-[250px] rounded-full bg-cta/25 blur-[60px]" />

          <div className="relative grid gap-10 items-center md:grid-cols-[1.4fr_1fr]">
            <div className="text-white">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/85">
                <Trophy size={12} color="#FF6200" /> Built for learning outcomes
              </div>
              <h2 className="mt-5 font-display text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.05] text-white">
                Start Building Better <span className="opacity-75">Learning Experiences</span>
              </h2>
              <p className="mt-4 max-w-[520px] text-white/70 leading-[1.7]">
                Empower learners, trainers and organizations through intelligent learning management — from a single platform you can deploy in days.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  onClick={() => setPage('contact')}
                  className="bg-grad-cta shadow-elegant inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white border-none cursor-pointer"
                >
                  Request demo <ArrowRight size={16} color="#fff" />
                </button>
                <a
                  href="#categories"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary-deep no-underline"
                >
                  Start learning
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-white/10 p-4 border border-white/15">
              {[
                { l: 'Avg. ramp time', v: '−42%', c: '#01AC9F' },
                { l: 'Completion uplift', v: '+38%', c: '#FF6200' },
                { l: 'Trainer NPS', v: '72', c: '#fff' },
              ].map(m => (
                <div key={m.l} className="flex items-center justify-between border-b border-white/10 py-3 last:border-0">
                  <span className="text-sm text-white/70">{m.l}</span>
                  <span className="font-display text-2xl font-semibold" style={{ color: m.c }}>{m.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Home Page ── */
export default function HomePage({ setPage }) {
  return (
    <>
      <Hero setPage={setPage} />
      <Ecosystem />
      <Categories />
      <Why />
      <Features />
      <Journey />
      <Testimonials />
      <Stats />
      <FinalCTA setPage={setPage} />
    </>
  )
}
