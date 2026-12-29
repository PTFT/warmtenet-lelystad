import { useState } from 'react'
import { useLanguage } from '../i18n/languageContext.ts'

export function Closing() {
  const { messages } = useLanguage()
  const [copied, setCopied] = useState(false)
  const email = messages.footer.contactEmail

  async function share() {
    const url = window.location.href.split('#')[0]
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: messages.title,
          text: messages.closing.shareText,
          url,
        })
        return
      } catch {
        // Fall through to copy when the share sheet is cancelled or unavailable.
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="section closing" id="doen" aria-labelledby="doen-title">
      <div className="wrap">
        <div className="closing-card">
          <p className="section-index">10</p>
          <h2 id="doen-title">{messages.closing.title}</h2>
          <p>{messages.closing.body}</p>
          <div className="closing-actions">
            <button className="btn btn-primary" type="button" onClick={() => void share()}>
              {copied ? messages.closing.copied : messages.closing.share}
            </button>
            <a className="btn btn-secondary" href={`mailto:${email}`}>
              {email}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
