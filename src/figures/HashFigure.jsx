import { useMemo, useState } from 'react'
import { Figure } from './Controls'

const SERVERS = 8, VNODES = 150, OBJECTS = 400

// FNV-1a with a final mix, so nearby keys land far apart on the ring.
function hash(s) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  h = Math.imul(h ^ (h >>> 16), 2246822507)
  h = Math.imul(h ^ (h >>> 13), 3266489909)
  return (h ^ (h >>> 16)) >>> 0
}
const keys = Array.from({ length: OBJECTS }, (_, i) => hash(`object-${i}`))
const ring = Array.from({ length: SERVERS }, (_, s) => Array.from({ length: VNODES }, (_, v) => [hash(`server-${s}#${v}`), s])).flat().sort((a, b) => a[0] - b[0])

function owner(points, key) {
  let lo = 0, hi = points.length
  while (lo < hi) { const m = (lo + hi) >> 1; if (points[m][0] < key) lo = m + 1; else hi = m }
  return points[lo % points.length][1]
}
const before = keys.map((k) => owner(ring, k))

function compare(down) {
  if (down === null) return { ring: keys.map(() => false), mod: keys.map(() => false) }
  const rest = ring.filter((p) => p[1] !== down)
  const alive = [...Array(SERVERS).keys()].filter((s) => s !== down)
  return {
    ring: keys.map((k, i) => owner(rest, k) !== before[i]),
    mod: keys.map((k) => alive[k % alive.length] !== k % SERVERS),
  }
}
const dots = (flags, want) => flags.map((f, i) => (f === want ? `M${(i % 25) * 10 + 1} ${Math.floor(i / 25) * 10 + 1}h7v7h-7z` : '')).join('')

function Grid({ name, flags }) {
  const n = flags.filter(Boolean).length
  return (
    <div className="hash-grid">
      <p className="name">{name}</p>
      <svg viewBox="0 0 249 159" role="img" aria-label={`${n} of ${OBJECTS} files moved`}>
        <path d={dots(flags, false)} fill="var(--mark)" />
        <path d={dots(flags, true)} fill="var(--hot)" />
      </svg>
      <p><b>{((n / OBJECTS) * 100).toFixed(0)}%</b> had to move</p>
    </div>
  )
}

export default function HashFigure() {
  const [down, setDown] = useState(2)
  const moved = useMemo(() => compare(down), [down])
  return (
    <Figure
      title={down === null ? <>All eight servers are up. <b>Switch one off.</b></> : <>Server {down + 1} is down. <b>Highlighted files lost their cache.</b></>}
      note="Runs in your browser on 400 files. The full simulator measured 12.8% against 87.9% on 10,000."
    >
      <div className="servers" role="group" aria-label="Servers. Select one to take it offline.">
        {Array.from({ length: SERVERS }, (_, s) => (
          <button key={s} type="button" aria-pressed={down === s} aria-label={`Server ${s + 1}, ${down === s ? 'offline' : 'online'}`} onClick={() => setDown(down === s ? null : s)}>
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M4 3h16v7.5H4zM4 13.5h16V21H4zM11 6.75h6M11 17.25h6" /><path d="M6.5 5.75h2v2h-2zM6.5 16.25h2v2h-2z" fill="currentColor" stroke="none" />
              {down === s && <path d="M2 22 22 2" strokeWidth="2.5" />}
            </svg>
            {s + 1}
          </button>
        ))}
      </div>
      <div className="hash-pair" aria-live="polite">
        <Grid name="Consistent hashing" flags={moved.ring} />
        <Grid name="Simple modulo" flags={moved.mod} />
      </div>
    </Figure>
  )
}
