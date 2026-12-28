
const alts = {
  wound: 'The billing dashboard: a list of mock patients with decisions, and one patient’s facts',
  dolmen: 'Dolmen’s preview page, headed “Find where the next data center belongs”',
  ally: 'Ally’s home page, headed “Ally checks campus before you do”',
  docuflow: 'DocuFlow’s upload screen for invoices and contracts',
  specter: 'The SpecterRossAI screen for setting up a trial and adding case files',
  astro: 'Astro’s search page for space-biology questions',
  transit: 'NYC Transit Hub’s home page, showing 1,488 stations',
  preppilot: 'A PrepPilot interview: the question, the code editor and the interviewer’s chat',
  wildfire: 'A map replaying the June 2023 fires in Quebec, with the largest listed beside it',
}
const size = { ally: [1100, 700], preppilot: [1010, 553] }

// A real screen from the product. Pod is a phone app, so it gets phones.
export default function Shot({ name, sizes = '(max-width: 899px) 90vw, 46vw', eager }) {
  if (name === 'pod') {
    return (
      <div className="shot shot-pod">
        {[['shop', 'Pod’s shop screen with groceries'], ['match', 'A building cart that fits the order, saving $5.99'], ['done', 'Pod’s order confirmation']].map(([f, alt]) => <img key={f} src={`/img/pod-${f}.webp`} alt={alt} width="480" height="963" loading={eager ? undefined : 'lazy'} />)}
      </div>
    )
  }
  const [w, h] = size[name] ?? [1400, 875]
  return <div className="shot"><img src={`/img/screen-${name}-${w}.webp`} srcSet={`/img/screen-${name}-720.webp 720w, /img/screen-${name}-${w}.webp ${w}w`} sizes={sizes} width={w} height={h} alt={alts[name]} loading={eager ? undefined : 'lazy'} /></div>
}
