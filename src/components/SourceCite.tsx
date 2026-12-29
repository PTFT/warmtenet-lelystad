import { SOURCES_PREVIEW_COUNT, scrollToSource } from '../chapters.ts'
import { sourceAnchorId, sourceNumber } from '../figures.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { useChapterDisclosure } from '../chapterDisclosureContext.ts'
import { useSourcesDisclosure } from '../sourcesDisclosureContext.ts'

export function SourceCite({ href }: { href: string }) {
  const { messages } = useLanguage()
  const { expand } = useSourcesDisclosure()
  const { openChapter } = useChapterDisclosure()
  const number = sourceNumber(href)
  const title = messages.sources.titles[href]
  const label = messages.sources.cite(number, title)
  const anchor = sourceAnchorId(number)

  return (
    <a
      className="cite"
      href={`#${anchor}`}
      title={label}
      aria-label={label}
      onClick={(event) => {
        openChapter('bronnen')
        if (number > SOURCES_PREVIEW_COUNT) {
          event.preventDefault()
          expand()
          window.history.replaceState(null, '', `#${anchor}`)
          window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => scrollToSource(number))
          })
        }
      }}
    >
      [{number}]
    </a>
  )
}

export function SourceCites({ hrefs }: { hrefs: readonly string[] }) {
  return (
    <span className="cites">
      {hrefs.map((href) => (
        <SourceCite key={href} href={href} />
      ))}
    </span>
  )
}
