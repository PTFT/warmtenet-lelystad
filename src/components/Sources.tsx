import { sources } from '../figures.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { Section } from './Section.tsx'

export function Sources() {
  const { messages } = useLanguage()

  return (
    <Section
      id="bronnen"
      index="08"
      title={messages.sources.title}
      lede={messages.sources.lede}
    >
      <ol className="sources">
        {sources.map((source) => {
          const host = new URL(source.href).host.replace(/^www\./, '')
          return (
            <li key={source.href}>
              <a className="ext" href={source.href} target="_blank" rel="noopener noreferrer">
                {messages.sources.titles[source.href] ?? source.title}
                <span className="sr-only">{messages.opensNewTab}</span>
              </a>
              <span className="source-host">{host}</span>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
