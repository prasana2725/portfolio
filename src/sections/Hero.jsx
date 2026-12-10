import Split from '../components/Split'
import { profile } from '../data/profile'
export default function Hero() {
  return (
    <section id="hero" className="w"><p className="sc">Scroll</p>
      <h1 className="d sp" aria-label={`${profile.firstName} ${profile.lastInitial}`}><span className="hero-name"><img className="hero-name-image" src="/images/images.jpg" alt="" aria-hidden="true" /><span className="hero-name-text"><Split text={profile.firstName} /></span></span>{' '}<span className="p"><Split text={profile.lastInitial} /></span></h1>
      <div className="roles">{profile.roles.map(r => <span key={r}>{r}</span>)}</div>
    </section>
  )
}
