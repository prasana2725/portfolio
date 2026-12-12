import { services, skills } from '../data/profile'
import Split from '../components/Split'

const softwareMarks = {
  CapCut: 'CC',
  'VN App': 'VN',
  'PixVerse AI': 'PX',
  'After Effects': 'Ae',
  'Premiere Pro': 'Pr',
  'Poster Design': 'PD'
}

const skillCards = services.flatMap(service =>
  service.items.map(name => ({ name, category: service.title }))
)

export default function Skills() {
  return (
    <>
      <section id="software" className="w section-shell">
        <div className="section-heading">
          <span className="section-kicker">Creative toolkit</span>
          <h2 className="d h2 sp" aria-label="Software"><Split text="Software" /></h2>
        </div>
        <ul className="software-grid" aria-label="Software">
          {skills.map(name => (
            <li className="software-card glass-card" key={name}>
              <span className="software-mark" aria-hidden="true">{softwareMarks[name] || name.slice(0, 2)}</span>
              <span className="software-name">{name}</span>
            </li>
          ))}
        </ul>
      </section>
      <section id="skills" className="w section-shell">
        <div className="section-heading">
          <span className="section-kicker">What I bring</span>
          <h2 className="d h2 sp" aria-label="Skills"><Split text="Skills" /></h2>
        </div>
        <ul className="skill-grid" aria-label="Skills">
          {skillCards.map(({ name, category }) => (
            <li className="skill-card glass-card" key={`${category}-${name}`}>
              <span className="skill-category">{category}</span>
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
