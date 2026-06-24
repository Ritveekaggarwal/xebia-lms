import { useState } from 'react'
import { GraduationCap, Twitter, Linkedin, Youtube, Github, Send } from './Icons'

const COLS = [
  { title: 'Company', items: ['About', 'Careers', 'Press', 'Partners', 'Contact'] },
  { title: 'Learning Resources', items: ['Blog', 'Guides', 'Case Studies', 'Webinars', 'Help Center'] },
  { title: 'Courses', items: ['Technology', 'Cloud', 'Data', 'AI & ML', 'Cyber Security'] },
  { title: 'Support', items: ['Documentation', 'Status', 'Community', 'Trainer Hub', 'Student Hub'] },
]

const SOCIALS = [Twitter, Linkedin, Youtube, Github]

export default function Footer({ setPage }) {
  const [email, setEmail] = useState('')

  return (
    <footer className="relative mt-20">
      {/* BG */}
      <div className="absolute inset-0 -z-10 bg-grad-primary" />
      <div className="absolute inset-0 -z-10 bg-grad-mesh opacity-60" />

      <div className="container-cx py-16 text-white/90">
        <div className="glass-dark rounded-3xl p-8 md:p-12">
          <div className="grid gap-12 grid-cols-1 md:grid-cols-[1fr_2fr_1fr]">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                  <GraduationCap size={20} color="#fff" />
                </div>
                <span className="font-display text-lg font-semibold text-white tracking-tight">Xebia LMS</span>
              </div>
              <p className="mt-4 max-w-[280px] text-sm text-white/70 leading-relaxed">
                An intelligent learning platform for universities, training institutes, organizations, trainers and students.
              </p>
              <div className="mt-6 flex gap-2">
                {SOCIALS.map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20"
                  >
                    <Icon size={16} color="#fff" />
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="grid gap-8 grid-cols-2">
              {COLS.map(c => (
                <div key={c.title}>
                  <div className="text-[11px] font-semibold uppercase tracking-[.16em] text-white/50">{c.title}</div>
                  <ul className="mt-4 flex flex-col gap-2.5 list-none">
                    {c.items.map(it => (
                      <li key={it}>
                        <a
                          href="#"
                          className="text-sm text-white/75 no-underline transition-colors hover:text-white"
                        >
                          {it}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Newsletter */}
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[.16em] text-white/50">Newsletter</div>
              <p className="mt-4 text-sm text-white/70 leading-relaxed">
                Monthly insights on learning, certification and trainer enablement.
              </p>
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/10 p-1.5 border border-white/15">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder-white/40 px-3 py-2"
                />
                <button className="bg-grad-cta inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-white border-none cursor-pointer whitespace-nowrap">
                  Join <Send size={14} color="#fff" />
                </button>
              </div>
              <button
                onClick={() => setPage('faq')}
                className="mt-4 text-sm text-white/65 bg-transparent border-none cursor-pointer underline underline-offset-4"
              >
                Browse FAQs →
              </button>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50">
            <div>© {new Date().getFullYear()} Xebia LMS. All rights reserved.</div>
            <div className="flex gap-5">
              {['Privacy', 'Terms', 'Security', 'DPA'].map(t => (
                <a
                  key={t}
                  href="#"
                  className="text-white/50 no-underline transition-colors hover:text-white"
                >
                  {t}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
