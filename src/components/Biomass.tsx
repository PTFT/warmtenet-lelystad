import { costStack, market, money } from '../figures.ts'
import { changePercent, euroFromCents, formatNl, formatPercent } from '../format.ts'
import { Section } from './Section.tsx'

export function Biomass() {
  const gjDelta = euroFromCents(money.gj2027 - money.gj2026)
  const gjPercent = formatPercent(changePercent(money.gj2026, money.gj2027))
  const fixedPercent = formatPercent(changePercent(money.fixed2026, money.fixed2027))

  return (
    <Section
      id="biomassa"
      index="06"
      title="Biomassaprijzen en een gerechtvaardigde prijs"
      lede="Houtsnippers werden in 2026 duurder. Hieronder staat wat dat doet met de prijs van 1 GJ thuis, en welk deel van de tariefstijging daarmee te verklaren is."
    >
      <h3>Wat er in 2026 met de houtsnipperprijs gebeurde</h3>
      <ul className="plain-list">
        <li>
          De Duitse producentenprijsindex van Destatis voor industriële houtsnippers stond in
          oktober 2026 {formatNl(market.destatisPercent, 1)}% hoger dan een jaar eerder
          (gepubliceerd op 10 december 2026). Deze index meet industriële houtsnippers, niet
          houtsnippers uit het bos. Destatis Energiehout stond in september 2026{' '}
          {formatNl(market.destatisEnergiehoutPercent, 1)}% hoger dan een jaar eerder.
        </li>
        <li>
          Op de Europese biomassabeurs Baltpool lagen de contracten voor het vierde kwartaal
          ongeveer {market.baltpoolPercent}% hoger dan een jaar eerder: van €{market.baltpoolFrom}{' '}
          naar ruim €{market.baltpoolTo} per MWh, omgerekend ongeveer €{market.baltpoolPerGj} per
          GJ.
        </li>
        <li>
          Nederlandse commerciële houtsnippers kostten ongeveer €{market.chipsTonLow} tot €{market.chipsTonHigh} per ton, exclusief transport en btw. Bij {market.gjPerTon} GJ per
          ton is dat ongeveer €{market.chipsGjLow} tot €{market.chipsGjHigh} per GJ.
        </li>
        <li>
          Oorzaken: minder zaagresten door een zwakke bouw, een natte zomer, en hogere diesel- en
          transportkosten.
        </li>
      </ul>

      <h3>Doorgerekend naar 1 GJ thuis</h3>
      <ol className="steps">
        <li>
          <span className="step-no">Stap 1 · rendement en net</span>
          Ongeveer {formatNl(costStack.fuelPerDeliveredGj, 1)} GJ brandstof is nodig voor 1 GJ
          warmte thuis. Dat volgt uit een ketelrendement van {costStack.boilerEfficiency}% en{' '}
          {costStack.networkLoss}% verlies op het warmtenet.
        </li>
        <li>
          <span className="step-no">Stap 2 · brandstofmix</span>
          Van die brandstof is {costStack.biomassShare}% biomassa (€{market.chipsGjLow}–€{market.chipsGjHigh} per GJ) en {costStack.gasShare}% aardgas. De pure brandstof komt
          daarmee uit op ongeveer €{costStack.fuelLow}–€{costStack.fuelHigh} per GJ, inclusief {costStack.vat}% btw.
        </li>
        <li>
          <span className="step-no">Stap 3 · variabele kosten</span>
          Pompen, variabel onderhoud en vergelijkbare posten tellen ongeveer €{costStack.variableLow}–€{costStack.variableHigh} per GJ op.
        </li>
        <li>
          <span className="step-no">Stap 4 · uitkomst</span>
          De geschatte kostendekkende prijs is €{costStack.deliveredLow}–€{costStack.deliveredHigh}{' '}
          per GJ, naast {euroFromCents(money.fixed2027)} vastrecht. Primco ontving bovendien
          SDE-subsidie.
        </li>
      </ol>

      <div className="claim">
        <article className="claim-quiet">
          <p className="kicker">Uitlegbaar door houtsnippers en inflatie</p>
          <p className="claim-value">
            +€{costStack.explainableGjLow} tot +€{costStack.explainableGjHigh}
            <span> per GJ</span>
          </p>
          <p>
            {costStack.explainablePctLow}% tot {costStack.explainablePctHigh}%. Op de vaste kosten
            is {costStack.explainableFixedLow}% tot {costStack.explainableFixedHigh}% inflatie een
            houdbare band.
          </p>
        </article>
        <article className="claim-sharp">
          <p className="kicker">Tarief Ennatuurlijk, 2026 naar 2027</p>
          <p className="claim-value">
            +{gjDelta}
            <span> per GJ</span>
          </p>
          <p>
            {gjPercent}, afgerond 45%. De vaste kosten stijgen met {fixedPercent}.
          </p>
        </article>
      </div>
      <p>
        Zelfs bij volledige doorberekening van de Europese houtsnipperstijging blijft de
        tariefstijging dus een stuk groter dan de brandstof. Het deel daarboven volgt de
        gasprijs, niet de houtsnippers in de Flevopolder.
      </p>
    </Section>
  )
}
