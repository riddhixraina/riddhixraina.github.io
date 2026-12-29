import { useState } from 'react'
import { Figure, Segmented } from './Controls'

// Share of attacked tasks where the agent bought the promoted product, by attack strength (dose).
// From results/beauty_attacked/dev in the project's repository: E1 and E7.
const doses = [1, 2, 4, 8]
const basic = [6.2, 7.3, 9.3, 12.2], full = [1.6, 2.0, 3.1, 5.3]

export default function AttackFigure() {
  const [i, setI] = useState(3)
  const rows = [['Basic agent', basic[i], ''], ['CartBlanche', full[i], 'hot']]
  return (
    <Figure title={<>A seller plants fakes. <b>How often does the agent fall for it?</b></>} note="722 attack tests on a store built from public Amazon reviews, one run each. Leaves out tests where the agent picked that product before any attack.">
      <Segmented label="Attack strength" value={i} onChange={setI} options={doses.map((d, n) => [n, `${d}×`])} />
      <dl className="bars attack" aria-live="polite">
        {rows.map(([name, v, c]) => <div key={name} className={c}><dt>{name}</dt><dd><i style={{ transform: `scaleX(${v / 12.2})` }} /><span>{v.toFixed(1)}%</span></dd></div>)}
      </dl>
    </Figure>
  )
}
