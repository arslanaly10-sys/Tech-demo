import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { content, type Content, type Lang } from './content'

interface I18n {
  lang: Lang
  t: Content
  setLang: (lang: Lang) => void
}

const Ctx = createContext<I18n | null>(null)

function initialLang(): Lang {
  try {
    const q = new URLSearchParams(window.location.search).get('lang')
    if (q === 'en' || q === 'tr') return q
    const saved = localStorage.getItem('sumeratech-lang')
    if (saved === 'en' || saved === 'tr') return saved
  } catch {
    /* storage unavailable */
  }
  return navigator.language?.toLowerCase().startsWith('tr') ? 'tr' : 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = content[lang].meta.title
    try {
      localStorage.setItem('sumeratech-lang', lang)
    } catch {
      /* storage unavailable */
    }
  }, [lang])

  return <Ctx.Provider value={{ lang, t: content[lang], setLang }}>{children}</Ctx.Provider>
}

export function useI18n() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useI18n must be used inside I18nProvider')
  return v
}
