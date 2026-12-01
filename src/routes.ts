import type { Lang } from './content/types'

/** Every page on the site, with its English and Turkish URL. */
export const ROUTES = {
  home: { en: '/', tr: '/tr' },
  products: { en: '/products', tr: '/tr/urunler' },
  pay: { en: '/products/sumeratech-pay', tr: '/tr/urunler/sumeratech-pay' },
  guest: { en: '/products/sumeratech-guest', tr: '/tr/urunler/sumeratech-guest' },
  glutenot: { en: '/products/glutenot', tr: '/tr/urunler/glutenot' },
  platform: { en: '/platform', tr: '/tr/platform' },
  company: { en: '/company', tr: '/tr/sirket' },
  careers: { en: '/careers', tr: '/tr/kariyer' },
  faq: { en: '/faq', tr: '/tr/sss' },
  contact: { en: '/contact', tr: '/tr/iletisim' },
  privacy: { en: '/privacy', tr: '/tr/gizlilik-politikasi' },
  kvkk: { en: '/kvkk', tr: '/tr/kvkk' },
  terms: { en: '/terms', tr: '/tr/kullanim-kosullari' },
  cookies: { en: '/cookies', tr: '/tr/cerez-politikasi' },
} as const satisfies Record<string, Record<Lang, string>>

export type RouteKey = keyof typeof ROUTES

export const ROUTE_KEYS = Object.keys(ROUTES) as RouteKey[]

/** Canonical production domain used for canonical URLs, hreflang and the sitemap. */
export const SITE_URL = 'https://www.sumeratech.com'

const trim = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p)

export function matchRoute(pathname: string): { key: RouteKey; lang: Lang } | null {
  const p = trim(decodeURI(pathname))
  for (const key of ROUTE_KEYS) {
    if (ROUTES[key].en === p) return { key, lang: 'en' }
    if (ROUTES[key].tr === p) return { key, lang: 'tr' }
  }
  return null
}

/** Language for any path, including unknown ones (for the 404 page). */
export const langOf = (pathname: string): Lang => (pathname === '/tr' || pathname.startsWith('/tr/') ? 'tr' : 'en')
