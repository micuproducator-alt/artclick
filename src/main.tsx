import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import type { Lang } from './types'
import { templateFromPath } from './i18n/templates'

const route = templateFromPath(window.location.pathname)
const lang: Lang = route ? route.lang : window.location.pathname.startsWith('/ro') ? 'ro' : 'en'
document.documentElement.lang = lang
const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <App lang={lang} page={route?.id} />
  </StrictMode>
)

// Dacă pagina vine deja randată (prerender la build), doar o "activăm".
if (container.hasChildNodes()) hydrateRoot(container, app)
else createRoot(container).render(app)
