const links = [
  ['Home', 'hero'],
  ['About', 'about'],
  ['Services', 'services'],
  ['Projects', 'works'],
  ['Software', 'software'],
  ['Skills', 'skills'],
  ['Contact', 'contact']
]
export default function Nav() {
  return <nav aria-label="Main">{links.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
}
