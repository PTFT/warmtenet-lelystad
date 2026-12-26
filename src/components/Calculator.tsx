import { useId, useState } from 'react'
import { breakdown, snapToStep } from '../calc.ts'
import { costBounds, money, suppliers, usageBounds } from '../figures.ts'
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
import { NextChapter } from './NextChapter.tsx'

export function Calculator() {
  const { locale, messages } = useLanguage()
  const usageId = useId()
  const rateId = useId()
  const [gj, setGj] = useState<number>(usageBounds.defaultGj)
  const [gjDraft, setGjDraft] = useState(String(usageBounds.defaultGj))
  const [rate, setRate] = useState<number>(costBounds.defaultEuro)
  const [rateDraft, setRateDraft] = useState(formatInput(costBounds.defaultEuro, costBounds.step))
  const [draftLocale, setDraftLocale] = useState(locale)
  const [showCalculation, setShowCalculation] = useState(false)

  const result = breakdown(gj, Math.round(rate * 100))
  const maxBar = Math.max(result.year2026, result.year2027, result.costBased)

  if (draftLocale !== locale) {
    setDraftLocale(locale)
    setRateDraft(formatInput(rate, costBounds.step, locale))
  }

  function commitGj(raw: string, snapOnBlur: boolean) {
    const parsed = parseNl(raw)
    if (parsed === null || (!snapOnBlur && (parsed < usageBounds.min || parsed > usageBounds.max))) {
      setGjDraft(snapOnBlur ? String(gj) : raw)
      return
    }
    const next = snapToStep(parsed, usageBounds.min, usageBounds.max, usageBounds.step)
    setGj(next)
    setGjDraft(snapOnBlur ? String(next) : raw)
  }

  function commitRate(raw: string, snapOnBlur: boolean) {
    const parsed = parseNl(raw)
    if (parsed === null || (!snapOnBlur && (parsed < costBounds.min || parsed > costBounds.max))) {
      setRateDraft(snapOnBlur ? formatInput(rate, costBounds.step, locale) : raw)
      return
    }
    const next = snapToStep(parsed, costBounds.min, costBounds.max, costBounds.step)
    setRate(next)
    setRateDraft(snapOnBlur ? formatInput(next, costBounds.step, locale) : raw)
  }

  function setUsage(next: number) {
    setGj(next)
    setGjDraft(String(next))
  }

  function setCost(next: number) {
    setRate(next)
    setRateDraft(formatInput(next, costBounds.step, locale))
  }

  return (
    <section className="section" id="rekentool" aria-labelledby="rekentool-title">
      <div className="wrap">
        <div className="section-head">
          <p className="section-index">02</p>
          <div>
            <h2 id="rekentool-title">{messages.calc.title}</h2>
            <p className="lede">{messages.calc.lede}</p>
          </div>
        </div>

        <div className="calc">
          <form
            className="calc-controls"
            onSubmit={(event) => event.preventDefault()}
          >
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
                aria-valuetext={messages.calc.usageValue(gj)}
                onChange={(event) => setUsage(Number(event.target.value))}
              />
              <div className="range-scale">
                <span>{usageBounds.min} GJ</span>
                <span>{usageBounds.max} GJ</span>
              </div>
              <p className="hint" id={`${usageId}-hint`}>
                {messages.calc.usageHint(usageBounds.min, usageBounds.max, usageBounds.defaultGj)}
              </p>
              <div className="presets" role="group" aria-label={messages.calc.presets}>
                {[10, 22, 30, 40].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    aria-pressed={gj === preset}
                    onClick={() => setUsage(preset)}
                  >
                    {preset} GJ
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <div className="field-top">
                <label htmlFor={rateId}>{messages.calc.rateLabel}</label>
                <div className="unit-input">
                  <input
                    id={rateId}
                    inputMode="decimal"
                    autoComplete="off"
                    value={rateDraft}
                    aria-describedby={`${rateId}-hint`}
                    onChange={(event) => commitRate(event.target.value, false)}
                    onBlur={() => commitRate(rateDraft, true)}
                    onWheel={(event) => event.currentTarget.blur()}
                  />
                  <span>€/GJ</span>
                </div>
              </div>
              <input
                className="slider"
                type="range"
                min={costBounds.min}
                max={costBounds.max}
                step={costBounds.step}
                value={rate}
                aria-label={messages.calc.rateAria}
                aria-valuetext={messages.calc.rateValue(formatInput(rate, costBounds.step, locale))}
                onChange={(event) => setCost(Number(event.target.value))}
              />
              <div className="range-scale">
                <span>€{costBounds.min}</span>
                <span>€{costBounds.max}</span>
              </div>
              <p className="hint" id={`${rateId}-hint`}>
                {messages.calc.rateHint(
                  costBounds.min,
                  costBounds.max,
                  costBounds.defaultEuro,
                  euroFromCents(money.fixed2027, locale),
                  euroFromCents(money.gj2027, locale),
                )}
              </p>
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

            <dl className="lines lines-summary">
              <div>
                <dt>{messages.calc.year2026}</dt>
                <dd className="num">{euroFromCents(result.year2026, locale)}</dd>
              </div>
              <div>
                <dt>{messages.calc.year2027}</dt>
                <dd className="num">{euroFromCents(result.year2027, locale)}</dd>
              </div>
            </dl>

            <div className="bars" aria-hidden="true">
              <Bar
                label="2026"
                cents={result.year2026}
                max={maxBar}
                tone="ink"
                locale={locale}
              />
              <Bar
                label="2027"
                cents={result.year2027}
                max={maxBar}
                tone="heat"
                locale={locale}
              />
              <Bar
                label={messages.calc.barCosts}
                cents={result.costBased}
                max={maxBar}
                tone="pine"
                locale={locale}
              />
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
                    {gj} × {euroFromCents(money.gj2026, locale)} + {euroFromCents(money.fixed2026, locale)}
                  </dd>
                </div>
                <div>
                  <dt>{messages.calc.year2027}</dt>
                  <dd className="num">{euroFromCents(result.year2027, locale)}</dd>
                  <dd className="formula">
                    {gj} × {euroFromCents(money.gj2027, locale)} + {euroFromCents(money.fixed2027, locale)}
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

              <div className="gap">
                <h3>{messages.calc.gapTitle}</h3>
                <p>
                  {messages.calc.gapLead(
                    euroFromCents(result.rateCents, locale),
                    euroFromCents(money.fixed2027, locale),
                    euroFromCents(result.costBased, locale),
                  )}
                </p>
                <p className="formula">
                  {gj} × {euroFromCents(result.rateCents, locale)} + {euroFromCents(money.fixed2027, locale)}
                </p>
                <p>
                  {messages.calc.gapBody(
                    euroFromCents(result.gasGap, locale),
                    euroFromCents(result.perGjGap, locale),
                    gj,
                  )}
                </p>
              </div>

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
        </div>
        <NextChapter fromId="rekentool" />
      </div>
    </section>
  )
}

function Bar({
  label,
  cents,
  max,
  tone,
  locale,
}: {
  label: string
  cents: number
  max: number
  tone: 'ink' | 'heat' | 'pine'
  locale: 'nl' | 'en'
}) {
  const width = Math.max(8, (cents / max) * 100)
  return (
    <div className={`bar bar-${tone}`}>
      <span className="bar-label">{label}</span>
      <span className="bar-track">
        <span className="bar-fill" style={{ width: `${width}%` }} />
      </span>
      <span className="num bar-value">{euroFromCents(cents, locale)}</span>
    </div>
  )
}
