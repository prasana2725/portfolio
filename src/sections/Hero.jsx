import Split from '../components/Split'
import { profile } from '../data/profile'
export default function Hero() {
  return (
    <section id="hero" className="w"><img className="hero-background" src="/images/hero-background.png" alt="" aria-hidden="true" /><p className="sc">Scroll</p>
      <h1 className="d sp" aria-label={`${profile.firstName} ${profile.lastInitial}`}><span className="hero-name"><span className="hero-name-text"><Split text={profile.firstName} /></span></span>{' '}<span className="p"><Split text={profile.lastInitial} /></span></h1>
      <div className="roles">{profile.roles.map(r => <span className="glass-card" key={r}>{r}</span>)}</div>
    </section>
  )
}
