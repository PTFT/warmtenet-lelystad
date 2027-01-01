import { money, suppliers } from './figures.ts'

export function annualCents(gj: number, rateCents: number, fixedCents: number): number {
  return Math.round(gj * rateCents) + fixedCents
}

export function snapToStep(value: number, min: number, max: number, step: number): number {
  const steps = Math.round((value - min) / step)
  const snapped = min + steps * step
  const clamped = Math.min(max, Math.max(min, snapped))
  const digits = step < 1 ? 1 : 0
  return Number(clamped.toFixed(digits))
}

export type SupplierTotal = {
  id: string
  name: string
  total: number
}

export type Breakdown = {
  gj: number
  year2026: number
  year2027: number
  extraYear: number
  extraMonth: number
  extraPercent: number
  suppliers: SupplierTotal[]
}

export function breakdown(gj: number): Breakdown {
  const year2026 = annualCents(gj, money.gj2026, money.fixed2026)
  const year2027 = annualCents(gj, money.gj2027, money.fixed2027)
  const extraYear = year2027 - year2026
  return {
    gj,
    year2026,
    year2027,
    extraYear,
    extraMonth: Math.round(extraYear / 12),
    extraPercent: (extraYear / year2026) * 100,
    suppliers: suppliers.map((supplier) => ({
      id: supplier.id,
      name: supplier.name,
      total: annualCents(gj, supplier.gj, supplier.fixed),
    })),
  }
}
