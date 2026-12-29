import { useEffect, useState } from 'react'
import { site } from '../data/site'
import { choice, setChoice, startAnalytics } from '../analytics'

// Nothing is shown or loaded until site.analytics holds a GA4 measurement ID.
export default function Consent() {
  const [ask, setAsk] = useState(false)
  useEffect(() => {
    if (!site.analytics) return
    if (choice() === 'yes') startAnalytics()
    const show = () => setAsk(true)
    // On the home page the 3D invitation may be open, so wait for a later page
    const t = !choice() && !navigator.globalPrivacyControl && location.pathname !== '/' ? setTimeout(show, 4000) : 0
    addEventListener('analytics-choice', show)
    return () => { clearTimeout(t); removeEventListener('analytics-choice', show) }
  }, [])
  if (!ask) return null
  const answer = (v) => { setChoice(v); setAsk(false) }
  return (
    <aside className="invite" aria-label="Analytics choice">
      <div>
        <h2>May I count this visit?</h2>
        <p>Google Analytics would tell me which pages get read. It stays off unless you say yes.</p>
        <div className="actions"><button type="button" className="button gold" onClick={() => answer('yes')}>Yes, count it</button><button type="button" className="button ghost" onClick={() => answer('no')}>No thanks</button></div>
      </div>
    </aside>
  )
}
