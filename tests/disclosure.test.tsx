import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { App } from '../src/App.tsx'
import {
  radioLelystadPvvCitationHref,
  radioLelystadWarandeCitationHref,
  sourceAnchorId,
  sourceNumber,
} from '../src/figures.ts'
import { LanguageProvider } from '../src/i18n/LanguageProvider.tsx'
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

function detailsHidden(id: string) {
  return document.getElementById(`${id}-details`)?.hidden ?? false
}

function goToHash(hash: string) {
  window.location.hash = hash
  window.dispatchEvent(new HashChangeEvent('hashchange'))
}

describe('mobile chapter disclosure', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.lang = 'nl'
    document.title = nl.title
    window.location.hash = ''
    setNarrowScreen(true)
  })

  afterEach(() => {
    cleanup()
    localStorage.clear()
    window.location.hash = ''
    setNarrowScreen(false)
  })

  it('keeps fact chapters collapsed after navigating to the calculator', async () => {
    const user = userEvent.setup()
    renderApp()

    expect(detailsHidden('tarieven')).toBe(true)
    expect(detailsHidden('bronnen')).toBe(true)

    await user.click(screen.getByRole('link', { name: nl.hero.ctaPrimary }))
    goToHash('#rekentool')

    expect(detailsHidden('tarieven')).toBe(true)
    expect(detailsHidden('opwekking')).toBe(true)
    expect(detailsHidden('gas-per-warmtenet')).toBe(true)
    expect(detailsHidden('biomassa')).toBe(true)
    expect(detailsHidden('vragen')).toBe(true)
    expect(detailsHidden('bronnen')).toBe(true)
  })

  it('opens only the linked chapter and lets the toggle close it again', async () => {
    const user = userEvent.setup()
    renderApp()

    goToHash('#tarieven')

    await waitFor(() => expect(detailsHidden('tarieven')).toBe(false))
    expect(detailsHidden('opwekking')).toBe(true)
    expect(detailsHidden('bronnen')).toBe(true)

    const tariffs = document.getElementById('tarieven')
    await user.click(
      tariffs!.querySelector('button[aria-controls="tarieven-details"]') as HTMLButtonElement,
    )

    expect(detailsHidden('tarieven')).toBe(true)
  })

  it('opens only the sources chapter for citations 21 and 22', async () => {
    const user = userEvent.setup()
    renderApp()

    goToHash('#vragen')
    await waitFor(() => expect(detailsHidden('vragen')).toBe(false))
    await user.click(
      screen.getByRole('button', {
        name: nl.faq.items.find((item) => item.id === 'locatie')!.question,
      }),
    )

    const pvv = sourceNumber(radioLelystadPvvCitationHref)
    await user.click(
      screen.getByRole('link', {
        name: nl.sources.cite(pvv, nl.sources.titles[radioLelystadPvvCitationHref]),
      }),
    )

    await waitFor(() => expect(detailsHidden('bronnen')).toBe(false))
    expect(document.getElementById(sourceAnchorId(pvv))?.hidden).toBe(false)
    expect(detailsHidden('tarieven')).toBe(true)
    expect(detailsHidden('biomassa')).toBe(true)

    const sources = document.getElementById('bronnen')
    await user.click(
      sources!.querySelector('button[aria-controls="bronnen-details"]') as HTMLButtonElement,
    )
    expect(detailsHidden('bronnen')).toBe(true)

    goToHash('#vragen')
    await waitFor(() => expect(detailsHidden('vragen')).toBe(false))
    await user.click(
      screen.getByRole('button', {
        name: nl.faq.items.find((item) => item.id === 'plicht')!.question,
      }),
    )
    const warande = sourceNumber(radioLelystadWarandeCitationHref)
    await user.click(
      screen.getByRole('link', {
        name: nl.sources.cite(warande, nl.sources.titles[radioLelystadWarandeCitationHref]),
      }),
    )

    await waitFor(() => expect(detailsHidden('bronnen')).toBe(false))
    expect(document.getElementById(sourceAnchorId(warande))?.hidden).toBe(false)
    expect(detailsHidden('tarieven')).toBe(true)
  })

  it('opens the gas-boiler list without opening the chapter details', async () => {
    const user = userEvent.setup()
    renderApp()

    const list = document.querySelector('#gas-per-warmtenet details.gas-boiler-more') as HTMLDetailsElement
    expect(list.open).toBe(false)
    expect(detailsHidden('gas-per-warmtenet')).toBe(true)

    await user.click(screen.getByText(nl.gas.boilerOthers))

    expect(list.open).toBe(true)
    expect(detailsHidden('gas-per-warmtenet')).toBe(true)
    expect(list.querySelectorAll('li')).toHaveLength(13)
    expect(list.textContent).toContain('Leeuwarden Zuidlanden')
    expect(list.textContent).toContain('Deventer Bastion')
    expect(list.textContent).not.toContain('Zeewolde Polderwijk')
  })
})

describe('desktop chapter disclosure', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.lang = 'nl'
    setNarrowScreen(false)
  })

  afterEach(() => {
    cleanup()
    localStorage.clear()
  })

  it('keeps fact chapter details visible without a mobile toggle', () => {
    renderApp()

    expect(detailsHidden('tarieven')).toBe(false)
    expect(detailsHidden('bronnen')).toBe(false)
    expect(document.querySelector('#tarieven .chapter-details-toggle')).toBeNull()
  })
})
