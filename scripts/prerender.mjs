// Rulează după `vite build`: generează câte o pagină gata randată pentru fiecare limbă.
//   dist/index.html     → engleză (https://www.artcllick.ro/)
//   dist/ro/index.html  → română  (https://www.artcllick.ro/ro/)
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8')
const { render, head } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href)

for (const marker of ['<div id="root"></div>', '<!--app-head-->', '%LANG%']) {
  if (!template.includes(marker)) throw new Error(`Nu găsesc ${marker} în dist/index.html`)
}

const pages = { en: 'index.html', ro: path.join('ro', 'index.html') }
for (const [lang, file] of Object.entries(pages)) {
  const appHtml = render(lang)
  const html = template
    .replace('%LANG%', lang)
    .replace('<!--app-head-->', head(lang))
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  const out = path.join(dist, file)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, html)
  console.log(`Prerender OK [${lang}]: ${appHtml.length} caractere HTML în dist/${file.replace(/\\/g, '/')}`)
}
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
