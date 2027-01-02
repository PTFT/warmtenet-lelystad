import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { App } from '../src/App.tsx'
import { breakdown } from '../src/calc.ts'
import {
  houseTypes,
  keuzeCitationHref,
  sourceAnchorId,
  sourceNumber,
  usageBounds,
} from '../src/figures.ts'
import { euroFromCents, formatInput } from '../src/format.ts'
import { LanguageProvider } from '../src/i18n/LanguageProvider.tsx'
import { en, nl } from '../src/i18n/messages.ts'

function renderApp() {
  return render(
    <LanguageProvider>
      <App />
    </LanguageProvider>,
  )
}

function usageSlider() {
  return screen.getByRole('slider', { name: nl.calc.usageAria })
}

describe('calculator house-type cards', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.lang = 'nl'
    document.title = nl.title
  })

  afterEach(() => {
    cleanup()
    localStorage.clear()
  })

  it('starts at 35 GJ with no house card selected', () => {
    renderApp()

    expect(usageSlider()).toHaveProperty('value', String(usageBounds.defaultGj))
    expect(screen.getByText(nl.calc.customUsage)).toBeTruthy()
    for (const house of houseTypes) {
      const name = nl.calc.houses[house.id]
      const usage = nl.calc.houseUsage(formatInput(house.gj, usageBounds.step, 'nl'))
      expect(
        screen.getByRole('button', { name: nl.calc.houseCardAria(name, usage) }).getAttribute(
          'aria-pressed',
        ),
      ).toBe('false')
    }
    expect(screen.queryByRole('button', { name: '10 GJ' })).toBeNull()
    expect(screen.queryByRole('button', { name: '22 GJ' })).toBeNull()
    expect(screen.queryByRole('button', { name: '30 GJ' })).toBeNull()
    expect(screen.queryByRole('button', { name: '40 GJ' })).toBeNull()
    const slider = usageSlider()
    const picker = document.querySelector('.house-picker')
    const controls = document.querySelector('.calc-controls')
    const results = document.querySelector('.calc-results')
    const toggle = document.querySelector('.calc-toggle')
    expect(picker).toBeTruthy()
    expect(controls).toBeTruthy()
    expect(results).toBeTruthy()
    expect(toggle).toBeTruthy()
    expect(slider.compareDocumentPosition(picker as Node) & Node.DOCUMENT_POSITION_FOLLOWING).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    )
    expect(
      (controls as Node).compareDocumentPosition(results as Node) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    expect(
      (results as Node).compareDocumentPosition(toggle as Node) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    expect(document.querySelectorAll('.house-picker')).toHaveLength(1)
    expect(
      [...document.querySelectorAll('.house-card .house-card-name')].map((node) => node.textContent),
    ).toEqual([
      nl.calc.houses.flat,
      nl.calc.houses.terrace,
      nl.calc.houses.corner,
      nl.calc.houses.semi,
      nl.calc.houses.detached,
    ])
  })

  it('sets GJ from a house card and recalculates the bill', async () => {
    const user = userEvent.setup()
    renderApp()

    const apartment = houseTypes[0]
    const usage = nl.calc.houseUsage(formatInput(apartment.gj, usageBounds.step, 'nl'))
    await user.click(
      screen.getByRole('button', {
        name: nl.calc.houseCardAria(nl.calc.houses.flat, usage),
      }),
    )

    const result = breakdown(apartment.gj)
    expect(usageSlider()).toHaveProperty('value', '24.5')
    expect(screen.getByLabelText(nl.calc.usageLabel)).toHaveProperty('value', '24,5')
    expect(
      screen
        .getByRole('button', {
          name: nl.calc.houseCardAria(nl.calc.houses.flat, usage),
        })
        .getAttribute('aria-pressed'),
    ).toBe('true')
    expect(screen.getAllByText(nl.calc.houses.flat).length).toBeGreaterThan(0)
    expect(screen.getAllByText(euroFromCents(result.year2026, 'nl')).length).toBeGreaterThan(0)
    expect(screen.getAllByText(euroFromCents(result.year2027, 'nl')).length).toBeGreaterThan(0)
    expect(document.querySelectorAll('#rekentool .bar')).toHaveLength(2)
    expect(document.querySelector('#rekentool .lines-summary')).toBeNull()
    expect(document.querySelector('#rekentool .bar-rise-label')?.textContent).toMatch(/^\+€.+ \(\+.+%\)$/)
    expect(document.querySelector('#rekentool .bar-pine')).toBeNull()
  })

  it('deselects the house card when the slider moves', async () => {
    const user = userEvent.setup()
    renderApp()

    const detached = houseTypes[4]
    const usage = nl.calc.houseUsage(formatInput(detached.gj, usageBounds.step, 'nl'))
    await user.click(
      screen.getByRole('button', {
        name: nl.calc.houseCardAria(nl.calc.houses.detached, usage),
      }),
    )
    expect(usageSlider()).toHaveProperty('value', '51')

    fireEvent.change(usageSlider(), { target: { value: '32.4' } })

    expect(usageSlider()).toHaveProperty('value', '32.4')
    expect(
      screen
        .getByRole('button', {
          name: nl.calc.houseCardAria(nl.calc.houses.detached, usage),
        })
        .getAttribute('aria-pressed'),
    ).toBe('false')
    expect(screen.getByText(nl.calc.customUsage)).toBeTruthy()
    const custom = breakdown(32.4)
    expect(screen.getAllByText(euroFromCents(custom.year2027, 'nl')).length).toBeGreaterThan(0)
  })

  it('cites Keuze.nl at the picker and lists the source in Dutch and English', async () => {
    const user = userEvent.setup()
    renderApp()

    const number = sourceNumber(keuzeCitationHref)
    expect(number).toBe(7)
    expect(screen.getAllByText(nl.calc.houseWarandeNote, { exact: false }).length).toBeGreaterThan(0)
    expect(screen.getAllByText(nl.calc.housePickerHint, { exact: false }).length).toBeGreaterThan(0)
    expect(
      screen.getAllByRole('link', {
        name: nl.sources.cite(number, nl.sources.titles[keuzeCitationHref]),
      }).length,
    ).toBeGreaterThan(0)
    expect(
      screen.getAllByRole('link', {
        name: nl.sources.cite(number, nl.sources.titles[keuzeCitationHref]),
      })[0],
    ).toHaveProperty('hash', `#${sourceAnchorId(number)}`)

    await user.click(screen.getByRole('button', { name: nl.langSwitchToEn }))

    expect(screen.getByText(en.calc.housePicker)).toBeTruthy()
    expect(screen.getByText(en.calc.customUsage)).toBeTruthy()
    expect(screen.getAllByText(en.calc.houseWarandeNote, { exact: false }).length).toBeGreaterThan(0)
    expect(screen.getAllByText(en.calc.housePickerHint, { exact: false }).length).toBeGreaterThan(0)
    const englishUsage = en.calc.houseUsage(formatInput(30.5, usageBounds.step, 'en'))
    expect(
      screen.getByRole('button', {
        name: en.calc.houseCardAria(en.calc.houses.terrace, englishUsage),
      }),
    ).toBeTruthy()
    expect(
      screen.getAllByRole('link', {
        name: en.sources.cite(number, en.sources.titles[keuzeCitationHref]),
      }).length,
    ).toBeGreaterThan(0)
  })
})
