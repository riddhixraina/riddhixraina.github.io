// Architecture diagrams drawn as SVG. Text is real text, so it stays sharp and can be selected.
function Box({ x, y, w, h, title, lines = [], n, kind = '' }) {
  return (
    <g className={kind}>
      <rect x={x} y={y} width={w} height={h} rx="12" />
      {n && <><circle className="num" cx={x + 26} cy={y + 27} r="13" /><text className="n" x={x + 26} y={y + 32} textAnchor="middle">{n}</text></>}
      <text className="t" x={x + (n ? 48 : 16)} y={y + 33}>{title}</text>
      {lines.map((l, i) => <text className="q" key={l} x={x + 16} y={y + 60 + i * 23}>{l}</text>)}
    </g>
  )
}

function Frame({ id, w, h, label, children }) {
  return (
    <div className="dia" role="region" aria-label={`${label} Scrolls sideways on small screens.`} tabIndex={0}>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label}>
        <defs><marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#45397a" /></marker></defs>
        {children}
      </svg>
    </div>
  )
}

const Wire = ({ id, d, dash, both, plain }) => <path className={`wire${dash ? ' dash' : ''}`} d={d} markerEnd={plain ? undefined : `url(#${id})`} markerStart={both ? `url(#${id})` : undefined} />

export function WoundDiagram() {
  const id = 'dw'
  const row = 170
  const low = 402
  return (
    <Frame id={id} w={1240} h={782} label="Wound-care billing architecture. Records are fetched and saved raw, then extracted, validated, resolved to one record per patient, and decided by rules a biller can edit. Results feed a dashboard and exports.">
      <Box kind="ext" x={2} y={10} w={216} h={118} title="Mock records API" lines={['Patients, diagnoses,', 'coverage, notes and', 'wound assessments']} />
      <Box kind="dash" x={1022} y={10} w={216} h={96} title="Billing rules file" lines={['Edited by the biller,', 'with a version number']} />
      <Wire id={id} d={`M110 128V${row - 3}`} /><Wire id={id} dash d={`M1130 106V${row - 3}`} />

      <Box x={2} y={row} w={216} h={164} n="1" title="Fetch" lines={['Retry with backoff', 'Respects rate limits', 'Circuit breaker', 'Picks up where it stopped']} />
      <Box x={257} y={row} w={216} h={164} n="2" title="Extract" lines={['Survey answers: parser', 'Regular notes: patterns', 'Free text: Gemini,', 'only when needed']} />
      <Box x={512} y={row} w={216} h={164} n="3" title="Validate" lines={['Found in the source note', 'Possible measurements', 'Sources agree', 'Confidence score']} />
      <Box x={767} y={row} w={216} h={164} n="4" title="Resolve" lines={['Merge a patient’s notes', 'Pick the most severe', 'wound as primary', 'One record per patient']} />
      <Box x={1022} y={row} w={216} h={164} n="5" title="Decide" lines={['Fixed rules, no AI', 'Bill', 'Do not bill', 'Flag for review']} />
      <Wire id={id} d="M473 252H509" /><Wire id={id} d="M728 252H764" /><Wire id={id} d="M983 252H1019" />

      <Box kind="store" x={2} y={low} w={216} h={160} title="Raw record store" lines={['DuckDB', 'Exact replies, unchanged', 'Later steps read this,', 'never the API']} />
      <Wire id={id} d={`M110 334V${low - 3}`} /><Wire id={id} d={`M218 ${low + 86}H237V252H254`} />
      <Box kind="store" x={1022} y={low} w={216} h={160} title="Results store" lines={['DuckDB', 'Extracted facts', 'Patient records', 'Decisions and rule version']} />
      <Wire id={id} d={`M1130 334V${low - 3}`} />

      <Box kind="person" x={624} y={low} w={324} h={160} n="6" title="Dashboard" lines={['Every patient, with search and filters', 'Each fact highlighted in its note', 'Approve a flagged patient', 'Rerun decisions after a rule change']} />
      <Wire id={id} both d={`M1019 ${low + 86}H951`} />
      <Box kind="person" x={320} y={low} w={204} h={70} title="Biller" lines={[]} /><text className="q" x="336" y={low + 56}>Makes the final call</text>
      <Box kind="store" x={320} y={low + 90} w={204} h={70} title="Exports" lines={['CSV and Excel']} />
      <Wire id={id} both d={`M621 ${low + 35}H527`} /><Wire id={id} d={`M624 ${low + 125}H527`} />

      <g className="dash"><rect x="2" y="602" width="1236" height="170" rx="16" /></g>
      <text className="t" x="24" y="636">Planned for larger scale, not built</text>
      {[['Incremental updates', 'Fetch only what changed'], ['Queue workers', 'SQS or Kafka'], ['Object storage', 'Raw archive'], ['Data warehouse', 'BigQuery, Snowflake'], ['Distributed jobs', 'Spark or Flink']].map(([t, l], i) => <Box key={t} kind="dash" x={24 + i * 243} y={658} w={220} h={90} title={t} lines={[l]} />)}
      {[1, 2, 3].map((i) => <Wire key={i} id={id} dash d={`M${244 + i * 243} 703h20`} />)}
    </Frame>
  )
}

