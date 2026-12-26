export const chapters = [
  { id: 'kerncijfers', index: '01', navKey: 'kerncijfers' },
  { id: 'rekentool', index: '02', navKey: 'rekentool' },
  { id: 'tarieven', index: '03', navKey: 'tarieven' },
  { id: 'opwekking', index: '04', navKey: 'opwekking' },
  { id: 'gas-per-warmtenet', index: '05', navKey: 'gas' },
  { id: 'biomassa', index: '06', navKey: 'biomassa' },
  { id: 'vragen', index: '07', navKey: 'vragen' },
  { id: 'bronnen', index: '08', navKey: 'bronnen' },
] as const

export type ChapterId = (typeof chapters)[number]['id']
export type ChapterNavKey = (typeof chapters)[number]['navKey']

export const CHAPTER_COUNT = chapters.length
export const SOURCES_PREVIEW_COUNT = 6

export function chapterById(id: string) {
  return chapters.find((chapter) => chapter.id === id)
}

export function nextChapter(id: string) {
  const index = chapters.findIndex((chapter) => chapter.id === id)
  if (index < 0 || index >= chapters.length - 1) return null
  return chapters[index + 1]
}

export function scrollToSource(number: number) {
  const target = document.getElementById(`source-${number}`)
  if (target && typeof target.scrollIntoView === 'function') {
    target.scrollIntoView({ block: 'start' })
  }
}
