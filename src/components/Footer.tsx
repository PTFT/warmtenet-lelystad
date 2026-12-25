import { useLanguage } from '../i18n/languageContext.ts'

export function Footer() {
  const { messages } = useLanguage()

  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="updated">{messages.footer.updated}</p>
        <p>{messages.footer.body}</p>
      </div>
    </footer>
  )
}
