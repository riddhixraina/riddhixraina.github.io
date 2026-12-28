import { createRoot, hydrateRoot } from 'react-dom/client'
import { App, match } from './routes'
import './styles.css'

const root = document.getElementById('root')
const app = <App route={match(location.pathname)} />
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
