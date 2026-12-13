import { useEffect, useRef, useState } from 'react'
import { reduced } from '../hooks/useReducedMotion'
export const isVideo = (f) => /\.(mp4|webm|mov)$/i.test(f.src) || f.kind === 'video'
export function Media({ p, full, onError }) {
  if (!p.src) return null
  return isVideo(p)
    ? <video src={p.src} poster={p.poster || undefined} muted={!full} loop playsInline preload={full ? 'auto' : 'metadata'} controls={full} autoPlay={full} onError={onError} />
    : <img src={p.src} alt={p.title} loading="lazy" onError={onError} />
}
export default function ProjectCard({ p, onOpen, onRename, onMediaError, canRename = false }) {
  const el = useRef(), depth = useRef()
  const [fileName, setFileName] = useState(p.filename ? p.filename.replace(/\.[^.]+$/, '') : '')
  const [savingName, setSavingName] = useState(false)
  const [renameError, setRenameError] = useState('')
  const [mediaUnavailable, setMediaUnavailable] = useState(false)
  useEffect(() => {
    if (p.filename) setFileName(p.filename.replace(/\.[^.]+$/, ''))
  }, [p.filename])
  useEffect(() => {
    const video = depth.current?.querySelector('video')
    if (!video || reduced) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        video.play().catch(error => {
          if (error.name !== 'NotAllowedError') console.error('Could not play project video.', error)
        })
      } else {
        video.pause()
      }
    }, { threshold: 0 })
    observer.observe(el.current)
    return () => {
      observer.disconnect()
      video.pause()
    }
  }, [p.src])
  const tilt = e => {
    if (reduced) return
    const r = el.current.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    depth.current.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`
  }
  const saveName = async e => {
    e.preventDefault()
    e.stopPropagation()
    setRenameError('')
    setSavingName(true)
    try {
      await onRename(p, fileName.trim())
    } catch (error) {
      setRenameError(error instanceof Error ? error.message : String(error))
    } finally {
      setSavingName(false)
    }
  }
  const handleMediaError = () => {
    setMediaUnavailable(true)
    onMediaError?.(p)
  }
  if (!p.src || mediaUnavailable) return null
  return (
    <article ref={el} className="cd" data-media={isVideo(p) ? 'video' : 'image'} tabIndex={0} onMouseMove={tilt}
      onMouseEnter={() => document.getElementById('cur')?.classList.add('big')}
      onMouseLeave={() => { depth.current.style.transform = ''; document.getElementById('cur')?.classList.remove('big') }}
      onClick={onOpen} onKeyDown={e => e.key === 'Enter' && e.target === e.currentTarget && onOpen()}>
      <div ref={depth} className="cd-depth">
        <div className={'v ' + p.ratio}><Media p={p} onError={handleMediaError} /></div>
        <div className="i">
          <small>{p.category}</small><h4>{p.title}</h4>
          {canRename && p.uploaded && p.kind === 'video' && <form className="rename-upload" onClick={e => e.stopPropagation()} onSubmit={saveName}>
            <label>Rename video file<input type="text" value={fileName} maxLength={100} onChange={e => setFileName(e.target.value)} aria-label={`New filename for ${p.title}`} /></label>
            <button type="submit" disabled={savingName || !fileName.trim()}>{savingName ? 'Saving…' : 'Save name'}</button>
            <small>Extension {p.filename.slice(p.filename.lastIndexOf('.'))} is preserved.</small>
            {renameError && <span className="rename-error" role="alert">{renameError}</span>}
          </form>}
        </div>
      </div>
    </article>
  )
}
