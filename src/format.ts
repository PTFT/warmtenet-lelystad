export function formatNl(value: number, digits: number): string {
  const negative = value < 0
  const fixed = Math.abs(value).toFixed(digits)
  const [intRaw, frac] = fixed.split('.')
  const int = intRaw.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  const body = digits > 0 && frac !== undefined ? `${int},${frac}` : int
  return `${negative ? '−' : ''}${body}`
}

export function euroFromCents(cents: number): string {
  const sign = cents < 0 ? '−' : ''
  const abs = Math.abs(cents)
  const euros = Math.floor(abs / 100)
  const rem = abs % 100
  return `${sign}€${formatNl(euros, 0)},${String(rem).padStart(2, '0')}`
}

export function euroWholeFromCents(cents: number): string {
  const sign = cents < 0 ? '−' : ''
  const euros = Math.round(Math.abs(cents) / 100)
  return `${sign}€${formatNl(euros, 0)}`
}

export function signedEuroFromCents(cents: number): string {
  if (cents > 0) return `+${euroFromCents(cents)}`
  return euroFromCents(cents)
}

export function signedEuroWholeFromCents(cents: number): string {
  const euros = Math.round(cents / 100)
  if (euros > 0) return `+€${formatNl(euros, 0)}`
  if (euros < 0) return `−€${formatNl(Math.abs(euros), 0)}`
  return `€${formatNl(0, 0)}`
}

export function changePercent(prevCents: number, nextCents: number): number {
  return ((nextCents - prevCents) / prevCents) * 100
}

export function formatPercent(value: number, digits = 1): string {
  const rounded = Number(Math.abs(value).toFixed(digits))
  const body = `${formatNl(rounded, digits)}%`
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

export function formatInput(value: number, step: number): string {
  const digits = step < 1 && !Number.isInteger(value) ? 1 : 0
  return formatNl(value, digits)
}
