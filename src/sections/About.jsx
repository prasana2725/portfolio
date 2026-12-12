import Split from '../components/Split'
import { profile } from '../data/profile'
export default function About() {
  return (
    <section id="about" className="w section-shell">
      <div className="ab">
        <div className="ph"><img src={profile.photo} alt={`Portrait of ${profile.firstName}`} loading="lazy" /></div>
        <div className="about-copy">
          <div className="section-kicker">A little about me</div>
          <h2 className="d h2 sp" aria-label="About"><Split text="About" /></h2>
          <p className="big rv">{profile.aboutLead}</p>
          <p className="about-more rv">{profile.aboutMore}</p>
        </div>
      </div>
    </section>
  )
}
