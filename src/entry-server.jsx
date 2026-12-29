import { renderToString } from 'react-dom/server'
import { App, notFound, ogPages, routes, tour } from './routes'

export { notFound, ogPages, routes, tour }
export { site } from './data/site'
export const render = (route) => renderToString(<App route={route} />)
