export default function Split({ text }) {
  return [...text].map((ch, i) => <span key={i} className="c" aria-hidden="true" style={{ display: 'inline-block' }}>{ch === ' ' ? '\u00a0' : ch}</span>)
}
