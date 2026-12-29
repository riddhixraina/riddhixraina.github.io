// Three for first place, two for second, one for a special prize. The words beside them carry the meaning.
const count = (t) => (t.startsWith('1st') ? 3 : t.startsWith('2nd') ? 2 : t.startsWith('Best') ? 1 : 0)

export default function Trophies({ of, size = 22 }) {
  const n = count(of)
  if (!n) return null
  return (
    <span className="trophies" aria-hidden="true">{Array.from({ length: n }, (_, i) => (
      <svg key={i} width={size} height={size} viewBox="0 0 24 24"><path fill="currentColor" d="M7 3h10v7a5 5 0 0 1-10 0zM11 14.600h2V18h-2zM7.500 18h9v3h-9z" /><path fill="none" stroke="currentColor" strokeWidth="1.700" d="M7 5H3.300v1.500A4 4 0 0 0 7.300 10.500M17 5h3.700v1.500a4 4 0 0 1-4 4" /></svg>
    ))}</span>
  )
}

export function Placed({ results }) {
  return <p className="placed">{results.map((r) => <b key={r} className={`n${count(r)}`}><Trophies of={r} size={26} />{r}</b>)}</p>
}
