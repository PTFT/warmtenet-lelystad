import { money, suppliers, tariffRows } from '../figures.ts'
import { changePercent, euroFromCents, formatPercent } from '../format.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { Section } from './Section.tsx'

export function Tariffs() {
  const { locale, messages } = useLanguage()

  return (
    <Section
      id="tarieven"
      index="04"
      title={messages.tariffs.title}
      summary={messages.tariffs.summary}
      lede={messages.tariffs.lede}
      collapsible
      art="tarieven"
    >
      <div className="table-block">
        <p className="scroll-hint">{messages.scrollHint}</p>
        <div className="table-wrap">
          <table className="tariff-table">
            <caption>{messages.tariffs.caption}</caption>
            <thead>
              <tr>
                <th scope="col">{messages.tariffs.item}</th>
                <th scope="col">{messages.tariffs.increase}</th>
                <th scope="col">2027</th>
                <th scope="col">2026</th>
              </tr>
            </thead>
            <tbody>
              {tariffRows.map((row) => (
                <tr key={row.id} className={row.emphasize ? 'is-total' : undefined}>
                  <th scope="row">{messages.tariffs.rows[row.id]}</th>
                  <td className="num delta">
                    {formatPercent(changePercent(row.y2026, row.y2027), 1, locale)}
                  </td>
                  <td className="num">{euroFromCents(row.y2027, locale)}</td>
                  <td className="num">{euroFromCents(row.y2026, locale)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="fine">
          {messages.tariffs.fine(
            euroFromCents(money.gj2027 - money.gj2026, locale),
            euroFromCents(money.fixed2027, locale),
            euroFromCents(money.acmFixed2027, locale),
            euroFromCents(1, locale),
          )}
        </p>
      </div>

      <div className="table-block">
        <p className="scroll-hint">{messages.scrollHint}</p>
        <div className="table-wrap">
          <table className="tariff-table">
            <caption>{messages.tariffs.suppliersCaption}</caption>
            <thead>
              <tr>
                <th scope="col">{messages.tariffs.supplier}</th>
                <th scope="col">{messages.tariffs.perGj}</th>
                <th scope="col">{messages.tariffs.fixedPerYear}</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.map((supplier) => (
                <tr key={supplier.id} className={supplier.id === 'ennatuurlijk' ? 'is-here' : undefined}>
                  <th scope="row">
                    {supplier.name}
                    <span className="row-note">{messages.tariffs.notes[supplier.id]}</span>
                  </th>
                  <td className="num">{euroFromCents(supplier.gj, locale)}</td>
                  <td className="num">{euroFromCents(supplier.fixed, locale)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="fine">{messages.tariffs.suppliersFine}</p>
      </div>
    </Section>
  )
}
