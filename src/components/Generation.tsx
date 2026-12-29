import { costStack, heat } from '../figures.ts'
import { formatNumber } from '../format.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { Section } from './Section.tsx'

export function Generation() {
  const { locale, messages } = useLanguage()
  const [operatorName, operatorParent] = messages.generation.operatorValue.split('\n')
  const networkIn =
    locale === 'en' ? heat.y2025.networkInLabel.replace('.', ',') : heat.y2025.networkInLabel

  return (
    <Section
      id="opwekking"
      index="05"
      title={messages.generation.title}
      summary={messages.generation.summaryLine}
      lede={messages.generation.lede}
      collapsible
      photo="opwekking"
    >
      <dl className="facts">
        <div>
          <dt>{messages.generation.operator}</dt>
          <dd>
            {operatorName}
            <br />
            {operatorParent}
          </dd>
        </div>
        <div>
          <dt>{messages.generation.started}</dt>
          <dd>{messages.generation.startedValue}</dd>
        </div>
        <div>
          <dt>{messages.generation.customers}</dt>
          <dd>{messages.generation.customersValue}</dd>
        </div>
      </dl>

      <div className="split">
        <div>
          <h3>{messages.generation.process}</h3>
          <p>{messages.generation.processBody(costStack.boilerEfficiency)}</p>
          <p>{messages.generation.processBackup}</p>
        </div>
        <div>
          <h3>{messages.generation.feedstock}</h3>
          <p>{messages.generation.feedstockBody(costStack.radiusKm)}</p>
          <p>{messages.generation.feedstockCert(formatNumber(costStack.designTons, 0, locale))}</p>
        </div>
      </div>

      <h3>{messages.generation.labelTitle}</h3>
      <p className="scroll-hint">{messages.scrollHint}</p>
      <div className="table-wrap">
        <table>
          <caption>{messages.generation.labelCaption}</caption>
          <thead>
            <tr>
              <th scope="col">{messages.generation.item}</th>
              <th scope="col">2025</th>
              <th scope="col">2024</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{messages.generation.sales}</th>
              <td className="num">{formatNumber(heat.y2025.salesGj, 0, locale)} GJ</td>
              <td className="num">{formatNumber(heat.y2024.salesGj, 0, locale)} GJ</td>
            </tr>
            <tr>
              <th scope="row">{messages.generation.biomass}</th>
              <td className="num">{heat.y2025.biomass}%</td>
              <td className="num">{heat.y2024.biomass}%</td>
            </tr>
            <tr>
              <th scope="row">{messages.generation.gas}</th>
              <td className="num">{heat.y2025.gas}%</td>
              <td className="num">{heat.y2024.gas}%</td>
            </tr>
            <tr>
              <th scope="row">{messages.generation.co2}</th>
              <td className="num">
                {messages.generation.kgPerGj(formatNumber(heat.y2025.co2Kg, 1, locale))}
              </td>
              <td className="num">
                {messages.generation.kgPerGj(formatNumber(heat.y2024.co2Kg, 1, locale))}
              </td>
            </tr>
            <tr>
              <th scope="row">{messages.generation.loss}</th>
              <td className="num">{heat.y2025.loss}%</td>
              <td className="num">{heat.y2024.loss}%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="loss" aria-hidden="true">
        <div className="loss-arrive">{messages.generation.lossBarSales}</div>
        <div className="loss-lost">{messages.generation.lossBarLost(heat.y2025.loss)}</div>
      </div>
      <p>
        {messages.generation.summary(
          networkIn,
          formatNumber(heat.y2025.salesGj, 0, locale),
          heat.y2025.loss,
          formatNumber(heat.y2025.co2Kg, 1, locale),
          heat.y2025.savingVsBoiler,
        )}
      </p>
      <p className="fine">{messages.generation.fine2024(heat.y2024.loss)}</p>
    </Section>
  )
}
