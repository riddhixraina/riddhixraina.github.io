import { useCallback, useEffect, useRef, useState } from 'react'
import { Figure } from './Controls'

const TOTAL = 1706, THROTTLED = 503, COLS = 62
const ROWS = Math.ceil(TOTAL / COLS)
const CELL = 10

// Which requests were throttled is not recorded per position, so scatter the
// measured total evenly with a fixed seed. The caption says so.
const refused = (() => {
  const a = Array.from({ length: TOTAL }, (_, i) => i < THROTTLED)
  let s = 7
  for (let i = TOTAL - 1; i > 0; i--) {
    s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
})()

export default function RequestsFigure() {
  const canvas = useRef(null)
  const frame = useRef(0)
  const [seen, setSeen] = useState(TOTAL)

  const paint = useCallback((upto) => {
    const c = canvas.current
    if (!c) return
    const css = getComputedStyle(c)
    const ink = css.getPropertyValue('--ink'), red = css.getPropertyValue('--hot'), idle = css.getPropertyValue('--line')
    const g = c.getContext('2d')
    g.clearRect(0, 0, c.width, c.height)
    for (let i = 0; i < TOTAL; i++) {
      g.fillStyle = i >= upto ? idle : refused[i] ? red : ink
      g.beginPath(); g.arc((i % COLS) * CELL * 2 + 7.5, Math.floor(i / COLS) * CELL * 2 + 7.5, 7.5, 0, 7); g.fill()
    }
  }, [])

  const play = useCallback(() => {
    cancelAnimationFrame(frame.current)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setSeen(TOTAL); paint(TOTAL); return }
    const t0 = performance.now()
    const tick = (t) => {
      const n = Math.min(TOTAL, Math.max(0, Math.round(((t - t0) / 3200) * TOTAL)))
      paint(n); setSeen(n)
      if (n < TOTAL) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }, [paint])

  useEffect(() => {
    paint(TOTAL)
    return () => cancelAnimationFrame(frame.current)
  }, [paint])

  let red = 0
  for (let i = 0; i < seen; i++) if (refused[i]) red++
  const n = (x) => x.toLocaleString('en-US')
  return (
    <Figure
      title={<>The API refused about 30% of requests. <b>No record was lost.</b></>}
      note="Totals from one run against the hackathon’s API, using mock patient data. The position of each refusal is illustrative."
    >
      <canvas ref={canvas} width={COLS * CELL * 2 - 5} height={ROWS * CELL * 2 - 5} role="img" aria-label="1,706 requests drawn as squares: 1,203 succeeded and 503 were refused, then retried." />
      <div className="req-foot">
        <ul className="legend">
          <li><i style={{ background: 'var(--ink)' }} /><b>{n(seen - red)}</b> stored</li>
          <li><i style={{ background: 'var(--hot)' }} /><b>{n(red)}</b> refused, then retried</li>
        </ul>
        <button type="button" className="btn" onClick={play}>Replay the run</button>
      </div>
    </Figure>
  )
}
