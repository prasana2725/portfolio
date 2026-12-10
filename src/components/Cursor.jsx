import { useEffect } from 'react'
import gsap from 'gsap'
import { reduced } from '../hooks/useReducedMotion'
export default function Cursor() {
  useEffect(() => {
    if (reduced || !matchMedia('(pointer:fine)').matches) return
    const cx = gsap.quickTo('#cur', 'x', { duration: 0.15 }), cy = gsap.quickTo('#cur', 'y', { duration: 0.15 })
    const gx = gsap.quickTo('#glow', 'x', { duration: 1.2 }), gy = gsap.quickTo('#glow', 'y', { duration: 1.2 })
    const move = e => {
      cx(e.clientX); cy(e.clientY); gx(e.clientX); gy(e.clientY)
      const m = e.target.closest?.('.mg, nav a')
      document.querySelectorAll('.mg, nav a').forEach(b => { if (b !== m) gsap.to(b, { x: 0, y: 0, duration: 0.5 }) })
      if (m) { const r = m.getBoundingClientRect(); gsap.to(m, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.3 }) }
    }
    addEventListener('mousemove', move)
    return () => removeEventListener('mousemove', move)
  }, [])
  return <><div id="glow" /><div id="cur" /></>
}
