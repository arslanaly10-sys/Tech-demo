import { Link } from 'react-router'
import { MapPinIcon } from '@phosphor-icons/react'
import { useI18n } from '../i18n'
import { contact } from '../content'
import { PageHeader, Section } from '../components/PageHeader'
import { Facts, FounderCard } from '../components/Company'

export function CompanyPage() {
  const { t, to } = useI18n()
  const c = t.company
  return (
    <>
      <PageHeader eyebrow={c.page.eyebrow} title={c.page.h1} lede={c.page.lede}>
        <Link to={to('careers')} className="btn btn-ghost-dark">
          {t.footer.companyLinks.find((l) => l.key === 'careers')!.label}
        </Link>
      </PageHeader>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <h2 className="h2">{c.title}</h2>
          <div className="space-y-5 text-lg leading-relaxed text-ink/85">
            {c.page.story.map((para) => (
              <p key={para.slice(0, 32)}>{para}</p>
            ))}
          </div>
        </div>
        <div className="mt-16">
          <Facts />
        </div>
      </Section>

      <Section tone="white" title={c.page.founderTitle}>
        <FounderCard />
      </Section>

      <Section title={c.page.visitTitle}>
        <div className="flex max-w-2xl gap-4 rounded-3xl bg-paper p-7 ring-1 ring-line">
          <MapPinIcon size={28} weight="duotone" className="shrink-0 text-action" aria-hidden />
          <div>
            <p className="text-slate">{c.page.visitBody}</p>
            <address className="mt-3 not-italic leading-relaxed">
              {contact.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a href={`mailto:${contact.email}`} className="font-semibold text-action hover:underline">
                {contact.email}
              </a>
              <a href={contact.phoneHref} className="font-semibold text-action hover:underline">
                {contact.phone}
              </a>
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
