import { useEffect, useRef, useState } from 'react'
import { Segmented } from './Controls'

const views = {
  grid: { tab: 'Grid', n: '212', say: 'counties sit more than 50 km from a high-voltage line.', key: 'Taller means farther from the grid' },
  water: { tab: 'Water', n: '255', say: 'counties face extreme water stress, both today and in projections for 2050.', key: 'Taller means more water stress' },
  storm: { tab: 'Storms', n: '78', say: 'counties are among the most exposed to hurricanes or coastal floods.', key: 'Taller means more risk' },
  all: { tab: 'All three', n: '512', say: 'counties fail at least one of these three rules. That leaves 2,597 to compare.', key: 'Standing counties pass all three' },
}

export default function CountyMap() {
  const host = useRef(null), canvas = useRef(null), map = useRef(null), modeRef = useRef('grid')
  const [mode, setMode] = useState('grid')
  const pick = (m) => { modeRef.current = m; setMode(m); map.current?.set(m) }

  useEffect(() => {
    const el = host.current, calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0, visible = false, dead = false, asked = false, px = 0, py = 0, x = 0, y = 0
    const move = (e) => { const b = el.getBoundingClientRect(); px = ((e.clientX - b.left) / b.width) * 2 - 1; py = ((e.clientY - b.top) / b.height) * 2 - 1 }
    const loop = () => {
      raf = 0
      if (!visible || !map.current) return
      if (!calm) { x += (px - x) * 0.05; y += (py - y) * 0.05 }
      map.current.render(x, y, calm)
      raf = requestAnimationFrame(loop)
    }
    const size = () => map.current?.size(el.clientWidth, el.clientHeight)
    const start = async () => {
      try {
        const { createMap } = await import('../three/map')
        const m = await createMap(canvas.current)
        if (dead) { m.dispose(); return }
        map.current = m; m.set(modeRef.current); size(); m.render(0, 0, true)
        el.classList.add('live'); if (visible && !raf) raf = requestAnimationFrame(loop)
      } catch { el.classList.add('still') }
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !asked) { asked = true; start() }
      if (visible && map.current && !raf) raf = requestAnimationFrame(loop)
    }, { rootMargin: '200px' })
    io.observe(el)
    const ro = new ResizeObserver(size); ro.observe(el)
    el.addEventListener('pointermove', move)
    return () => { dead = true; io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); el.removeEventListener('pointermove', move); map.current?.dispose(); map.current = null }
  }, [])

  const v = views[mode]
  return (
    <figure className="county">
      <div className="county-map" ref={host} role="img" aria-label={`Map of 3,109 US counties drawn as columns. ${v.n} ${v.say}`}>
        <img src="/img/map.webp" width="1600" height="800" alt="" loading="lazy" />
        <canvas ref={canvas} aria-hidden="true" />
      </div>
      <div className="county-foot">
        <p aria-live="polite"><b>{v.n}</b> {v.say}</p>
        <Segmented label="Rule" value={mode} onChange={pick} options={Object.entries(views).map(([k, o]) => [k, o.tab])} />
      </div>
      <figcaption><span className="swatch" /> Ruled out. {v.key}. Real public data: HIFLD, WRI Aqueduct and FEMA. These are inputs, not Dolmen’s scores.</figcaption>
    </figure>
  )
}
