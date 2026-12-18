import { sources } from '../figures.ts'
import { Section } from './Section.tsx'

export function Sources() {
  return (
    <Section
      id="bronnen"
      index="07"
      title="Bronnen"
      lede="De cijfers op deze pagina komen uit de onderstaande openbare publicaties."
    >
      <ol className="sources">
        {sources.map((source) => {
          const host = new URL(source.href).host.replace(/^www\./, '')
          return (
            <li key={source.href}>
              <a className="ext" href={source.href} target="_blank" rel="noopener noreferrer">
                {source.title}
                <span className="sr-only"> (opent in een nieuw tabblad)</span>
              </a>
              <span className="source-host">{host}</span>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
