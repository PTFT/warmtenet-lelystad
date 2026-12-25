import { useLanguage } from '../i18n/languageContext.ts'

export function LanguageSwitch() {
  const { locale, messages, setLocale } = useLanguage()

  return (
    <div className="lang-switch" role="group" aria-label={messages.langGroup}>
      <button
        type="button"
        aria-pressed={locale === 'nl'}
        aria-label={locale === 'nl' ? messages.langNl : messages.langSwitchToNl}
        onClick={() => setLocale('nl')}
      >
        NL
      </button>
      <span className="lang-switch-sep" aria-hidden="true">
        /
      </span>
      <button
        type="button"
        aria-pressed={locale === 'en'}
        aria-label={locale === 'en' ? messages.langEn : messages.langSwitchToEn}
        onClick={() => setLocale('en')}
      >
        EN
      </button>
    </div>
  )
}
