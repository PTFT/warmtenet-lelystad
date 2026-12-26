import { nextChapter } from '../chapters.ts'
import { useLanguage } from '../i18n/languageContext.ts'

export function NextChapter({ fromId }: { fromId: string }) {
  const { messages } = useLanguage()
  const next = nextChapter(fromId)
  if (!next) return null

  const label = messages.nav[next.navKey]

  return (
    <p className="next-chapter">
      <a className="btn btn-next" href={`#${next.id}`}>
        {messages.nextChapter(next.index, label)}
        <span aria-hidden="true"> →</span>
      </a>
    </p>
  )
}
