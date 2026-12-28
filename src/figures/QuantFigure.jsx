import { useState } from 'react'
import { BATCHES, quant } from '../data/bench'
import { Figure, Segmented } from './Controls'

const X = [70, 210, 350, 490]
const y = (r) => 236 - (r - 0.6) * 116
const series = [['awq', '4-bit AWQ', 'var(--hot)'], ['gptq', '8-bit GPTQ', 'var(--alt)']]

export default function QuantFigure() {
  const [len, setLen] = useState(512)
  const [at, setAt] = useState(0)
  const d = quant[len]
  const verdict = d.awq.ratio[at] >= 1.05 ? `${d.awq.ratio[at].toFixed(1)}× the speed` : d.awq.ratio[at] >= 1 ? 'no real gain' : `${Math.round((1 - d.awq.ratio[at]) * 100)}% slower`
  return (
    <Figure
      title={<>4-bit weights at batch {BATCHES[at]}: <b>{verdict}</b></>}
      note="Output tokens per second relative to 16-bit. Qwen2.5-7B on vLLM, one A100."
    >
      <div className="controls">
        <Segmented label="Prompt length" value={len} onChange={setLen} options={[[512, '512 tokens'], [2048, '2,048 tokens']]} />
        <Segmented label="Requests at once" value={at} onChange={setAt} options={BATCHES.map((b, i) => [i, b])} />
      </div>
      <ul className="legend">
        {series.map(([k, label, c]) => <li key={k}><i style={{ background: c }} />{label} <b>{d[k].toks[at].toLocaleString('en-US')}</b> tok/s</li>)}
        <li><i className="base" />16-bit <b>{d.base[at].toLocaleString('en-US')}</b> tok/s</li>
      </ul>
      <svg className="plot" viewBox="0 0 540 262" role="img" aria-label={`Speed relative to 16-bit by batch size. 4-bit falls from ${d.awq.ratio[0]} to ${d.awq.ratio[3]} times; 8-bit falls from ${d.gptq.ratio[0]} to ${d.gptq.ratio[3]} times.`}>
        <rect x={X[at] - 34} y="8" width="68" height="228" fill="var(--line)" opacity=".55" />
        {[1.5, 2].map((r) => <g key={r}><path d={`M44 ${y(r)}H530`} stroke="var(--line)" /><text x="36" y={y(r) + 4.5} textAnchor="end">{r}×</text></g>)}
        <path d={`M44 ${y(1)}H530`} stroke="var(--ink)" strokeWidth="1.5" /><text x="36" y={y(1) + 4.5} textAnchor="end">1×</text>
        {series.map(([k, , c]) => (
          <g key={k} fill={c} stroke={c}>
            <polyline points={d[k].ratio.map((r, i) => `${X[i]},${y(r)}`).join(' ')} fill="none" strokeWidth="2.5" />
            {d[k].ratio.map((r, i) => <circle key={i} cx={X[i]} cy={y(r)} r={i === at ? 6.5 : 4} stroke="var(--panel)" strokeWidth="2" />)}
          </g>
        ))}
        {BATCHES.map((b, i) => <g key={b}><rect x={X[i] - 60} y="0" width="120" height="262" fill="transparent" onPointerEnter={() => setAt(i)} onClick={() => setAt(i)} /><text x={X[i]} y="256" textAnchor="middle" className={i === at ? 'on' : ''}>{b}</text></g>)}
      </svg>
    </Figure>
  )
}
