import type { Article } from './blogTypes'
import { ARTICLES_A } from './blogA'
import { ARTICLES_B } from './blogB'

/** All articles, newest first. Articles are in Romanian and live at /blog/<slug>.html */
export const ARTICLES: Article[] = [...ARTICLES_B, ...ARTICLES_A].sort((a, b) =>
  b.modified.localeCompare(a.modified) || b.published.localeCompare(a.published),
)

export const BLOG_INDEX = '/blog/'
export const articlePath = (slug: string) => `/blog/${slug}.html`
export const article = (slug: string) => ARTICLES.find((a) => a.slug === slug)

export function articleFromPath(path: string): string | null {
  const m = path.match(/^\/blog\/([a-z0-9-]+)\.html$/)
  return m && article(m[1]) ? m[1] : null
}

export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  const months = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie']
  return `${d} ${months[m - 1]} ${y}`
}
