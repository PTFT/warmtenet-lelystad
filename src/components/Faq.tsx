import { useState } from 'react'
import { money } from '../figures.ts'
import { euroFromCents } from '../format.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { Section } from './Section.tsx'

export function Faq() {
  const { locale, messages } = useLanguage()
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set(['maximum']))
  const fixed2027 = euroFromCents(money.fixed2027, locale)

  function toggle(id: string) {
    setOpen((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <Section
      id="vragen"
      index="07"
      title={messages.faq.title}
      lede={messages.faq.lede}
    >
      <div className="faq">
        {messages.faq.items.map((item) => {
          const expanded = open.has(item.id)
          return (
            <div className="faq-item" key={item.id}>
              <h3>
                <button
                  type="button"
                  id={`${item.id}-button`}
                  aria-expanded={expanded}
                  aria-controls={`${item.id}-panel`}
                  onClick={() => toggle(item.id)}
                >
                  <span>{item.question}</span>
                  <span className="faq-mark" aria-hidden="true">
                    {expanded ? '–' : '+'}
                  </span>
                </button>
              </h3>
              <div
                id={`${item.id}-panel`}
                role="region"
                aria-labelledby={`${item.id}-button`}
                className={expanded ? 'faq-panel' : 'faq-panel is-shut'}
              >
                {item.paragraphs.map((paragraph) => (
                  <p key={paragraph}>
                    {paragraph === 'plicht-vastrecht'
                      ? messages.faq.standingCharge(fixed2027)
                      : paragraph}
                  </p>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
