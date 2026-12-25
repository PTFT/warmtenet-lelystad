import { useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  applyDocumentLanguage,
  persistLanguage,
  readStoredLanguage,
  type Locale,
} from './language.ts'
import { LanguageContext, type LanguageContextValue } from './languageContext.ts'
import { messagesFor } from './messages.ts'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => readStoredLanguage())
  const messages = messagesFor(locale)

  useEffect(() => {
    applyDocumentLanguage(locale, messages.title, messages.description)
    persistLanguage(locale)
  }, [locale, messages.description, messages.title])

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      messages,
      setLocale: (next) => setLocaleState(next),
    }),
    [locale, messages],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
