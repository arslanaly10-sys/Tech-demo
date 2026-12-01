import { Link } from 'react-router'
import { useI18n } from '../i18n'
import { PageHeader, Section } from '../components/PageHeader'
import { FaqList } from '../components/Faq'

export function FaqPage() {
  const { t, to } = useI18n()
  const f = t.faq
  return (
    <>
      <PageHeader eyebrow={f.page.eyebrow} title={f.page.h1} lede={f.page.lede}>
        <Link to={to('contact')} className="btn btn-ghost-dark">
          {f.page.askCta}
        </Link>
      </PageHeader>
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[14rem_1fr]">
          {/* Jump links to each group */}
          <nav aria-label={f.page.h1} className="lg:sticky lg:top-28 lg:self-start">
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {f.groups.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`} className="block rounded-full px-3 py-1.5 text-sm text-slate ring-1 ring-line hover:text-ink lg:rounded-lg lg:ring-0 lg:hover:bg-porcelain">
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-16">
            {f.groups.map((g) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-28">
                <h2 id={`${g.id}-title`} className="mb-4 font-display text-2xl font-semibold tracking-tight">
                  {g.title}
                </h2>
                <FaqList items={g.items} idPrefix={`faq-${g.id}`} />
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}
