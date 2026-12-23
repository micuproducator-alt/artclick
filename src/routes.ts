// Every prerendered page of the site, and how a URL maps to it.
import type { Lang } from './types'
import { TEMPLATE_IDS, templateFromPath, templatePath, type TemplateId } from './i18n/templates'
import { SERVICE_IDS, serviceFromPath, servicePath, type ServiceId } from './i18n/services'
import { ARTICLES, BLOG_INDEX, articleFromPath, articlePath } from './i18n/blog'

export type Route =
  | { kind: 'home' }
  | { kind: 'template'; id: TemplateId }
  | { kind: 'service'; id: ServiceId }
  | { kind: 'blog' }
  | { kind: 'article'; slug: string }

export const HOME: Record<Lang, string> = { en: '/', ro: '/ro/' }

export function routePath(lang: Lang, r: Route): string {
  switch (r.kind) {
    case 'home': return HOME[lang]
    case 'template': return templatePath(lang, r.id)
    case 'service': return servicePath(lang, r.id)
    case 'blog': return BLOG_INDEX
    case 'article': return articlePath(r.slug)
  }
}

/** Is there a version of this page in the given language? (the blog is Romanian only) */
export const hasLang = (lang: Lang, r: Route) => !(lang === 'en' && (r.kind === 'blog' || r.kind === 'article'))

/** Link for the language switch: the same page in the other language, or that language's home page */
export function altHref(lang: Lang, r: Route): string {
  const other: Lang = lang === 'ro' ? 'en' : 'ro'
  return hasLang(other, r) ? routePath(other, r) : HOME[other]
}

export function routeFromPath(path: string): { lang: Lang; route: Route } {
  const t = templateFromPath(path)
  if (t) return { lang: t.lang, route: { kind: 'template', id: t.id } }
  const s = serviceFromPath(path)
  if (s) return { lang: s.lang, route: { kind: 'service', id: s.id } }
  const a = articleFromPath(path)
  if (a) return { lang: 'ro', route: { kind: 'article', slug: a } }
  if (path.replace(/\/+$/, '/') === BLOG_INDEX || path === '/blog') return { lang: 'ro', route: { kind: 'blog' } }
  return { lang: path.startsWith('/ro') ? 'ro' : 'en', route: { kind: 'home' } }
}

/** All pages to prerender: language, route, URL path and output file */
export function allPages() {
  const list: { lang: Lang; route: Route; path: string; file: string }[] = []
  const add = (lang: Lang, route: Route) => {
    const p = routePath(lang, route)
    const file = p.endsWith('.html') ? p.slice(1) : `${p.slice(1)}index.html`
    list.push({ lang, route, path: p, file })
  }
  for (const lang of ['en', 'ro'] as Lang[]) {
    add(lang, { kind: 'home' })
    TEMPLATE_IDS.forEach((id) => add(lang, { kind: 'template', id }))
    SERVICE_IDS.forEach((id) => add(lang, { kind: 'service', id }))
  }
  add('ro', { kind: 'blog' })
  ARTICLES.forEach((a) => add('ro', { kind: 'article', slug: a.slug }))
  return list
}
