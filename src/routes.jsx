import Layout from './components/Layout'
import { site } from './data/site'
import Case from './pages/Case'
import { cases } from './pages/cases'
import Home from './pages/Home'
import Tour from './pages/Tour'

const me = { '@id': `${site.url}/#person` }
const person = {
  '@type': 'Person', ...me, name: site.name, alternateName: ['Riddhi Raina', 'Riddhi Prasad'], url: `${site.url}/`, image: `${site.url}/img/portrait-1000.webp`, jobTitle: 'Software Engineer',
  description: 'Software engineer, co-founder of Dolmen and master’s student in Computer Science at New York University.',
  affiliation: { '@type': 'CollegeOrUniversity', name: 'New York University', url: 'https://www.nyu.edu/' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Vellore Institute of Technology' },
  worksFor: [{ '@type': 'Organization', name: 'Dolmen', url: 'https://trydolmen.pages.dev/' }, { '@type': 'Organization', name: 'Ally' }],
  knowsAbout: ['AI agents', 'Retrieval-augmented generation', 'GPU kernels', 'LLM inference', 'Distributed systems', 'Software engineering'],
  address: { '@type': 'PostalAddress', addressLocality: 'New York', addressRegion: 'NY', addressCountry: 'US' },
  sameAs: [site.github, site.linkedin, site.youtube, site.blog, site.x],
}
const website = { '@type': 'WebSite', '@id': `${site.url}/#website`, url: `${site.url}/`, name: site.name, inLanguage: 'en', publisher: me }
const graph = (...items) => ({ '@context': 'https://schema.org', '@graph': items })
const caseSchema = (c) => {
  const url = `${site.url}/work/${c.slug}/`
  return graph(
    { '@type': 'TechArticle', '@id': `${url}#article`, headline: c.name, alternativeHeadline: c.title.split(' | ')[0], description: c.description, url, mainEntityOfPage: url, image: `${site.url}/og/${c.slug}.jpg`, datePublished: c.published, dateModified: c.updated, inLanguage: 'en', author: { '@type': 'Person', ...me, name: site.name, url: `${site.url}/` }, publisher: me, isPartOf: { '@id': website['@id'] } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` }, { '@type': 'ListItem', position: 2, name: c.name, item: url }] },
  )
}

function NotFound() {
  return (
    <section className="wrap lost">
      <h1>There’s nothing at this address.</h1>
      <p>The page may have moved when the site was rebuilt. Everything is linked from the <a href="/">home page</a>.</p>
    </section>
  )
}

export const routes = [
  {
    path: '/',
    title: 'Riddhi Raina Prasad | AI and Software Engineer, New York',
    description: 'Software engineer and co-founder of Dolmen in New York. Eight hackathon wins, AI agents, GPU kernels, and three years at Optum. MS in Computer Science at NYU.',
    updated: '2026-12-28', images: ['/img/portrait-1000.webp'],
    schema: graph(website, { '@type': 'ProfilePage', '@id': `${site.url}/#profile`, url: `${site.url}/`, dateModified: '2026-12-28', isPartOf: { '@id': website['@id'] }, mainEntity: me }, person),
    page: <Home />,
  },
  ...cases.map((c) => ({
    path: `/work/${c.slug}/`, title: c.title, description: c.description, type: 'article', updated: c.updated, published: c.published,
    og: `/og/${c.slug}.jpg`, ogAlt: `${c.name}, a case study by ${site.name}`, images: [`/og/${c.slug}.jpg`],
    schema: caseSchema(c),
    page: <Case item={c} />,
  })),
]
// Same facts as the home page, so search engines are pointed there instead.
export const tour = { path: '/3d/', bare: true, canonical: '/', title: '3D New York Tour | Riddhi Raina Prasad', description: 'Ride a yellow cab through a 3D New York to see eight hackathon wins, projects, experience and awards by Riddhi Raina Prasad.', page: <Tour /> }
export const notFound = { path: '/404', title: 'Page not found | Riddhi Raina Prasad', description: 'This page does not exist.', page: <NotFound /> }

export const match = (path) => [...routes, tour].find((r) => r.path === (path.endsWith('/') ? path : `${path}/`)) ?? notFound
export const App = ({ route }) => (route.bare ? route.page : <Layout>{route.page}</Layout>)
// What each shared picture says. Drawn by scripts/og.mjs.
export const ogPages = cases.map((c) => ({ slug: c.slug, name: c.name, shot: c.shot, result: c.share ?? c.facts.find(([k]) => k === 'Result')?.[1] ?? c.facts[0][1] }))
