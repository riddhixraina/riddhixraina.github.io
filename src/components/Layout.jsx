import { useEffect, useRef, useState } from 'react'
import { site, socials } from '../data/site'
import BackToRide from './BackToRide'
import Consent from './Consent'
import Icon from './Icons'

// The first link is the main one. `plain` keeps small lists of links as text.
export function Links({ items, plain }) {
  return (
    <ul className={plain ? 'links' : 'links buttons'}>
      {items.map(([label, href]) => <li key={href}><a href={href}>{label}<Icon name={href.startsWith('http') ? 'arrow' : 'next'} size={14} /></a></li>)}
    </ul>
  )
}

export function Socials() {
  return (
    <ul className="socials" aria-label="Profiles">
      {socials.map(([label, href, icon]) => <li key={label}><a href={href}><Icon name={icon} size={19} />{label}</a></li>)}
    </ul>
  )
}

function CopyEmail() {
  const [state, setState] = useState('idle')
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  const copy = async () => {
    try { await navigator.clipboard.writeText(site.email); setState('done') } catch { setState('failed') }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), 2500)
  }
  return (
    <button type="button" className="button ghost copy" onClick={copy}>
      <Icon name={state === 'done' ? 'check' : 'copy'} size={18} />
      <span aria-live="polite">{{ idle: 'Copy address', done: 'Copied', failed: 'Select the address to copy it' }[state]}</span>
    </button>
  )
}

const nav = [['Wins', '/#wins'], ['Dolmen', '/#ventures'], ['Work', '/#work'], ['Experience', '/#experience'], ['Leadership', '/#leadership'], ['Writing', '/#writing'], ['Contact', '#contact']]

function Menu() {
  const ref = useRef(null)
  const close = () => { ref.current.open = false }
  return (
    <details className="menu" ref={ref} onKeyDown={(e) => { if (e.key === 'Escape') { close(); ref.current.querySelector('summary').focus() } }}>
      <summary><Icon name="menu" />Menu</summary>
      <nav aria-label="Main, compact">{nav.map(([l, h]) => <a key={h} href={h} onClick={close}>{l}</a>)}</nav>
    </details>
  )
}

export default function Layout({ children }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <BackToRide />
      <header className="bar">
        <a className="bar-name" href="/" aria-label="Riddhi Raina Prasad, home">Riddhi Raina Prasad</a>
        <nav className="bar-nav" aria-label="Main">{nav.map(([l, h]) => <a key={h} href={h}>{l}</a>)}</nav>
        <Menu />
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="contact" id="contact">
        <div className="wrap">
          <h2>Hiring for 2027? Let’s talk.</h2>
          <p>I graduate in May 2027 and I’m looking for software and machine learning engineering roles. Email is the quickest way to reach me.</p>
          <a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a>
          <ul className="contact-links">
            <li><CopyEmail /></li>
            <li><a className="button ghost" href={site.resume}><Icon name="file" />View résumé</a></li>
          </ul>
          <Socials />
          {site.analytics && <button type="button" className="text-button" onClick={() => dispatchEvent(new Event('analytics-choice'))}>Analytics choice</button>}
        </div>
      </footer>
      <Consent />
    </>
  )
}
