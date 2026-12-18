import { useState } from 'react'
import { ennatuurlijkNetworks2025, type Warmtenet2025 } from '../data/ennatuurlijkNetworks2025.ts'
import {
  LELYSTAD_WARANDE,
  networksWithGasAtLeast,
  networksWithGasAtMost,
  weightedAverageGasPct,
} from '../data/networkStats.ts'
import { money, sources } from '../figures.ts'
import { euroFromCents, formatNl } from '../format.ts'
import { Section } from './Section.tsx'

type SortMode = 'gas-desc' | 'gas-asc' | 'afzet-desc'
type ViewMode = 'compact' | 'all'

const sorts: { id: SortMode; label: string }[] = [
  { id: 'gas-desc', label: 'Meeste gas eerst' },
  { id: 'gas-asc', label: 'Minste gas eerst' },
  { id: 'afzet-desc', label: 'Grootste afzet (GJ)' },
]

function compareNetworks(a: Warmtenet2025, b: Warmtenet2025, sort: SortMode): number {
  const primary =
    sort === 'afzet-desc'
      ? b.afzetGj - a.afzetGj
      : sort === 'gas-asc'
        ? a.totaalGasPct - b.totaalGasPct
        : b.totaalGasPct - a.totaalGasPct
  if (primary !== 0) return primary
  if (sort !== 'afzet-desc' && a.afzetGj !== b.afzetGj) return b.afzetGj - a.afzetGj
  return a.naam.localeCompare(b.naam, 'nl')
}

function visibleNetworks(sort: SortMode, query: string, view: ViewMode): {
  rows: Warmtenet2025[]
  warandePinned: boolean
} {
  const needle = query.trim().toLocaleLowerCase('nl')
  const filtered = needle
    ? ennatuurlijkNetworks2025.filter((network) =>
        network.naam.toLocaleLowerCase('nl').includes(needle),
      )
    : ennatuurlijkNetworks2025
  const sorted = [...filtered].sort((a, b) => compareNetworks(a, b, sort))
  if (needle || view === 'all') return { rows: sorted, warandePinned: false }

  const top = sorted.slice(0, 15)
  if (top.some((network) => network.naam === LELYSTAD_WARANDE)) {
    return { rows: top, warandePinned: false }
  }
  const warande = sorted.find((network) => network.naam === LELYSTAD_WARANDE)
  return warande
    ? { rows: [...top, warande], warandePinned: true }
    : { rows: top, warandePinned: false }
}

