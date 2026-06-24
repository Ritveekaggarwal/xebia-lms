import { useState } from 'react'
import { GraduationCap, Menu, X, ArrowRight } from './Icons'

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
]

export default function Header({ page, setPage }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="container-cx pt-4">
        {/* Main nav bar */}
        <div className="glass flex items-center justify-between rounded-2xl px-4 py-2.5 shadow-card">
          {/* Logo */}
          <button
            onClick={() => setPage('home')}
            className="flex items-center gap-2.5 border-none bg-transparent cursor-pointer"
          >
            <div className="bg-grad-primary shadow-glow flex h-9 w-9 items-center justify-center rounded-xl">
              <GraduationCap size={18} color="#fff" />
            </div>
            <div className="leading-tight">
              <div className="font-display text-[15px] font-semibold text-ink tracking-tight">Xebia LMS</div>
              <div className="text-[10px] uppercase tracking-[.18em] text-ink-soft">Learn · Teach · Grow</div>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="desktop-nav items-center gap-1">
            {NAV.map(n => (
              <button
                key={n.id}
                onClick={() => setPage(n.id)}
                className={`rounded-lg px-3 py-2 text-sm font-medium border-none cursor-pointer transition-all duration-150 ${
                  page === n.id
                    ? 'bg-accent text-primary-deep'
                    : 'bg-transparent text-ink-soft hover:bg-accent/50'
                }`}
              >
                {n.label}
              </button>
            ))}
          </nav>

          <div className="desktop-nav items-center gap-2">
            <button
              onClick={() => setPage('contact')}
              className="rounded-lg px-3 py-2 text-sm font-medium text-primary-deep bg-transparent border-none cursor-pointer"
            >
              Sign in
            </button>
            <button
              onClick={() => setPage('contact')}
              className="bg-grad-cta shadow-elegant inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-white border-none cursor-pointer"
            >
              Request demo <ArrowRight size={14} color="#fff" />
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="mobile-menu-btn h-10 w-10 place-items-center rounded-lg border-none bg-transparent cursor-pointer"
            onClick={() => setOpen(o => !o)}
          >
            {open ? <X size={20} color="#000" /> : <Menu size={20} color="#000" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="glass mt-2 rounded-2xl p-3 shadow-card animate-[slideIn_.25s_ease_forwards]">
            {NAV.map(n => (
              <button
                key={n.id}
                onClick={() => { setPage(n.id); setOpen(false) }}
                className="block w-full rounded-lg border-none bg-transparent px-3 py-2.5 text-left text-sm font-medium text-ink-soft cursor-pointer"
              >
                {n.label}
              </button>
            ))}
            <button
              onClick={() => { setPage('contact'); setOpen(false) }}
              className="bg-grad-cta mt-1 block w-full rounded-lg border-none px-3 py-2.5 text-center text-sm font-semibold text-white cursor-pointer"
            >
              Request demo
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
