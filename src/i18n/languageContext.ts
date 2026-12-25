import { createContext, useContext } from 'react'
import type { Locale } from './language.ts'
import type { Messages } from './messages.ts'

export type LanguageContextValue = {
  locale: Locale
  messages: Messages
  setLocale: (locale: Locale) => void
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)

export function useLanguage(): LanguageContextValue {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('LanguageProvider ontbreekt')
  return value
}
