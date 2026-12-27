import { createContext, useContext } from 'react'

export type SourcesDisclosureValue = {
  expanded: boolean
  expand: () => void
  toggle: () => void
}

export const SourcesDisclosureContext = createContext<SourcesDisclosureValue | null>(
  null,
)

export function useSourcesDisclosure() {
  const value = useContext(SourcesDisclosureContext)
  if (!value) throw new Error('SourcesDisclosureProvider ontbreekt')
  return value
}
