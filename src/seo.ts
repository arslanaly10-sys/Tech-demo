import { content, contact, type Lang, type ProductId } from './content'
import { ROUTES, SITE_URL, type RouteKey } from './routes'

const OG_IMAGE = `${SITE_URL}/brand/og.jpg`

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const abs = (path: string) => SITE_URL + (path === '/' ? '/' : path)

const productKeys: Partial<Record<RouteKey, ProductId>> = { pay: 'pay', guest: 'guest', glutenot: 'glutenot' }

/** Parent page for breadcrumbs. */
const parent: Partial<Record<RouteKey, RouteKey>> = { pay: 'products', guest: 'products', glutenot: 'products' }

function breadcrumb(key: RouteKey, lang: Lang) {
  const t = content[lang]
  const name = (k: RouteKey): string => {
    if (k === 'home') return t.common.home
    const p = productKeys[k]
    if (p) return t.products.items.find((i) => i.id === p)!.name
    if (k === 'products') return t.nav.products
    const link = [...t.nav.links, ...t.footer.companyLinks, ...t.footer.legal].find((l) => l.key === k)
    return link?.label ?? k
  }
  const chain: RouteKey[] = ['home']
  if (parent[key]) chain.push(parent[key]!)
  if (key !== 'home') chain.push(key)
  return chain.map((k) => ({ key: k, name: name(k), url: abs(ROUTES[k][lang]) }))
}

export { breadcrumb }

function jsonLd(key: RouteKey | null, lang: Lang) {
  const t = content[lang]
  const org = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'Sumeratech',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/brand/logo-wordmark.webp`,
    email: contact.email,
    telephone: '+90-506-177-88-51',
    foundingDate: '2025',
    address: { '@type': 'PostalAddress', streetAddress: contact.streetAddress, addressLocality: 'Merkez', addressRegion: 'Kütahya', addressCountry: 'TR' },
    founder: { '@type': 'Person', name: 'Sümeyra Topal', jobTitle: 'Founder' },
  }
  const graph: object[] = [org]
  if (!key) return { '@context': 'https://schema.org', '@graph': graph }

  const url = abs(ROUTES[key][lang])
  graph.push({
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: t.meta[key].title,
    description: t.meta[key].description,
    inLanguage: lang,
    isPartOf: { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: 'Sumeratech', url: `${SITE_URL}/` },
    publisher: { '@id': `${SITE_URL}/#organization` },
  })
  if (key !== 'home') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumb(key, lang).map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.name, item: b.url })),
    })
  }
  const pid = productKeys[key]
  if (pid && pid !== 'glutenot') {
    const p = t.products.items.find((i) => i.id === pid)!
    graph.push({
      '@type': 'SoftwareApplication',
      name: p.name,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: p.href,
      description: p.page.lede,
      featureList: p.page.featureGroups.flatMap((g) => g.items.map((f) => f.title)),
      ...(p.image ? { screenshot: SITE_URL + p.image } : {}),
      publisher: { '@id': `${SITE_URL}/#organization` },
    })
  }
  // FAQ rich results: the FAQ page carries every question, product pages their own group.
  const groups = key === 'faq' ? t.faq.groups : pid ? t.faq.groups.filter((g) => g.id === pid) : key === 'home' ? t.faq.groups.filter((g) => g.id === 'general') : []
  const qas = groups.flatMap((g) => g.items)
  if (qas.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: qas.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

export interface Head {
  title: string
  description: string
  canonical: string
  alternates: { hreflang: string; href: string }[]
  locale: string
  jsonLd: object
  noindex: boolean
}

export function getHead(key: RouteKey | null, lang: Lang): Head {
  const t = content[lang]
  const m = key ? t.meta[key] : t.notFound.meta
  const routes = key ? ROUTES[key] : null
  return {
    title: m.title,
    description: m.description,
    canonical: routes ? abs(routes[lang]) : SITE_URL,
    alternates: routes
      ? [
          { hreflang: 'en', href: abs(routes.en) },
          { hreflang: 'tr', href: abs(routes.tr) },
          { hreflang: 'x-default', href: abs(routes.en) },
        ]
      : [],
    locale: t.locale,
    jsonLd: jsonLd(key, lang),
    noindex: !key,
  }
}

/** Head tags as an HTML string, used when pre-rendering each page. */
export function headToHtml(h: Head): string {
  const tags = [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    h.noindex ? '<meta name="robots" content="noindex" />' : '<meta name="robots" content="index, follow, max-image-preview:large" />',
    `<link rel="canonical" href="${h.canonical}" />`,
    ...h.alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`),
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Sumeratech" />',
    `<meta property="og:locale" content="${h.locale}" />`,
    `<meta property="og:url" content="${h.canonical}" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(h.title)}" />`,
    `<meta name="twitter:description" content="${esc(h.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    `<script type="application/ld+json">${JSON.stringify(h.jsonLd).replace(/</g, '\\u003c')}</script>`,
  ]
  return tags.join('\n    ')
}

/** Keep title, description, canonical and hreflang right after client-side navigation. */
export function applyHead(h: Head, lang: Lang) {
  document.documentElement.lang = lang
  document.title = h.title
  const set = (sel: string, attr: string, val: string) => {
    const el = document.head.querySelector(sel)
    if (el) el.setAttribute(attr, val)
  }
  set('meta[name="description"]', 'content', h.description)
  set('link[rel="canonical"]', 'href', h.canonical)
  set('meta[property="og:url"]', 'content', h.canonical)
  set('meta[property="og:title"]', 'content', h.title)
  set('meta[property="og:description"]', 'content', h.description)
  for (const a of h.alternates) set(`link[rel="alternate"][hreflang="${a.hreflang}"]`, 'href', a.href)
  const ld = document.head.querySelector('script[type="application/ld+json"]')
  if (ld) ld.textContent = JSON.stringify(h.jsonLd)
}
