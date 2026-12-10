import Split from '../components/Split'
import { profile } from '../data/profile'
export default function About() {
  return (
    <section id="about" className="w"><div className="ab">
      <div className="ph"><img src={profile.photo} alt={`Portrait of ${profile.firstName}`} loading="lazy" /></div>
      <div><h2 className="d h2 sp" aria-label="About"><Split text="About" /></h2>
        <p className="big rv">{profile.aboutLead}</p>
        <p className="rv" style={{ color: 'var(--m)', marginTop: '3vh', maxWidth: '56ch' }}>{profile.aboutMore}</p></div>
    </div></section>
  )
}
