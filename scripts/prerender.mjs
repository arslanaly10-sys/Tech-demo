// Pre-renders every page (EN + TR) to static HTML after `vite build`,
// and writes sitemap.xml and robots.txt. Run by `npm run build`.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const { render, ROUTES, ROUTE_KEYS, SITE_URL } = await import(pathToFileURL(join(root, 'dist-server/entry-server.js')).href)

const template = readFileSync(join(dist, 'index.html'), 'utf8')

function page(url) {
  const { html, head, lang } = render(url)
  return template
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace('<!--app-head-->', head)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
}

const out = (path) => (path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1), 'index.html'))

let count = 0
for (const key of ROUTE_KEYS) {
  for (const lang of ['en', 'tr']) {
    const path = ROUTES[key][lang]
    const file = out(path)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, page(path))
    count++
  }
}
writeFileSync(join(dist, '404.html'), page('/404'))

const today = new Date().toISOString().slice(0, 10)
const urls = ROUTE_KEYS.flatMap((key) =>
  ['en', 'tr'].map((lang) => {
    const loc = SITE_URL + (ROUTES[key][lang] === '/' ? '/' : ROUTES[key][lang])
    const alts = ['en', 'tr']
      .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${ROUTES[key][l] === '/' ? '/' : ROUTES[key][l]}"/>`)
      .join('\n')
    const priority = key === 'home' ? '1.0' : ['pay', 'guest', 'glutenot', 'products', 'contact'].includes(key) ? '0.8' : ['privacy', 'kvkk', 'terms', 'cookies'].includes(key) ? '0.2' : '0.6'
    return `  <url>\n    <loc>${loc}</loc>\n${alts}\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`
  }),
)
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

rmSync(join(root, 'dist-server'), { recursive: true, force: true })
console.log(`Pre-rendered ${count} pages + 404, sitemap.xml (${urls.length} URLs) and robots.txt`)
