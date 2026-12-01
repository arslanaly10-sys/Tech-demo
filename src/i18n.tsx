import { createContext, useContext, type ReactNode } from 'react'
import { content, type Content, type Lang } from './content'
import { ROUTES, type RouteKey } from './routes'

interface I18n {
  lang: Lang
  t: Content
  /** The current page, or null on the 404 page. */
  routeKey: RouteKey | null
  /** URL of a page in the current language, with an optional #hash. */
  to: (key: RouteKey, hash?: string) => string
  /** URL of the current page in the other language. */
  altHref: string
}

const Ctx = createContext<I18n | null>(null)

/** Language comes from the URL (/tr/... is Turkish), so every page is crawlable in both. */
export function I18nProvider({ lang, routeKey, children }: { lang: Lang; routeKey: RouteKey | null; children: ReactNode }) {
  const other: Lang = lang === 'en' ? 'tr' : 'en'
  const value: I18n = {
    lang,
    t: content[lang],
    routeKey,
    to: (key, hash) => ROUTES[key][lang] + (hash ? `#${hash}` : ''),
    altHref: ROUTES[routeKey ?? 'home'][other],
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useI18n() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useI18n must be used inside I18nProvider')
  return v
}
