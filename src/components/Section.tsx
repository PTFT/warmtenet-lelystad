import type { ReactNode } from 'react'
import { NextChapter } from './NextChapter.tsx'

export function Section({
  id,
  index,
  title,
  lede,
  children,
}: {
  id: string
  index: string
  title: string
  lede?: ReactNode
  children: ReactNode
}) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="section-head">
          <p className="section-index">{index}</p>
          <div>
            <h2 id={`${id}-title`}>{title}</h2>
            {lede ? <p className="lede">{lede}</p> : null}
          </div>
        </div>
        {children}
        <NextChapter fromId={id} />
      </div>
    </section>
  )
}
