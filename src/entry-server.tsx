import { renderToString } from 'react-dom/server'
import App from './App'
import type { Lang } from './types'
import type { Route } from './routes'

// Folosit doar la build: generează HTML-ul fiecărei pagini, ca Google să vadă textul direct.
export function render(lang: Lang, route: Route) {
  return renderToString(<App lang={lang} route={route} />)
}

export { head } from './seo'
export { allPages, routePath } from './routes'
