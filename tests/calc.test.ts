import assert from 'node:assert/strict'
import { test } from 'node:test'
import { breakdown, snapToStep } from '../src/calc.ts'
import { costBounds, money, tariffRows, usageBounds } from '../src/figures.ts'
import {
  changePercent,
  euroFromCents,
  euroWholeFromCents,
  formatNl,
  formatPercent,
  parseNl,
  signedEuroFromCents,
  signedEuroWholeFromCents,
} from '../src/format.ts'

test('money strings match the published tariffs', () => {
  assert.equal(euroFromCents(money.gj2026), '€40,97')
  assert.equal(euroFromCents(money.gj2027), '€59,31')
  assert.equal(euroFromCents(money.fixedHeat2026), '€615,66')
  assert.equal(euroFromCents(money.fixedHeat2027), '€683,95')
  assert.equal(euroFromCents(money.meter2026), '€33,73')
  assert.equal(euroFromCents(money.meter2027), '€35,51')
  assert.equal(euroFromCents(money.unit2026), '€178,51')
  assert.equal(euroFromCents(money.unit2027), '€184,08')
  assert.equal(euroFromCents(money.fixed2026), '€827,90')
  assert.equal(euroFromCents(money.fixed2027), '€903,54')
  assert.equal(euroFromCents(money.acmFixed2027), '€903,53')
  assert.equal(euroFromCents(money.acmFixed2027, 'en'), '€903.53')
  assert.equal(euroFromCents(money.enecoFixed), '€865,17')
  assert.equal(euroFromCents(money.vattenfallGj), '€56,50')
  assert.equal(euroFromCents(money.vattenfallFixed), '€873,00')
  assert.equal(euroFromCents(money.gj2027 - money.gj2026), '€18,34')
})

test('fixed costs are the sum of their parts', () => {
  assert.equal(money.fixedHeat2026 + money.meter2026 + money.unit2026, money.fixed2026)
  assert.equal(money.fixedHeat2027 + money.meter2027 + money.unit2027, money.fixed2027)
})

test('published percentage changes round to one decimal', () => {
  const expected: Record<string, string> = {
    gj: '+44,8%',
    heat: '+11,1%',
    meter: '+5,3%',
    unit: '+3,1%',
    fixed: '+9,1%',
  }
  for (const row of tariffRows) {
    assert.equal(formatPercent(changePercent(row.y2026, row.y2027)), expected[row.id])
  }
})

test('22 GJ matches the worked example', () => {
  const result = breakdown(usageBounds.defaultGj, costBounds.defaultCents)
  assert.equal(result.year2026, 172924)
  assert.equal(result.year2027, 220836)
  assert.equal(result.extraYear, 47912)
  assert.equal(result.extraMonth, 3993)
  assert.equal(euroFromCents(result.year2026), '€1.729,24')
  assert.equal(euroFromCents(result.year2027), '€2.208,36')
  assert.equal(signedEuroFromCents(result.extraYear), '+€479,12')
  assert.equal(euroFromCents(result.extraMonth), '€39,93')
  assert.equal(euroWholeFromCents(result.year2026), '€1.729')
  assert.equal(euroWholeFromCents(result.year2027), '€2.208')
  assert.equal(signedEuroWholeFromCents(result.extraYear), '+€479')
  assert.equal(signedEuroWholeFromCents(result.extraMonth), '+€40')
  assert.equal(formatPercent(result.extraPercent), '+27,7%')
  assert.equal(result.costBased, 156354)
  assert.equal(euroFromCents(result.costBased), '€1.563,54')
  assert.equal(result.gasGap, 64482)
  assert.equal(euroFromCents(result.gasGap), '€644,82')
  assert.equal(result.suppliers[0]?.total, result.year2027)
  assert.equal(result.suppliers[1]?.total, 216999)
  assert.equal(result.suppliers[2]?.total, 211600)
})

test('edges of the sliders stay finite and 2027 stays higher', () => {
  for (const gj of [usageBounds.min, usageBounds.max]) {
    for (const rate of [costBounds.min * 100, costBounds.max * 100]) {
      const result = breakdown(gj, rate)
      assert.ok(result.year2027 > result.year2026)
      assert.ok(result.gasGap > 0)
      assert.equal(Number.isFinite(result.extraPercent), true)
    }
  }
})

test('dutch parsing and step snapping', () => {
  assert.equal(parseNl('22'), 22)
  assert.equal(parseNl('30,5'), 30.5)
  assert.equal(parseNl(''), null)
  assert.equal(parseNl('22 GJ'), null)
  assert.equal(formatNl(29.2, 1), '29,2')
  assert.equal(formatNl(30079, 0), '30.079')
  assert.equal(euroFromCents(money.gj2027, 'en'), '€59.31')
  assert.equal(formatPercent(changePercent(money.gj2026, money.gj2027), 1, 'en'), '+44.8%')
  assert.equal(snapToStep(22.4, 5, 50, 1), 22)
  assert.equal(snapToStep(4, 5, 50, 1), 5)
  assert.equal(snapToStep(90, 5, 50, 1), 50)
  assert.equal(snapToStep(30.24, 25, 35, 0.5), 30)
  assert.equal(snapToStep(30.26, 25, 35, 0.5), 30.5)
})
