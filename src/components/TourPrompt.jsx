import { useEffect, useState } from 'react'
import Icon from './Icons'

const seen = 'tour-asked'
const remember = () => { try { localStorage.setItem(seen, '1') } catch { /* private mode */ } }

// Asks once, a few seconds after arriving, and only where WebGL works. The button in the header area always stays.
export default function TourPrompt() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    try { if (localStorage.getItem(seen)) return } catch { return }
    if (location.hash || !window.WebGL2RenderingContext) return
    const t = setTimeout(() => setShow(true), 2500)
    return () => clearTimeout(t)
  }, [])
  if (!show) return null
  const close = () => { remember(); setShow(false) }
  return (
    <aside className="invite" aria-label="3D version">
      <div>
        <h2>Switch to the 3D experience?</h2>
        <p>Ride through my work as a New York City night drive.</p>
        <div className="actions"><a className="button gold" href="/3d/" onClick={remember}><Icon name="cube" />Switch to 3D</a><button type="button" className="button ghost" onClick={close}>Stay here</button></div>
      </div>
    </aside>
  )
}
