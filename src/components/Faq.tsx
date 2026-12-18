import { useState } from 'react'
import { money } from '../figures.ts'
import { euroFromCents } from '../format.ts'
import { Section } from './Section.tsx'

const fixed2027 = euroFromCents(money.fixed2027)

const items = [
  {
    id: 'maximum',
    question: 'Waarom kiest Ennatuurlijk voor het maximumtarief?',
    paragraphs: [
      'Het warmtetarief is via het NMDA-principe gekoppeld aan de gasprijs: niet meer dan anders. Door het conflict in het Midden-Oosten is gas duur, en het maximum van de ACM stijgt mee.',
      'Een hogere gasprijs zorgt er ook voor dat de SDE-subsidie automatisch lager uitvalt. Ennatuurlijk hanteert één tarief voor al zijn netten in het land. Op een warmtenet is er geen concurrentie tussen leveranciers. De ACM toetst het rendement niet vooraf, maar achteraf via de rendementstoets.',
    ],
  },
  {
    id: 'locatie',
    question: 'Mag Ennatuurlijk tarieven per locatie aanpassen?',
    paragraphs: [
      'Ja. De tarieven van de ACM zijn een maximum, geen plicht om dat maximum te rekenen. Voor sommige projecten gelden afwijkende afspraken. Zonder zo’n aparte afspraak hanteert Ennatuurlijk één landelijk standaardtarief.',
      'Je eigen tarief staat vanaf 1 januari in Mijn Warmte.',
    ],
  },
  {
    id: 'koppeling',
    question: 'Wanneer verdwijnt de koppeling met de gasprijs?',
    paragraphs: [
      'De Wet collectieve warmte gaat in op 1 januari 2027. De ACM verwacht dat de koppeling met de gasprijs nog tot en met 2030 blijft bestaan. Daarna moeten kostengebaseerde tarieven ingaan.',
    ],
  },
  {
    id: 'plicht',
    question: 'Wat betekent de aansluitplicht in mijn koopcontract?',
    paragraphs: [
      'In veel nieuwbouwcontracten in Warande staat een aansluitplicht met een kettingbeding. De aansluiting moet fysiek blijven zitten, en het vastrecht blijf je betalen.',
      `Een plicht om ook gigajoules af te nemen staat er meestal niet in. Verwarmen met bijvoorbeeld airco’s mag dus wel. Het vastrecht van ${fixed2027} per jaar loopt dan wel door.`,
    ],
  },
] as const

export function Faq() {
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set(['maximum']))

  function toggle(id: string) {
    setOpen((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <Section
      id="vragen"
      index="07"
      title="Veelgestelde vragen"
      lede="Vier vragen over het maximumtarief, lokale afspraken, de gasprijskoppeling en de aansluitplicht."
    >
      <div className="faq">
        {items.map((item) => {
          const expanded = open.has(item.id)
          return (
            <div className="faq-item" key={item.id}>
              <h3>
                <button
                  type="button"
                  id={`${item.id}-button`}
                  aria-expanded={expanded}
                  aria-controls={`${item.id}-panel`}
                  onClick={() => toggle(item.id)}
                >
                  <span>{item.question}</span>
                  <span className="faq-mark" aria-hidden="true">
                    {expanded ? '–' : '+'}
                  </span>
                </button>
              </h3>
              <div
                id={`${item.id}-panel`}
                role="region"
                aria-labelledby={`${item.id}-button`}
                className={expanded ? 'faq-panel' : 'faq-panel is-shut'}
              >
                {item.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
