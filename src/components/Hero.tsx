import { breakdown } from '../calc.ts'
import { EXAMPLE_GJ } from '../chapters.ts'
import {
  acmMaximumCitationHref,
  consuwijzerHeatCitationHref,
  costStack,
  gasunieWinterCitationHref,
  heat,
  heatLabelCitationHref,
  money,
  netbeheerCongestionCitationHref,
  radioLelystadWarandeCitationHref,
  rijksoverheidWcwCitationHref,
} from '../figures.ts'
import {
  changePercent,
  euroFromCents,
  euroWholeFromCents,
  formatPercent,
} from '../format.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { NextChapter } from './NextChapter.tsx'
import { PlantVideo } from './PlantVideo.tsx'
import { SourceCite } from './SourceCite.tsx'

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
  const example = breakdown(EXAMPLE_GJ)
  const gjChangeRounded = formatPercent(
    Math.round(changePercent(money.gj2026, money.gj2027)),
    0,
    locale,
  )

  return (
    <section className="section hero" id="waarom" aria-labelledby="paginatitel">
      <div className="wrap">
        <p className="independence-pill">
          <strong>{messages.independenceMark}</strong>
          {' '}
          {messages.independenceRest}
        </p>
        <p className="section-index">01 · {messages.hero.kicker}</p>
        <div className="hero-intro-copy">
          <h1 id="paginatitel">{messages.hero.title}</h1>
          <p className="deck">
            {messages.hero.deck(
              euroFromCents(money.gj2026, locale),
              euroFromCents(money.gj2027, locale),
              gjChangeRounded,
              EXAMPLE_GJ,
              euroWholeFromCents(example.extraYear, locale),
              euroWholeFromCents(example.year2026, locale),
              euroWholeFromCents(example.year2027, locale),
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
        <ul className="hero-chips">
          <li>{messages.hero.chipGj(gjChangeRounded)}</li>
          <li>{messages.hero.chipBiomass(heat.y2025.biomass)}</li>
          <li>{messages.hero.chipSameRate}</li>
        </ul>
        <PlantVideo />
        <p className="fine">{messages.hero.fine}</p>
        <NextChapter fromId="waarom" />
      </div>
    </section>
  )
}
