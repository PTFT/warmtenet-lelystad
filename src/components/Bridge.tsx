import { heat } from '../figures.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { ChapterArt } from './ChapterArt.tsx'
import { NextChapter } from './NextChapter.tsx'
import { SourceCite } from './SourceCite.tsx'

export function Bridge() {
  const { messages } = useLanguage()

  return (
    <section className="section" id="prijsvraag" aria-labelledby="prijsvraag-title">
      <div className="wrap">
        <ChapterArt id="prijsvraag" label={messages.bridge.artAlt} />
        <div className="section-head">
          <p className="section-index">03</p>
          <div>
            <h2 id="prijsvraag-title">{messages.bridge.title(heat.y2025.biomass)}</h2>
          </div>
        </div>
        <ol className="bridge-answers">
          {messages.bridge.answers.map((answer) => (
            <li key={answer.href}>
              <p>
                {answer.text}
                {answer.cite ? (
                  <>
                    {' '}
                    <SourceCite href={answer.cite} />
                  </>
                ) : null}
              </p>
              <a href={answer.href}>{messages.bridge.readMore}</a>
            </li>
          ))}
        </ol>
        <NextChapter fromId="prijsvraag" />
      </div>
    </section>
  )
}
