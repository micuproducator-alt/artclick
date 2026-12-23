// Rulează după `vite build`: generează câte o pagină gata randată pentru fiecare limbă.
//   dist/index.html     → engleză (https://www.artcllick.ro/)
//   dist/ro/index.html  → română  (https://www.artcllick.ro/ro/)
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8')
const { render, head, allPages } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href)

for (const marker of ['<div id="root"></div>', '<!--app-head-->', '%LANG%']) {
  if (!template.includes(marker)) throw new Error(`Nu găsesc ${marker} în dist/index.html`)
}

const pages = allPages()
for (const { lang, route, file } of pages) {
  const appHtml = render(lang, route)
  const html = template
    .replace('%LANG%', lang)
    .replace('<!--app-head-->', head(lang, route))
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  const out = path.join(dist, file)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, html)
  console.log(`Prerender OK [${lang}]: ${appHtml.length} caractere HTML în dist/${file.replace(/\\/g, '/')}`)
}
// Sitemap with every page and its language alternates (overwrites public/sitemap.xml in dist)
const SITE = 'https://www.artcllick.ro'
const today = new Date().toISOString().slice(0, 10)
// group each page with its other-language version (same route)
const key = (r) => JSON.stringify(r)
const byRoute = new Map()
for (const p of pages) { const k = key(p.route); if (!byRoute.has(k)) byRoute.set(k, {}); byRoute.get(k)[p.lang] = p.path }
const urls = pages.map((p) => {
  const g = byRoute.get(key(p.route))
  const alt = g.en && g.ro
    ? ['en', 'ro'].map((l) => `\n    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${g[l]}" />`).join('') + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${g.en}" />`
    : ''
  return `  <url>\n    <loc>${SITE}${p.path}</loc>\n    <lastmod>${today}</lastmod>${alt}\n  </url>`
})
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`)
console.log(`Sitemap OK: ${urls.length} adrese`)

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
