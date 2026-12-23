import { renderToString } from 'react-dom/server'
import App from './App'
import type { Lang } from './types'
import type { TemplateId } from './i18n/templates'


// Folosit doar la build: generează HTML-ul paginii ca Google să vadă textul direct.
export function render(lang: Lang, page?: TemplateId) {
  return renderToString(<App lang={lang} page={page} />)
}


export { head } from './seo'
export { TEMPLATE_IDS, templatePath } from './i18n/templates'
