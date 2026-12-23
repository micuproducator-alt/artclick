import { renderToString } from 'react-dom/server'
import App from './App'
import type { Lang } from './types'


// Folosit doar la build: generează HTML-ul paginii ca Google să vadă textul direct.
export function render(lang: Lang) {
  return renderToString(<App lang={lang} />)
}


export { head } from './seo'
