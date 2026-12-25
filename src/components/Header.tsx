import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n/languageContext.ts'
import { LanguageSwitch } from './LanguageSwitch.tsx'

const linkIds = [
  'kerncijfers',
  'rekentool',
  'tarieven',
  'opwekking',
  'gas-per-warmtenet',
  'biomassa',
  'vragen',
  'bronnen',
] as const

export function Header() {
  const { messages } = useLanguage()
  const [current, setCurrent] = useState<string>(linkIds[0])
  const labels = {
    kerncijfers: messages.nav.kerncijfers,
    rekentool: messages.nav.rekentool,
    tarieven: messages.nav.tarieven,
    opwekking: messages.nav.opwekking,
    'gas-per-warmtenet': messages.nav.gas,
    biomassa: messages.nav.biomassa,
    vragen: messages.nav.vragen,
    bronnen: messages.nav.bronnen,
  } as const

  useEffect(() => {
    const sections = linkIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setCurrent(visible.target.id)
      },
      { rootMargin: '-15% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] },
    )

    for (const section of sections) observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div className="masthead">
        <div className="wrap masthead-inner">
          <span>{messages.mastheadKicker}</span>
          <span aria-hidden="true">·</span>
          <span>{messages.mastheadPlace}</span>
        </div>
        <p className="independence">
          <span className="wrap independence-inner">
            <strong className="independence-mark">{messages.independenceMark}</strong>
            {' '}
            {messages.independenceRest}
          </span>
        </p>
      </div>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#kerncijfers">
            <span className="brand-place">Lelystad</span>
            <span className="brand-name">Warande</span>
          </a>
          <nav className="nav" aria-label={messages.navLabel}>
            {linkIds.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={current === id ? 'location' : undefined}
                onClick={() => setCurrent(id)}
              >
                {labels[id]}
              </a>
            ))}
          </nav>
          <LanguageSwitch />
        </div>
      </header>
    </>
  )
}