export function DocuDiagram() {
  const id = 'dd'
  return (
    <Frame id={id} w={1240} h={640} label="DocuFlow architecture. PDFs pass through LandingAI, which parses them and extracts invoice and contract fields. Those become embeddings in Postgres. An auditor uses a dashboard, or asks questions that Gemini answers with tools.">
      <text className="t" x="2" y="22">Reviewing and asking</text>
      <Box kind="person" x={2} y={112} w={150} h={70} title="Auditor" /><text className="q" x="18" y="168">Analyst</text>
      <Box x={222} y={44} w={204} h={82} title="Dashboard" lines={['Invoices and contracts']} />
      <Box x={222} y={172} w={204} h={82} title="Document question" lines={['About one document']} />
      <Box x={496} y={172} w={190} h={82} title="Gemini 2.5 Pro" lines={['Plans the answer']} />
      <Box x={756} y={172} w={170} h={82} title="Tools" lines={['Look things up']} />
      <Box kind="ext" x={756} y={296} w={170} h={50} title="Internet" />
      <Box kind="store" x={1026} y={44} w={212} h={210} title="Postgres" lines={['Metadata', 'Text', 'Embeddings (pgvector)']} />
      <Wire id={id} d="M152 147H187V85H219" /><Wire id={id} d="M187 147V213H219" />
      <Wire id={id} d="M426 213H493" /><Wire id={id} d="M686 213H753" /><Wire id={id} both d="M926 213H1023" /><Wire id={id} both d="M841 254V293" />
      <Wire id={id} d="M1026 85H429" />

      <text className="t" x="2" y="402">Adding documents</text>
      <Box kind="person" x={2} y={478} w={150} h={70} title="Auditor" /><text className="q" x="18" y="534">Uploads PDFs</text>
      <Box x={222} y={472} w={150} h={82} title="Web app" lines={['Sends the files']} />
      <g className="dash"><rect x="432" y="392" width="536" height="238" rx="18" /></g><text className="t" x="452" y="424">LandingAI document extraction</text>
      <Box x={452} y={472} w={136} h={82} title="Parse" lines={['Text and layout']} />
      <Box x={628} y={472} w={126} h={82} title="Extract" lines={['Named fields']} />
      <Box x={798} y={445} w={152} h={56} title="Invoice fields" /><Box x={798} y={541} w={152} h={56} title="Contract fields" />
      <Box x={1026} y={472} w={212} h={82} title="Embeddings" lines={['Made with Gemini']} />
      <Wire id={id} d="M152 513H219" /><Wire id={id} d="M372 513H449" /><Wire id={id} d="M588 513H625" />
      <Wire id={id} d="M754 513H776V473H795" /><Wire id={id} d="M776 513V569H795" />
      <Wire id={id} plain d="M950 473H992V513" /><Wire id={id} d="M950 569H992V513H1023" /><Wire id={id} d="M1132 472V257" />
    </Frame>
  )
}
