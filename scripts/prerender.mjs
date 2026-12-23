// Rulează după `vite build`: generează câte o pagină gata randată pentru fiecare limbă.
//   dist/index.html     → engleză (https://www.artcllick.ro/)
//   dist/ro/index.html  → română  (https://www.artcllick.ro/ro/)
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8')
const { render, head, TEMPLATE_IDS, templatePath } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href)

for (const marker of ['<div id="root"></div>', '<!--app-head-->', '%LANG%']) {
  if (!template.includes(marker)) throw new Error(`Nu găsesc ${marker} în dist/index.html`)
}

// Home pages + one landing page per Webflow template, in both languages
const pages = [
  { lang: 'en', file: 'index.html' },
  { lang: 'ro', file: path.join('ro', 'index.html') },
]
for (const lang of ['en', 'ro']) {
  for (const id of TEMPLATE_IDS) {
    pages.push({ lang, page: id, file: path.join(...templatePath(lang, id).split('/').filter(Boolean), 'index.html') })
  }
}
for (const { lang, page, file } of pages) {
  const appHtml = render(lang, page)
  const html = template
    .replace('%LANG%', lang)
    .replace('<!--app-head-->', head(lang, page))
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  const out = path.join(dist, file)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, html)
  console.log(`Prerender OK [${lang}]: ${appHtml.length} caractere HTML în dist/${file.replace(/\\/g, '/')}`)
}
// Sitemap with every page and its language alternates (overwrites public/sitemap.xml in dist)
const SITE = 'https://www.artcllick.ro'
const today = new Date().toISOString().slice(0, 10)
const groups = [{ en: '/', ro: '/ro/' }, ...TEMPLATE_IDS.map((id) => ({ en: templatePath('en', id), ro: templatePath('ro', id) }))]
const alt = (g) => ['en', 'ro'].map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${g[l]}" />`).join('\n') +
  `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${g.en}" />`
const urls = groups.flatMap((g) => ['en', 'ro'].map((l) => `  <url>\n    <loc>${SITE}${g[l]}</loc>\n    <lastmod>${today}</lastmod>\n${alt(g)}\n  </url>`))
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`)
console.log(`Sitemap OK: ${urls.length} adrese`)

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
