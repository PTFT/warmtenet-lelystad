import { createContext, useContext } from 'react'

export type ChapterDisclosureValue = {
  expanded: boolean
  expandAll: () => void
}

export const ChapterDisclosureContext = createContext<ChapterDisclosureValue | null>(
  null,
)

export function useChapterDisclosure() {
  const value = useContext(ChapterDisclosureContext)
  if (!value) throw new Error('ChapterDisclosureProvider ontbreekt')
  return value
}
