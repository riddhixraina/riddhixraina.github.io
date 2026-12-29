import Icon from '../components/Icons'
import { Links } from '../components/Layout'
import { useLightbox } from '../components/useLightbox'
import Tech from '../components/Tech'
import Trophies from '../components/Trophies'
import Shot from '../components/Shot'
import { photosFor } from '../data/photos'
import Pipeline from '../figures/Pipeline'
import { site } from '../data/site'
import { cases } from './cases'

// Two other case studies on a neighboring subject
const related = {
  dolmen: ['wildfire', 'ally'], ally: ['nyc-transit-hub', 'preppilot'], pod: ['preppilot', 'ally'], preppilot: ['cartblanche', 'specterross'], cartblanche: ['preppilot', 'sec-filings-agent'],
  docuflow: ['sec-filings-agent', 'wound-care-billing'], 'wound-care-billing': ['docuflow', 'edge-cache'], 'triton-kernels': ['llm-quantization', 'edge-cache'], 'llm-quantization': ['triton-kernels', 'edge-cache'],
  'edge-cache': ['llm-quantization', 'nyc-transit-hub'], 'sec-filings-agent': ['astro-rag', 'docuflow'], specterross: ['preppilot', 'astro-rag'], 'astro-rag': ['sec-filings-agent', 'specterross'],
  wildfire: ['dolmen', 'astro-rag'], 'nyc-transit-hub': ['ally', 'edge-cache'],
}

export default function Case({ item: c }) {
  const next = cases[(cases.indexOf(c) + 1) % cases.length]
  const { Fig } = c
  const [openArch, archBox] = useLightbox(c.arch?.src ? [{ src: `/img/arch-${c.arch.src}-${c.arch.w}.webp`, w: c.arch.w, h: c.arch.h, title: `${c.name} architecture`, alt: c.arch.alt }] : [])
  const board = c.journey?.some((j) => j[2] === 'whiteboard')
  const after = [['The hard part', c.challenge], ['What came of it', <>{c.outcome}{c.extra && <p>{c.extra}</p>}</>], ['What it doesn’t show', c.limits]]
  return (
    <article className={`case theme-${c.theme}`}>
      <header className="case-head">
        <div className={`wrap case-top${c.shot && Fig ? ' has-shot' : ''}`}>
          <div>
            <p className="back"><a href="/#work">All work</a></p>
            <h1 className={c.name.length > 14 ? 'long' : undefined}>{c.name}</h1>
            <p className="lead">{c.lead}</p>
            <Links items={c.links} />
          </div>
          {c.shot && Fig && <Shot name={c.shot} eager />}
        </div>
        <dl className="wrap case-facts">{c.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{k === 'Built with' ? <Tech of={v} /> : <>{k === 'Result' && <Trophies of={v} />}{v}</>}</dd></div>)}</dl>
      </header>
      <div className={c.wide ? 'case-fig full' : 'case-fig wrap'}>{Fig ? <Fig /> : <Shot name={c.shot} sizes="(max-width: 1100px) 92vw, 1000px" eager />}</div>
      <div className="wrap rows">
        <section><h2>The problem</h2><div className="prose">{c.problem}</div></section>
        <section><h2>My role</h2><div className="prose">{c.role}</div></section>
      </div>
      {c.journey && (
        <section className="journey"><div className={`wrap${board ? ' with-board' : ''}`}>
          <h2>How it changed</h2>
          {board && (
            <figure className="board">
              <img src="/img/pod-whiteboard-1300.webp" srcSet="/img/pod-whiteboard-700.webp 700w, /img/pod-whiteboard-1300.webp 1300w" sizes="(max-width: 899px) 90vw, 38vw" width="1300" height="2195" loading="lazy" alt="A whiteboard sketch of Pod: a Bilt building and local shops joined as partners, notes on community buying power, and Whop’s card holds for group payments" />
              <figcaption>The first idea, on the board at the hackathon.</figcaption>
            </figure>
          )}
          <ol>{c.journey.map(([t, text]) => <li key={t}><h3>{t}</h3><p>{text}</p></li>)}</ol>
        </div></section>
      )}
      <section className="case-arch"><div className="wrap">
        <h2>How it works</h2>
        <Pipeline stages={c.stages} flow={c.flow} label={`How ${c.name} works, step by step`} />
        {c.arch && (
          <figure className="arch">
            {c.arch.Fig ? <c.arch.Fig /> : <a href={`/img/arch-${c.arch.src}-${c.arch.w}.webp`} aria-label="Open the full diagram" onClick={openArch(0)}>
              <img src={`/img/arch-${c.arch.src}-${c.arch.w}.webp`} srcSet={c.arch.sm < c.arch.w ? `/img/arch-${c.arch.src}-${c.arch.sm}.webp ${c.arch.sm}w, /img/arch-${c.arch.src}-${c.arch.w}.webp ${c.arch.w}w` : undefined} sizes="(max-width: 1300px) 92vw, 1200px" width={c.arch.w} height={c.arch.h} loading="lazy" alt={c.arch.alt} />
            </a>}
            <figcaption>{c.arch.caption}{!c.arch.Fig && ' Select it to see it full size.'}</figcaption>
            {archBox}
          </figure>
        )}
      </div></section>
      {c.parts && (
        <section className="wrap parts">
          <h2>What each part does, and why it’s there</h2>
          <dl>{c.parts.map(([name, job, why]) => <div key={name}><dt>{name}</dt><dd>{job}</dd><dd className="why">{why}</dd></div>)}</dl>
        </section>
      )}
      <section className="wrap decisions">
        <h2>Decisions that shaped it</h2>
        <ol>{c.decisions.map(([h, t], i) => (
          <li key={h}><h3>{h}</h3><p>{t}</p>
            {c.trade?.[i] && <dl><div><dt>The other option</dt><dd>{c.trade[i][0]}</dd></div><div><dt>What it costs</dt><dd>{c.trade[i][1]}</dd></div></dl>}
          </li>
        ))}</ol>
      </section>
      <div className="wrap rows">{after.map(([h, body]) => <section key={h}><h2>{h}</h2><div className="prose">{body}</div></section>)}</div>
      <Photos page={c.slug} />
      <aside className="wrap related" aria-labelledby="related">
        <h2 id="related">Related work</h2>
        <ul>{related[c.slug].map((s) => cases.find((x) => x.slug === s)).map((r) => <li key={r.slug}><a href={`/work/${r.slug}/`}><b>{r.name}</b><span>{r.description}</span></a></li>)}</ul>
        <p className="cite">To cite this page: Riddhi Raina Prasad, “{c.name.replace(/\?$/, '')}{c.name.endsWith('?') ? '?' : ','}” {c.published.slice(0, 4)}. {site.url}/work/{c.slug}/</p>
      </aside>
      <nav className="case-next" aria-label="Next case study">
        <a className="wrap" href={`/work/${next.slug}/`}><span>Next</span><b>{next.name}</b><Icon name="next" size={36} /></a>
      </nav>
    </article>
  )
}

export function Photos({ page }) {
  const list = photosFor(page)
  if (!list.length) return null
  return (
    <div className="wrap photos">{list.map((p) => (
      <figure key={p.file}><img src={p.src} width={p.w} height={p.h} alt={p.alt} loading="lazy" /><figcaption>{p.caption}{!p.approved && <b> Not public: waiting for consent.</b>}</figcaption></figure>
    ))}</div>
  )
}
