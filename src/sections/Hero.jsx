import Split from '../components/Split'
import { profile } from '../data/profile'
export default function Hero() {
  return (
    <section id="hero" className="w"><p className="sc">Scroll</p>
      <h1 className="d sp" aria-label={`${profile.firstName} ${profile.lastInitial}`}><Split text={profile.firstName + ' '} /><span className="p"><Split text={profile.lastInitial} /></span></h1>
      <div className="roles">{profile.roles.map(r => <span key={r}>{r}</span>)}</div>
    </section>
  )
}
