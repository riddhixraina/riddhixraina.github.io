import Layout from './components/Layout'
import { site } from './data/site'
import Case from './pages/Case'
import { cases } from './pages/cases'
import Home from './pages/Home'

const person = {
  '@type': 'Person', name: site.name, alternateName: 'Riddhi Raina', url: `${site.url}/`, image: `${site.url}/img/portrait-1000.webp`, jobTitle: 'Software Engineer',
  affiliation: { '@type': 'CollegeOrUniversity', name: 'New York University' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Vellore Institute of Technology' },
  worksFor: [{ '@type': 'Organization', name: 'Dolmen', url: 'https://trydolmen.pages.dev/' }, { '@type': 'Organization', name: 'Ally' }],
  address: { '@type': 'PostalAddress', addressLocality: 'New York', addressCountry: 'US' },
  sameAs: [site.github, site.linkedin, site.youtube, site.blog, site.x],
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
    schema: { '@context': 'https://schema.org', '@type': 'ProfilePage', mainEntity: person },
    page: <Home />,
  },
  ...cases.map((c) => ({
    path: `/work/${c.slug}/`, title: c.title, description: c.description, type: 'article',
    schema: { '@context': 'https://schema.org', '@type': 'TechArticle', headline: c.name, description: c.description, url: `${site.url}/work/${c.slug}/`, author: person },
    page: <Case item={c} />,
  })),
]
export const notFound = { path: '/404', title: 'Page not found | Riddhi Raina Prasad', description: 'This page does not exist.', page: <NotFound /> }

export const match = (path) => routes.find((r) => r.path === (path.endsWith('/') ? path : `${path}/`)) ?? notFound
export const App = ({ route }) => <Layout>{route.page}</Layout>