export function GasChart() {
  const [sort, setSort] = useState<SortMode>('gas-desc')
  const [view, setView] = useState<ViewMode>('compact')
  const [query, setQuery] = useState('')

  const etiket = sources.find((source) => source.href.includes('warmte-etiketten'))
  const lelystad = ennatuurlijkNetworks2025.find((network) => network.naam === LELYSTAD_WARANDE)
  if (!lelystad) throw new Error('Lelystad Warande ontbreekt in het etiket 2025')

  const weighted = weightedAverageGasPct(ennatuurlijkNetworks2025)
  const highGas = networksWithGasAtLeast(ennatuurlijkNetworks2025, 50)
  const lowGas = networksWithGasAtMost(ennatuurlijkNetworks2025, 10)
  const total = ennatuurlijkNetworks2025.length
  const searching = query.trim().length > 0
  const { rows, warandePinned } = visibleNetworks(sort, query, view)

  return (
    <Section
      id="gas-per-warmtenet"
      index="05"
      title="Aandeel aardgas per warmtenet"
      lede={
        <>
          Ennatuurlijk rekent hetzelfde standaardtarief van {euroFromCents(money.gj2027)} per GJ,
          terwijl het aandeel aardgas per net loopt van 0–4% (zoals Lelystad Warande) tot 100%
          (zoals Zeewolde Polderwijk).
        </>
      }
    >
      <div className="gas-summary">
        <article className="gas-stat is-highlight">
          <p className="kicker">Lelystad Warande</p>
          <p className="gas-figure">
            {lelystad.totaalGasPct}% <span>aardgas</span>
          </p>
          <p className="gas-sub">{formatNl(lelystad.afzetGj, 0)} GJ afzet</p>
        </article>
        <article className="gas-stat">
          <p className="kicker">Gewogen gemiddelde</p>
          <p className="gas-figure">{formatNl(weighted, 1)}%</p>
          <p className="gas-sub">alle Ennatuurlijk-netten, gewogen naar GJ-afzet</p>
        </article>
        <article className="gas-stat">
          <p className="kicker">Hoge en lage gasnetten</p>
          <p className="gas-pair">
            <strong>{highGas}</strong> netten ≥ 50% aardgas
          </p>
          <p className="gas-pair">
            <strong>{lowGas}</strong> netten ≤ 10% aardgas
          </p>
        </article>
      </div>

      <div className="gas-controls">
        <div className="gas-sort" role="group" aria-label="Sortering">
          {sorts.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={sort === option.id}
              onClick={() => setSort(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <label className="gas-search">
          <span>Zoeken</span>
          <input
            type="search"
            value={query}
            placeholder="Zoek plaats of warmtenet..."
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <button
          className="gas-view"
          type="button"
          aria-pressed={view === 'all'}
          onClick={() => setView(view === 'compact' ? 'all' : 'compact')}
        >
          {view === 'compact'
            ? `Toon alle ${total} warmtenetten`
            : 'Toon top 15 + Lelystad Warande'}
        </button>
      </div>

      <p className="gas-count">
        {view === 'all' && !searching
          ? `Alle ${total} warmtenetten`
          : `${rows.length} van ${total} warmtenetten`}
      </p>

      <ul className="gas-legend">
        <li>
          <span className="swatch swatch-ketel" aria-hidden="true" />
          Aardgasketel (piek/back-up)
        </li>
        <li>
          <span className="swatch swatch-wkk" aria-hidden="true" />
          Aardgas (WKK)
        </li>
        <li>
          <span className="swatch swatch-rest" aria-hidden="true" />
          Geen aardgas
        </li>
      </ul>

      <div className={rows.length > 16 ? 'gas-chart is-scroll' : 'gas-chart'}>
        <div className="gas-axis" aria-hidden="true">
          <span />
          <span className="gas-axis-bar">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </span>
          <span />
        </div>
        {rows.length === 0 ? (
          <p className="gas-empty">Geen warmtenet gevonden.</p>
        ) : (
          <ol className="gas-list">
            {rows.map((network) => {
              const isWarande = network.naam === LELYSTAD_WARANDE
              return (
                <li key={network.naam} className="gas-item">
                  {warandePinned && isWarande ? (
                    <p className="gas-note">
                      Lelystad Warande valt buiten deze top 15 en staat hier extra.
                    </p>
                  ) : null}
                  <div className={isWarande ? 'gas-row is-warande' : 'gas-row'}>
                    <p className="gas-name">
                      {network.naam}
                      {isWarande ? <span className="gas-badge">Warande</span> : null}
                      <span className="gas-meta">{formatNl(network.afzetGj, 0)} GJ</span>
                    </p>
                    <div
                      className="gas-track"
                      role="img"
                      aria-label={`${network.naam}: ${network.totaalGasPct}% aardgas, waarvan ${network.aardgasketelPct}% aardgasketel en ${network.aardgasWkkPct}% aardgas-wkk. Afzet ${formatNl(network.afzetGj, 0)} GJ.`}
                    >
                      <span className="gas-ketel" style={{ width: `${network.aardgasketelPct}%` }} />
                      <span className="gas-wkk" style={{ width: `${network.aardgasWkkPct}%` }} />
                    </div>
                    <p className="gas-pct">{network.totaalGasPct}%</p>
                  </div>
                </li>
              )
            })}
          </ol>
        )}
      </div>

      <p className="gas-source">
        Bron:{' '}
        {etiket ? (
          <a className="ext" href={etiket.href} target="_blank" rel="noopener noreferrer">
            Ennatuurlijk – Cijfers warmte-etiketten 2025
            <span className="sr-only"> (opent in een nieuw tabblad)</span>
          </a>
        ) : (
          'Ennatuurlijk – Cijfers warmte-etiketten 2025'
        )}
        . De balk loopt van 0% tot 100%. Donkerrood is de aardgasketel, oker is aardgas-wkk. Door
        afronding in het etiket tellen de bronnen bij een paar netten op tot 99% of 101%.
      </p>
    </Section>
  )
}
