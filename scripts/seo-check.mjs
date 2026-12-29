// Checks every built page for the things search engines and shared links depend on. Run after `npm run build`.
import { existsSync, readFileSync, statSync } from 'node:fs'
import { globSync } from 'node:fs'

const out = 'dist', base = 'https://riddhixraina.github.io', problems = [], seen = { title: {}, description: {} }
const sitemap = readFileSync(`${out}/sitemap.xml`, 'utf8'), listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
const text = (s) => s.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#x27;', "'").replaceAll('&lt;', '<')
const pages = globSync(`${out}/**/*.html`).sort(), ids = {}, linked = new Set()
const exists = (p) => existsSync(out + decodeURI(p)) && (!p.endsWith('/') || existsSync(`${out}${p}index.html`))
for (const f of pages) ids[f] = new Set([...readFileSync(f, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))

for (const f of pages) {
  const html = readFileSync(f, 'utf8'), path = f.slice(out.length).replace(/index\.html$/, ''), bad = (m) => problems.push(`${path}  ${m}`)
  const one = (re) => text(html.match(re)?.[1] ?? ''), title = one(/<title>(.*?)<\/title>/), description = one(/name="description" content="(.*?)"/), canonical = one(/rel="canonical" href="(.*?)"/)
  const noindex = html.includes('content="noindex"'), copy = canonical && canonical !== base + path, index = !noindex && !copy
  if (!/<html lang="en"/.test(html)) bad('no language')
  if ((html.match(/<h1/g) ?? []).length !== 1) bad('needs exactly one h1')
  const levels = [...html.matchAll(/<h([1-6])/g)].map((m) => +m[1]); levels.forEach((l, i) => { if (i && l > levels[i - 1] + 1) bad(`heading jumps from h${levels[i - 1]} to h${l}`) })
  for (const [img] of html.matchAll(/<img[^>]*>/g)) { if (!/ alt="/.test(img)) bad(`image without alt: ${img.slice(0, 80)}`); if (!/ width=/.test(img)) bad(`image without size: ${img.slice(0, 80)}`) }
  for (const [, href] of html.matchAll(/<a[^>]* href="([^"]+)"/g)) {
    if (/^(https?:|mailto:)/.test(href)) continue
    const [p, hash] = href.split('#'), target = p ? `${out}${p}index.html` : f
    if (p && !exists(p)) bad(`broken link ${href}`); else if (hash && ids[target] && !ids[target].has(hash)) bad(`no such section ${href}`)
    if (p && base + p !== base + path) linked.add(base + p)
  }
  for (const [, src] of html.matchAll(/(?:src|href)="(\/[^"#]+\.\w+)"/g)) if (!exists(src)) bad(`missing file ${src}`)
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) try { JSON.parse(json) } catch { bad('structured data is not valid JSON') }
  if (!index) { if (listed.includes(base + path)) bad('in the sitemap but not indexable'); continue }
  if (title.length < 50 || title.length > 60) bad(`title is ${title.length} characters`)
  if (description.length < 140 || description.length > 160) bad(`description is ${description.length} characters`)
  for (const [k, v] of [['title', title], ['description', description]]) { if (seen[k][v]) bad(`same ${k} as ${seen[k][v]}`); seen[k][v] = path }
  if (!canonical) bad('no canonical address')
  if (!listed.includes(base + path)) bad('missing from the sitemap')
  const og = one(/og:image" content="(.*?)"/).replace(base, ''); if (!og || !exists(og)) bad('social picture missing'); else if (statSync(out + og).size > 600e3) bad('social picture over 600 KB')
  if (!html.includes('application/ld+json')) bad('no structured data')
}
for (const u of listed) if (u !== `${base}/` && !linked.has(u)) problems.push(`${u}  nothing links here`)
if (!readFileSync(`${out}/robots.txt`, 'utf8').includes(`Sitemap: ${base}/sitemap.xml`)) problems.push('robots.txt does not name the sitemap')
console.log(problems.length ? problems.join('\n') : `No problems in ${pages.length} pages, ${listed.length} of them in the sitemap`)
process.exitCode = problems.length ? 1 : 0
