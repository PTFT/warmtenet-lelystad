import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { App } from '../src/App.tsx'
import { tariffRows } from '../src/figures.ts'
import { changePercent, euroFromCents, formatPercent } from '../src/format.ts'
import { LanguageProvider } from '../src/i18n/LanguageProvider.tsx'
import { en, nl } from '../src/i18n/messages.ts'

function renderApp() {
  return render(
    <LanguageProvider>
      <App />
    </LanguageProvider>,
  )
}

function cellTexts(row: HTMLElement) {
  return Array.from(row.querySelectorAll('th, td')).map((cell) => cell.textContent)
}

function tariffTable(caption: string) {
  return screen.getByRole('table', { name: caption })
}

function expectTariffColumnOrder(locale: 'nl' | 'en') {
  const messages = locale === 'nl' ? nl : en
  const table = tariffTable(messages.tariffs.caption)
  expect(table.classList.contains('tariff-table')).toBe(true)
  const headerRow = within(table).getAllByRole('row')[0]
  expect(cellTexts(headerRow)).toEqual([
    messages.tariffs.item,
    messages.tariffs.increase,
    '2027',
    '2026',
  ])

  const bodyRows = within(table).getAllByRole('row').slice(1)
  expect(bodyRows).toHaveLength(tariffRows.length)

  tariffRows.forEach((row, index) => {
    const cells = cellTexts(bodyRows[index])
    expect(cells).toEqual([
      messages.tariffs.rows[row.id],
      formatPercent(changePercent(row.y2026, row.y2027), 1, locale),
      euroFromCents(row.y2027, locale),
      euroFromCents(row.y2026, locale),
    ])
    const increaseCell = bodyRows[index].querySelectorAll('td')[0]
    expect(increaseCell.classList.contains('num')).toBe(true)
    expect(increaseCell.classList.contains('delta')).toBe(true)
  })
}

describe('Ennatuurlijk tariff table columns', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.lang = 'nl'
    document.title = nl.title
  })

  afterEach(() => {
    cleanup()
    localStorage.clear()
  })

  it('orders Dutch columns as Onderdeel, Stijging, 2027, 2026', () => {
    renderApp()
    expectTariffColumnOrder('nl')

    const suppliers = tariffTable(nl.tariffs.suppliersCaption)
    expect(suppliers.classList.contains('tariff-table')).toBe(true)
    expect(cellTexts(within(suppliers).getAllByRole('row')[0])).toEqual([
      nl.tariffs.supplier,
      nl.tariffs.perGj,
      nl.tariffs.fixedPerYear,
    ])
  })

  it('keeps the same column order after switching to English', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('button', { name: nl.langSwitchToEn }))

    expectTariffColumnOrder('en')
    expect(en.tariffs.item).toBe('Item')
    expect(en.tariffs.increase).toBe('Increase')
    expect(nl.tariffs.increase).toBe('Stijging')

    const suppliers = tariffTable(en.tariffs.suppliersCaption)
    expect(suppliers.classList.contains('tariff-table')).toBe(true)
    expect(cellTexts(within(suppliers).getAllByRole('row')[0])).toEqual([
      en.tariffs.supplier,
      en.tariffs.perGj,
      en.tariffs.fixedPerYear,
    ])
  })
})
