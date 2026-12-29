import { useEffect, useRef, useState } from 'react'
import Icon from '../components/Icons'
import { Links, Socials } from '../components/Layout'
import { useLightbox } from '../components/useLightbox'
import { asked, endRide, leaveAt } from '../ride'
import Tech, { TechIcons } from '../components/Tech'
import { Placed } from '../components/Trophies'
import { Stats } from '../components/Wins'
import { tech } from '../data/tech'
import { awards, awardPictures, certifications, education, expertise, led, moreWork, site, wins, writing } from '../data/site'
import { Segmented } from '../figures/Controls'
import { WIN_ORDER } from '../three/city/shots'

const winStop = (w) => ({ when: w.date, id: `win-${w.key}`, results: w.results, h: w.name, where: `${w.event}, ${w.date}`, body: <><p>{w.text}</p>{w.stats && <Stats of={w.stats} />}</>, tech: tech[w.links[0][1].split('/')[2]], links: w.links })
const others = moreWork.filter((m) => !['DocuFlow', 'SpecterRossAI', 'Astro-RAG'].includes(m.name))

// One card for each stop. Order must match three/city/shots.js.
const cards = [
  { id: 'hello', short: 'Start', chapter: 'Start', side: 'left', h1: true, h: site.name, body: <><p className="lead">Software engineer and startup co-founder in New York. I build AI agents, GPU kernels and the apps around them.</p><p>Take a cab ride through my work, from sunset to sunrise. My hackathon wins come in the order they happened.</p></>, start: true },
  { id: 'about', short: 'Brooklyn Bridge', side: 'right', h: 'Over the bridge', body: <><p>I’m a master’s student in Computer Science at NYU. Before that I spent three years at Optum, where I became a Senior Software Engineer.</p><p>I graduate in May 2027 and I’m looking for software and machine learning engineering roles.</p></>, links: [['View résumé', site.resume]] },
  ...WIN_ORDER.map((k) => wins.find((w) => w.key === k)).map((w, i) => ({ ...winStop(w), chapter: i ? undefined : 'Wins', side: i % 2 ? 'right' : 'left' })),
  { id: 'skills', chapter: 'Skills', side: 'left', h: 'What I work with', body: <ul className="t-list">{expertise.map((e) => <li key={e.area}><b>{e.area}</b><Tech of={e.tools} label="Tools" /></li>)}</ul> },
  { id: 'dolmen', tech: tech.dolmen, chapter: 'Dolmen', side: 'right', h: 'Dolmen', where: 'Co-founder, with Krish Jani', map: true, body: <p>Where does the next data center belong? I built the scoring model, and the pipeline that reads how a place feels about a project. This floor shows 3,109 real counties, with the ones ruled out in red.</p>, links: [['Case study', '/work/dolmen/'], ['Live preview', 'https://trydolmen.pages.dev/']] },
  { id: 'preppilot', tech: tech.preppilot, chapter: 'Work', side: 'left', tag: ['0 of 30 attacks leaked the answer'], h: 'PrepPilot', body: <><p>AI interview prep that works like a real coding interview. You solve a problem in the editor while the interviewer follows your code, answers questions and gives hints. You get a scored report at the end.</p><p>I led the four-person team and built the interviewer, its hints and the checks that keep it from giving away the answer.</p></>, links: [['Case study', '/work/preppilot/'], ['Code', 'https://github.com/Parth-Bhosale/PrepPilot']] },
  { id: 'cartblanche', tech: tech.cartblanche, side: 'right', tag: ['Successful attacks cut from 12.2% to 5.3%'], h: 'CartBlanche', body: <><p>An AI shopping agent built to resist fake reviews and hidden instructions. It decides whether to buy, suggest an alternative or skip, based on what you’ve bought before.</p><p>In a team of three, I built the copied-review check, the verifier and the LLM judge.</p></>, links: [['Case study', '/work/cartblanche/'], ['Code', 'https://github.com/RohanBhalla/cart-blanche']] },
  { id: 'triton', tech: tech['triton-kernels'], side: 'left', tag: ['Up to 10 times faster than eager PyTorch'], h: 'GPU kernels', body: <p>The slow part of a language model layer is often moving data. I rewrote three operations from Llama and Qwen in Triton so they move it once.</p>, links: [['Case study', '/work/triton-kernels/'], ['Code', 'https://github.com/riddhixraina/triton-fused-kernels']] },
  { id: 'more', short: 'More work', side: 'right', h: 'More things I’ve built', body: <ul className="t-list tight">{others.map((m) => <li key={m.name}><a href={m.href}>{m.name}</a><TechIcons of={m.tech} /></li>)}</ul> },
  { id: 'optum', tech: tech.optum, when: '2022 to 2025', chapter: 'Experience', side: 'left', short: 'Optum', h: 'Optum, UnitedHealth Group', where: 'Software Engineer, then Senior Software Engineer. June 2022 to August 2025', body: <ul className="t-list"><li><b>35% lower response time</b><span>On an email dispatch API behind 12 clinical apps, at the 95th percentile.</span></li><li><b>12+ hours a week saved</b><span>By a GPT-4 code review agent. An engineer approves every comment.</span></li><li><b>5,000+ people a day</b><span>Use the rate management app I built in React and .NET Core.</span></li></ul>, links: [['Read more', '/#experience']] },
  { id: 'research', tech: tech.research, when: '2026', short: 'NYU research', side: 'right', h: 'Sustainable Energy Transitions Group', where: 'Graduate Researcher, NYU, with National Grid. April to December 2026', body: <p>How much gas does one building use in one month? Nobody measures it for most of New York. I built the dataset and models to estimate it, from 10,189 buildings in Brooklyn and Queens.</p>, links: [['Read more', '/#research']] },
  { id: 'founder', when: '2026', side: 'left', h: 'Founder, twice', where: 'New York, 2026', body: <><p>I co-founded Dolmen, now in the iMasons Accelerator.</p><p>I’m also CTO of Ally, a campus companion for disabled students. It has 100+ users and was one of 33 ventures in Base44’s first accelerator.</p></>, links: [['Dolmen', '/work/dolmen/'], ['Ally', '/work/ally/']] },
  { id: 'awards', when: '2023 to 2025', short: 'Diamond awards', chapter: 'Awards', side: 'left', h: 'Seven Diamond awards at Optum', awards: true },
  { id: 'nyu', when: 'since 2025', chapter: 'NYU', side: 'right', h: 'Education', body: <ul className="t-list">{education.map((e) => <li key={e.school}><b>{e.school}</b><span>{e.degree}<br />{e.dates}<br />{e.grade} {e.of}</span></li>)}<li><b>Certifications</b><span>{certifications.map(([n]) => n).join(', ')}</span></li></ul> },
  { id: 'leadership', short: 'People', chapter: 'People', side: 'left', h: 'Most of this was done with other people', body: <><ul className="t-list tight">{led.slice(0, 4).map((l) => <li key={l.title}><b>{l.title}</b><span>{l.role}</span></li>)}</ul></>, links: [['Read more', '/#leadership']] },
  { id: 'writing', chapter: 'Writing', side: 'right', h: 'Writing', body: <ul className="t-list">{writing.map((w) => <li key={w.href}><a href={w.href}>{w.title}</a><span>{w.where}, {w.date}</span></li>)}</ul> },
  { id: 'contact', short: 'Contact', chapter: 'Contact', side: 'left', h: 'Hiring for 2027? Let’s talk.', body: <><p>Email is the quickest way to reach me.</p><p><a className="t-mail" href={`mailto:${site.email}`}>{site.email}</a></p><Socials /></>, links: [['View résumé', site.resume], ['Back to the classic site', '/']] },
]
const chapters = cards.map((c, i) => [c.chapter, i, c.id]).filter(([c]) => c)
const views = [['grid', 'Grid'], ['water', 'Water'], ['storm', 'Storms'], ['all', 'All three']]
const says = { grid: '212 counties sit more than 50 km from a high-voltage line.', water: '255 counties face extreme water stress.', storm: '78 counties are among the most exposed to hurricanes or coastal floods.', all: '512 counties fail at least one of these three rules.' }

