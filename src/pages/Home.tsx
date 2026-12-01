import { Hero } from '../components/Hero'
import { Products } from '../components/Products'
import { CtaBand } from '../components/CtaBand'
import { Platform } from '../components/Platform'
import { Company } from '../components/Company'
import { Faq } from '../components/Faq'
import { Contact } from '../components/Contact'
import { Integrations } from '../components/Integrations'
import { useI18n } from '../i18n'

export function Home() {
  const { t } = useI18n()
  return (
    <>
      <Hero />
      <section aria-label={t.common.worksWith} className="border-t border-white/5 bg-ink py-6">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Integrations />
        </div>
      </section>
      <Products />
      <CtaBand />
      <Platform />
      <Company />
      <Faq />
      <Contact />
    </>
  )
}
