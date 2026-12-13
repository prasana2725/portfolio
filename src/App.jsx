import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Works from './sections/Works'
import Skills from './sections/Skills'
import Journey from './sections/Journey'
import Contact from './sections/Contact'
import { CATS } from './data/projects'
import { reduced } from './hooks/useReducedMotion'
gsap.registerPlugin(ScrollTrigger)
export default function App() {
  const [ready, setReady] = useState(reduced), [worksCategory, setWorksCategory] = useState(CATS[0]), [scrollToWorks, setScrollToWorks] = useState(false), bar = useRef()
  useEffect(() => {
    const s = () => (bar.current.style.width = (scrollY / (document.body.scrollHeight - innerHeight)) * 100 + '%')
    addEventListener('scroll', s, { passive: true }); return () => removeEventListener('scroll', s)
  }, [])
  useLayoutEffect(() => {
    if (!ready) return
    if (reduced) { gsap.set('.ph', { clipPath: 'inset(0 0 0 0)' }); gsap.set('.ph img', { scale: 1 }); return }
    const ctx = gsap.context(() => {
      gsap.from('#hero .c', { yPercent: 110, opacity: 0, stagger: 0.05, duration: 1.1, ease: 'expo.out' })
      gsap.from('.roles span', { y: 20, opacity: 0, stagger: 0.1, delay: 0.5 })
      gsap.utils.toArray('section:not(#hero) .sp').forEach(h => gsap.from(h.querySelectorAll('.c'), { yPercent: 100, opacity: 0, stagger: 0.03, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%' } }))
      gsap.utils.toArray('.rv').forEach(el => gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }))
      gsap.to('.ph', { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: '.ph', start: 'top 80%' } })
      gsap.to('.ph img', { scale: 1, scrollTrigger: { trigger: '.ph', scrub: true } })
      gsap.to('#hero h1', { xPercent: -12, scrollTrigger: { trigger: '#hero', start: 'top top', scrub: true } })
    })
    return () => ctx.revert()
  }, [ready])
  useLayoutEffect(() => {
    if (!scrollToWorks) return
    document.getElementById('works')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setScrollToWorks(false)
  }, [scrollToWorks])
  const navigateToWorks = category => {
    setWorksCategory(category)
    setScrollToWorks(true)
  }
  return (
    <>
      <div className="ambient-background" aria-hidden="true">
        <span className="ambient-orb ambient-orb--violet" />
        <span className="ambient-orb ambient-orb--magenta" />
        <span className="ambient-orb ambient-orb--pink" />
        <span className="ambient-orb ambient-orb--plum" />
        <span className="ambient-pulse" />
        <span className="ambient-particles" />
      </div>
      {!ready && <Loader onDone={() => setReady(true)} />}
      <div id="bar" ref={bar} /><Cursor /><Nav />
      <main><Hero onNavigateToWorks={navigateToWorks} /><About /><Services /><Works category={worksCategory} onCategoryChange={setWorksCategory} /><Skills /><Journey /><Contact /></main>
      <footer>© {new Date().getFullYear()} Prasana S</footer>
    </>
  )
}
