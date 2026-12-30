import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { ennatuurlijkNetworks2025 } from '../src/data/ennatuurlijkNetworks2025.ts'
import {
  networksWithGasAtLeast,
  networksWithGasAtMost,
  weightedAverageGasPct,
} from '../src/data/networkStats.ts'
import { formatNl } from '../src/format.ts'

function network(naam: string) {
  const found = ennatuurlijkNetworks2025.find((row) => row.naam === naam)
  assert.ok(found, naam)
  return found
}

describe('warmte-etiketten 2025', () => {
  it('bevat elk Ennatuurlijk-net uit de tabel', () => {
    assert.equal(ennatuurlijkNetworks2025.length, 69)
    const names = ennatuurlijkNetworks2025.map((row) => row.naam)
    assert.equal(new Set(names).size, names.length)
  })

  it('zet Lelystad Warande op 4% aardgas en 30.079 GJ', () => {
    const warande = network('Lelystad Warande')
    assert.equal(warande.aardgasketelPct, 4)
    assert.equal(warande.aardgasWkkPct, 0)
    assert.equal(warande.totaalGasPct, 4)
    assert.equal(warande.afzetGj, 30079)
    assert.equal(warande.biomassaPct, 96)
    assert.equal(warande.restwarmteOfOverigPct, 0)
    assert.equal(warande.co2KgPerGj, 3.7)
    assert.equal(formatNl(warande.afzetGj, 0), '30.079')
  })

  it('laat de bronpercentages per net optellen', () => {
    for (const row of ennatuurlijkNetworks2025) {
      assert.equal(row.totaalGasPct, row.aardgasketelPct + row.aardgasWkkPct, row.naam)
      const sum = row.totaalGasPct + row.biomassaPct + row.restwarmteOfOverigPct
      assert.ok(sum === 99 || sum === 100 || sum === 101, `${row.naam} telt op tot ${sum}`)
      for (const value of [
        row.aardgasketelPct,
        row.aardgasWkkPct,
        row.biomassaPct,
        row.restwarmteOfOverigPct,
        row.totaalGasPct,
      ]) {
        assert.ok(value >= 0 && value <= 100, row.naam)
      }
      assert.ok(row.afzetGj > 0, row.naam)
      assert.ok(row.co2KgPerGj >= 0, row.naam)
    }

    const zee = network('Zeewolde Polderwijk')
    assert.equal(zee.aardgasketelPct, 100)
    assert.equal(zee.totaalGasPct, 100)
    assert.equal(zee.afzetGj, 51758)

    const enschede = network('Enschede')
    assert.equal(enschede.totaalGasPct, 0)
    assert.equal(enschede.biomassaPct, 59)
    assert.equal(enschede.restwarmteOfOverigPct, 42)

    const brabant = network('Midden- en West-Brabant')
    assert.equal(brabant.totaalGasPct, 37)
    assert.equal(brabant.biomassaPct, 0)
    assert.equal(brabant.restwarmteOfOverigPct, 62)
    assert.equal(brabant.afzetGj, 1876002)

    const strijp = network('STRIJP S')
    assert.equal(strijp.totaalGasPct, 0)
    assert.equal(strijp.restwarmteOfOverigPct, 99)
  })

  it('berekent het gewogen gemiddelde naar GJ-afzet', () => {
    const afzet = ennatuurlijkNetworks2025.reduce((sum, row) => sum + row.afzetGj, 0)
    const weighted = ennatuurlijkNetworks2025.reduce(
      (sum, row) => sum + row.totaalGasPct * row.afzetGj,
      0,
    )
    assert.equal(afzet, 3863508)
    assert.equal(weighted, 170521342)
    assert.equal(weightedAverageGasPct(ennatuurlijkNetworks2025), weighted / afzet)
    assert.equal(formatNl(weightedAverageGasPct(ennatuurlijkNetworks2025), 1), '44,1')
    assert.equal(networksWithGasAtLeast(ennatuurlijkNetworks2025, 50), 46)
    assert.equal(networksWithGasAtMost(ennatuurlijkNetworks2025, 10), 11)
  })

  it('telt 40 van de 69 netten met aardgasketel plus aardgas-wkk op 100%', () => {
    const fullGas = ennatuurlijkNetworks2025.filter(
      (row) => row.aardgasketelPct + row.aardgasWkkPct === 100,
    )
    assert.equal(ennatuurlijkNetworks2025.length, 69)
    assert.equal(fullGas.length, 40)
    assert.equal(fullGas.every((row) => row.totaalGasPct === 100), true)
    assert.equal(
      fullGas.some((row) => row.naam === 'Zeewolde Polderwijk'),
      true,
    )
  })
})
