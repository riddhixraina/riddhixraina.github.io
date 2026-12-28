import { useId, useState } from 'react'
import { Figure } from './Controls'

const MINE = 22.46, MIN = 35, SMALL = 3, DELIVERY = 4.99
const usd = (n) => `$${n.toFixed(2)}`

export default function CartFigure() {
  const [n, setN] = useState(12)
  const id = useId()
  const total = MINE + n, ok = total >= MIN
  return (
    <Figure className="cart" title={ok ? <>The building cart is at {usd(total)}. <b>One delivery goes out.</b></> : <>The building cart is at {usd(total)}. <b>{usd(MIN - total)} to go.</b></>}
      note="Basket and fees from Pod’s demo. If the cart never reaches the minimum, every card hold is released.">
      <div className="slider">
        <label htmlFor={id}>What the neighbors add <output>{usd(n)}</output></label>
        <input id={id} type="range" min="0" max="40" step="0.5" value={n} onChange={(e) => setN(+e.target.value)} aria-valuetext={usd(n)} />
      </div>
      <div className="fill" aria-hidden="true">
        <i className="mine" style={{ width: `${(MINE / 65) * 100}%` }}>Yours</i><i className="theirs" style={{ width: `${(n / 65) * 100}%` }}>{n > 9 ? 'Neighbors' : ''}</i>
        <em style={{ left: `${(MIN / 65) * 100}%` }}>$35 minimum</em>
      </div>
      <dl className="receipt">
        <div><dt>Your groceries</dt><dd>{usd(MINE)}</dd></div>
        <div className={ok ? 'gone' : ''}><dt>Small-order fee</dt><dd>{usd(SMALL)}</dd></div>
        <div><dt>Ordering alone, with both fees</dt><dd>{usd(MINE + SMALL + DELIVERY)}</dd></div>
        <div className={ok ? 'win' : 'idle'}><dt>Through the shared cart, in the demo</dt><dd>{ok ? '$24.46' : 'Not yet'}</dd></div>
      </dl>
    </Figure>
  )
}
