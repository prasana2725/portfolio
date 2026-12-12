import { services } from '../data/profile'
import Split from '../components/Split'

const skillCards = services.flatMap(service =>
  service.items.map(name => ({ name, category: service.title }))
)

export default function Skills() {
  return (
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
  )
}
