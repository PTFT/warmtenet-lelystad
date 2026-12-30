import { useState } from 'react'
import { ennatuurlijkNetworks2025, type Warmtenet2025 } from '../data/ennatuurlijkNetworks2025.ts'
import {
  LELYSTAD_WARANDE,
  networksOnGasBoilerOnly,
  networksWithGasAtLeast,
  networksWithGasAtMost,
  weightedAverageGasPct,
} from '../data/networkStats.ts'
import { money, sources } from '../figures.ts'
import { euroFromCents, formatNumber } from '../format.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { Section } from './Section.tsx'
import { SourceCite } from './SourceCite.tsx'

type SortMode = 'gas-desc' | 'gas-asc' | 'afzet-desc'
type ViewMode = 'compact' | 'all'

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
  const { locale, messages } = useLanguage()
  const [sort, setSort] = useState<SortMode>('gas-desc')
  const [view, setView] = useState<ViewMode>('compact')
  const [query, setQuery] = useState('')

  const sorts: { id: SortMode; label: string }[] = [
    { id: 'gas-desc', label: messages.gas.sortGasDesc },
    { id: 'gas-asc', label: messages.gas.sortGasAsc },
    { id: 'afzet-desc', label: messages.gas.sortSales },
  ]

  const etiket = sources.find((source) => source.href.includes('warmte-etiketten'))
  const lelystad = ennatuurlijkNetworks2025.find((network) => network.naam === LELYSTAD_WARANDE)
  if (!lelystad) throw new Error(messages.gas.missingWarande)

  const weighted = weightedAverageGasPct(ennatuurlijkNetworks2025)
  const highGas = networksWithGasAtLeast(ennatuurlijkNetworks2025, 50)
  const lowGas = networksWithGasAtMost(ennatuurlijkNetworks2025, 10)
  const otherBoilerNetworks = networksOnGasBoilerOnly(ennatuurlijkNetworks2025).slice(1)
  const total = ennatuurlijkNetworks2025.length
  const searching = query.trim().length > 0
  const { rows, warandePinned } = visibleNetworks(sort, query, view)

  return (
    <Section
      id="gas-per-warmtenet"
      index="06"
      title={messages.gas.title}
      summary={messages.gas.summary}
      lede={
        <div className="gas-intro">
          <p className="lede">
            {messages.gas.lede(euroFromCents(money.gj2027, locale))}
            {etiket ? (
              <>
                {' '}
                <SourceCite href={etiket.href} />
              </>
            ) : null}
          </p>
          <details className="gas-boiler-more">
            <summary>{messages.gas.boilerOthers}</summary>
            <ol>
              {otherBoilerNetworks.map((network) => (
                <li key={network.naam}>
                  {network.naam}
                  <span>{formatNumber(network.afzetGj, 0, locale)} GJ</span>
                </li>
              ))}
            </ol>
          </details>
        </div>
      }
      collapsible
      art="gas-per-warmtenet"
    >
      <div className="gas-summary">
        <article className="gas-stat is-highlight">
          <p className="kicker">Lelystad Warande</p>
          <p className="gas-figure">
            {lelystad.totaalGasPct}% <span>{messages.gas.naturalGas}</span>
          </p>
          <p className="gas-sub">{messages.gas.sales(formatNumber(lelystad.afzetGj, 0, locale))}</p>
        </article>
        <article className="gas-stat">
          <p className="kicker">{messages.gas.weighted}</p>
          <p className="gas-figure">{formatNumber(weighted, 1, locale)}%</p>
          <p className="gas-sub">{messages.gas.weightedSub}</p>
        </article>
        <article className="gas-stat">
          <p className="kicker">{messages.gas.highLow}</p>
          <p className="gas-pair">
            <strong>{highGas}</strong> {messages.gas.highGas}
          </p>
          <p className="gas-pair">
            <strong>{lowGas}</strong> {messages.gas.lowGas}
          </p>
        </article>
      </div>

      <div className="gas-controls">
        <div className="gas-sort" role="group" aria-label={messages.gas.sortLabel}>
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
          <span>{messages.gas.search}</span>
          <input
            type="search"
            value={query}
            placeholder={messages.gas.searchPlaceholder}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <button
          className="gas-view"
          type="button"
          aria-pressed={view === 'all'}
          onClick={() => setView(view === 'compact' ? 'all' : 'compact')}
        >
          {view === 'compact' ? messages.gas.showAll(total) : messages.gas.showCompact}
        </button>
      </div>

      <p className="gas-count">
        {view === 'all' && !searching
          ? messages.gas.countAll(total)
          : messages.gas.countSome(rows.length, total)}
      </p>

      <ul className="gas-legend">
        <li>
          <span className="swatch swatch-ketel" aria-hidden="true" />
          {messages.gas.legendBoiler}
        </li>
        <li>
          <span className="swatch swatch-wkk" aria-hidden="true" />
          {messages.gas.legendChp}
        </li>
        <li>
          <span className="swatch swatch-rest" aria-hidden="true" />
          {messages.gas.legendNone}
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
          <p className="gas-empty">{messages.gas.empty}</p>
        ) : (
          <ol className="gas-list">
            {rows.map((network) => {
              const isWarande = network.naam === LELYSTAD_WARANDE
              return (
                <li key={network.naam} className="gas-item">
                  {warandePinned && isWarande ? (
                    <p className="gas-note">{messages.gas.pinned}</p>
                  ) : null}
                  <div className={isWarande ? 'gas-row is-warande' : 'gas-row'}>
                    <p className="gas-name">
                      {network.naam}
                      {isWarande ? <span className="gas-badge">Warande</span> : null}
                      <span className="gas-meta">{formatNumber(network.afzetGj, 0, locale)} GJ</span>
                    </p>
                    <div
                      className="gas-track"
                      role="img"
                      aria-label={messages.gas.barAria(
                        network.naam,
                        network.totaalGasPct,
                        network.aardgasketelPct,
                        network.aardgasWkkPct,
                        formatNumber(network.afzetGj, 0, locale),
                      )}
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
        {messages.gas.source}{' '}
        {etiket ? (
          <a className="ext" href={etiket.href} target="_blank" rel="noopener noreferrer">
            {messages.gas.sourceTitle}
            <span className="sr-only">{messages.opensNewTab}</span>
          </a>
        ) : (
          messages.gas.sourceTitle
        )}
        {messages.gas.sourceNote}
      </p>
    </Section>
  )
}