export default function Tour() {
  const canvas = useRef(null), city = useRef(null), list = useRef(null), strip = useRef(null), dot = useRef(null), line = useRef(null), away = useRef(null), jump = useRef(() => {}), autoRef = useRef(false)
  const [now, setNow] = useState(0) // where the cab is heading
  const [at, setAt] = useState(0) // the stop it has reached, or -1 on the road
  const [leg, setLeg] = useState([0, 1])
  const [moved, setMoved] = useState(false) // cards fade only once the ride has begun, never while the page loads
  const [sound, setSound] = useState(false)
  const audio = useRef(null) // { ctx, play }
  const [auto, setAuto] = useState(false)
  const [state, setState] = useState('loading')
  const [mode, setMode] = useState('grid')
  const [openAward, awardBox] = useLightbox(awardPictures)
  const openRef = useRef(openAward)
  useEffect(() => { openRef.current = openAward; autoRef.current = auto })

  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, low = matchMedia('(pointer: coarse), (max-width: 820px)').matches
    const secs = [...list.current.children]; let raf = 0, last = 0, dead = false, down = null, goal = 0, was = -2, road = '', placed = false
    document.documentElement.classList.add('touring')
    const measure = () => { city.current?.size(innerWidth, innerHeight); if (placed) secs[goal].scrollIntoView({ block: 'center', behavior: 'instant' }) }
    // Scrolling picks the next stop. The cab then drives there at its own pace.
    const read = () => {
      const y = scrollY + innerHeight / 2, mid = (s) => s.offsetTop + s.offsetHeight / 2
      let best = goal
      while (best < secs.length - 1 && y > mid(secs[best]) + (mid(secs[best + 1]) - mid(secs[best])) * 0.4) best++
      while (best > 0 && y < mid(secs[best]) - (mid(secs[best]) - mid(secs[best - 1])) * 0.4) best--
      goal = best; setNow(best); city.current?.go(best)
    }
    jump.current = (i) => { const to = Math.min(secs.length - 1, Math.max(0, i)); placed = true; goal = to; setNow(to); city.current?.go(to); secs[to].scrollIntoView({ block: 'center', behavior: city.current ? 'instant' : 'auto' }) }
    const loop = (t) => {
      raf = requestAnimationFrame(loop); const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t
      if (document.hidden) return
      const r = city.current.frame(dt, true)
      if (r.arrived !== was) { was = r.arrived; setAt(was); setMoved(true) }
      if (audio.current?.ctx.state === 'running') audio.current.play?.ride(r)
      const key = `${r.from}-${r.to}`; if (key !== road) { road = key; setLeg([r.from, r.to]) }
      strip.current.style.setProperty('--f', r.f); away.current.textContent = `${Math.round(r.left / 10) * 10} m`
      if (dot.current && line.current) {
        const stops = line.current.querySelectorAll('a'), p = r.from + r.f; let c = 0; while (c < chapters.length - 2 && p >= chapters[c + 1][1]) c++
        const x = (n) => stops[n].offsetLeft + stops[n].parentElement.offsetLeft * (stops[n].offsetParent === stops[n].parentElement ? 1 : 0) + stops[n].offsetWidth / 2, k = Math.min(1, (p - chapters[c][1]) / (chapters[c + 1][1] - chapters[c][1]))
        line.current.style.setProperty('--x', `${x(c) + (x(c + 1) - x(c)) * k}px`)
      }
    }
    const inUi = (e) => e.target.closest('.t-card.on, .t-top, .t-line, dialog')
    const move = (e) => { city.current?.pointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1); if (e.pointerType === 'mouse' && city.current) document.documentElement.classList.toggle('can-open', !inUi(e) && Boolean(city.current.pick(e.clientX, e.clientY))) }
    const press = (e) => { down = [e.clientX, e.clientY] }
    const click = (e) => {
      if (!city.current || !down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8 || inUi(e)) return
      const hit = city.current.pick(e.clientX, e.clientY)
      if (hit?.href) { leaveAt(cards[goal].id, cards[goal].short ?? cards[goal].h); location.href = hit.href } else if (hit) openRef.current(hit.award)(e)
    }
    const keys = (e) => { if (e.target.closest('input, dialog') || e.metaKey || e.ctrlKey || e.altKey) return; const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (by) { e.preventDefault(); setAuto(false); jump.current(goal + by) } }
    const takeOver = () => { if (autoRef.current) setAuto(false) }
    const start = async () => {
      try {
        const { createCity } = await import('../three/city/scene')
        const made = await createCity(canvas.current, { low, calm })
        if (dead) { made.dispose(); return }
        const from = secs.findIndex((s) => `#${s.id}` === location.hash); if (from > 0) goal = from; else read()
        city.current = made; made.size(innerWidth, innerHeight); made.go(goal, true); made.frame(0.016); was = goal; setNow(goal); setAt(goal); setState('ready'); raf = requestAnimationFrame(loop)
        // The cards stop scrolling once the city is ready, which changes the page height
        requestAnimationFrame(() => { jump.current(goal); addEventListener('scroll', read, { passive: true }) })
        if (new URLSearchParams(location.search).has('debug')) window.__city = made
      } catch (e) { console.warn(e); setState('failed') }
    }
    start()
    addEventListener('resize', measure); addEventListener('pointermove', move); addEventListener('pointerdown', press); addEventListener('click', click); addEventListener('keydown', keys); addEventListener('wheel', takeOver, { passive: true }); addEventListener('touchmove', takeOver, { passive: true })
    const lost = (e) => { e.preventDefault(); cancelAnimationFrame(raf); setState('failed') }, el = canvas.current
    el.addEventListener('webglcontextlost', lost)
    return () => {
      dead = true; cancelAnimationFrame(raf); document.documentElement.classList.remove('touring', 'can-open'); el.removeEventListener('webglcontextlost', lost)
      removeEventListener('scroll', read); removeEventListener('resize', measure); removeEventListener('pointermove', move); removeEventListener('pointerdown', press); removeEventListener('click', click); removeEventListener('keydown', keys); removeEventListener('wheel', takeOver); removeEventListener('touchmove', takeOver)
      city.current?.dispose(); city.current = null
    }
  }, [])

  // Automatic ride: wait long enough to read the card, then drive on
  useEffect(() => {
    if (!auto || at < 0 || at !== now) return
    const words = list.current.children[at].innerText.split(/\s+/).length
    const t = setTimeout(() => { if (document.querySelector('dialog[open]')) return; if (at >= cards.length - 1) setAuto(false); else jump.current(at + 1) }, at ? Math.min(11000, 3000 + words * 110) : 200)
    return () => clearTimeout(t)
  }, [auto, at, now])

  // Sound stays off until a visitor asks for it. Browsers only allow it to start from a click or key press.
  const hear = async (want) => {
    setSound(want); try { localStorage.setItem('ride-sound', want ? 'on' : 'off') } catch { /* private mode */ }
    if (!want) { audio.current?.play?.off(); return }
    if (!audio.current) {
      const Ctx = window.AudioContext ?? window.webkitAudioContext; if (!Ctx) { setSound(false); return }
      const mine = audio.current = { ctx: new Ctx(), play: null }
      mine.ctx.resume(); const { createSound } = await import('../three/city/sound')
      if (mine.ctx.state !== 'closed') mine.play = createSound(mine.ctx)
    } else audio.current.ctx.resume()
    let still = 'on'; try { still = localStorage.getItem('ride-sound') } catch { /* private mode */ }
    if (still !== 'off') audio.current?.play?.on()
  }
  const hearRef = useRef(hear)
  useEffect(() => { hearRef.current = hear })
  useEffect(() => {
    let wanted = false; try { wanted = localStorage.getItem('ride-sound') === 'on' } catch { /* private mode */ }
    const wake = (e) => { removeEventListener('pointerup', wake); removeEventListener('keydown', wake); if (!audio.current && !e.target.closest?.('.t-sound, a')) hearRef.current(true) }
    if (wanted) { addEventListener('pointerup', wake); addEventListener('keydown', wake) }
    const hide = () => { const a = audio.current; if (a) { if (document.hidden) a.ctx.suspend(); else a.ctx.resume() } }
    document.addEventListener('visibilitychange', hide)
    // Links to other sites open beside the ride, so it's still here afterwards
    for (const a of list.current.querySelectorAll('a[href^="http"]')) { a.target = '_blank'; a.rel = 'noopener'; a.title = 'Opens in a new tab' }
    return () => { removeEventListener('pointerup', wake); removeEventListener('keydown', wake); document.removeEventListener('visibilitychange', hide); audio.current?.ctx.close(); audio.current = null }
  }, [])

  // Keep the address on the current stop, so Back and refresh return to it
  useEffect(() => {
    if (state !== 'ready') return
    const hash = now ? `#${cards[now].id}` : ''
    if (location.hash !== hash) history.replaceState(history.state, '', location.pathname + location.search + hash)
  }, [now, state])
  const leaving = (e) => {
    const href = e.target.closest('a')?.getAttribute('href')
    if (href === '/') { endRide(); asked() } else if (/^\/(work\/|#)/.test(href ?? '')) leaveAt(cards[now].id, cards[now].short ?? cards[now].h)
  }

  const pick = (m) => { setMode(m); city.current?.mode(m) }
  const press = (i) => { setAuto(false); jump.current(i) }
  const chapter = chapters.findLast(([, i]) => i <= now)
  const label = (c) => <><b>{c.short ?? c.h}</b>{c.when && <span>{c.when.replace(/^([A-Z][a-z]{2})[a-z]+ /, '$1 ')}</span>}</>
  return (
    <div className={`tour ${state}${moved ? ' moved' : ''}`} onClickCapture={leaving} onAuxClickCapture={leaving}>
      <a className="skip" href="#hello">Skip to content</a>
      <canvas ref={canvas} aria-hidden="true" />
      <header className="t-top">
        <a className="t-name" href="/">{site.name}</a>
        <div className="t-tools">
          <button type="button" className="button t-exit t-sound" aria-label={`Sound ${sound ? 'on' : 'off'}`} onClick={() => hear(!sound)}><Icon name={sound ? 'sound' : 'mute'} /><span>Sound {sound ? 'on' : 'off'}</span></button>
          <a className="button t-exit" href="/"><Icon name="back" size={18} /><span>Classic<i> site</i></span></a>
        </div>
      </header>
      <div className={at < 0 ? 't-leg on' : 't-leg'} ref={strip} aria-hidden="true">
        <p>{label(cards[leg[0]])}</p>
        <div className="t-road"><i /><svg viewBox="0 0 40 20" width="40" height="20"><path fill="#ffcb3d" d="M3 9.5 9 8l4-5h11l6 5 6 1.5q2 .5 2 3V15H2v-3q0-2 1-2.5z" /><path fill="#180f3d" d="m12 8 2.6-3.4H18V8zm7.500 0V4.600h4L27.600 8z" /><circle cx="10" cy="15" r="3.200" fill="#0c081e" stroke="#fff" /><circle cx="30" cy="15" r="3.200" fill="#0c081e" stroke="#fff" /></svg><em ref={away} /></div>
        <p>{label(cards[leg[1]])}</p>
      </div>
      <p className="t-status" role="status">{state === 'loading' ? 'Building the city…' : state === 'failed' ? 'This device can’t draw the 3D city, but everything is still here to read.' : ''}</p>
      <main ref={list}>{cards.map((c, i) => {
        const H = c.h1 ? 'h1' : 'h2'
        return (
          <section key={c.id} id={c.id} className={`t-stop ${c.side}`} onFocus={() => { if (state === 'ready' && i !== now) press(i) }}>
            <div className={i === at ? 't-card on' : 't-card'}>
              {c.results && <Placed results={c.results} />}
              {c.tag && <p className="t-tag">{c.tag.map((t) => <b key={t}>{t}</b>)}</p>}
              <H>{c.h}</H>
              {c.where && <p className="t-where">{c.where}</p>}
              {c.body}
              {c.map && <><Segmented label="Rule" value={mode} onChange={pick} options={views} /><p className="t-where"><span aria-live="polite">{says[mode]}</span> Public data from HIFLD, WRI and FEMA, not Dolmen’s scores.</p></>}
              {c.awards && <><p>Colleagues nominated me for these. Select one to see it full size.</p><ul className="t-list tight">{awards.map(([key, kind, date], n) => <li key={key}><a href={awardPictures[n].src} onClick={openAward(n)}>{kind}</a><span>{date}</span></li>)}</ul></>}
              {c.tech && <Tech of={c.tech} />}
              {c.links && <Links items={c.links} />}
              {c.start && state === 'ready' && <><div className="actions"><button type="button" className="button gold" onClick={() => { hear(true); setAuto(true) }}><Icon name="sound" />Ride with sound</button><button type="button" className="button ghost" onClick={() => { hear(false); setAuto(true) }}><Icon name="play" />Ride quietly</button></div><p className="t-where">Or drive it yourself: one click on <b>Forward</b> takes you to the next stop. Scrolling works too.</p></>}
            </div>
          </section>
        )
      })}</main>
      {awardBox}
      <nav className="t-line" aria-label="Stops">
        <button type="button" className="t-gear" onClick={() => press(now - 1)} disabled={now === 0} aria-label="Reverse to the previous stop" title="One click drives back to the previous stop"><Icon name="back" />Reverse</button>
        <button type="button" className="t-play" onClick={() => setAuto(!auto)} aria-label={auto ? 'Pause the automatic ride' : 'Play the automatic ride'}><Icon name={auto ? 'pause' : 'play'} /></button>
        <ol ref={line}>{chapters.map(([name, i, id]) => <li key={id} className={i < now ? 'past' : ''}><a href={`#${id}`} aria-current={chapter[2] === id ? 'step' : undefined} onClick={(e) => { e.preventDefault(); press(i) }}>{name}</a></li>)}<li className="t-cab" ref={dot} aria-hidden="true" /></ol>
        <p className="t-count"><span>Stop </span>{now + 1}/{cards.length}</p>
        <button type="button" className={`t-gear${now === 0 && state === 'ready' && !auto ? ' try' : ''}`} onClick={() => press(now + 1)} disabled={now === cards.length - 1} aria-label="Forward to the next stop" title="One click drives to the next stop">Forward<Icon name="next" /></button>
      </nav>
    </div>
  )
}
