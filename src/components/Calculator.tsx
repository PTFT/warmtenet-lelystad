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

export function Calculator() {
  const usageId = useId()
  const rateId = useId()
  const [gj, setGj] = useState<number>(usageBounds.defaultGj)
  const [gjDraft, setGjDraft] = useState(String(usageBounds.defaultGj))
  const [rate, setRate] = useState<number>(costBounds.defaultEuro)
  const [rateDraft, setRateDraft] = useState(formatInput(costBounds.defaultEuro, costBounds.step))

  const result = breakdown(gj, Math.round(rate * 100))
  const maxBar = Math.max(result.year2026, result.year2027, result.costBased)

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
      setRateDraft(snapOnBlur ? formatInput(rate, costBounds.step) : raw)
      return
    }
    const next = snapToStep(parsed, costBounds.min, costBounds.max, costBounds.step)
    setRate(next)
    setRateDraft(snapOnBlur ? formatInput(next, costBounds.step) : raw)
  }

  function setUsage(next: number) {
    setGj(next)
    setGjDraft(String(next))
  }

  function setCost(next: number) {
    setRate(next)
    setRateDraft(formatInput(next, costBounds.step))
  }

  return (
    <section className="section" id="rekentool" aria-labelledby="rekentool-title">
      <div className="wrap">
        <div className="section-head">
          <p className="section-index">02</p>
          <div>
            <h2 id="rekentool-title">Wat betekent dit voor jouw rekening?</h2>
            <p className="lede">
              Zet je jaarverbruik in gigajoule. Je ziet de jaarkosten van 2026 en 2027, het
              verschil, en wat dezelfde warmte zou kosten bij een kostengebaseerd tarief.
            </p>
          </div>
        </div>

        <div className="calc">
          <form
            className="calc-controls"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="field">
              <div className="field-top">
                <label htmlFor={usageId}>Jaarlijks warmteverbruik</label>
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
                aria-label="Jaarlijks warmteverbruik in gigajoule"
                aria-valuetext={`${gj} gigajoule`}
                onChange={(event) => setUsage(Number(event.target.value))}
              />
              <div className="range-scale">
                <span>{usageBounds.min} GJ</span>
                <span>{usageBounds.max} GJ</span>
              </div>
              <p className="hint" id={`${usageId}-hint`}>
                Tussen {usageBounds.min} en {usageBounds.max} GJ. {usageBounds.defaultGj} GJ is
                het rekenvoorbeeld op deze pagina.
              </p>
              <div className="presets" role="group" aria-label="Snelkeuze verbruik">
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
                <label htmlFor={rateId}>Kostengebaseerd tarief</label>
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
                aria-label="Kostengebaseerd tarief per gigajoule"
                aria-valuetext={`${formatInput(rate, costBounds.step)} euro per gigajoule`}
                onChange={(event) => setCost(Number(event.target.value))}
              />
              <div className="range-scale">
                <span>€{costBounds.min}</span>
                <span>€{costBounds.max}</span>
              </div>
              <p className="hint" id={`${rateId}-hint`}>
                Schatting tussen €{costBounds.min} en €{costBounds.max} per GJ. Standaard €{costBounds.defaultEuro}. Het vastrecht blijft {euroFromCents(money.fixed2027)}.
              </p>
            </div>
          </form>

          <div className="calc-results">
            <div className="callout" aria-live="polite">
              <p className="callout-kicker">Extra in 2027, afgerond op hele euro’s</p>
              <p className="callout-title">
                Van {euroWholeFromCents(result.year2026)} naar {euroWholeFromCents(result.year2027)}
              </p>
              <p className="callout-detail">
                {signedEuroWholeFromCents(result.extraYear)} per jaar, ongeveer{' '}
                {signedEuroWholeFromCents(result.extraMonth)} per maand (
                {formatPercent(result.extraPercent)}).
              </p>
            </div>

            <dl className="lines">
              <div>
                <dt>Jaarkosten 2026 (Ennatuurlijk / ACM-maximum)</dt>
                <dd className="num">{euroFromCents(result.year2026)}</dd>
                <dd className="formula">
                  {gj} × {euroFromCents(money.gj2026)} + {euroFromCents(money.fixed2026)}
                </dd>
              </div>
              <div>
                <dt>Jaarkosten 2027 (Ennatuurlijk)</dt>
                <dd className="num">{euroFromCents(result.year2027)}</dd>
                <dd className="formula">
                  {gj} × {euroFromCents(money.gj2027)} + {euroFromCents(money.fixed2027)}
                </dd>
              </div>
              <div>
                <dt>Extra kosten in 2027, per jaar</dt>
                <dd className="num">{signedEuroFromCents(result.extraYear)}</dd>
              </div>
              <div>
                <dt>Extra kosten in 2027, per maand</dt>
                <dd className="num">{signedEuroFromCents(result.extraMonth)}</dd>
                <dd className="formula">Jaarbedrag gedeeld door 12</dd>
              </div>
              <div>
                <dt>Extra kosten in 2027, in procenten</dt>
                <dd className="num">{formatPercent(result.extraPercent)}</dd>
              </div>
            </dl>

            <div className="bars" aria-hidden="true">
              <Bar
                label="2026"
                cents={result.year2026}
                max={maxBar}
                tone="ink"
              />
              <Bar
                label="2027"
                cents={result.year2027}
                max={maxBar}
                tone="heat"
              />
              <Bar
                label="Kosten"
                cents={result.costBased}
                max={maxBar}
                tone="pine"
              />
            </div>

            <div className="gap">
              <h3>Verschil door de gasprijskoppeling</h3>
              <p>
                Bij {euroFromCents(result.rateCents)} per GJ plus {euroFromCents(money.fixed2027)}{' '}
                vastrecht kost dezelfde warmte{' '}
                <strong className="num">{euroFromCents(result.costBased)}</strong> per jaar.
              </p>
              <p className="formula">
                {gj} × {euroFromCents(result.rateCents)} + {euroFromCents(money.fixed2027)}
              </p>
              <p>
                Het Ennatuurlijk-tarief van 2027 ligt{' '}
                <strong className="num">{euroFromCents(result.gasGap)}</strong> per jaar hoger (
                {euroFromCents(result.perGjGap)} per GJ × {gj} GJ). Het vastrecht is in beide
                bedragen gelijk. Dit verschil ontstaat door de koppeling aan de gasprijs.
              </p>
            </div>

            <div className="supplier-live">
              <h3>Zelfde verbruik bij drie leveranciers, 2027</h3>
              <ul>
                {result.suppliers.map((supplier) => {
                  const meta = suppliers.find((item) => item.id === supplier.id)
                  return (
                    <li key={supplier.id}>
                      <span>
                        {supplier.name}
                        {meta ? <small>{meta.note}</small> : null}
                      </span>
                      <span className="num">{euroFromCents(supplier.total)}</span>
                    </li>
                  )
                })}
              </ul>
              <p className="fine">
                Dit zijn de landelijke standaardtarieven, inclusief btw. Op het warmtenet in
                Warande levert Ennatuurlijk. Overstappen naar Eneco of Vattenfall op hetzelfde net
                kan niet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Bar({
  label,
  cents,
  max,
  tone,
}: {
  label: string
  cents: number
  max: number
  tone: 'ink' | 'heat' | 'pine'
}) {
  const width = Math.max(8, (cents / max) * 100)
  return (
    <div className={`bar bar-${tone}`}>
      <span className="bar-label">{label}</span>
      <span className="bar-track">
        <span className="bar-fill" style={{ width: `${width}%` }} />
      </span>
      <span className="num bar-value">{euroFromCents(cents)}</span>
    </div>
  )
}
