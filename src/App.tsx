import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { LazyMotion, domAnimation } from 'motion/react'
import { I18nProvider } from './i18n'
import { langOf, matchRoute, type RouteKey } from './routes'
import { applyHead, getHead } from './seo'
import { Nav } from './components/Nav'
import { Footer } from './components/Footer'
import { MobileCta } from './components/MobileCta'
import { CookieBanner } from './components/CookieBanner'
import { ChatWidget } from './components/ChatWidget'
import { Home } from './pages/Home'
import { ProductsPage } from './pages/ProductsPage'
import { ProductPage } from './pages/ProductPage'
import { PlatformPage } from './pages/PlatformPage'
import { CompanyPage } from './pages/CompanyPage'
import { CareersPage } from './pages/CareersPage'
import { FaqPage } from './pages/FaqPage'
import { ContactPage } from './pages/ContactPage'
import { LegalPage } from './pages/LegalPage'
import { NotFound } from './pages/NotFound'

function Page({ routeKey }: { routeKey: RouteKey | null }) {
  switch (routeKey) {
    case 'home':
      return <Home />
    case 'products':
      return <ProductsPage />
    case 'pay':
    case 'guest':
    case 'glutenot':
      return <ProductPage id={routeKey} />
    case 'platform':
      return <PlatformPage />
    case 'company':
      return <CompanyPage />
    case 'careers':
      return <CareersPage />
    case 'faq':
      return <FaqPage />
    case 'contact':
      return <ContactPage />
    case 'privacy':
    case 'kvkk':
    case 'terms':
    case 'cookies':
      return <LegalPage doc={routeKey} />
    default:
      return <NotFound />
  }
}

export default function App() {
  const { pathname, hash } = useLocation()
  const match = matchRoute(pathname)
  const lang = match?.lang ?? langOf(pathname)
  const routeKey = match?.key ?? null
  // Head tags are pre-rendered per page; keep them right after client-side navigation.
  useEffect(() => applyHead(getHead(routeKey, lang), lang), [routeKey, lang])

  // New page: start at the top, or at the #section the link points to.
  useEffect(() => {
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return (
    <I18nProvider lang={lang} routeKey={routeKey}>
      <LazyMotion features={domAnimation} strict>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
          {lang === 'tr' ? 'İçeriğe geç' : 'Skip to content'}
        </a>
        <Nav />
        <main id="main">
          <Page routeKey={routeKey} />
        </main>
        <Footer />
        <MobileCta />
        <ChatWidget />
        <CookieBanner />
      </LazyMotion>
    </I18nProvider>
  )
}
