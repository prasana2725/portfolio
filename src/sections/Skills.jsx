import { skills } from '../data/profile'
export default function Skills() {
  const row = <div className="d" aria-hidden="true">{skills.map(s => <span key={s}>{s}</span>)}</div>
  return <section id="skills"><div className="mq" aria-label={'Skills: ' + skills.join(', ')}>{row}{row}</div></section>
}
