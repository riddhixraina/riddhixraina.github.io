import { numbers, site, wins } from '../data/site'
import Icon from './Icons'
import { Socials } from './Layout'
import Trophies from './Trophies'

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-in">
        <div className="hero-text">
          <h1>Riddhi Raina Prasad</h1>
          <p className="lead">Software engineer and startup co-founder in New York. I build AI agents, GPU kernels and the apps around them.</p>
          <p>MS in Computer Science at NYU. Before that, Senior Software Engineer at Optum.</p>
          <div className="actions">
            <a className="button gold" href={site.resume}><Icon name="file" />View résumé</a>
            <a className="button ghost" href="/3d/"><Icon name="cube" />Explore in 3D</a>
            <a className="button ghost" href="#work">See my work</a>
          </div>
          <Socials />
        </div>
        <div className="hero-photos">
          <img className="p-back" src="/img/we26-gear-tall-800.webp" srcSet="/img/we26-gear-tall-480.webp 480w, /img/we26-gear-tall-800.webp 800w" sizes="(max-width: 899px) 40vw, 18vw" width="800" height="1290" alt="Riddhi standing inside the giant gear at the WE26 conference" />
          <img className="p-main" src="/img/portrait-1000.webp" srcSet="/img/portrait-560.webp 560w, /img/portrait-1000.webp 1000w" sizes="(max-width: 899px) 62vw, 29vw" width="1000" height="1250" fetchPriority="high" alt="Riddhi Raina Prasad, smiling, in a black blazer" />
        </div>
      </div>
      <dl className="wrap numbers">{numbers.map(([n, what]) => <div key={n}><dt>{what}</dt><dd>{n}</dd></div>)}</dl>
      <ul className="wrap hero-wins" aria-label="Eight hackathon wins">
        {wins.map((w) => <li key={w.key}><a href={`#win-${w.key}`}><Trophies of={w.results[0]} size={18} /><b>{w.name}</b><span>{w.results[0]}</span></a></li>)}
      </ul>
    </section>
  )
}
