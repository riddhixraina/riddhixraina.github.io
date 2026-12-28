import { useId } from 'react'

// Native radio group styled as a segmented control, so arrow keys work for free.
export function Segmented({ label, options, value, onChange }) {
  const id = useId()
  return (
    <fieldset className="seg">
      <legend>{label}</legend>
      <div>
        {options.map(([v, text]) => (
          <label key={v}>
            <input type="radio" name={id} checked={v === value} onChange={() => onChange(v)} />
            <span>{text}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function Figure({ title, note, children, className = '' }) {
  return (
    <figure className={`fig ${className}`}>
      <div className="fig-title">{title}</div>
      {children}
      {note && <figcaption>{note}</figcaption>}
    </figure>
  )
}
