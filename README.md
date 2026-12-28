# riddhixraina.github.io

Personal site of Riddhi Raina Prasad. React and Vite, prerendered to static HTML, plain CSS, and three.js loaded only where it's used.

```
npm install
npm run dev      # local development
npm run build    # client build, server build, then prerender to dist/
npx vite preview # serve dist/
npm run resume   # print resume/resume.html to the PDF in public/ (needs Chrome)
npm run review   # private build in dist-review/ that also shows photos waiting for consent
```

| Where | What |
| --- | --- |
| `src/data/site.js` | Personal facts: wins, timeline, writing, education |
| `src/pages/cases.jsx` | The thirteen case studies |
| `src/pages/depth.js` | How each project changed, its parts, data flow and trade-offs |
| `src/data/photos.js` | Photos of other people, and whether they've agreed to be shown |
| `resume/resume.html` | The résumé. It must never contain a phone number |
| `src/pages/Home.jsx` | Home page |
| `src/figures/` | Interactive figures and the architecture diagrams |
| `src/three/map.js` | The Dolmen county map |
| `public/data/counties.json` | Three public measures and rule flags for 3,109 counties, six numbers each |
| `scripts/prerender.mjs` | Writes one HTML file per route, the sitemap and robots.txt |

Unapproved photos live in `pending/`, which git ignores, so they can't be published by accident.

Pushing to `main` deploys to GitHub Pages.

The typeface is [Schibsted Grotesk](https://github.com/schibsted/schibsted-grotesk), self-hosted under the SIL Open Font License (`public/fonts/OFL.txt`).

When adding a case study, keep the page title to 50–60 characters and the description to about 150.

The résumé buttons open a copy on Google Drive (`site.resume`). After `npm run resume`, upload the new PDF there with Manage versions, which keeps the same link.
