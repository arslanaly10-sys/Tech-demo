import { useI18n } from '../i18n'
import { contact } from '../content'

export function Footer() {
  const { t } = useI18n()
  const f = t.footer
  const products = t.products.items
  const col = 'text-sm font-semibold text-white'
  const link = 'text-sm text-white/55 hover:text-white'
  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
        <div>
          <div className="flex items-center gap-3">
            <img src="/brand/logo-mark.webp" alt="" className="h-10 w-auto" loading="lazy" />
            <img src="/brand/logo-wordmark.webp" alt="Sumeratech" className="h-4 w-auto" loading="lazy" />
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">{f.tagline}</p>
        </div>
        <nav aria-label={f.products}>
          <p className={col}>{f.products}</p>
          <ul className="mt-4 space-y-2.5">
            {products.map((p) => (
              <li key={p.id}>
                <a href={p.href.startsWith('http') ? p.href : '#products'} className={link}>
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={f.company}>
          <p className={col}>{f.company}</p>
          <ul className="mt-4 space-y-2.5">
            {f.companyLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={link}>
                  {l.label}
                </a>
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
            © {new Date().getFullYear()} Sumeratech. {f.rights} Kütahya, Türkiye
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {f.legal.map((l) => (
              <li key={l}>
                {/* Legal pages are not published yet on the current site either. */}
                <a href="#" className="hover:text-white">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
