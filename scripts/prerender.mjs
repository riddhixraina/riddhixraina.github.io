// Turns the client build into one static HTML file per route, so every page
// is readable by search engines and visible before any JavaScript runs.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { notFound, render, routes, site } from '../.ssr/entry-server.js'

const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const out = process.env.OUT ?? 'dist'
const template = await readFile(`${out}/index.html`, 'utf8')

function head(r) {
  const url = site.url + r.path
  const tags = [
    `<title>${esc(r.title)}</title>`,
    `<meta name="description" content="${esc(r.description)}" />`,
    `<meta property="og:title" content="${esc(r.title)}" />`,
    `<meta property="og:description" content="${esc(r.description)}" />`,
    `<meta property="og:type" content="${r.type ?? 'website'}" />`,
    `<meta property="og:image" content="${site.url}/og.png" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
  ]
  if (r === notFound) tags.push('<meta name="robots" content="noindex" />')
  else tags.push(`<link rel="canonical" href="${url}" />`, `<meta property="og:url" content="${url}" />`)
  if (r.schema) tags.push(`<script type="application/ld+json">${JSON.stringify(r.schema).replaceAll('<', '\\u003c')}</script>`)
  return tags.join('\n    ')
}

for (const r of [...routes, notFound]) {
  const html = template.replace(/<title>.*?<\/title>/, () => head(r)).replace('<div id="root"></div>', () => `<div id="root">${render(r)}</div>`)
  const file = r === notFound ? `${out}/404.html` : `${out}${r.path}index.html`
  await mkdir(file.slice(0, file.lastIndexOf('/')), { recursive: true })
  await writeFile(file, html)
}
await writeFile(`${out}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((r) => `  <url><loc>${site.url}${r.path}</loc></url>`).join('\n')}\n</urlset>\n`)
await writeFile(`${out}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`)
await rm('.ssr', { recursive: true })
console.log(`Prerendered ${routes.length} pages and 404.html`)
