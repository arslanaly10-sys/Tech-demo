import { Hero } from '../components/Hero'
import { Products } from '../components/Products'
import { CtaBand } from '../components/CtaBand'
import { Platform } from '../components/Platform'
import { Company } from '../components/Company'
import { Faq } from '../components/Faq'
import { Contact } from '../components/Contact'
import { Showcase } from '../components/Integrations'

export function Home() {
  return (
    <>
      <Hero />
      <Showcase />
      <Products />
      <CtaBand />
      <Platform />
      <Company />
      <Faq />
      <Contact />
    </>
  )
}
