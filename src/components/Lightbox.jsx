import { useEffect, useRef } from 'react'
import Icon from './Icons'

export default function Lightbox({ items, at, setAt }) {
  const box = useRef(null)
  const n = items.length
  const item = items[at]
  const close = () => history.back()
  const move = (by) => setAt((at + by + n) % n)

  useEffect(() => {
    const el = box.current
    const from = document.activeElement
    const back = () => setAt(null)
    el.showModal()
    document.documentElement.style.overflow = 'hidden'
    addEventListener('popstate', back)
    return () => {
      removeEventListener('popstate', back)
      document.documentElement.style.overflow = ''
      from?.focus({ preventScroll: true })
    }
  }, [setAt])

  const keys = (e) => {
    if (n < 2) return
    if (e.key === 'ArrowRight') move(1)
    if (e.key === 'ArrowLeft') move(-1)
  }

  return (
    <dialog ref={box} className="lightbox" aria-label={item.title} onKeyDown={keys} onCancel={(e) => { e.preventDefault(); close() }} onClick={(e) => { if (!e.target.closest('button, img, .lb-text')) close() }}>
      <button type="button" className="button lb-close" onClick={close}><Icon name="back" />Back to page</button>
      <img key={item.src} src={item.src} width={item.w} height={item.h} alt={item.alt} />
      <div className="lb-foot">
        {n > 1 && <button type="button" className="lb-step" aria-label="Previous" onClick={() => move(-1)}><Icon name="back" /></button>}
        <p className="lb-text" aria-live="polite"><b>{item.title}</b>{item.text && <span>{item.text}</span>}</p>
        {n > 1 && <button type="button" className="lb-step" aria-label="Next" onClick={() => move(1)}><Icon name="next" /></button>}
      </div>
    </dialog>
  )
}
