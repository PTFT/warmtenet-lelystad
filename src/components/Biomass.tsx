import { costStack, destatisCitationHrefs, market, money, pblCitationHref } from '../figures.ts'
import { changePercent, euroFromCents, formatNumber, formatPercent } from '../format.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { Section } from './Section.tsx'
import { SourceCite, SourceCites } from './SourceCite.tsx'

export function Biomass() {
  const { locale, messages } = useLanguage()
  const gjDelta = euroFromCents(money.gj2027 - money.gj2026, locale)
  const gjPercent = formatPercent(changePercent(money.gj2026, money.gj2027), 1, locale)
  const fixedPercent = formatPercent(changePercent(money.fixed2026, money.fixed2027), 1, locale)

  return (
    <Section
      id="biomassa"
      index="07"
      title={messages.biomass.title}
      summary={messages.biomass.summary}
      lede={messages.biomass.lede}
      collapsible
      photo="biomassa"
    >
      <h3>{messages.biomass.priceTitle}</h3>
      <ul className="plain-list">
        <li>
          <span>
            {messages.biomass.destatis(
              formatNumber(market.destatisPercent, 1, locale),
              formatNumber(market.destatisEnergiehoutPercent, 1, locale),
            )}
          </span>{' '}
          <SourceCites hrefs={destatisCitationHrefs} />
        </li>
        <li>
          {messages.biomass.baltpool(
            market.baltpoolPercent,
            market.baltpoolFrom,
            market.baltpoolTo,
            market.baltpoolPerGj,
          )}
        </li>
        <li>
          <span>
            {messages.biomass.chips(
              formatNumber(market.pruningTon, 0, locale),
              formatNumber(market.pruningGj, 1, locale),
              formatNumber(market.pruningGjPerTon, 0, locale),
              formatNumber(market.chipsTon, 0, locale),
              formatNumber(market.chipsGj, 1, locale),
              formatNumber(market.chipsGjPerTon, 0, locale),
            )}
          </span>{' '}
          <SourceCite href={pblCitationHref} />
        </li>
        <li>{messages.biomass.causes}</li>
      </ul>

      <h3>{messages.biomass.stackTitle}</h3>
      <ol className="steps">
        <li>
          <span className="step-no">01</span>
          <span className="step-label">{messages.biomass.step1}</span>
          {messages.biomass.step1Body(
            formatNumber(costStack.fuelPerDeliveredGj, 1, locale),
            costStack.boilerEfficiency,
            costStack.networkLoss,
          )}
        </li>
        <li>
          <span className="step-no">02</span>
          <span className="step-label">{messages.biomass.step2}</span>
          {messages.biomass.step2Body(
            costStack.biomassShare,
            formatNumber(market.pruningGj, 1, locale),
            formatNumber(market.chipsGj, 1, locale),
            costStack.gasShare,
            costStack.fuelLow,
            costStack.fuelHigh,
            costStack.vat,
          )}
        </li>
        <li>
          <span className="step-no">03</span>
          <span className="step-label">{messages.biomass.step3}</span>
          {messages.biomass.step3Body(costStack.variableLow, costStack.variableHigh)}
        </li>
        <li>
          <span className="step-no">04</span>
          <span className="step-label">{messages.biomass.step4}</span>
          {messages.biomass.step4Body(
            costStack.deliveredLow,
            costStack.deliveredHigh,
            euroFromCents(money.fixed2027, locale),
          )}
        </li>
      </ol>

      <div className="claim">
        <article className="claim-quiet">
          <p className="kicker">{messages.biomass.explainKicker}</p>
          <p className="claim-value">
            {messages.biomass.explainRange(costStack.explainableGjLow, costStack.explainableGjHigh)}
            <span>{messages.biomass.perGj}</span>
          </p>
          <p>
            {messages.biomass.explainBody(
              costStack.explainablePctLow,
              costStack.explainablePctHigh,
              costStack.explainableFixedLow,
              costStack.explainableFixedHigh,
            )}
          </p>
        </article>
        <article className="claim-sharp">
          <p className="kicker">{messages.biomass.tariffKicker}</p>
          <p className="claim-value">
            +{gjDelta}
            <span>{messages.biomass.perGj}</span>
          </p>
          <p>{messages.biomass.tariffBody(gjPercent, fixedPercent)}</p>
        </article>
      </div>
      <p>{messages.biomass.closing}</p>
    </Section>
  )
}
