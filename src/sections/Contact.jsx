
import { useState } from 'react'
import Split from '../components/Split'
import { profile } from '../data/profile'

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', msg: '' })
  const [status, setStatus] = useState('')

  const set = k => e => setF({ ...f, [k]: e.target.value })

  const send = e => {
    e.preventDefault()
    if (!f.name.trim()) return setStatus('Enter your name.')
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setStatus('Enter a valid email address.')
    if (f.msg.trim().length < 10) return setStatus('Write a message of at least 10 characters.')

    location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Project from ' + f.name)}&body=${encodeURIComponent(f.msg + '\n\n' + f.email)}`
    setStatus('Opening your email app to send.')
  }

  return (
    <section
      id="contact"
      className="w"
      style={{
        paddingTop: '100px',
        paddingBottom: '100px',
        marginTop: '60px'
      }}
    >
      <h2
        className="d sp"
        style={{ lineHeight: 1.3, marginBottom: '50px' }}
        aria-label="Let’s create something amazing."
      >
        <span style={{ whiteSpace: 'nowrap' }}>
          <Split text="Let’s create something" />
        </span>
        <br />
        <span className="p">
          <Split text="amazing." />
        </span>
      </h2>

      <div className="ct">
        <div>
          <a className="l" href={'mailto:' + profile.email}>
            {profile.email}
          </a>

          <a className="l" href={'tel:+91' + profile.phone}>
            +91 {profile.phone}
          </a>

          <p style={{ color: 'var(--m)' }}>
            {profile.location}
          </p>

          <p style={{ color: 'var(--m)', marginTop: '3vh', display: 'flex', gap: 16 }}>
            {profile.socials.map(s =>
              s.url
                ? <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
                : <span key={s.label}>{s.label} (add link)</span>
            )}
          </p>
        </div>

        <form onSubmit={send}>
          <input
            name="name"
            value={f.name}
            onChange={set('name')}
            placeholder="Your name"
            required
          />

          <input
            name="email"
            value={f.email}
            onChange={set('email')}
            type="email"
            placeholder="Your email"
            required
          />

          <textarea
            name="message"
            value={f.msg}
            onChange={set('msg')}
            rows={4}
            placeholder="Tell me about your project"
            required
          />

          <button type="submit" className="btn mg">
            Send message
          </button>

          {status && <p>{status}</p>}
        </form>
      </div>
    </section>
  )
}
