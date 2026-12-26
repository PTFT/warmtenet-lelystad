import { useLanguage } from '../i18n/languageContext.ts'

export function Footer() {
  const { messages } = useLanguage()
  const email = messages.footer.contactEmail

  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="updated">{messages.footer.updated}</p>
        <p>{messages.footer.body}</p>
        <p className="footer-contact">
          {messages.footer.contactBefore}{' '}
          <a href={`mailto:${email}`}>{email}</a>.
        </p>
      </div>
    </footer>
  )
}
