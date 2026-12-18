import { useEffect, useState } from 'react'

const links = [
  ['kerncijfers', 'Kerncijfers'],
  ['rekentool', 'Rekentool'],
  ['tarieven', 'Tarieven'],
  ['opwekking', 'Opwekking'],
  ['gas-per-warmtenet', 'Gas per warmtenet'],
  ['biomassa', 'Biomassa'],
  ['vragen', 'Vragen'],
  ['bronnen', 'Bronnen'],
] as const

export function Header() {
  const [current, setCurrent] = useState<string>(links[0][0])

  useEffect(() => {
    const sections = links
      .map(([id]) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setCurrent(visible.target.id)
      },
      { rootMargin: '-15% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] },
    )

    for (const section of sections) observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div className="masthead">
        <div className="wrap masthead-inner">
          <span>Bewonersuitleg</span>
          <span aria-hidden="true">·</span>
          <span>Stadsverwarming Lelystad</span>
        </div>
        <p className="independence">
          <span className="wrap independence-inner">
            <strong className="independence-mark">Onafhankelijk bewonersinitiatief</strong>
            {' '}
            — niet gelieerd aan Ennatuurlijk, Primco of Gemeente Lelystad
          </span>
        </p>
      </div>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#kerncijfers">
            <span className="brand-place">Lelystad</span>
            <span className="brand-name">Warande</span>
          </a>
          <nav className="nav" aria-label="Onderdelen van deze pagina">
            {links.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={current === id ? 'location' : undefined}
                onClick={() => setCurrent(id)}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>
    </>
  )
}
