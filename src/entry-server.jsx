import { renderToString } from 'react-dom/server'
import { App, notFound, routes } from './routes'

export { notFound, routes }
export { site } from './data/site'
export const render = (route) => renderToString(<App route={route} />)
