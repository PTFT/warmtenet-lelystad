import { useEffect, useId, useRef, useState } from 'react'
import { CHAPTER_COUNT, chapters } from '../chapters.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { LanguageSwitch } from './LanguageSwitch.tsx'

export function Header() {
  const { messages } = useLanguage()
  const [current, setCurrent] = useState<string>(chapters[0].id)
  const [progress, setProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const labels = {
    waarom: messages.nav.waarom,
    rekentool: messages.nav.rekentool,
    prijsvraag: messages.nav.prijsvraag,
    tarieven: messages.nav.tarieven,
    opwekking: messages.nav.opwekking,
    'gas-per-warmtenet': messages.nav.gas,
    biomassa: messages.nav.biomassa,
    vragen: messages.nav.vragen,
    bronnen: messages.nav.bronnen,
    doen: messages.nav.doen,
  } as const

  const currentChapter = chapters.find((chapter) => chapter.id === current) ?? chapters[0]
  const currentLabel = labels[currentChapter.id]

  useEffect(() => {
    const updateCurrent = () => {
      const header = document.querySelector('.site-header')
      const headerBottom = header?.getBoundingClientRect().bottom ?? 96
      const section = document.querySelector('.section')
      const landed = section ? Number.parseFloat(getComputedStyle(section).scrollMarginTop) || 0 : 0
      const marker = Math.max(headerBottom + 16, landed + 8)
      let active: string = chapters[0].id
      let sawLayout = false
      for (const chapter of chapters) {
        const section = document.getElementById(chapter.id)
        if (!section) continue
        const rect = section.getBoundingClientRect()
        if (rect.height !== 0 || rect.top !== 0) sawLayout = true
        if (rect.top <= marker) active = chapter.id
      }
      if (sawLayout) setCurrent(active)
    }

    updateCurrent()
    window.addEventListener('scroll', updateCurrent, { passive: true })
    window.addEventListener('resize', updateCurrent)
    return () => {
      window.removeEventListener('scroll', updateCurrent)
      window.removeEventListener('resize', updateCurrent)
    }
  }, [])

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const next = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      setProgress(next)
    }
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const onPointer = (event: MouseEvent) => {
      const target = event.target as Node
      if (menuRef.current?.contains(target) || menuButtonRef.current?.contains(target)) {
        return
      }
      setMenuOpen(false)
    }

    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onPointer)
    }
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#waarom">
          <span className="brand-name">{messages.brandName}</span>
          <span className="brand-place">{messages.brandPlace}</span>
        </a>
        <p className="chapter-progress" aria-live="polite">
          {messages.chapterProgress(
            currentChapter.index,
            String(CHAPTER_COUNT).padStart(2, '0'),
            currentLabel,
          )}
        </p>
        <div className="header-actions">
          <button
            ref={menuButtonRef}
            className="chapter-menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? messages.chapterMenuClose : messages.chapterMenu}
          </button>
          <LanguageSwitch />
        </div>
      </div>
      <div
        className="scroll-progress"
        role="progressbar"
        aria-label={messages.navLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
      >
        <span className="scroll-progress-bar" style={{ width: `${progress * 100}%` }} />
      </div>
      <div
        ref={menuRef}
        id={menuId}
        className={menuOpen ? 'chapter-menu is-open' : 'chapter-menu'}
        hidden={!menuOpen}
      >
        <nav className="wrap chapter-menu-nav" aria-label={messages.navLabel}>
          {chapters.map((chapter) => (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              aria-current={current === chapter.id ? 'location' : undefined}
              onClick={() => {
                setCurrent(chapter.id)
                setMenuOpen(false)
              }}
            >
              <span className="chapter-menu-index">{chapter.index}</span>
              {labels[chapter.id]}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
