import Split from '../components/Split'
import { services } from '../data/profile'
export default function Services() {
  return (
    <section id="services" className="w"><h2 className="d h2 sp" aria-label="What I do"><Split text="What I do" /></h2>
      {services.map(s => <div key={s.title} className="sv rv"><h3 className="d">{s.title}</h3><ul>{s.items.map(i => <li key={i}>{i}</li>)}</ul></div>)}
    </section>
  )
}
