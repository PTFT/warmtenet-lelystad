import { breakdown } from '../calc.ts'
import {
  acmMaximumCitationHref,
  consuwijzerHeatCitationHref,
  costStack,
  gasunieWinterCitationHref,
  heat,
  heatLabelCitationHref,
  houseTypes,
  keuzeCitationHref,
  money,
  netbeheerCongestionCitationHref,
  radioLelystadWarandeCitationHref,
  rijksoverheidWcwCitationHref,
} from '../figures.ts'
import {
  changePercent,
  euroFromCents,
  formatInput,
  formatPercent,
  signedEuroWholeFromCents,
} from '../format.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { PlantVideo } from './PlantVideo.tsx'
import { SourceCite } from './SourceCite.tsx'

const heroHouseIds = ['flat', 'terrace', 'semi'] as const

function citationHref(cite: string): string {
  if (cite === 'acm') return acmMaximumCitationHref
  if (cite === 'netbeheer') return netbeheerCongestionCitationHref
  if (cite === 'gasunie') return gasunieWinterCitationHref
  if (cite === 'etiket') return heatLabelCitationHref
  if (cite === 'rijksoverheid') return rijksoverheidWcwCitationHref
  if (cite === 'warande') return radioLelystadWarandeCitationHref
  if (cite === 'consuwijzer') return consuwijzerHeatCitationHref
  throw new Error(`Unknown citation: ${cite}`)
}

export function Hero() {
  const { locale, messages } = useLanguage()
  const gjChangeRounded = formatPercent(
    Math.round(changePercent(money.gj2026, money.gj2027)),
    0,
    locale,
  )
  const heroHouses = heroHouseIds.map((id) => {
    const house = houseTypes.find((item) => item.id === id)
    if (!house) {
      throw new Error(`Unknown house type: ${id}`)
    }
    return { id, gj: house.gj, result: breakdown(house.gj) }
  })

  return (
    <section className="section hero" id="waarom" aria-labelledby="paginatitel">
      <div className="wrap">
        <p className="independence-pill">
          <strong>{messages.independenceMark}</strong>
          {' '}
          {messages.independenceRest}
        </p>
        <div className="hero-intro-copy">
          <p className="hero-purpose">{messages.hero.purpose}</p>
          <h1 id="paginatitel">{messages.hero.title}</h1>
          <div className="hero-house-costs">
            <table>
              <caption>{messages.hero.houseCostsKicker}</caption>
              <thead>
                <tr>
                  <th scope="col">{messages.hero.houseCostsType}</th>
                  <th scope="col">{messages.hero.houseCostsYear}</th>
                  <th scope="col">{messages.hero.houseCostsMonth}</th>
                </tr>
              </thead>
              <tbody>
                {heroHouses.map((house) => {
                  const gjLabel = formatInput(house.gj, 0.1, locale)
                  return (
                    <tr key={house.id}>
                      <th scope="row">
                        {messages.hero.houses[house.id]}
                        <span className="hero-house-gj">
                          {messages.hero.houseCostsUsage(gjLabel)}
                        </span>
                      </th>
                      <td>{signedEuroWholeFromCents(house.result.extraYear, locale)}</td>
                      <td>{signedEuroWholeFromCents(house.result.extraMonth, locale)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            <p className="hint">
              {messages.hero.houseCostsNote}{' '}
              <SourceCite href={keuzeCitationHref} />{' '}
              <a href="#rekentool">{messages.hero.houseCostsCalc}</a>
            </p>
          </div>
          <p className="deck">
            {messages.hero.deck(
              euroFromCents(money.gj2026, locale),
              euroFromCents(money.gj2027, locale),
              gjChangeRounded,
            )}
          </p>
        </div>
        <div className="hero-points-panel">
          <h2 className="hero-points-heading">{messages.hero.pointsHeading}</h2>
          <ul className="hero-points">
            {messages.hero
              .points(
                costStack.vat,
                euroFromCents(money.acmFixed2027, locale),
                heat.y2025.biomass,
                heat.y2025.gas,
              )
              .map((point) => (
              <li key={point.lead}>
                <strong>{point.lead}</strong>{' '}
                {point.segments
                  ? point.segments.map((segment) => (
                      <span key={segment.text}>
                        {segment.text}
                        {segment.cite ? (
                          <>
                            {' '}
                            <SourceCite href={citationHref(segment.cite)} />
                          </>
                        ) : null}
                      </span>
                    ))
                  : point.text}
                {point.cite ? (
                  <>
                    {' '}
                    <SourceCite href={citationHref(point.cite)} />
                  </>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-cta">
          <a className="btn btn-primary" href="#rekentool">
            {messages.hero.ctaPrimary}
          </a>
        </div>
        <div className="hero-media-card">
          <ul className="hero-chips">
            <li className="hero-stat">{messages.hero.chipGj(gjChangeRounded)}</li>
            <li>{messages.hero.chipBiomass(heat.y2025.biomass)}</li>
            <li>{messages.hero.chipSameRate}</li>
          </ul>
          <PlantVideo />
        </div>
        <p className="fine">{messages.hero.fine}</p>
      </div>
    </section>
  )
}
