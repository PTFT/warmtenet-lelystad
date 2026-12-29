export const chapters = [
  { id: 'waarom', index: '01', navKey: 'waarom' },
  { id: 'rekentool', index: '02', navKey: 'rekentool' },
  { id: 'prijsvraag', index: '03', navKey: 'prijsvraag' },
  { id: 'tarieven', index: '04', navKey: 'tarieven' },
  { id: 'opwekking', index: '05', navKey: 'opwekking' },
  { id: 'gas-per-warmtenet', index: '06', navKey: 'gas' },
  { id: 'biomassa', index: '07', navKey: 'biomassa' },
  { id: 'vragen', index: '08', navKey: 'vragen' },
  { id: 'bronnen', index: '09', navKey: 'bronnen' },
  { id: 'doen', index: '10', navKey: 'doen' },
] as const

export type ChapterId = (typeof chapters)[number]['id']
export type ChapterNavKey = (typeof chapters)[number]['navKey']

export const CHAPTER_COUNT = chapters.length
export const SOURCES_PREVIEW_COUNT = 6
export const EXAMPLE_GJ = 30
export const collapsibleChapterIds = [
  'tarieven',
  'opwekking',
  'gas-per-warmtenet',
  'biomassa',
  'vragen',
  'bronnen',
] as const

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
