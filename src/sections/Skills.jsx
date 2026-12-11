import { skills } from '../data/profile'
export default function Skills() {
  return (
    <section id="skills">
      <ul className="skill-grid" aria-label="Skills">
        {skills.map(skill => <li className="glass-card" key={skill}>{skill}</li>)}
      </ul>
    </section>
  )
}
