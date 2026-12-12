import Split from '../components/Split'
import { skills } from '../data/profile'

const softwareMarks = {
  CapCut: 'CC',
  'VN App': 'VN',
  'PixVerse AI': 'PX',
  'After Effects': 'Ae',
  'Premiere Pro': 'Pr',
}

export default function Services() {
  return (
    <section id="software" className="w section-shell">
      <div className="section-heading">
        <span className="section-kicker">Creative Toolkit</span>
        <h2 className="d h2 sp" aria-label="Software"><Split text="Software" /></h2>
      </div>
      <ul className="software-grid" aria-label="Software">
        {skills.filter(name => softwareMarks[name]).map(name => (
          <li className="software-card glass-card" key={name}>
            <span className="software-mark" aria-hidden="true">{softwareMarks[name]}</span>
            <span className="software-name">{name}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
