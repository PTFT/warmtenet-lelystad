import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { App } from '../src/App.tsx'
import { chapterPhotoIds } from '../src/chapterPhotos.ts'
import { LanguageProvider } from '../src/i18n/LanguageProvider.tsx'
import { en, nl } from '../src/i18n/messages.ts'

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

describe('chapter photos', () => {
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

  it('shows a credited banner above each fact chapter without labelling Primco', () => {
    renderApp()

    for (const id of chapterPhotoIds) {
      const section = document.getElementById(id)
      const image = section?.querySelector('img')
      expect(image?.getAttribute('alt')).toBe(nl.photos.items[id].alt)
      expect(image?.getAttribute('loading')).toBe('lazy')
      expect(image?.getAttribute('decoding')).toBe('async')
      expect(image?.getAttribute('width')).toBe('1200')
      expect(image?.getAttribute('height')).toBe('525')
      expect(section?.querySelector('.chapter-photo figcaption')?.textContent).toContain(
        nl.photos.items[id].caption,
      )
    }

    expect(screen.getByRole('heading', { name: nl.photos.creditsTitle })).toBeTruthy()
    expect(nl.photos.items.opwekking.alt).toContain('niet de Primco-centrale')
    expect(en.photos.items.opwekking.alt).toContain('not the Primco plant')
    expect(document.querySelector('#rekentool img')).toBeNull()
    expect(document.querySelector('#waarom .chapter-photo')).toBeNull()
  })

  it('keeps the chapter banner visible when the details are collapsed on a phone', () => {
    setNarrowScreen(true)
    renderApp()

    const tariffs = document.getElementById('tarieven')
    expect(document.getElementById('tarieven-details')?.hidden).toBe(true)
    expect(tariffs?.querySelector('.chapter-photo img')).toBeTruthy()
    expect(tariffs?.querySelector('h2')?.textContent).toBe(nl.tariffs.title)
  })
})
