import { useEffect, useState } from 'react'
import { leftAt } from '../ride'
import Icon from './Icons'

// Shown on every page opened from the 3D tour, and leads to the stop the visitor left.
export default function BackToRide() {
  const [stop, setStop] = useState(null)
  useEffect(() => {
    const read = () => setStop(leftAt())
    read(); addEventListener('pageshow', read)
    return () => removeEventListener('pageshow', read)
  }, [])
  if (!stop) return null
  return <nav aria-label="3D ride"><a className="to-ride" href={`/3d/#${stop.id}`}><Icon name="back" size={20} /><span>Back to the 3D ride <small>at {stop.name}</small></span></a></nav>
}
