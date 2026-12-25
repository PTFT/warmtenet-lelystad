import type { Locale } from './i18n/language.ts'

export function formatNl(value: number, digits: number): string {
  return formatNumber(value, digits, 'nl')
}

export function formatNumber(value: number, digits: number, locale: Locale = 'nl'): string {
  const negative = value < 0
  const fixed = Math.abs(value).toFixed(digits)
  const [intRaw, frac] = fixed.split('.')
  const group = locale === 'en' ? ',' : '.'
  const decimal = locale === 'en' ? '.' : ','
  const int = intRaw.replace(/\B(?=(\d{3})+(?!\d))/g, group)
  const body = digits > 0 && frac !== undefined ? `${int}${decimal}${frac}` : int
  return `${negative ? '−' : ''}${body}`
}

export function euroFromCents(cents: number, locale: Locale = 'nl'): string {
  const sign = cents < 0 ? '−' : ''
  const abs = Math.abs(cents)
  const euros = Math.floor(abs / 100)
  const rem = abs % 100
  const decimal = locale === 'en' ? '.' : ','
  return `${sign}€${formatNumber(euros, 0, locale)}${decimal}${String(rem).padStart(2, '0')}`
}

export function euroWholeFromCents(cents: number, locale: Locale = 'nl'): string {
  const sign = cents < 0 ? '−' : ''
  const euros = Math.round(Math.abs(cents) / 100)
  return `${sign}€${formatNumber(euros, 0, locale)}`
}

export function signedEuroFromCents(cents: number, locale: Locale = 'nl'): string {
  if (cents > 0) return `+${euroFromCents(cents, locale)}`
  return euroFromCents(cents, locale)
}

export function signedEuroWholeFromCents(cents: number, locale: Locale = 'nl'): string {
  const euros = Math.round(cents / 100)
  if (euros > 0) return `+€${formatNumber(euros, 0, locale)}`
  if (euros < 0) return `−€${formatNumber(Math.abs(euros), 0, locale)}`
  return `€${formatNumber(0, 0, locale)}`
}

export function changePercent(prevCents: number, nextCents: number): number {
  return ((nextCents - prevCents) / prevCents) * 100
}

export function formatPercent(value: number, digits = 1, locale: Locale = 'nl'): string {
  const rounded = Number(Math.abs(value).toFixed(digits))
  const body = `${formatNumber(rounded, digits, locale)}%`
  if (value > 0) return `+${body}`
  if (value < 0) return `−${body}`
  return body
}

export function parseNl(raw: string): number | null {
  const trimmed = raw.trim().replace(/\s/g, '').replace(',', '.')
  if (!/^[-+]?\d+(\.\d+)?$/.test(trimmed)) return null
  const value = Number(trimmed)
  return Number.isFinite(value) ? value : null
}

export function formatInput(value: number, step: number, locale: Locale = 'nl'): string {
  const digits = step < 1 && !Number.isInteger(value) ? 1 : 0
  return formatNumber(value, digits, locale)
}
