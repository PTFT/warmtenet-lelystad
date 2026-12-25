export type Locale = 'nl' | 'en'

export const LANGUAGE_STORAGE_KEY = 'warmtenet-lelystad-lang'

export function isLocale(value: string | null | undefined): value is Locale {
  return value === 'nl' || value === 'en'
}

export function readStoredLanguage(): Locale {
  try {
    const stored = globalThis.localStorage?.getItem(LANGUAGE_STORAGE_KEY)
    return isLocale(stored) ? stored : 'nl'
  } catch {
    return 'nl'
  }
}

export function persistLanguage(locale: Locale): void {
  try {
    globalThis.localStorage?.setItem(LANGUAGE_STORAGE_KEY, locale)
  } catch {
    // Private mode or blocked storage should not break the page.
  }
}

export function applyDocumentLanguage(
  locale: Locale,
  title: string,
  description: string,
): void {
  document.documentElement.lang = locale
  document.title = title
  const meta = document.querySelector('meta[name="description"]')
  if (meta) meta.setAttribute('content', description)
}
