import { Link } from 'react-router'
import { useI18n } from '../i18n'
import { PageHeader } from '../components/PageHeader'

export function NotFound() {
  const { t, to } = useI18n()
  const links: { key: Parameters<typeof to>[0]; label: string }[] = [
    { key: 'products', label: t.nav.products },
    ...t.nav.links,
    { key: 'contact', label: t.common.bookDemo },
  ]
  return (
    <>
      <PageHeader eyebrow="404" title={t.notFound.title} lede={t.notFound.body}>
        <Link to={to('home')} className="btn btn-primary">
          {t.notFound.home}
        </Link>
      </PageHeader>
      <section className="bg-porcelain py-16">
        <ul className="mx-auto flex max-w-6xl flex-wrap gap-3 px-4 sm:px-6">
          {links.map((l) => (
            <li key={l.key}>
              <Link to={to(l.key)} className="btn btn-ghost-light">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
