import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { App } from '../src/App.tsx'
import { chapters } from '../src/chapters.ts'
import { hostPlantVideoHref, sourceAnchorId, sourceNumber, sources } from '../src/figures.ts'
import { LanguageProvider } from '../src/i18n/LanguageProvider.tsx'
import { en, nl } from '../src/i18n/messages.ts'

function renderApp() {
  return render(
    <LanguageProvider>
      <App />
    </LanguageProvider>,
  )
}

describe('sequential reading and progressive disclosure', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.lang = 'nl'
    document.title = nl.title
    window.location.hash = ''
  })

  afterEach(() => {
    cleanup()
    localStorage.clear()
    window.location.hash = ''
  })

  it('keeps chapter titles and drops in-page next-chapter links', () => {
    renderApp()

    expect(screen.getByRole('heading', { name: nl.calc.title })).toBeTruthy()
    expect(screen.queryByRole('link', { name: /Volgende:/ })).toBeNull()
    expect(document.querySelector('.section-index')).toBeNull()
    expect(document.querySelector('.next-chapter')).toBeNull()
  })

  it('opens the chapter menu with all eight numbered chapters', async () => {
    const user = userEvent.setup()
    renderApp()

    expect(screen.getByText(nl.chapterProgress('01', '10', nl.nav.waarom))).toBeTruthy()
    await user.click(screen.getByRole('button', { name: nl.chapterMenu }))

    const menu = screen.getByRole('navigation', { name: nl.navLabel })
    for (const chapter of chapters) {
      expect(
        menu.querySelector(`a[href="#${chapter.id}"]`)?.textContent,
      ).toContain(nl.nav[chapter.navKey])
      expect(menu.querySelector(`a[href="#${chapter.id}"]`)?.textContent).toContain(
        chapter.index,
      )
    }
  })

  it('keeps calculator formulas collapsed until Show calculation is opened', async () => {
    const user = userEvent.setup()
    renderApp()

    expect(document.querySelector('#rekentool .calc-results')?.textContent).not.toContain(
      nl.calc.year2026,
    )
    expect(screen.getAllByText(nl.calc.year2026).length).toBeGreaterThan(0)
    expect(nl.calc.year2026).toBe('Jaarkosten 2026 (Ennatuurlijk)')
    expect(screen.queryByText(/ACM-maximum\)/)).toBeNull()
    expect(screen.getAllByText(nl.calc.year2027).length).toBeGreaterThan(0)
    expect(screen.queryByRole('heading', { name: nl.calc.suppliersTitle })).toBeNull()
    expect(document.getElementById('calc-breakdown')?.classList.contains('is-shut')).toBe(
      true,
    )

    await user.click(screen.getByRole('button', { name: nl.showCalculation }))

    expect(screen.getByRole('heading', { name: nl.calc.suppliersTitle })).toBeTruthy()
    expect(screen.getByRole('button', { name: nl.hideCalculation })).toBeTruthy()
    expect(document.getElementById('calc-breakdown')?.classList.contains('is-shut')).toBe(
      false,
    )
  })

  it('shows six sources by default and expands the rest on demand', async () => {
    const user = userEvent.setup()
    renderApp()

    expect(document.getElementById(sourceAnchorId(6))).toBeTruthy()
    expect(document.getElementById(sourceAnchorId(7))?.hidden).toBe(true)

    await user.click(screen.getByRole('button', { name: nl.showAllSources(sources.length) }))

    expect(document.getElementById(sourceAnchorId(7))?.hidden).toBe(false)
    expect(
      document.querySelector(`#${sourceAnchorId(7)} a.ext`)?.textContent,
    ).toMatch(/Keuze\.nl – Stadsverwarming kosten 2027/)
    expect(screen.getByRole('button', { name: nl.showFewerSources })).toBeTruthy()
  })

  it('auto-expands hidden sources when a citation jump targets them', async () => {
    const user = userEvent.setup()
    renderApp()

    const number = sourceNumber(hostPlantVideoHref)
    expect(number).toBe(19)
    expect(document.getElementById(sourceAnchorId(number))?.hidden).toBe(true)

    await user.click(
      screen.getByRole('link', {
        name: nl.sources.cite(number, nl.sources.titles[hostPlantVideoHref]),
      }),
    )

    expect(document.getElementById(sourceAnchorId(number))?.hidden).toBe(false)
    expect(
      screen.getByRole('link', {
        name: /HoSt Group – Lelystad Heating Plant: Renewable Heat from Prunings \(YouTube, 2019\).*opent in een nieuw tabblad/,
      }),
    ).toHaveProperty('href', hostPlantVideoHref)
  })

  it('switches menu and disclosure labels to English', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('button', { name: nl.langSwitchToEn }))

    expect(screen.queryByRole('link', { name: /Next:/ })).toBeNull()
    expect(screen.getByRole('button', { name: en.chapterMenu })).toBeTruthy()
    expect(en.calc.year2026).toBe('Annual costs 2026 (Ennatuurlijk)')
    expect(screen.queryByText(/ACM maximum\)/)).toBeNull()
    expect(screen.getByRole('button', { name: en.showCalculation })).toBeTruthy()
    expect(screen.getByRole('button', { name: en.showAllSources(27) })).toBeTruthy()
    expect(screen.getByRole('link', { name: en.hero.ctaPrimary })).toHaveProperty(
      'hash',
      '#rekentool',
    )
  })
})
