import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { chapters } from './chapters.ts'
import {
  ChapterDisclosureContext,
  type ChapterDisclosureValue,
} from './chapterDisclosureContext.ts'

export function ChapterDisclosureProvider({ children }: { children: ReactNode }) {
  const [expanded, setExpanded] = useState(false)
  const expandAll = useCallback(() => setExpanded(true), [])

  useEffect(() => {
    const maybeExpand = () => {
      const hash = window.location.hash.replace(/^#/, '')
      if (!hash) return
      if (hash.startsWith('source-') || chapters.some((chapter) => chapter.id === hash)) {
        setExpanded(true)
      }
    }
    maybeExpand()
    window.addEventListener('hashchange', maybeExpand)
    return () => window.removeEventListener('hashchange', maybeExpand)
  }, [])

  const value = useMemo<ChapterDisclosureValue>(
    () => ({ expanded, expandAll }),
    [expanded, expandAll],
  )

  return (
    <ChapterDisclosureContext.Provider value={value}>
      {children}
    </ChapterDisclosureContext.Provider>
  )
}
