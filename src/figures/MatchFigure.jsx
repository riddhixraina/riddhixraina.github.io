import { useState } from 'react'
import { Figure } from './Controls'

const rows = [
  { item: 'Cloud hosting', inv: '$4,200', con: '$4,200', ok: true, say: 'The invoice and the contract agree.' },
  { item: 'Support hours', inv: '$145 an hour', con: '$120 an hour', say: 'Billed at $25 an hour more than the contract allows.' },
  { item: 'Payment terms', inv: 'Due in 15 days', con: 'Due in 45 days', say: 'The invoice asks for payment 30 days early.' },
  { item: 'Setup fee', inv: '$900', con: 'Not in contract', say: 'Nothing in the contract supports this charge.' },
]
const Sheet = ({ title, k, i }) => (
  <div className="sheet"><b>{title}</b>{rows.map((r, n) => <p key={r.item} className={n === i ? (r.ok ? 'ok' : 'bad') : ''}><span>{r.item}</span><span>{r[k]}</span></p>)}</div>
)

export default function MatchFigure() {
  const [i, setI] = useState(1)
  return (
    <Figure className="match" title={<>Pick a line. <b>See if the contract agrees.</b></>} note="An invented example that shows the idea.">
      <div className="sheets" aria-hidden="true"><Sheet title="Invoice" k="inv" i={i} /><Sheet title="Contract" k="con" i={i} /></div>
      <p className="verdict" aria-live="polite"><b>{rows[i].ok ? 'Match' : 'Mismatch'}</b> {rows[i].say}</p>
      <fieldset className="chips"><legend className="sr">Invoice line</legend>{rows.map((r, n) => <label key={r.item}><input type="radio" name="match" checked={n === i} onChange={() => setI(n)} /><span>{r.item}</span></label>)}</fieldset>
    </Figure>
  )
}
