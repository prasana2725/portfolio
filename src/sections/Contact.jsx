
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
    <section id="contact" className="w section-shell contact-section">
      <div className="section-kicker">Have a project in mind?</div>
      <h2 className="d contact-heading" aria-label="Let’s create something amazing.">
        <span><Split text="Let’s create" /></span>
        <span><Split text="something" /></span>
        <span className="p"><Split text="amazing." /></span>
      </h2>

      <div className="ct">
        <div className="contact-details">
          <a className="contact-link" href={`mailto:${profile.email}`}>{profile.email}<span aria-hidden="true">↗</span></a>
          <a className="contact-link" href={`tel:+91${profile.phone}`}>+91 {profile.phone}<span aria-hidden="true">↗</span></a>
          <p className="contact-location">{profile.location}</p>
          <div className="social-links">
            {profile.socials.map(s =>
              s.url
                ? <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}<span aria-hidden="true">↗</span></a>
                : <span key={s.label}>{s.label}</span>
            )}
          </div>
        </div>

        <form className="contact-form" onSubmit={send}>
          <label>Your name<input name="name" value={f.name} onChange={set('name')} placeholder="Your name" required /></label>
          <label>Your email<input name="email" value={f.email} onChange={set('email')} type="email" placeholder="Your email" required /></label>
          <label>Your message<textarea name="message" value={f.msg} onChange={set('msg')} rows={4} placeholder="Tell me about your project" required /></label>
          <button type="submit" className="btn mg">Send message <span aria-hidden="true">↗</span></button>
          {status && <p className="contact-status" role="status">{status}</p>}
        </form>
      </div>
    </section>
  )
}
