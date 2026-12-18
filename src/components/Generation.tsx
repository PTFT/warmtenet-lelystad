import { costStack, heat } from '../figures.ts'
import { formatNl } from '../format.ts'
import { Section } from './Section.tsx'

export function Generation() {
  return (
    <Section
      id="opwekking"
      index="04"
      title="Hoe wordt de warmte in Warande opgewekt?"
      lede="De warmte voor Warande komt uit de biomassacentrale van Primco in Lelystad. Gas is de back-up, niet de basis."
    >
      <dl className="facts">
        <div>
          <dt>Exploitant</dt>
          <dd>
            Primco BMC Lelystad B.V.
            <br />
            Perpetual Next
          </dd>
        </div>
        <div>
          <dt>In bedrijf</dt>
          <dd>Sinds oktober 2018</dd>
        </div>
        <div>
          <dt>Afnemers</dt>
          <dd>Ennatuurlijk (Warande), Vattenfall en The Green Solution</dd>
        </div>
      </dl>

      <div className="split">
        <div>
          <h3>Proces</h3>
          <p>
            De centrale verbrandt houtsnippers alleen voor warmte. Er is geen
            elektriciteitsopwekking en geen warmtekrachtkoppeling (WKK). Het energetisch rendement
            ligt ruim boven {costStack.boilerEfficiency}%.
          </p>
          <p>
            Twee warmtebuffers worden ’s nachts opgeladen en vangen de ochtendpiek op.
            Gasgestookte ketels van Ennatuurlijk springen alleen bij op extreem koude dagen, bij
            onderhoud of bij storingen.
          </p>
        </div>
        <div>
          <h3>Grondstoffen</h3>
          <p>
            De houtsnippers komen van lokaal snoei- en dunningshout, groen- en tuinafval,
            stormhout en zieke bomen. Er gaan geen stammen in. Het hout komt uit de Flevopolder en
            van de Veluwe, binnen {costStack.radiusKm} kilometer.
          </p>
          <p>
            De houtsnippers zijn Better Biomass-gecertificeerd (NTA 8080). Het ontwerpcijfer is
            tot {formatNl(costStack.designTons, 0)} ton per jaar voor de hele centrale samen. Het
            werkelijke jaarverbruik wordt niet openbaar gepubliceerd.
          </p>
        </div>
      </div>

      <h3>Warmte-etiket Ennatuurlijk Lelystad Warande</h3>
      <p className="scroll-hint">Op een smal scherm veeg je de tabel opzij.</p>
      <div className="table-wrap">
        <table>
          <caption>Warmte-etiket 2025 vergeleken met 2024</caption>
          <thead>
            <tr>
              <th scope="col">Onderdeel</th>
              <th scope="col">2025</th>
              <th scope="col">2024</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Afzet</th>
              <td className="num">{formatNl(heat.y2025.salesGj, 0)} GJ</td>
              <td className="num">{formatNl(heat.y2024.salesGj, 0)} GJ</td>
            </tr>
            <tr>
              <th scope="row">Biomassa</th>
              <td className="num">{heat.y2025.biomass}%</td>
              <td className="num">{heat.y2024.biomass}%</td>
            </tr>
            <tr>
              <th scope="row">Aardgas</th>
              <td className="num">{heat.y2025.gas}%</td>
              <td className="num">{heat.y2024.gas}%</td>
            </tr>
            <tr>
              <th scope="row">CO₂</th>
              <td className="num">{formatNl(heat.y2025.co2Kg, 1)} kg per GJ</td>
              <td className="num">{formatNl(heat.y2024.co2Kg, 1)} kg per GJ</td>
            </tr>
            <tr>
              <th scope="row">Distributieverlies</th>
              <td className="num">{heat.y2025.loss}%</td>
              <td className="num">{heat.y2024.loss}%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="loss" aria-hidden="true">
        <div className="loss-arrive">Afzet</div>
        <div className="loss-lost">Verlies 42%</div>
      </div>
      <p>
        In 2025 ging ongeveer {heat.y2025.networkInLabel} GJ het net in voor een afzet van{' '}
        {formatNl(heat.y2025.salesGj, 0)} GJ. Het distributieverlies was {heat.y2025.loss}%. De
        CO₂-uitstoot was {formatNl(heat.y2025.co2Kg, 1)} kg per GJ, een besparing van{' '}
        {heat.y2025.savingVsBoiler}% ten opzichte van een cv-ketel.
      </p>
      <p className="fine">
        Voor 2024 staan afzet, mix, CO₂ en hetzelfde distributieverlies van {heat.y2024.loss}% op
        het etiket. Een besparingspercentage en de invoer op het net zijn voor 2024 hier niet
        apart genoemd.
      </p>
    </Section>
  )
}
