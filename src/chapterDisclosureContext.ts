import { createContext, useContext } from 'react'

export type ChapterDisclosureValue = {
  isOpen: (id: string) => boolean
  openChapter: (id: string) => void
  closeChapter: (id: string) => void
  toggleChapter: (id: string) => void
}

export const ChapterDisclosureContext = createContext<ChapterDisclosureValue | null>(
  null,
)

export function useChapterDisclosure() {
  const value = useContext(ChapterDisclosureContext)
  if (!value) throw new Error('ChapterDisclosureProvider ontbreekt')
  return value
}
