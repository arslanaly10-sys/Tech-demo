import { Link } from 'react-router'
import { useI18n } from '../i18n'
import { contact } from '../content'
import { openCookieSettings } from './CookieBanner'

export function Footer() {
  const { t, to } = useI18n()
  const f = t.footer
  const col = 'text-sm font-semibold text-white'
  const link = 'text-sm text-white/55 hover:text-white'
  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
        <div>
          <Link to={to('home')} className="flex items-center gap-3" aria-label="Sumeratech">
            <img src="/brand/logo-mark.webp" alt="" className="h-10 w-auto" loading="lazy" />
            <img src="/brand/logo-wordmark.webp" alt="" className="h-4 w-auto" loading="lazy" />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">{f.tagline}</p>
        </div>
        <nav aria-label={f.products}>
          <p className={col}>{f.products}</p>
          <ul className="mt-4 space-y-2.5">
            {t.products.items.map((p) => (
              <li key={p.id}>
                <Link to={to(p.id)} className={link}>
                  {p.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to={to('products')} className={link}>
                {t.nav.seeAll}
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label={f.company}>
          <p className={col}>{f.company}</p>
          <ul className="mt-4 space-y-2.5">
            {f.companyLinks.map((l) => (
              <li key={l.key}>
                <Link to={to(l.key)} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className={col}>{f.contact}</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href={`mailto:${contact.email}`} className={link}>
                {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.phoneHref} className={link}>
                {contact.phone}
              </a>
            </li>
            <li>
              <address className="text-sm not-italic leading-relaxed text-white/55">
                {contact.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-xs text-white/45 sm:px-6 md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 Sumeratech. {f.rights} Kütahya, Türkiye
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {f.legal.map((l) => (
              <li key={l.key}>
                <Link to={to(l.key)} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <button type="button" onClick={openCookieSettings} className="hover:text-white">
                {f.cookieSettings}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
