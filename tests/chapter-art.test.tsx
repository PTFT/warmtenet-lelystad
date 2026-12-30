import { cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { App } from '../src/App.tsx'
import { LanguageProvider } from '../src/i18n/LanguageProvider.tsx'

const chapterArtIds = [
  'prijsvraag',
  'tarieven',
  'opwekking',
  'gas-per-warmtenet',
  'biomassa',
  'vragen',
] as const
import { nl } from '../src/i18n/messages.ts'

function renderApp() {
  return render(
    <LanguageProvider>
      <App />
    </LanguageProvider>,
  )
}

function setNarrowScreen(narrow: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: (query: string) => ({
      matches: narrow && query.includes('max-width: 799px'),
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
      onchange: null,
    }),
  })
}

describe('chapter illustrations', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.lang = 'nl'
    setNarrowScreen(false)
  })

  afterEach(() => {
    cleanup()
    localStorage.clear()
    setNarrowScreen(false)
  })

  it('shows a flat illustration above each fact chapter and drops photo credits', () => {
    renderApp()

    for (const id of chapterArtIds) {
      const section = document.getElementById(id)
      const art = section?.querySelector('.chapter-art svg')
      expect(art).toBeTruthy()
      expect(section?.querySelector('img')).toBeNull()
      expect(section?.querySelector('figcaption')).toBeNull()
    }

    expect(document.querySelector('.image-credits')).toBeNull()
    expect(document.querySelector('#rekentool .chapter-art')).toBeNull()
    expect(document.querySelector('#waarom .chapter-art')).toBeNull()
  })

  it('keeps the chapter illustration visible when the details are collapsed on a phone', () => {
    setNarrowScreen(true)
    renderApp()

    const tariffs = document.getElementById('tarieven')
    expect(document.getElementById('tarieven-details')?.hidden).toBe(true)
    expect(tariffs?.querySelector('.chapter-art svg')).toBeTruthy()
    expect(tariffs?.querySelector('h2')?.textContent).toBe(nl.tariffs.title)
  })
})
