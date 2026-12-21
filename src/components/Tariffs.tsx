import { money, suppliers, tariffRows } from '../figures.ts'
import { changePercent, euroFromCents, formatPercent } from '../format.ts'
import { Section } from './Section.tsx'

export function Tariffs() {
  return (
    <Section
      id="tarieven"
      index="03"
      title="Tarieven 2026 en 2027"
      lede="Het standaardtarief van Ennatuurlijk is inclusief btw en gelijk aan het maximum van de ACM. Daaronder staan de drie grote leveranciers naast elkaar."
    >
      <div className="table-block">
        <p className="scroll-hint">Op een smal scherm veeg je de tabel opzij.</p>
        <div className="table-wrap">
          <table>
            <caption>Ennatuurlijk standaardtarief, inclusief btw, gelijk aan het ACM-maximum</caption>
            <thead>
              <tr>
                <th scope="col">Onderdeel</th>
                <th scope="col">2026</th>
                <th scope="col">2027</th>
                <th scope="col">Stijging</th>
              </tr>
            </thead>
            <tbody>
              {tariffRows.map((row) => (
                <tr key={row.id} className={row.emphasize ? 'is-total' : undefined}>
                  <th scope="row">{row.label}</th>
                  <td className="num">{euroFromCents(row.y2026)}</td>
                  <td className="num">{euroFromCents(row.y2027)}</td>
                  <td className="num delta">{formatPercent(changePercent(row.y2026, row.y2027))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="fine">
          Het totaal vaste kosten is de som van vaste kosten warmte, meetkosten en huur van de
          afleverset. De prijs per GJ komt daar nog bij. Het verschil per GJ is{' '}
          {euroFromCents(money.gj2027 - money.gj2026)}. Ennatuurlijk komt daarmee op{' '}
          {euroFromCents(money.fixed2027)}. Het persbericht van de ACM noemt €903,53. Het verschil
          van €0,01 komt door afronding van de onderliggende ACM-onderdelen.
        </p>
      </div>

      <div className="table-block">
        <p className="scroll-hint">Op een smal scherm veeg je de tabel opzij.</p>
        <div className="table-wrap">
          <table>
            <caption>Grote drie warmteleveranciers in 2027, inclusief btw</caption>
            <thead>
              <tr>
                <th scope="col">Leverancier</th>
                <th scope="col">Per GJ</th>
                <th scope="col">Vaste kosten per jaar</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.map((supplier) => (
                <tr key={supplier.id} className={supplier.id === 'ennatuurlijk' ? 'is-here' : undefined}>
                  <th scope="row">
                    {supplier.name}
                    <span className="row-note">{supplier.note}</span>
                  </th>
                  <td className="num">{euroFromCents(supplier.gj)}</td>
                  <td className="num">{euroFromCents(supplier.fixed)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="fine">
          Ennatuurlijk rekent het volle ACM-maximum. Eneco zit op dezelfde prijs per GJ, met een
          lager vastrecht. Vattenfall zit daaronder op de GJ-prijs. Op het warmtenet in Warande
          levert Ennatuurlijk; overstappen naar een andere leverancier kan niet.
        </p>
      </div>
    </Section>
  )
}
