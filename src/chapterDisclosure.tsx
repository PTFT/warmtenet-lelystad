import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { collapsibleChapterIds } from './chapters.ts'
import {
  ChapterDisclosureContext,
  type ChapterDisclosureValue,
} from './chapterDisclosureContext.ts'

function chapterIdForHash(hash: string): string | null {
  const id = hash.replace(/^#/, '')
  if (!id) return null
  if (id.startsWith('source-')) return 'bronnen'
  return collapsibleChapterIds.includes(id as (typeof collapsibleChapterIds)[number])
    ? id
    : null
}

export function ChapterDisclosureProvider({ children }: { children: ReactNode }) {
  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(() => new Set())

  const openChapter = useCallback((id: string) => {
    setOpenIds((current) => {
      if (current.has(id)) return current
      const next = new Set(current)
      next.add(id)
      return next
    })
  }, [])

  const closeChapter = useCallback((id: string) => {
    setOpenIds((current) => {
      if (!current.has(id)) return current
      const next = new Set(current)
      next.delete(id)
      return next
    })
  }, [])

  const toggleChapter = useCallback((id: string) => {
    setOpenIds((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const isOpen = useCallback((id: string) => openIds.has(id), [openIds])

  useEffect(() => {
    const maybeOpen = () => {
      const chapterId = chapterIdForHash(window.location.hash)
      if (chapterId) openChapter(chapterId)
    }
    maybeOpen()
    window.addEventListener('hashchange', maybeOpen)
    return () => window.removeEventListener('hashchange', maybeOpen)
  }, [openChapter])

  const value = useMemo<ChapterDisclosureValue>(
    () => ({ isOpen, openChapter, closeChapter, toggleChapter }),
    [isOpen, openChapter, closeChapter, toggleChapter],
  )

  return (
    <ChapterDisclosureContext.Provider value={value}>
      {children}
    </ChapterDisclosureContext.Provider>
  )
}
