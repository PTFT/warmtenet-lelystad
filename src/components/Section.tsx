import { useEffect, useState, type ReactNode } from 'react'
import { useChapterDisclosure } from '../chapterDisclosureContext.ts'
import type { ChapterPhotoId } from '../chapterPhotos.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { ChapterPhoto } from './ChapterPhoto.tsx'
import { NextChapter } from './NextChapter.tsx'

function useNarrowScreen() {
  const [narrow, setNarrow] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 799px)')
    const update = () => setNarrow(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return narrow
}

export function Section({
  id,
  index,
  title,
  lede,
  summary,
  collapsible = false,
  photo,
  children,
}: {
  id: string
  index: string
  title: string
  lede?: ReactNode
  summary?: string
  collapsible?: boolean
  photo?: ChapterPhotoId
  children: ReactNode
}) {
  const { messages } = useLanguage()
  const { isOpen, toggleChapter } = useChapterDisclosure()
  const narrow = useNarrowScreen()
  const detailsOpen = !collapsible || !narrow || isOpen(id)

  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        {photo ? <ChapterPhoto id={photo} /> : null}
        <div className="section-head">
          <p className="section-index">{index}</p>
          <div>
            <h2 id={`${id}-title`}>{title}</h2>
            {summary ? <p className="chapter-summary">{summary}</p> : null}
            {lede ? <p className="lede">{lede}</p> : null}
          </div>
        </div>
        {collapsible && narrow ? (
          <p className="chapter-details-toggle">
            <button
              className="btn btn-secondary"
              type="button"
              aria-expanded={detailsOpen}
              aria-controls={`${id}-details`}
              onClick={() => toggleChapter(id)}
            >
              {detailsOpen ? messages.hideDetails : messages.showDetails}
            </button>
          </p>
        ) : null}
        <div
          id={`${id}-details`}
          className={detailsOpen ? 'chapter-details' : 'chapter-details is-shut'}
          hidden={!detailsOpen}
        >
          {children}
        </div>
        <NextChapter fromId={id} />
      </div>
    </section>
  )
}
