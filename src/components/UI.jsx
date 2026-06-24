import { useState, useEffect } from 'react'
import { useInView } from '../hooks/useInView'
import { Sparkles } from './Icons'

export function Eyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-primary-deep shadow-card">
      <Sparkles size={12} color="#84117C" />
      {children}
    </div>
  )
}

export function Counter({ to, suffix = '' }) {
  const [val, setVal] = useState(0)
  const [ref, visible] = useInView(0.5)

  useEffect(() => {
    if (!visible) return
    let start = 0
    const dur = 2000
    const step = (ts) => {
      if (!start) start = ts
      const prog = Math.min((ts - start) / dur, 1)
      setVal(Math.round(prog * to))
      if (prog < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [visible, to])

  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>
}
