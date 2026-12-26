import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { App } from '../src/App.tsx'
import {
  LANGUAGE_STORAGE_KEY,
  readStoredLanguage,
} from '../src/i18n/language.ts'
import { LanguageProvider } from '../src/i18n/LanguageProvider.tsx'
import { sources } from '../src/figures.ts'
import { en, nl } from '../src/i18n/messages.ts'

function renderApp() {
  return render(
    <LanguageProvider>
      <App />
    </LanguageProvider>,
  )
}

describe('language switcher', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.lang = 'nl'
    document.title = nl.title
  })

  afterEach(() => {
    cleanup()
    localStorage.clear()
  })

  it('falls back to Dutch when storage is empty or invalid', () => {
    expect(readStoredLanguage()).toBe('nl')
    localStorage.setItem(LANGUAGE_STORAGE_KEY, 'fr')
    expect(readStoredLanguage()).toBe('nl')
  })

  it('renders Dutch by default for a first-time visitor', () => {
    renderApp()

    expect(document.documentElement.lang).toBe('nl')
    expect(document.title).toBe(nl.title)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(nl.hero.title)
    expect(screen.getByText(nl.independenceMark)).toBeTruthy()
    expect(screen.getByRole('heading', { name: nl.calc.title })).toBeTruthy()
    expect(screen.getByText(nl.calc.rateLabel)).toBeTruthy()
    expect(screen.getByRole('slider', { name: nl.calc.rateAria })).toBeTruthy()
    expect(screen.getByText(nl.calc.rateHint(25, 35, 30, '€903,54', '€59,31'))).toBeTruthy()
    expect(screen.getByRole('heading', { name: nl.tariffs.title })).toBeTruthy()
    expect(screen.getByRole('heading', { name: nl.faq.title })).toBeTruthy()
    expect(screen.getByText(nl.gas.lede('€59,31'))).toBeTruthy()
    expect(screen.getByRole('button', { name: nl.langNl }).getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByRole('button', { name: nl.langSwitchToEn }).getAttribute('aria-pressed')).toBe(
      'false',
    )
    expect(
      screen.getByText(nl.tariffs.fine('€18,34', '€903,54', '€903,53', '€0,01')),
    ).toBeTruthy()
    expect(screen.getByText(nl.biomass.destatis('24,0', '3,0'))).toBeTruthy()
    expect(
      screen.getByRole('link', {
        name: /NOS – Gebruik warmtenet wordt fors duurder \(dec 2026\)/,
      }),
    ).toHaveProperty(
      'href',
      'https://nos.nl/artikel/2644048-warmtenet-fors-duurder-aantal-bedrijven-voert-maximaal-toegestane-prijs-in',
    )
    expect(
      screen.getByRole('link', {
        name: /Gemeente Lelystad – Op weg naar nieuwe energie/,
      }),
    ).toHaveProperty('href', 'https://www.gemeentelelystad.nl/nieuweenergie')
    expect(
      screen.getByRole('link', {
        name: /AD\.nl – Gemiddeld huishouden met stadsverwarming betaalt bijna 2400 euro \(dec 2026\)/,
      }),
    ).toHaveProperty(
      'href',
      'https://www.ad.nl/binnenland/gemiddeld-huishouden-met-stadsverwarming-betaalt-straks-bijna-2400-euro-per-jaar-na-forse-tariefstijging~a78276d1/',
    )
    for (const source of sources) {
      expect(nl.sources.titles[source.href]).toBeTruthy()
      expect(en.sources.titles[source.href]).toBeTruthy()
    }
  })

  it('switches to English from the top-right control and back to Dutch', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('button', { name: nl.langSwitchToEn }))

    expect(document.documentElement.lang).toBe('en')
    expect(document.title).toBe(en.title)
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('en')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(en.hero.title)
    expect(screen.getByText(en.independenceMark)).toBeTruthy()
    expect(screen.getByRole('heading', { name: en.calc.title })).toBeTruthy()
    expect(screen.getByText(en.calc.rateLabel)).toBeTruthy()
    expect(screen.getByRole('slider', { name: en.calc.rateAria })).toBeTruthy()
    expect(screen.getByText(en.calc.rateHint(25, 35, 30, '€903.54', '€59.31'))).toBeTruthy()
    expect(screen.getByRole('heading', { name: en.tariffs.title })).toBeTruthy()
    expect(screen.getByRole('heading', { name: en.generation.title })).toBeTruthy()
    expect(screen.getByRole('heading', { name: en.gas.title })).toBeTruthy()
    expect(screen.getByText(en.gas.lede('€59.31'))).toBeTruthy()
    expect(screen.getByRole('heading', { name: en.biomass.title })).toBeTruthy()
    expect(screen.getByRole('heading', { name: en.faq.title })).toBeTruthy()
    expect(screen.getByRole('heading', { name: en.sources.title })).toBeTruthy()
    expect(
      screen.getByRole('link', {
        name: /Municipality of Lelystad – Towards new energy/,
      }),
    ).toHaveProperty('href', 'https://www.gemeentelelystad.nl/nieuweenergie')
    expect(
      screen.getByRole('link', {
        name: /AD\.nl – Average district-heating household will pay nearly 2400 euros \(Dec 2026\)/,
      }),
    ).toHaveProperty(
      'href',
      'https://www.ad.nl/binnenland/gemiddeld-huishouden-met-stadsverwarming-betaalt-straks-bijna-2400-euro-per-jaar-na-forse-tariefstijging~a78276d1/',
    )
    expect(screen.getByText(en.footer.body)).toBeTruthy()
    expect(screen.getAllByText('€59.31').length).toBeGreaterThan(0)
    expect(
      screen.getByText(en.tariffs.fine('€18.34', '€903.54', '€903.53', '€0.01')),
    ).toBeTruthy()
    expect(screen.getByText(en.biomass.destatis('24.0', '3.0'))).toBeTruthy()
    expect(screen.getByRole('button', { name: en.langEn }).getAttribute('aria-pressed')).toBe('true')

    await user.click(screen.getByRole('button', { name: en.langSwitchToNl }))

    expect(document.documentElement.lang).toBe('nl')
    expect(document.title).toBe(nl.title)
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('nl')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(nl.hero.title)
    expect(screen.getByText(nl.independenceMark)).toBeTruthy()
    expect(screen.getAllByText('€59,31').length).toBeGreaterThan(0)
    expect(screen.getByRole('button', { name: nl.langNl }).getAttribute('aria-pressed')).toBe('true')
  })
})
