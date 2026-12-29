// Draws the picture shown when a page is shared: public/og/<page>.jpg. Run after adding or renaming a case study.
// Needs Google Chrome and macOS's sips.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { ogPages } from '../.ssr/entry-server.js'

const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const tmp = mkdtempSync(join(tmpdir(), 'og-')), file = (p) => `file://${encodeURI(resolve('public', p))}`
mkdirSync('public/og', { recursive: true })
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
const shots = { ally: 1100, preppilot: 1010 }

for (const { slug, name, result, shot } of ogPages) {
  const src = shot === 'pod' ? null : shot && `img/screen-${shot}-${shots[shot] ?? 1400}.webp`
  if (src && !existsSync(`public/${src}`)) throw new Error(`Missing ${src}`)
  const art = shot === 'pod' ? ['shop', 'match', 'done'].map((p, i) => `<img class="phone" style="left:${620 + i * 190}px;top:${[90, 50, 90][i]}px" src="${file(`img/pod-${p}.webp`)}">`).join('') : src ? `<img class="shot" src="${file(src)}">` : ''
  writeFileSync(join(tmp, 'p.html'), `<!doctype html><meta charset="utf-8"><style>
    @font-face { font-family: S; src: url("${file('fonts/schibsted.woff2')}"); font-weight: 400 900 }
    * { margin: 0; box-sizing: border-box } body { width: 1200px; height: 630px; overflow: hidden; position: relative; font-family: S; color: #fff; background: radial-gradient(60% 80% at 95% 100%, #ffb27dcc, #d678aa55 50%, transparent 78%), linear-gradient(165deg, #140b40, #3a259e) }
    div { position: absolute; left: 64px; top: 64px; bottom: 60px; width: ${art ? 500 : 1000}px; display: flex; flex-direction: column } h1 { font-size: ${name.length > 24 ? (art ? 54 : 88) : name.length > 11 && art ? 64 : 76}px; line-height: 1.04; letter-spacing: -.03em; font-weight: 800 }
    p { font-size: 29px; line-height: 1.3; margin-top: 26px; color: #ffcb3d; font-weight: 600 } span { margin-top: auto; font-size: 27px; font-weight: 650 }
    .shot { position: absolute; left: 610px; top: 105px; width: 760px; border-radius: 18px; box-shadow: 0 40px 80px #0009 } .phone { position: absolute; width: 175px; border-radius: 22px; box-shadow: 0 30px 60px #0009 }
  </style>${art}<div><h1>${esc(name)}</h1><p>${esc(result)}</p><span>Riddhi Raina Prasad</span></div>`)
  execFileSync(chrome, ['--headless', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--virtual-time-budget=3000', '--window-size=1200,630', `--screenshot=${join(tmp, 'p.png')}`, `file://${join(tmp, 'p.html')}`], { stdio: 'ignore' })
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '82', join(tmp, 'p.png'), '--out', `public/og/${slug}.jpg`], { stdio: 'ignore' })
}
rmSync(tmp, { recursive: true }); rmSync('.ssr', { recursive: true })
console.log(`Drew ${ogPages.length} pictures in public/og`)
