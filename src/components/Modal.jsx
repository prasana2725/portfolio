import { useEffect, useRef } from 'react'
import { Media } from './ProjectCard'
export default function Modal({ p, onClose }) {
  const btn = useRef()
  useEffect(() => { btn.current.focus(); const k = e => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  return (
    <div id="md" className="on" role="dialog" aria-modal="true" onClick={e => e.target.id === 'md' && onClose()}>
      <div className="b"><button ref={btn} aria-label="Close" onClick={onClose}>×</button>
        <div className={'v ' + p.ratio} style={{ maxHeight: '70vh', margin: 'auto', background: 'var(--s)', display: 'grid', placeItems: 'center', position: 'relative' }}><Media p={p} full /></div>
        <h4 style={{ marginTop: 16 }}>{p.title}</h4><p style={{ color: 'var(--m)' }}>{p.description}</p></div>
    </div>
  )
}
