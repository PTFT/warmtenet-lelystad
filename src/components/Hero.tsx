import { money } from '../figures.ts'
import { changePercent, euroFromCents, formatPercent } from '../format.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { NextChapter } from './NextChapter.tsx'
import { PlantVideo } from './PlantVideo.tsx'

export function Hero() {
  const { locale, messages } = useLanguage()
  const gjChange = formatPercent(changePercent(money.gj2026, money.gj2027), 1, locale)
  const fixedChange = formatPercent(changePercent(money.fixed2026, money.fixed2027), 1, locale)

  return (
    <section className="section hero" id="kerncijfers" aria-labelledby="paginatitel">
      <div className="wrap">
        <p className="independence-pill">
          <strong>{messages.independenceMark}</strong>
          {' '}
          {messages.independenceRest}
        </p>
        <p className="section-index">01 · {messages.hero.kicker}</p>
        <div className="hero-intro">
          <div className="hero-copy">
            <h1 id="paginatitel">{messages.hero.title}</h1>
            <p className="deck">{messages.hero.deck}</p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#rekentool">
                {messages.hero.ctaPrimary}
              </a>
              <a className="btn btn-secondary" href="#tarieven">
                {messages.hero.ctaSecondary}
              </a>
            </div>
          </div>
          <PlantVideo />
        </div>
        <div className="metrics">
          <article className="metric">
            <p className="metric-value">{euroFromCents(money.gj2027, locale)}</p>
            <p className="metric-unit">{messages.hero.perGj2027}</p>
            <p className="metric-note">
              {messages.hero.vs2026(gjChange, euroFromCents(money.gj2026, locale))}
            </p>
          </article>
          <article className="metric">
            <p className="metric-value">{euroFromCents(money.fixed2027, locale)}</p>
            <p className="metric-unit">{messages.hero.fixedPerYear}</p>
            <p className="metric-note">
              {messages.hero.vs2026(fixedChange, euroFromCents(money.fixed2026, locale))}
            </p>
          </article>
          <article className="metric">
            <p className="metric-value">96%</p>
            <p className="metric-unit">{messages.hero.biomass}</p>
            <p className="metric-note">{messages.hero.biomassNote}</p>
          </article>
          <article className="metric">
            <p className="metric-value">€25–€35</p>
            <p className="metric-unit">{messages.hero.costBandUnit}</p>
            <p className="metric-note">{messages.hero.costBandNote}</p>
          </article>
        </div>
        <p className="fine">{messages.hero.fine}</p>
        <NextChapter fromId="kerncijfers" />
      </div>
    </section>
  )
}
