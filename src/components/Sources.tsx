import { useEffect } from 'react'
import { SOURCES_PREVIEW_COUNT, scrollToSource } from '../chapters.ts'
import { sourceAnchorId, sources } from '../figures.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { useSourcesDisclosure } from '../sourcesDisclosureContext.ts'
import { Section } from './Section.tsx'

export function Sources() {
  const { messages } = useLanguage()
  const { expanded, toggle } = useSourcesDisclosure()

  useEffect(() => {
    if (!expanded) return
    const match = /^#source-(\d+)$/.exec(window.location.hash)
    if (!match) return
    scrollToSource(Number(match[1]))
  }, [expanded])

  return (
    <Section
      id="bronnen"
      index="09"
      title={messages.sources.title}
      summary={messages.sources.summary}
      lede={messages.sources.lede}
      collapsible
    >
      <ol className={expanded ? 'sources is-expanded' : 'sources'}>
        {sources.map((source, index) => {
          const host = new URL(source.href).host.replace(/^www\./, '')
          const number = index + 1
          const collapsed = !expanded && number > SOURCES_PREVIEW_COUNT
          return (
            <li
              key={source.href}
              id={sourceAnchorId(number)}
              className={collapsed ? 'is-collapsed' : undefined}
              hidden={collapsed}
            >
              <a className="ext" href={source.href} target="_blank" rel="noopener noreferrer">
                {messages.sources.titles[source.href] ?? source.title}
                <span className="sr-only">{messages.opensNewTab}</span>
              </a>
              <span className="source-host">{host}</span>
            </li>
          )
        })}
      </ol>
      <p className="sources-toggle">
        <button className="btn btn-secondary" type="button" onClick={toggle}>
          {expanded
            ? messages.showFewerSources
            : messages.showAllSources(sources.length)}
        </button>
      </p>
    </Section>
  )
}
