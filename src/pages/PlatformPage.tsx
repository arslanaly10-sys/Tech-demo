import { Link } from 'react-router'
import { useI18n } from '../i18n'
import { PageHeader, Section } from '../components/PageHeader'
import { iconMap, WhyList } from '../components/Platform'
import { Integrations } from '../components/Integrations'
import { CtaBand } from '../components/CtaBand'
import { BentoCard, BentoGrid } from '../components/magicui/bento-grid'
import { DotPattern } from '../components/magicui/dot-pattern'

// Bento layout: wide, narrow / narrow, wide.
const spans = ['md:col-span-2', 'md:col-span-1', 'md:col-span-1', 'md:col-span-2']

export function PlatformPage() {
  const { t, to } = useI18n()
  const p = t.platform
  return (
    <>
      <PageHeader eyebrow={p.page.eyebrow} title={p.page.h1} lede={p.page.lede}>
        <Link to={to('contact')} className="btn btn-primary">
          {t.common.bookDemo}
        </Link>
      </PageHeader>

      {/* Magic UI Bento Grid for the four capabilities */}
      <Section tone="dark" title={p.title} lede={p.lede} className="!pt-6">
        <BentoGrid>
          {p.capabilities.map((c, i) => (
            <BentoCard
              key={c.icon}
              name={c.title}
              description={c.body}
              Icon={iconMap[c.icon]}
              className={spans[i]}
              href={c.icon === 'pay' || c.icon === 'ops' ? to('pay') : undefined}
              cta={p.page.bentoCta}
              background={
                <>
                  <DotPattern className="fill-white/10 [mask-image:radial-gradient(circle_at_80%_0%,#000,transparent_70%)]" />
                  <span className="absolute right-6 top-6 text-sm text-white/40">{c.area}</span>
                </>
              }
            />
          ))}
        </BentoGrid>
      </Section>

      <Section tone="dark" className="border-t border-white/10">
        <WhyList />
      </Section>

      <Section tone="dark" title={t.products.page.integrationsTitle} lede={t.products.page.integrationsBody} className="border-t border-white/10">
        <Integrations />
      </Section>

      <div className="bg-porcelain pt-24 sm:pt-32">
        <CtaBand />
      </div>
    </>
  )
}
