import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import Split from '../components/Split'
import ProjectCard from '../components/ProjectCard'
import Modal from '../components/Modal'
import { CATS, PROJECTS } from '../data/projects'
import { reduced } from '../hooks/useReducedMotion'
// The upload button shows only while you run `npm run dev`. Uploads are previews for this session;
// to keep a file permanently, copy it to public/videos and add it to src/data/projects.js.
const SHOW_UPLOAD = import.meta.env.DEV
export default function Works() {
  const [cat, setCat] = useState(CATS[0]), [items, setItems] = useState(PROJECTS), [open, setOpen] = useState(null)
  const grid = useRef()
  const list = useMemo(() => items.filter(p => cat === CATS[0] || p.category === cat), [items, cat])
  useEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => gsap.from('.cd', { y: 60, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out' }), grid)
    return () => ctx.revert()
  }, [list])
  const upload = e => {
    ;[...e.target.files].forEach(f => {
      const src = URL.createObjectURL(f), video = f.type.startsWith('video')
      const add = ratio => setItems(x => [{ title: f.name.replace(/\.\w+$/, ''), category: video ? 'Video Editing' : 'Graphic Design', ratio, src, kind: video ? 'video' : 'image', description: 'Uploaded preview.' }, ...x])
      if (!video) return add('r4')
      const v = document.createElement('video'); v.preload = 'metadata'
      v.onloadedmetadata = () => add(v.videoHeight > v.videoWidth ? 'r9' : 'r16'); v.src = src
    })
    e.target.value = ''
  }
  return (
    <section id="works" className="w"><h2 className="d h2 sp" aria-label="Selected works"><Split text="Selected works" /></h2>
      <div className="fl">
        {CATS.map(c => <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}
        {SHOW_UPLOAD && <label className="up">+ Upload video or image<input type="file" accept="video/*,image/*" multiple onChange={upload} /></label>}
      </div>
      <div className="gr" ref={grid}>{list.map((p, i) => <ProjectCard key={p.src + p.title + i} p={p} onOpen={() => setOpen(p)} />)}</div>
      {open && <Modal p={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
