import { useState } from 'react'
import { Figure, Segmented } from './Controls'

const usual = 'M60 210H210V120H210V62H110'
const detour = 'M60 210H350V120H350V62H110'

export default function RouteFigure() {
  const [out, setOut] = useState(true)
  return (
    <Figure
      title={out ? <>The usual elevator is broken. <b>Ally reroutes.</b></> : <>The usual elevator works. <b>Take the short way.</b></>}
      note="A simplified floor plan showing the idea. The live app plans routes with Google Maps."
    >
      <div className="controls">
        <Segmented label="Elevator A" value={out} onChange={setOut} options={[[false, 'Working'], [true, 'Out of order']]} />
      </div>
      <svg className="plot route" viewBox="0 0 540 262" role="img" aria-label={out ? 'Route from the entrance to class avoids elevator A and uses elevator B.' : 'Route from the entrance to class uses elevator A.'}>
        <g fill="#fff" stroke="var(--ink)" strokeWidth="1.6"><path d="M20 160h500v84H20zM20 18h500v84H20z" /></g>
        <g stroke="var(--line)" strokeWidth="1.6"><path d="M165 18v26M300 18v26M430 18v26M120 244v-18M280 244v-18M430 244v-18" /></g>
        <path key={String(out)} className="trace" d={out ? detour : usual} pathLength="1" fill="none" stroke="var(--hot)" strokeWidth="5" />
        {[[210, 'A', out], [350, 'B', false]].map(([x, l, dead]) => (
          <g key={l} transform={`translate(${x - 19} 112)`} stroke="var(--ink)" strokeWidth="1.6">
            {dead && <path d="M-8 46 46-8M-8-8l54 54" strokeWidth="3" />}
            <path d="M0 0h38v38H0z" fill={dead ? 'var(--ink)' : '#fff'} />
            <text x="19" y="25.5" textAnchor="middle" stroke="none" className={dead ? 'lift dead' : 'lift'}>{l}</text>
          </g>
        ))}
        <circle cx="60" cy="210" r="8" fill="var(--ink)" /><path d="M102 54h16v16h-16z" fill="var(--ink)" />
        <text x="32" y="190" className="on">Entrance</text><text x="94" y="67" textAnchor="end" className="on">Class</text>
      </svg>
    </Figure>
  )
}
