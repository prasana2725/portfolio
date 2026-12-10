import { useEffect, useRef } from 'react'
import gsap from 'gsap'
export default function Loader({ onDone }) {
  const box = useRef(), num = useRef()
  useEffect(() => {
    const o = { v: 0 }
    const tl = gsap.timeline({ onComplete: onDone })
    tl.to(o, { v: 100, duration: 1.6, ease: 'power2.inOut', onUpdate: () => (num.current.textContent = Math.round(o.v)) })
      .to(box.current, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' })
    return () => tl.kill()
  }, [])
  return <div id="ld" ref={box}><span className="d" ref={num}>0</span></div>
}
