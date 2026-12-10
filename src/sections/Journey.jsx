import Split from '../components/Split'
import { journey } from '../data/profile'
export default function Journey() {
  return (
    <section id="journey" className="w"><h2 className="d h2 sp" aria-label="Journey"><Split text="Journey" /></h2>
      <div className="tl">{journey.map(j => <div key={j.title} className="rv"><h4>{j.title}</h4>
        {j.meta && <p><em>{j.meta}</em></p>}{j.points && <ul>{j.points.map(p => <li key={p}>{p}</li>)}</ul>}</div>)}</div>
    </section>
  )
}
