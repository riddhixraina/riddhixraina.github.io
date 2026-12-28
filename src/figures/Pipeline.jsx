import { useState } from 'react'

// An architecture diagram made of HTML, so it reflows on phones and can be read aloud.
// With `flow`, choosing a step lights the parts it passes through.
export default function Pipeline({ stages, label, flow }) {
  const [step, setStep] = useState(null)
  const lit = step === null ? null : flow[step][2]
  return (
    <>
      <ol className={`pipe${lit ? ' tracing' : ''}`} aria-label={label} style={{ '--n': stages.length }}>
        {stages.map((s, i) => (
          <li key={s.title} style={{ '--i': i }}>
            <h3>{s.title}</h3>
            <ul>{s.items.map(([name, note]) => <li key={name} className={`${s.hot ? 'hot' : ''}${lit?.includes(name) ? ' lit' : ''}`}><b>{name}</b>{note && <span>{note}</span>}</li>)}</ul>
          </li>
        ))}
      </ol>
      {flow && (
        <div className="flow">
          <h3>Follow it through <span>Choose a step to see where it happens.</span></h3>
          <ol>{flow.map(([t, text], i) => (
            <li key={t}><button type="button" aria-pressed={step === i} onClick={() => setStep(step === i ? null : i)}><i aria-hidden="true">{i + 1}</i><b>{t}</b><span>{text}</span></button></li>
          ))}</ol>
        </div>
      )}
    </>
  )
}
