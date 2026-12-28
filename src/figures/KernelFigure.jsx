import { useId, useState } from 'react'
import { kernels, TOKENS } from '../data/bench'
import { Figure, Segmented } from './Controls'

const rows = [['eager', 'PyTorch'], ['compile', 'torch.compile'], ['triton', 'My kernel']]
const fmt = (ms) => (ms < 0.1 ? `${(ms * 1000).toFixed(1)} µs` : `${ms.toFixed(2)} ms`)

export default function KernelFigure() {
  const [op, setOp] = useState('rmsnorm')
  const [step, setStep] = useState(5)
  const id = useId()
  const k = kernels[op]
  const max = k.eager[step]
  const tokens = TOKENS[step].toLocaleString('en-US')
  return (
    <Figure
      title={<><b>{k.speedup[step].toFixed(1)}× faster</b> than standard PyTorch at {tokens} {step ? 'tokens' : 'token'}</>}
      note="Median of 100 runs on an NVIDIA A100. Bars are scaled to PyTorch’s time at each size."
    >
      <div className="controls">
        <Segmented label="Operation" value={op} onChange={setOp} options={Object.entries(kernels).map(([v, o]) => [v, o.label])} />
        <div className="slider">
          <label htmlFor={id}>Tokens <output>{tokens}</output></label>
          <input id={id} type="range" min="0" max="5" value={step} onChange={(e) => setStep(+e.target.value)} aria-valuetext={`${tokens} tokens`} />
        </div>
      </div>
      <dl className="bars">
        {rows.map(([key, label]) => (
          <div key={key} className={key === 'triton' ? 'hot' : ''}>
            <dt>{label}</dt>
            <dd><i style={{ transform: `scaleX(${k[key][step] / max})` }} /><span>{fmt(k[key][step])}</span></dd>
          </div>
        ))}
      </dl>
      <div className="peak">
        <div className="peak-label"><span>Share of the GPU’s peak memory bandwidth</span><b>{k.peak[step]}%</b></div>
        <div className="peak-track"><i style={{ transform: `scaleX(${k.peak[step] / 100})` }} /></div>
      </div>
    </Figure>
  )
}
