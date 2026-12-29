import { useEffect, useRef, useState } from 'react'
import { wins } from '../data/site'
import { Links } from './Layout'
import Shot from './Shot'
import Tech from './Tech'
import { tech } from '../data/tech'
import { Placed } from './Trophies'

export const Stats = ({ of }) => <dl className="stats">{of.map(([n, what]) => <div key={what}><dt>{what}</dt><dd>{n}</dd></div>)}</dl>

// The screens sit in a stack. Scrolling the list lifts the front one away.
export default function Wins() {
  const list = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(+e.target.dataset.i) }), { rootMargin: '-48% 0px -48% 0px' })
    list.current.querySelectorAll('[data-i]').forEach((li) => io.observe(li))
    return () => io.disconnect()
  }, [])

  return (
    <section className="wins" id="wins">
      <div className="wrap wins-head">
        <h2>Eight hackathon wins</h2>
        <p>Three 1st places, three 2nd places, and prizes for Best Use of Databricks, Best Use of Cloudflare and Best Project. I entered every one with a team, against the clock.</p>
      </div>
      <div className="wrap wins-body">
        <div className="stage" aria-hidden="true">
          <div className="deck">
            {wins.map((w, i) => {
              const d = i - active
              return <div key={w.key} className={d < 0 ? 'card gone' : 'card'} style={{ '--d': Math.min(Math.max(d, 0), 3), zIndex: 10 - i, opacity: d < 0 || d > 2 ? 0 : 1 }}><Shot name={w.key} sizes="(max-width: 899px) 92vw, 62vw" /></div>
            })}
          </div>
        </div>
        <ol className="win-list" ref={list}>
          {wins.map((w, i) => (
            <li key={w.key} id={`win-${w.key}`} data-i={i} className={i === active ? 'on' : ''}>
              <div className="win-img"><Shot name={w.key} sizes="(max-width: 899px) 92vw, 62vw" /></div>
              <div>
                <Placed results={w.results} />
                <h3>{w.name}</h3>
                <p className="where">{w.event}, {w.date}</p>
                <p>{w.text}</p>
                {w.stats && <Stats of={w.stats} />}
                <Tech of={tech[w.links[0][1].split('/')[2]]} />
                <Links items={w.links} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
