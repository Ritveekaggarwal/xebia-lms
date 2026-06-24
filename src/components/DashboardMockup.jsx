import { Award, Calendar, PlayCircle, BookOpen, BarChart3, Users, MessageSquare } from './Icons'

const COURSES = [
  { t: 'Advanced Kubernetes', p: 82, c: '#6C1D5F' },
  { t: 'ML Foundations', p: 64, c: '#01AC9F' },
  { t: 'Cyber Defense 201', p: 47, c: '#FF6200' },
  { t: 'Cloud Architecture', p: 91, c: '#4A1E47' },
]

const KPIS = [
  { l: 'Active learners', v: '12,438', c: '#6C1D5F' },
  { l: 'Completion', v: '94%', c: '#01AC9F' },
  { l: 'Certificates', v: '1,820', c: '#FF6200' },
]

const SIDEBAR = ['Courses', 'Analytics', 'Certificates', 'Learners', 'Schedule', 'Forum']
const SIDE_ICONS = [BookOpen, BarChart3, Award, Users, Calendar, MessageSquare]

export default function DashboardMockup() {
  return (
    <div className="relative w-full">
      {/* Glow blobs */}
      <div className="pointer-events-none absolute -inset-8 -z-10">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-secondary/30 blur-[60px]" />
        <div className="absolute right-0 top-4 h-[140px] w-[140px] rounded-full bg-success/30 blur-[60px]" />
      </div>

      {/* Main mockup */}
      <div className="animate-[floatY_6s_ease-in-out_infinite] rounded-3xl border border-line bg-white p-3 shadow-elegant">
        {/* Chrome bar */}
        <div className="flex items-center justify-between rounded-xl bg-muted px-4 py-2.5">
          <div className="flex gap-1.5">
            {[0, 1, 2].map(i => <span key={i} className="h-2.5 w-2.5 rounded-full bg-line" />)}
          </div>
          <div className="rounded-md bg-white px-3 py-1 text-[10px] font-medium text-ink-soft">xebialms.app/dashboard</div>
          <div className="w-10" />
        </div>

        {/* Body */}
        <div className="mt-3 grid grid-cols-[auto_1fr] gap-3 rounded-xl p-4"
          style={{ background: 'linear-gradient(135deg,#fff,#F5EAF2)' }}>
          {/* Sidebar */}
          <div className="flex min-w-[110px] flex-col gap-1.5 rounded-xl bg-white p-3">
            {SIDEBAR.map((s, i) => {
              const Icon = SIDE_ICONS[i]
              return (
                <div
                  key={s}
                  className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-medium"
                  style={{
                    background: i === 0 ? 'linear-gradient(135deg,#4A1E47,#6C1D5F 55%,#84117C)' : 'transparent',
                    color: i === 0 ? '#fff' : '#5A5A5A',
                  }}
                >
                  <Icon size={12} color={i === 0 ? '#fff' : '#5A5A5A'} />
                  {s}
                </div>
              )
            })}
          </div>

          {/* Main content */}
          <div className="flex flex-col gap-3">
            {/* KPIs */}
            <div className="grid grid-cols-3 gap-2">
              {KPIS.map(k => (
                <div key={k.l} className="rounded-xl bg-white p-2.5 shadow-card">
                  <div className="text-[9px] uppercase tracking-[.1em] text-ink-soft">{k.l}</div>
                  <div className="mt-0.5 font-display text-base font-semibold" style={{ color: k.c }}>{k.v}</div>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="rounded-xl bg-white p-3 shadow-card">
              <div className="text-[10px] uppercase tracking-[.1em] text-ink-soft">Weekly engagement</div>
              <svg viewBox="0 0 320 80" className="mt-2 h-[60px] w-full">
                <defs>
                  <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#84117C" stopOpacity="0.4" />
                    <stop offset="1" stopColor="#84117C" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 65 L40 55 L80 60 L120 38 L160 46 L200 22 L240 30 L280 15 L320 24 L320 80 L0 80 Z" fill="url(#g1)" />
                <path d="M0 65 L40 55 L80 60 L120 38 L160 46 L200 22 L240 30 L280 15 L320 24" fill="none" stroke="#6C1D5F" strokeWidth="2" />
                <path d="M0 72 L40 66 L80 64 L120 55 L160 57 L200 46 L240 50 L280 38 L320 44" fill="none" stroke="#01AC9F" strokeWidth="1.5" strokeDasharray="3 3" />
              </svg>
            </div>

            {/* Courses */}
            <div className="grid grid-cols-2 gap-2">
              {COURSES.map((c, i) => (
                <div key={c.t} className="rounded-xl bg-white p-2.5 shadow-card">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-ink">{c.t}</span>
                    <PlayCircle size={12} color="#6C1D5F" />
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className="prog-bar h-full rounded-full"
                      style={{ '--w': `${c.p}%`, background: c.c, animationDelay: `${i * 0.2}s` }}
                    />
                  </div>
                  <div className="mt-1 text-[9px] text-ink-soft">{c.p}% complete</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating badges */}
      <div className="absolute -left-4 top-16 flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 shadow-elegant">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-success/15 flex-shrink-0">
          <Award size={16} color="#01AC9F" />
        </div>
        <div>
          <div className="text-[9px] uppercase tracking-[.1em] text-ink-soft">Certificate</div>
          <div className="text-[11px] font-semibold text-ink">Issued · Cloud Pro</div>
        </div>
      </div>

      <div className="absolute -right-2 bottom-10 flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 shadow-elegant">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cta/15 flex-shrink-0">
          <Calendar size={16} color="#FF6200" />
        </div>
        <div>
          <div className="text-[9px] uppercase tracking-[.1em] text-ink-soft">Live class</div>
          <div className="text-[11px] font-semibold text-ink">Today · 4:00 PM</div>
        </div>
      </div>
    </div>
  )
}
