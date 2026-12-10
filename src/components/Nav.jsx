const links = ['Home:hero', 'About:about', 'Services:services', 'Works:works', 'Skills:skills', 'Contact:contact']
export default function Nav() {
  return <nav aria-label="Main">{links.map(l => { const [t, id] = l.split(':'); return <a key={id} href={'#' + id}>{t}</a> })}</nav>
}
