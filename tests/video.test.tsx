import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { App } from '../src/App.tsx'
import {
  hostPlantVideoEmbedSrc,
  hostPlantVideoHref,
  sourceAnchorId,
  sourceNumber,
} from '../src/figures.ts'
import { LanguageProvider } from '../src/i18n/LanguageProvider.tsx'
import { en, nl } from '../src/i18n/messages.ts'

function renderApp() {
  return render(
    <LanguageProvider>
      <App />
    </LanguageProvider>,
  )
}

function youtubeIframe() {
  return document.querySelector('iframe[src*="youtube"]')
}

function heroSection() {
  const hero = document.getElementById('waarom')
  if (!hero) throw new Error('Hero section missing')
  return hero
}

describe('plant video facade', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.lang = 'nl'
    document.title = nl.title
  })

  afterEach(() => {
    cleanup()
    localStorage.clear()
  })

  it('shows a static Dutch poster in the hero without loading the YouTube iframe', async () => {
    renderApp()

    const play = screen.getByRole('button', { name: nl.hero.video.playAria })
    expect(heroSection().contains(play)).toBe(true)
    expect(document.getElementById('opwekking')?.querySelector('.plant-video')).toBeNull()
    expect(screen.getByRole('heading', { name: nl.hero.video.heading })).toBeTruthy()
    expect(screen.getByText(nl.hero.video.invite)).toBeTruthy()
    expect(screen.getByText(nl.hero.video.caption)).toBeTruthy()
    expect(screen.getByText(nl.hero.video.duration)).toBeTruthy()
    expect(play.textContent?.match(/0:50/g)).toHaveLength(1)
    expect(heroSection().querySelector('.hero-media-card')?.contains(play)).toBe(true)
    expect(play.querySelector('img')?.getAttribute('src')).toMatch(
      /host-lelystad-heating-plant/,
    )
    expect(youtubeIframe()).toBeNull()
    expect(document.querySelector('iframe')).toBeNull()

    await userEvent.setup().click(screen.getByRole('button', { name: nl.showAllSources(26) }))
    const number = sourceNumber(hostPlantVideoHref)
    expect(number).toBe(20)
    const cite = screen.getByRole('link', {
      name: nl.sources.cite(number, nl.sources.titles[hostPlantVideoHref]),
    })
    expect(cite).toHaveProperty('hash', `#${sourceAnchorId(number)}`)
    expect(document.getElementById(sourceAnchorId(number))).toBeTruthy()
    expect(
      screen.getByRole('link', {
        name: /Bekijk de video op YouTube.*opent in een nieuw tabblad/,
      }),
    ).toHaveProperty('href', hostPlantVideoHref)
    expect(
      screen.getByRole('link', {
        name: /HoSt Group – Lelystad Heating Plant: Renewable Heat from Prunings \(YouTube, 2019\).*opent in een nieuw tabblad/,
      }),
    ).toHaveProperty('href', hostPlantVideoHref)
  })

  it('replaces the Dutch poster with the privacy-enhanced YouTube embed on click', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('button', { name: nl.hero.video.playAria }))

    const iframe = screen.getByTitle(nl.hero.video.iframeTitle)
    expect(iframe.tagName).toBe('IFRAME')
    expect(heroSection().contains(iframe)).toBe(true)
    expect(iframe).toHaveProperty('src', hostPlantVideoEmbedSrc)
    expect(iframe.getAttribute('src')).toContain(
      'https://www.youtube-nocookie.com/embed/eL3DlglY3wo',
    )
    expect(iframe.getAttribute('referrerpolicy')).toBe('strict-origin-when-cross-origin')
    expect(iframe.getAttribute('allow')).toBe(
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
    )
    expect(iframe.hasAttribute('allowfullscreen')).toBe(true)
    expect(screen.queryByRole('button', { name: nl.hero.video.playAria })).toBeNull()
    expect(screen.getByText(nl.hero.video.caption)).toBeTruthy()
    expect(window.location.hash === '' || window.location.hash === '#waarom').toBe(true)
  })

  it('shows the English poster, citation and inline embed after switching language', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('button', { name: nl.langSwitchToEn }))

    expect(screen.getByRole('heading', { name: en.hero.video.heading })).toBeTruthy()
    const play = screen.getByRole('button', { name: en.hero.video.playAria })
    expect(heroSection().contains(play)).toBe(true)
    expect(document.getElementById('opwekking')?.querySelector('.plant-video')).toBeNull()
    expect(screen.getByText(en.hero.video.invite)).toBeTruthy()
    expect(screen.getByText(en.hero.video.caption)).toBeTruthy()
    expect(play.textContent?.match(/0:50/g)).toHaveLength(1)
    expect(heroSection().querySelector('.hero-media-card')?.contains(play)).toBe(true)
    expect(youtubeIframe()).toBeNull()

    await user.click(screen.getByRole('button', { name: en.showAllSources(26) }))
    const number = sourceNumber(hostPlantVideoHref)
    expect(number).toBe(20)
    expect(
      screen.getByRole('link', {
        name: en.sources.cite(number, en.sources.titles[hostPlantVideoHref]),
      }),
    ).toHaveProperty('hash', `#${sourceAnchorId(number)}`)
    expect(
      screen.getByRole('link', {
        name: /Watch the video on YouTube.*opens in a new tab/,
      }),
    ).toHaveProperty('href', hostPlantVideoHref)
    expect(
      screen.getByRole('link', {
        name: /HoSt Group – Lelystad Heating Plant: Renewable Heat from Prunings \(YouTube, 2019\).*opens in a new tab/,
      }),
    ).toHaveProperty('href', hostPlantVideoHref)

    await user.click(play)

    const iframe = screen.getByTitle(en.hero.video.iframeTitle)
    expect(heroSection().contains(iframe)).toBe(true)
    expect(iframe.getAttribute('src')).toBe(hostPlantVideoEmbedSrc)
    expect(iframe.getAttribute('referrerpolicy')).toBe('strict-origin-when-cross-origin')
  })
})
