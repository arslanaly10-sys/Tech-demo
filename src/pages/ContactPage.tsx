import { useI18n } from '../i18n'
import { PageHeader } from '../components/PageHeader'
import { Contact } from '../components/Contact'

export function ContactPage() {
  const { t } = useI18n()
  const c = t.contact.page
  return (
    <>
      <PageHeader eyebrow={c.eyebrow} title={c.h1} lede={c.lede} />
      <Contact />
    </>
  )
}
