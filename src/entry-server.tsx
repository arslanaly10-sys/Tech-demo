import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'
import { langOf, matchRoute } from './routes'
import { getHead, headToHtml } from './seo'

/** Render one URL to HTML plus its head tags. Used by scripts/prerender.mjs. */
export function render(url: string) {
  const match = matchRoute(url)
  const lang = match?.lang ?? langOf(url)
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
  return { html, head: headToHtml(getHead(match?.key ?? null, lang)), lang }
}

export { ROUTES, SITE_URL, ROUTE_KEYS } from './routes'
