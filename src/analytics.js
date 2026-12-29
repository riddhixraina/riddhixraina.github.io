import { site } from './data/site'

const key = 'analytics'
let started = false
export const choice = () => { try { return localStorage.getItem(key) } catch { return 'no' } }

// Google Analytics 4, loaded only after a visitor agrees. No advertising features.
export function startAnalytics() {
  if (started || !site.analytics || location.origin !== site.url) return
  started = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', site.analytics, { allow_google_signals: false, allow_ad_personalization_signals: false })
  const s = document.createElement('script')
  s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${site.analytics}`
  document.head.append(s)
  // The two actions that count as an enquiry or real interest
  addEventListener('click', (e) => {
    const a = e.target.closest?.('a, .copy'); if (!a) return
    const name = a.matches('.copy, [href^="mailto:"]') ? 'contact' : a.href === site.resume ? 'view_resume' : null
    if (name) window.gtag('event', name, { page_path: location.pathname })
  })
}

export function setChoice(v) {
  try { localStorage.setItem(key, v) } catch { /* private mode */ }
  if (v === 'yes') startAnalytics()
  else if (started) location.reload()
}
