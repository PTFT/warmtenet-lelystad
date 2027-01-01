import { ennatuurlijkAdvanceCitationHref } from '../figures.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { SourceCite } from './SourceCite.tsx'

const MIJN_WARMTE_HREF = 'https://www.mijnwarmte.nl/'
const MIJN_WARMTE_LABEL = 'Mijn Warmte'

function FooterBody({ text }: { text: string }) {
  const index = text.indexOf(MIJN_WARMTE_LABEL)
  if (index < 0) return text

  return (
    <>
      {text.slice(0, index)}
      <a href={MIJN_WARMTE_HREF} target="_blank" rel="noopener">
        {MIJN_WARMTE_LABEL}
      </a>
      {text.slice(index + MIJN_WARMTE_LABEL.length)}
    </>
  )
}

export function Footer() {
  const { messages } = useLanguage()
  const email = messages.footer.contactEmail

  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="updated">{messages.footer.updated}</p>
        <p>
          <FooterBody text={messages.footer.body} />{' '}
          <SourceCite href={ennatuurlijkAdvanceCitationHref} />
        </p>
        <p className="footer-contact">
          {messages.footer.contactBefore}{' '}
          <a href={`mailto:${email}`}>{email}</a>.
        </p>
      </div>
    </footer>
  )
}
