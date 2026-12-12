import Split from '../components/Split'
import { profile, skills } from '../data/profile'
export default function About() {
  const paragraphs = profile.aboutIntro.split('\n\n')
  return (
    <>
      <section id="glance" className="w glance-section" aria-label="At a Glance">
        <div className="glance-panel glass-card">
          <div className="glance-heading">
            <span className="section-kicker">At a Glance</span>
          </div>
          <ul className="glance-stats">
            {profile.glanceStats.map(({ value, label }) => (
              <li className="glance-stat" key={label}>
                <span className="glance-value">{value}<span className="glance-plus">+</span></span>
                <span className="glance-label">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="about" className="w section-shell about-section">
        <header className="about-heading">
          <span className="section-kicker">Who I Am</span>
          <h2 className="d h2 sp" aria-label="About Prasana"><Split text="About Prasana." /></h2>
        </header>
        <div className="about-layout">
          <div className="about-content">
            <div className="about-intro-card glass-card">
              {paragraphs.map((paragraph, index) => (
                <p className={index === 0 ? 'about-intro-lead' : 'about-intro-support'} key={paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="toolkit">
              <h3 className="toolkit-label">Core Toolkit &amp; Proficiencies</h3>
              <ul className="toolkit-chips" aria-label="Core toolkit and proficiencies">
                {skills.map(skill => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          </div>
          <figure className="ph profile-hanging">
            <img src={profile.photo} alt={`Portrait of ${profile.firstName}`} loading="lazy" />
            <figcaption>
              <span>{profile.firstName.toUpperCase()} {profile.lastInitial}</span>
              <small>Creative Designer</small>
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  )
}
