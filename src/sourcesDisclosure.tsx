import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { SOURCES_PREVIEW_COUNT } from './chapters.ts'
import {
  SourcesDisclosureContext,
  type SourcesDisclosureValue,
} from './sourcesDisclosureContext.ts'

function sourceNumberFromHash(hash: string): number | null {
  const match = /^#source-(\d+)$/.exec(hash)
  if (!match) return null
  return Number(match[1])
}

export function SourcesDisclosureProvider({ children }: { children: ReactNode }) {
  const [expanded, setExpanded] = useState(false)
  const expand = useCallback(() => setExpanded(true), [])
  const toggle = useCallback(() => setExpanded((value) => !value), [])

  useEffect(() => {
    const maybeExpand = () => {
      const number = sourceNumberFromHash(window.location.hash)
      if (number !== null && number > SOURCES_PREVIEW_COUNT) setExpanded(true)
    }
    maybeExpand()
    window.addEventListener('hashchange', maybeExpand)
    return () => window.removeEventListener('hashchange', maybeExpand)
  }, [])

  const value = useMemo<SourcesDisclosureValue>(
    () => ({ expanded, expand, toggle }),
    [expanded, expand, toggle],
  )

  return (
    <SourcesDisclosureContext.Provider value={value}>
      {children}
    </SourcesDisclosureContext.Provider>
  )
}
