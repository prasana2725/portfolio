import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import Split from '../components/Split'
import ProjectCard from '../components/ProjectCard'
import Modal from '../components/Modal'
import { CATS, PROJECTS } from '../data/projects'
import { MAX_VIDEO_UPLOAD_BYTES, MAX_VIDEO_UPLOAD_LABEL } from '../data/uploadLimits'
import { reduced } from '../hooks/useReducedMotion'
// Uploading and renaming videos is available through the local Vite dev server.
const SHOW_UPLOAD = import.meta.env.DEV

const projectKey = project => project.id || `${project.title}:${project.src}`

function readVideoRatio(file) {
  const src = URL.createObjectURL(file)
  return new Promise((resolve, reject) => {
    const video = document.createElement('video')
    const cleanup = () => {
      video.onloadedmetadata = null
      video.onerror = null
      URL.revokeObjectURL(src)
    }
    video.preload = 'metadata'
    video.onloadedmetadata = () => {
      const ratio = video.videoHeight > video.videoWidth ? 'r9' : 'r16'
      cleanup()
      resolve(ratio)
    }
    video.onerror = () => {
      cleanup()
      reject(new Error('Could not read video dimensions.'))
    }
    video.src = src
  })
}

function errorMessage(error) {
  return error instanceof Error ? error.message : String(error)
}

function uploadErrorMessage(error) {
  if (error instanceof TypeError && error.message === 'Failed to fetch') {
    return 'Upload server unavailable. Run npm run dev; deployed static hosting needs an upload API and persistent storage.'
  }
  return errorMessage(error)
}

function isVideoFile(file) {
  return file.type.startsWith('video/') || /\.(mp4|m4v|mov|webm|ogv|avi|mkv|mpeg|mpg|3gp|wmv)$/i.test(file.name)
}

export default function Works({ category, onCategoryChange }) {
  const [items, setItems] = useState(PROJECTS), [open, setOpen] = useState(null), [uploadError, setUploadError] = useState(''), [unavailable, setUnavailable] = useState(() => new Set())
  const grid = useRef()
  const list = useMemo(() => items.filter(p =>
    typeof p.src === 'string' && p.src.trim() &&
    !unavailable.has(projectKey(p)) &&
    (category === CATS[0] || p.category === category)
  ), [items, category, unavailable])
  useEffect(() => {
    let active = true
    fetch(SHOW_UPLOAD ? '/__portfolio/uploads' : '/videos/uploads.json')
      .then(async response => {
        if (response.status === 404 && !SHOW_UPLOAD) return []
        const uploads = await response.json()
        if (!response.ok) throw new Error(uploads.error || 'Could not load uploaded projects.')
        if (!Array.isArray(uploads)) throw new Error('Invalid uploaded-project list.')
        if (active) setItems(current => {
          const ids = new Set(current.map(item => item.id).filter(Boolean))
          return [...uploads.filter(item => !ids.has(item.id)), ...current]
        })
      })
      .catch(error => {
        if (active) setUploadError(`Could not load uploaded projects: ${errorMessage(error)}`)
      })
    return () => { active = false }
  }, [])
  useEffect(() => {
    if (reduced || !list.length) return
    const mobile = matchMedia('(max-width:760px)').matches
    const ctx = gsap.context(() => {
      const imageCards = gsap.utils.toArray('.cd[data-media="image"]')
      if (imageCards.length) gsap.from(imageCards, { y: 60, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out' })
      gsap.utils.toArray('.cd[data-media="video"]').forEach((card, index) => {
        const direction = index % 2 === 0 ? -1 : 1
        gsap.fromTo(card, {
          z: mobile ? -420 : -760,
          xPercent: direction * (mobile ? 20 : 32),
          rotationY: direction * (mobile ? 24 : 40),
          rotationX: index % 2 === 0 ? 8 : -8,
          scale: mobile ? 0.72 : 0.62,
          opacity: 0.15,
          transformPerspective: 1100
        }, {
          z: 0,
          xPercent: 0,
          rotationY: 0,
          rotationX: 0,
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: { trigger: grid.current, start: 'top 96%', end: 'top 42%', scrub: 0.8 }
        })
      })
    }, grid)
    return () => ctx.revert()
  }, [list])
  const hideUnavailableProject = project => {
    setUnavailable(current => new Set(current).add(projectKey(project)))
  }
  const upload = async e => {
    const files = [...e.currentTarget.files]
    e.currentTarget.value = ''
    const errors = []
    setUploadError('')
    for (const file of files) {
      if (!isVideoFile(file)) {
        const src = URL.createObjectURL(file)
        setItems(current => [{ title: file.name.replace(/\.\w+$/, ''), category: 'Graphic Design', ratio: 'r4', src, kind: 'image', description: 'Uploaded preview.' }, ...current])
        continue
      }
      try {
        if (file.size > MAX_VIDEO_UPLOAD_BYTES) {
          throw new Error(`File exceeds the ${MAX_VIDEO_UPLOAD_LABEL} upload limit.`)
        }
        const ratio = await readVideoRatio(file)
        const query = new URLSearchParams({ filename: file.name, ratio })
        const response = await fetch(`/__portfolio/uploads?${query}`, {
          method: 'POST',
          headers: { 'Content-Type': file.type || 'application/octet-stream' },
          body: file
        })
        const result = await response.json()
        if (!response.ok) throw new Error(result.error || 'Could not save uploaded video.')
        setItems(current => [result.project, ...current])
      } catch (error) {
        errors.push(`${file.name}: ${uploadErrorMessage(error)}`)
      }
    }
    setUploadError(errors.join(' '))
  }
  const renameUploaded = async (project, name) => {
    const response = await fetch('/__portfolio/uploads/rename', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: project.id, name })
    })
    const result = await response.json()
    if (!response.ok) throw new Error(result.error || 'Could not rename uploaded video.')
    setItems(current => current.map(item => item.id === project.id ? result.project : item))
    setOpen(current => current?.id === project.id ? result.project : current)
  }
  return (
    <section id="works" className="w"><h2 className="d h2 sp" aria-label="Selected works"><Split text="Selected works" /></h2>
      <div className="fl">
        {CATS.map(c => <button key={c} className={c === category ? 'on' : ''} aria-pressed={c === category} onClick={() => onCategoryChange(c)}>{c}</button>)}
        {SHOW_UPLOAD && <label className="up">+ Upload video or image<input type="file" accept="video/*,image/*" multiple onChange={upload} /></label>}
      </div>
      {SHOW_UPLOAD && uploadError && <p className="upload-error" role="alert">{uploadError}</p>}
      <div className="gr" ref={grid}>
        {list.length
          ? list.map((p, i) => <ProjectCard key={p.id || p.src + p.title + i} p={p} onOpen={() => setOpen(p)} onRename={renameUploaded} canRename={SHOW_UPLOAD} onMediaError={hideUnavailableProject} />)
          : <div className="projects-empty" role="status"><span>No projects here yet</span><p>Uploaded video and image projects will appear in this category.</p></div>}
      </div>
      {open && <Modal p={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
