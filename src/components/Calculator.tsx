import { useId, useState } from 'react'
import { breakdown, snapToStep } from '../calc.ts'
import {
  houseTypes,
  keuzeCitationHref,
  money,
  suppliers,
  usageBounds,
  type HouseTypeId,
} from '../figures.ts'
import {
  euroFromCents,
  euroWholeFromCents,
  formatInput,
  formatPercent,
  parseNl,
  signedEuroFromCents,
  signedEuroWholeFromCents,
} from '../format.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { HouseIcon } from './HouseIcons.tsx'
import { SourceCite } from './SourceCite.tsx'

export function Calculator() {
  const { locale, messages } = useLanguage()
  const usageId = useId()
  const [gj, setGj] = useState<number>(usageBounds.defaultGj)
  const [gjDraft, setGjDraft] = useState(formatGj(usageBounds.defaultGj, locale))
  const [draftLocale, setDraftLocale] = useState(locale)
  const [showCalculation, setShowCalculation] = useState(false)
  const [selectedHouse, setSelectedHouse] = useState<HouseTypeId | null>(null)

  const result = breakdown(gj)
  const maxBar = Math.max(result.year2026, result.year2027)
  const gjLabel = formatGj(gj, locale)

  if (draftLocale !== locale) {
    setDraftLocale(locale)
    setGjDraft(formatGj(gj, locale))
  }

  function commitGj(raw: string, snapOnBlur: boolean) {
    const parsed = parseNl(raw)
    if (parsed === null || (!snapOnBlur && (parsed < usageBounds.min || parsed > usageBounds.max))) {
      setGjDraft(snapOnBlur ? formatGj(gj, locale) : raw)
      return
    }
    const next = snapToStep(parsed, usageBounds.min, usageBounds.max, usageBounds.step)
    setGj(next)
    setSelectedHouse((current) => {
      const house = houseTypes.find((item) => item.id === current)
      return house && house.gj === next ? current : null
    })
    setGjDraft(snapOnBlur ? formatGj(next, locale) : raw)
  }

  function setUsage(next: number, house: HouseTypeId | null = null) {
    const snapped = snapToStep(next, usageBounds.min, usageBounds.max, usageBounds.step)
    setGj(snapped)
    setGjDraft(formatGj(snapped, locale))
    setSelectedHouse(house)
  }

  return (
    <section className="section" id="rekentool" aria-labelledby="rekentool-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="rekentool-title">{messages.calc.title}</h2>
          <p className="lede">{messages.calc.lede}</p>
        </div>

        <div className="calc">
          <form className="calc-controls" onSubmit={(event) => event.preventDefault()}>
            <div className="field">
              <div className="field-top">
                <label htmlFor={usageId}>{messages.calc.usageLabel}</label>
                <div className="unit-input">
                  <input
                    id={usageId}
                    inputMode="decimal"
                    autoComplete="off"
                    value={gjDraft}
                    aria-describedby={`${usageId}-hint`}
                    onChange={(event) => commitGj(event.target.value, false)}
                    onBlur={() => commitGj(gjDraft, true)}
                    onWheel={(event) => event.currentTarget.blur()}
                  />
                  <span>GJ</span>
                </div>
              </div>
              <input
                className="slider"
                type="range"
                min={usageBounds.min}
                max={usageBounds.max}
                step={usageBounds.step}
                value={gj}
                aria-label={messages.calc.usageAria}
                aria-valuetext={messages.calc.usageValue(gjLabel)}
                onChange={(event) => setUsage(Number(event.target.value))}
              />
              <div className="range-scale">
                <span>{usageBounds.min} GJ</span>
                <span>{usageBounds.max} GJ</span>
              </div>
              <p className="hint" id={`${usageId}-hint`}>
                {messages.calc.usageHint(usageBounds.min, usageBounds.max, usageBounds.defaultGj)}
              </p>
              <div className="house-picker">
                <div className="house-picker-head">
                  <p className="house-picker-title" id={`${usageId}-houses`}>
                    {messages.calc.housePicker}
                  </p>
                  <p className="house-picker-status">
                    {selectedHouse
                      ? messages.calc.houses[selectedHouse]
                      : messages.calc.customUsage}
                  </p>
                </div>
                <div
                  className="house-cards"
                  role="group"
                  aria-labelledby={`${usageId}-houses`}
                >
                  {houseTypes.map((house) => {
                    const name = messages.calc.houses[house.id]
                    const usage = messages.calc.houseUsage(formatGj(house.gj, locale))
                    return (
                      <button
                        key={house.id}
                        className="house-card"
                        type="button"
                        aria-pressed={selectedHouse === house.id}
                        aria-label={messages.calc.houseCardAria(name, usage)}
                        onClick={() => setUsage(house.gj, house.id)}
                      >
                        <HouseIcon type={house.id} />
                        <span className="house-card-name">{name}</span>
                        <span className="house-card-gj">{usage}</span>
                      </button>
                    )
                  })}
                </div>
                <p className="hint house-picker-hint">
                  {messages.calc.houseWarandeNote} {messages.calc.housePickerHint}{' '}
                  <SourceCite href={keuzeCitationHref} />
                </p>
              </div>
            </div>
          </form>

          <div className="calc-results">
            <div className="callout" aria-live="polite">
              <p className="callout-kicker">{messages.calc.extraKicker}</p>
              <p className="callout-title">
                {messages.calc.extraTitle(
                  euroWholeFromCents(result.year2026, locale),
                  euroWholeFromCents(result.year2027, locale),
                )}
              </p>
              <p className="callout-detail">
                {messages.calc.extraDetail(
                  signedEuroWholeFromCents(result.extraYear, locale),
                  signedEuroWholeFromCents(result.extraMonth, locale),
                  formatPercent(result.extraPercent, 1, locale),
                )}
              </p>
            </div>

            <div className="bars">
              <Bar label="2026" cents={result.year2026} max={maxBar} locale={locale} />
              <Bar
                label="2027"
                cents={result.year2027}
                max={maxBar}
                baseCents={result.year2026}
                increaseLabel={`${signedEuroWholeFromCents(result.extraYear, locale)} (${formatPercent(result.extraPercent, 1, locale)})`}
                locale={locale}
              />
            </div>
          </div>
        </div>

        <p className="calc-toggle">
          <button
            className="btn btn-secondary"
            type="button"
            aria-expanded={showCalculation}
            aria-controls="calc-breakdown"
            onClick={() => setShowCalculation((open) => !open)}
          >
            {showCalculation ? messages.hideCalculation : messages.showCalculation}
          </button>
        </p>

        <div
          id="calc-breakdown"
          className={showCalculation ? 'calc-breakdown' : 'calc-breakdown is-shut'}
          hidden={!showCalculation}
        >
          <dl className="lines">
            <div>
              <dt>{messages.calc.year2026}</dt>
              <dd className="num">{euroFromCents(result.year2026, locale)}</dd>
              <dd className="formula">
                {gjLabel} × {euroFromCents(money.gj2026, locale)} + {euroFromCents(money.fixed2026, locale)}
              </dd>
            </div>
            <div>
              <dt>{messages.calc.year2027}</dt>
              <dd className="num">{euroFromCents(result.year2027, locale)}</dd>
              <dd className="formula">
                {gjLabel} × {euroFromCents(money.gj2027, locale)} + {euroFromCents(money.fixed2027, locale)}
              </dd>
            </div>
            <div>
              <dt>{messages.calc.extraYear}</dt>
              <dd className="num">{signedEuroFromCents(result.extraYear, locale)}</dd>
            </div>
            <div>
              <dt>{messages.calc.extraMonth}</dt>
              <dd className="num">{signedEuroFromCents(result.extraMonth, locale)}</dd>
              <dd className="formula">{messages.calc.extraMonthFormula}</dd>
            </div>
            <div>
              <dt>{messages.calc.extraPercent}</dt>
              <dd className="num">{formatPercent(result.extraPercent, 1, locale)}</dd>
            </div>
          </dl>

          <div className="supplier-live">
            <h3>{messages.calc.suppliersTitle}</h3>
            <ul>
              {result.suppliers.map((supplier) => {
                const meta = suppliers.find((item) => item.id === supplier.id)
                return (
                  <li key={supplier.id}>
                    <span>
                      {supplier.name}
                      {meta ? <small>{messages.tariffs.notes[meta.id]}</small> : null}
                    </span>
                    <span className="num">{euroFromCents(supplier.total, locale)}</span>
                  </li>
                )
              })}
            </ul>
            <p className="fine">{messages.calc.suppliersFine}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function formatGj(gj: number, locale: 'nl' | 'en'): string {
  return formatInput(gj, usageBounds.step, locale)
}

function Bar({
  label,
  cents,
  max,
  baseCents,
  increaseLabel,
  locale,
}: {
  label: string
  cents: number
  max: number
  baseCents?: number
  increaseLabel?: string
  locale: 'nl' | 'en'
}) {
  const width = max > 0 ? (cents / max) * 100 : 0
  const baseShare =
    baseCents !== undefined && cents > 0 ? Math.min(100, (baseCents / cents) * 100) : 100
  const riseShare = Math.max(0, 100 - baseShare)

  return (
    <div className={baseCents === undefined ? 'bar' : 'bar bar-stacked'}>
      <span className="bar-label">{label}</span>
      <span className="bar-track">
        {baseCents === undefined ? (
          <span className="bar-fill" style={{ width: `${width}%` }} />
        ) : (
          <span className="bar-stack" style={{ width: `${width}%` }}>
            <span className="bar-fill bar-base" style={{ width: `${baseShare}%` }} />
            <span className="bar-fill bar-rise" style={{ width: `${riseShare}%` }} />
          </span>
        )}
      </span>
      <span className="num bar-value">{euroFromCents(cents, locale)}</span>
      {increaseLabel ? <span className="bar-rise-label">{increaseLabel}</span> : null}
    </div>
  )
}
