import { useRef } from 'react'
import { reduced } from '../hooks/useReducedMotion'
export const isVideo = (f) => /\.(mp4|webm|mov)$/i.test(f.src) || f.kind === 'video'
export function Media({ p, full }) {
  if (!p.src) return <>Placeholder<br />{p.category}</>
  return isVideo(p)
    ? <video src={p.src} poster={p.poster || undefined} muted={!full} loop playsInline preload={full ? 'auto' : 'metadata'} controls={full} autoPlay={full} />
    : <img src={p.src} alt={p.title} loading="lazy" />
}
export default function ProjectCard({ p, onOpen }) {
  const el = useRef()
  const vid = () => el.current.querySelector('video')
  const tilt = e => {
    if (reduced) return
    const r = el.current.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    el.current.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`
  }
  return (
    <article ref={el} className="cd" tabIndex={0} onMouseMove={tilt}
      onMouseEnter={() => { vid()?.play().catch(() => {}); document.getElementById('cur')?.classList.add('big') }}
      onMouseLeave={() => { vid()?.pause(); el.current.style.transform = ''; document.getElementById('cur')?.classList.remove('big') }}
      onClick={onOpen} onKeyDown={e => e.key === 'Enter' && onOpen()}>
      <div className={'v ' + p.ratio}><Media p={p} /></div>
      <div className="i"><small>{p.category}</small><h4>{p.title}</h4></div>
    </article>
  )
}
