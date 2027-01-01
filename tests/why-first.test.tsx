import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { App } from '../src/App.tsx'
import { chapters } from '../src/chapters.ts'
import {
  acmMaximumCitationHref,
  radioLelystadPvvCitationHref,
  radioLelystadWarandeCitationHref,
  sourceAnchorId,
  sourceNumber,
  sources,
} from '../src/figures.ts'
import { LanguageProvider } from '../src/i18n/LanguageProvider.tsx'
import { en, nl } from '../src/i18n/messages.ts'

function renderApp() {
  return render(
    <LanguageProvider>
      <App />
    </LanguageProvider>,
  )
}

describe('why-first page structure', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.lang = 'nl'
    document.title = nl.title
  })

  afterEach(() => {
    cleanup()
    localStorage.clear()
  })

  it('opens with the why hero, calculator, bridge and closing card', () => {
    renderApp()

    const main = document.getElementById('inhoud')
    const ids = Array.from(main?.querySelectorAll(':scope > section') ?? []).map(
      (section) => section.id,
    )
    expect(ids).toEqual(chapters.map((chapter) => chapter.id))
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(nl.hero.title)
    expect(screen.getByRole('link', { name: nl.hero.ctaPrimary })).toHaveProperty(
      'hash',
      '#rekentool',
    )
    expect(screen.getByText(nl.hero.chipGj('+45%'))).toBeTruthy()
    expect(screen.getByText(nl.hero.chipBiomass(96))).toBeTruthy()
    expect(screen.getByText(nl.hero.chipSameRate)).toBeTruthy()
    const mediaCard = document.querySelector('.hero-media-card')
    expect(mediaCard?.textContent).toContain(nl.hero.chipGj('+45%'))
    expect(mediaCard?.textContent).toContain(nl.hero.video.invite)
    expect(mediaCard?.querySelector('.plant-video h3')).toBeNull()
    expect(mediaCard?.textContent).toContain(nl.hero.video.watchOnYoutube)
    expect(screen.getByRole('heading', { name: nl.bridge.title(96) })).toBeTruthy()
    expect(screen.getByText(nl.bridge.answers[0].text)).toBeTruthy()
    expect(screen.getByText(nl.faq.items[0].paragraphs[0])).toBeTruthy()
    const acm = sourceNumber(acmMaximumCitationHref)
    expect(
      screen.getAllByRole('link', {
        name: nl.sources.cite(acm, nl.sources.titles[acmMaximumCitationHref]),
      }).length,
    ).toBeGreaterThan(0)
    expect(screen.getByRole('heading', { name: nl.closing.title })).toBeTruthy()
    expect(screen.getByRole('button', { name: nl.closing.share })).toBeTruthy()
    expect(document.title).toBe('Warmtenet Lelystad: waar betaal je in 2027 voor?')
  })

  it('keeps the English why-first headings after switching language', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('button', { name: nl.langSwitchToEn }))

    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(en.hero.title)
    expect(screen.getByRole('link', { name: en.hero.ctaPrimary })).toHaveProperty(
      'hash',
      '#rekentool',
    )
    expect(screen.getByRole('heading', { name: en.bridge.title(96) })).toBeTruthy()
    expect(screen.getByText(en.bridge.answers[0].text)).toBeTruthy()
    expect(screen.getByText(en.faq.items[0].paragraphs[0])).toBeTruthy()
    expect(screen.getByRole('heading', { name: en.closing.title })).toBeTruthy()
    expect(screen.getByText(en.tariffs.summary)).toBeTruthy()
  })

  it('cites the two Radio Lelystad articles in the FAQ and source list', async () => {
    const user = userEvent.setup()
    renderApp()

    expect(sources).toHaveLength(27)
    await user.click(
      screen.getByRole('button', {
        name: nl.faq.items.find((item) => item.id === 'locatie')!.question,
      }),
    )
    const councilQuestion = nl.faq.items
      .find((item) => item.id === 'locatie')!
      .paragraphs.find((paragraph) => paragraph.includes('4 december 2026'))
    expect(councilQuestion).toBe(
      'Radio Lelystad meldde op 4 december 2026 dat een gemeenteraadsfractie schriftelijke vragen stelde over betaalbaarheid, invloed van de gemeente op de prijzen en harde kostenafspraken.',
    )
    expect(councilQuestion).not.toMatch(/PVV/)
    expect(
      en.faq.items
        .find((item) => item.id === 'locatie')!
        .paragraphs.find((paragraph) => paragraph.includes('4 December 2026')),
    ).toBe(
      'On 4 December 2026 Radio Lelystad reported that a municipal council party asked written questions about affordability, municipal influence on prices and firm cost agreements.',
    )
    expect(screen.getByText(councilQuestion!)).toBeTruthy()
    const pvv = sourceNumber(radioLelystadPvvCitationHref)
    expect(pvv).toBe(21)
    expect(
      screen.getByRole('link', {
        name: nl.sources.cite(pvv, nl.sources.titles[radioLelystadPvvCitationHref]),
      }),
    ).toHaveProperty('hash', `#${sourceAnchorId(pvv)}`)

    await user.click(
      screen.getByRole('button', {
        name: nl.faq.items.find((item) => item.id === 'plicht')!.question,
      }),
    )
    const warande = sourceNumber(radioLelystadWarandeCitationHref)
    expect(warande).toBe(22)
    const warandeCites = screen.getAllByRole('link', {
      name: nl.sources.cite(warande, nl.sources.titles[radioLelystadWarandeCitationHref]),
    })
    expect(warandeCites).toHaveLength(2)
    for (const cite of warandeCites) {
      expect(cite).toHaveProperty('hash', `#${sourceAnchorId(warande)}`)
    }
  })
})
