import { Link } from 'react-router'
import { ArrowUpRightIcon, QrCodeIcon } from '@phosphor-icons/react'
import { useI18n } from '../i18n'

/**
 * Mid-page call to action, placed right after the products, where interest
 * peaks. Pattern from cta.gallery: a direct "Ready to…" band, one primary and
 * one secondary action, and a line that answers the integration objection.
 */
export function CtaBand() {
  const { t, to } = useI18n()
  const b = t.band
  return (
    <section aria-labelledby="cta-band-title" className="bg-porcelain pb-24 sm:pb-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-action px-7 py-10 text-white sm:px-12 sm:py-14">
          <div aria-hidden className="grid-bg absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_left,#000,transparent_70%)]" />
          <QrCodeIcon aria-hidden size={260} weight="thin" className="absolute -right-10 -top-8 -z-10 text-white/15 sm:right-6" />
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <h2 id="cta-band-title" className="h2 max-w-xl">
                {b.title}
              </h2>
              <p className="mt-4 max-w-xl text-white/80">{b.body}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link to={to('contact')} className="btn bg-white text-ink shadow-[0_10px_30px_-10px_rgb(0_0_0/0.4)] hover:bg-porcelain">
                {b.primary}
              </Link>
              <a href="https://pay.sumeratech.com" target="_blank" rel="noopener" className="btn text-white ring-1 ring-inset ring-white/40 hover:bg-white/10">
                {b.secondary}
                <ArrowUpRightIcon size={16} weight="bold" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
