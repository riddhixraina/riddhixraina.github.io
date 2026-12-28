import { useState } from 'react'
import { Figure } from './Controls'

const cases = [
  { q: 'Which company had the highest revenue in 2022?', sql: true, a: 'Amazon, at $513,983 million.', src: 'Amazon 2022 10-K, page 37' },
  { q: 'What supply-chain risks did AMD describe in 2022?', text: true, a: 'It depends on third-party foundries and has limited control over yield and delivery.', src: 'AMD 2022 10-K' },
  { q: 'Whose revenue grew the most, and why?', sql: true, text: true, a: 'AMD, up 141.7%. Data center sales rose 64% on EPYC, gaming rose 21%, and it bought Xilinx.', src: 'AMD 2022 10-K, pages 40 and 45' },
]

export default function AgentFigure() {
  const [i, setI] = useState(2)
  const c = cases[i]
  return (
    <Figure title={<>Pick a question. <b>The agent picks the tool.</b></>} note="Questions and answers from the project’s development set.">
      <fieldset className="ask">
        <legend className="sr">Question</legend>
        {cases.map((x, n) => (
          <label key={x.q}><input type="radio" name="ask" checked={n === i} onChange={() => setI(n)} /><span>{x.q}</span></label>
        ))}
      </fieldset>
      <div className="tools">
        <div className={c.sql ? 'on' : ''}><b>SQL database</b><span>120 validated figures</span><em>{c.sql ? 'Used' : 'Skipped'}</em></div>
        <div className={c.text ? 'on' : ''}><b>Text search</b><span>6,248 passages</span><em>{c.text ? 'Used' : 'Skipped'}</em></div>
      </div>
      <div className="answer" aria-live="polite"><p>{c.a}</p><cite>{c.src}</cite></div>
    </Figure>
  )
}
