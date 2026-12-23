import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import type { Lang } from './types'

const lang: Lang = window.location.pathname.startsWith('/ro') ? 'ro' : 'en'
document.documentElement.lang = lang
const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <App lang={lang} />
  </StrictMode>
)

// Dacă pagina vine deja randată (prerender la build), doar o "activăm".
if (container.hasChildNodes()) hydrateRoot(container, app)
else createRoot(container).render(app)
