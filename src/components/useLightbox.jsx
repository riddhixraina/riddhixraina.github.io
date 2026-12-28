import { useState } from 'react'
import Lightbox from './Lightbox'

// Opens pictures over the page. The close button, Esc, a click outside and the browser's Back button all return to it.
// Triggers stay plain links to the image, so they still work without JavaScript or in a new tab.
export function useLightbox(items) {
  const [at, setAt] = useState(null)
  const open = (i) => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    history.pushState({ lightbox: true }, '')
    setAt(i)
  }
  return [open, at !== null && <Lightbox items={items} at={at} setAt={setAt} />]
}
