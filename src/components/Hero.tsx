import { money } from '../figures.ts'
import { changePercent, euroFromCents, formatPercent } from '../format.ts'

export function Hero() {
  const gjChange = formatPercent(changePercent(money.gj2026, money.gj2027))
  const fixedChange = formatPercent(changePercent(money.fixed2026, money.fixed2027))

  return (
    <section className="section hero" id="kerncijfers" aria-labelledby="paginatitel">
      <div className="wrap">
        <p className="section-index">01</p>
        <p className="kicker">Kerncijfers</p>
        <h1 id="paginatitel">
          Stadsverwarming in Lelystad (Warande): waar betaal je in 2027 voor?
        </h1>
        <p className="deck">
          Ennatuurlijk zet het tarief voor 2027 op het volle maximum van de ACM. In Warande komt
          de warmte voor 96% uit lokale biomassa van de Primco-centrale. De stijging volgt de
          gasprijs. De duurdere houtsnippers van 2026 verklaren maar een beperkt deel.
        </p>
        <div className="metrics">
          <article className="metric metric-heat">
            <p className="metric-value">{euroFromCents(money.gj2027)}</p>
            <p className="metric-unit">per GJ in 2027</p>
            <p className="metric-note">
              {gjChange} t.o.v. {euroFromCents(money.gj2026)} in 2026
            </p>
          </article>
          <article className="metric metric-ink">
            <p className="metric-value">{euroFromCents(money.fixed2027)}</p>
            <p className="metric-unit">vaste kosten per jaar</p>
            <p className="metric-note">
              {fixedChange} t.o.v. {euroFromCents(money.fixed2026)} in 2026
            </p>
          </article>
          <article className="metric metric-pine">
            <p className="metric-value">96%</p>
            <p className="metric-unit">biomassa</p>
            <p className="metric-note">4% aardgas voor piek en back-up. Warmte-etiket 2025.</p>
          </article>
          <article className="metric metric-sand">
            <p className="metric-value">€25–€35</p>
            <p className="metric-unit">per GJ, geschatte kostendekkende prijs</p>
            <p className="metric-note">Inclusief duurdere houtsnippers in 2026.</p>
          </article>
        </div>
        <p className="fine">
          Tarieven van leveranciers zijn inclusief btw. De bandbreedte van €25–€35 is een
          schatting van de kostendekkende prijs, geen officieel tarief.
        </p>
        <p className="hero-cta">
          <a href="#rekentool">Reken met je eigen verbruik</a>
        </p>
      </div>
    </section>
  )
}
