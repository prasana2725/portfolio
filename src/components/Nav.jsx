const links = [
  ['Home', 'hero'],
  ['About', 'about'],
  ['Software', 'software'],
  ['Projects', 'works'],
  ['Skills', 'skills'],
  ['Contact', 'contact']
]
export default function Nav() {
  return <nav aria-label="Main">{links.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
}
