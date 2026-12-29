import { dark, logos } from '../data/tech'

const Logo = ({ name, alt = '' }) => <img className={dark.has(logos[name]) ? 'dark' : undefined} src={`/logos/${logos[name]}.svg`} alt={alt} title={alt || undefined} width="20" height="20" loading="lazy" />

// "Python, React" becomes a row of logos with their names
export default function Tech({ of, label = 'Built with' }) {
  return <ul className="tech" aria-label={label}>{of.split(', ').map((t) => <li key={t}>{logos[t] && <Logo name={t} />}{t}</li>)}</ul>
}

// Logos alone, one for each brand, for tight lists
export function TechIcons({ of }) {
  const seen = new Set(), list = of.split(', ').filter((t) => logos[t] && !seen.has(logos[t]) && seen.add(logos[t]))
  return <span className="tech-icons">{list.map((t) => <Logo key={t} name={t} alt={t} />)}</span>
}
