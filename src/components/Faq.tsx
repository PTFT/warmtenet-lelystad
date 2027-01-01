import { useState } from 'react'
import {
  acmCostBasedCitationHref,
  acmMaximumCitationHref,
  acmRendementCitationHref,
  money,
  radioLelystadPvvCitationHref,
  radioLelystadWarandeCitationHref,
} from '../figures.ts'
import { euroFromCents } from '../format.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { Section } from './Section.tsx'
import { SourceCite } from './SourceCite.tsx'

function faqCitationHref(paragraph: string): string | null {
  if (paragraph.includes('rendementstoets') || paragraph.includes('return test')) {
    return acmRendementCitationHref
  }
  if (paragraph.includes('bovengrens') || paragraph.includes('ceiling')) {
    return acmMaximumCitationHref
  }
  if (
    paragraph.includes('kostengebaseerde tarieven') ||
    paragraph.includes('cost-based tariffs')
  ) {
    return acmCostBasedCitationHref
  }
  if (
    paragraph.includes('4 december 2026') ||
    paragraph.includes('4 December 2026')
  ) {
    return radioLelystadPvvCitationHref
  }
  if (paragraph.includes('Centrada')) {
    return radioLelystadWarandeCitationHref
  }
  return null
}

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
      title={messages.faq.title}
      summary={messages.faq.summary}
      lede={messages.faq.lede}
      collapsible
      art="vragen"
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
                {item.paragraphs.map((paragraph) => {
                  const citationHref = faqCitationHref(paragraph)
                  return (
                    <p key={paragraph}>
                      {paragraph === 'plicht-vastrecht'
                        ? messages.faq.standingCharge(fixed2027)
                        : paragraph}
                      {citationHref ? (
                        <>
                          {'\u00A0'}
                          <SourceCite href={citationHref} />
                        </>
                      ) : null}
                    </p>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
