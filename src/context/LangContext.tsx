import { createContext, useContext, type ReactNode } from 'react'
import type { Lang, I18nData } from '../types'
import { t } from '../i18n'

interface LangContextValue {
  lang: Lang
  i18n: I18nData
  /** Link to the same page in the other language */
  altHref: string
}

const LangContext = createContext<LangContextValue | null>(null)

// English lives at "/", Romanian at "/ro/". Each version is prerendered at build time.
export function LangProvider({ lang, altHref, children }: { lang: Lang; altHref?: string; children: ReactNode }) {
  return (
    <LangContext.Provider value={{ lang, i18n: t(lang), altHref: altHref ?? (lang === 'ro' ? '/' : '/ro/') }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}

/** Remembers the visitor's choice so the country redirect (vercel.json) stops applying. */
export function rememberLang(lang: Lang) {
  try {
    document.cookie = `lang=${lang}; path=/; max-age=31536000; SameSite=Lax`
  } catch { /* cookies blocked: the link still works */ }
}
