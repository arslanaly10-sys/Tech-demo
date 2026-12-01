import { LazyMotion, domAnimation } from 'motion/react'
import { I18nProvider } from './i18n'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Products } from './components/Products'
import { Platform } from './components/Platform'
import { CtaBand } from './components/CtaBand'
import { MobileCta } from './components/MobileCta'
import { Company } from './components/Company'
import { Careers } from './components/Careers'
import { Faq } from './components/Faq'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { CookieBanner } from './components/CookieBanner'

export default function App() {
  return (
    <I18nProvider>
      <LazyMotion features={domAnimation} strict>
      <a href="#products" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Products />
        <CtaBand />
        <Platform />
        <Company />
        <Careers />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileCta />
      <CookieBanner />
      </LazyMotion>
    </I18nProvider>
  )
}
