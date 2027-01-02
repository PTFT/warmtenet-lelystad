import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { App } from '../src/App.tsx'
import {
  LANGUAGE_STORAGE_KEY,
  readStoredLanguage,
} from '../src/i18n/language.ts'
import { LanguageProvider } from '../src/i18n/LanguageProvider.tsx'
import {
  acmCostBasedCitationHref,
  acmRendementCitationHref,
  destatisCitationHrefs,
  pblCitationHref,
  sourceAnchorId,
  sourceNumber,
  sources,
} from '../src/figures.ts'
import { en, nl } from '../src/i18n/messages.ts'

function renderApp() {
  return render(
    <LanguageProvider>
      <App />
    </LanguageProvider>,
  )
}

describe('language switcher', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.lang = 'nl'
    document.title = nl.title
  })

  afterEach(() => {
    cleanup()
    localStorage.clear()
  })

  it('falls back to Dutch when storage is empty or invalid', () => {
    expect(readStoredLanguage()).toBe('nl')
    localStorage.setItem(LANGUAGE_STORAGE_KEY, 'fr')
    expect(readStoredLanguage()).toBe('nl')
  })

  it('renders Dutch by default for a first-time visitor', async () => {
    renderApp()

    expect(document.documentElement.lang).toBe('nl')
    expect(document.title).toBe('Warmtenet Lelystad: waar betaal je in 2027 voor?')
    expect(nl.title).toBe('Warmtenet Lelystad: waar betaal je in 2027 voor?')
    expect(nl.hero.title).toBe('Onze warmte komt uit hout. Waarom betalen we dan de gasprijs?')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(nl.hero.title)
    expect(document.querySelector('.hero-purpose')?.textContent).toBe(
      `${nl.hero.purpose.before}${nl.hero.purpose.emphasis}${nl.hero.purpose.after}`,
    )
    expect(document.querySelector('.hero-purpose strong')?.textContent).toBe(
      'de forse prijsstijging',
    )
    expect(screen.getByText(nl.hero.deck('€40,97', '€59,31', '+45%'))).toBeTruthy()
    expect(document.querySelector('.hero-house-costs')).toBeNull()
    expect(document.querySelector('.hero-intro-copy table')).toBeNull()
    expect(screen.getByText(nl.brandName)).toBeTruthy()
    expect(screen.getByText(nl.independenceMark)).toBeTruthy()
    expect(
      screen.getAllByText(
        'Deze site is gemaakt door bewoners van Warande om onafhankelijk te informeren en context te geven bij de prijsstijging van het warmtenet.',
        { exact: false },
      ),
    ).toHaveLength(1)
    expect(screen.getByRole('heading', { name: 'Wat je moet weten' })).toBeTruthy()
    expect(screen.getByText('Monopolie:')).toBeTruthy()
    expect(screen.getByText('bewoners zijn verplicht aangesloten', { exact: false })).toBeTruthy()
    expect(
      screen.getByText('en kunnen niet overstappen naar een andere leverancier.', { exact: false }),
    ).toBeTruthy()
    expect(
      screen.getByText('over dat hogere tarief rekent de overheid ook nog 21% btw, dus de schatkist verdient mee.'),
    ).toBeTruthy()
    expect(screen.queryByText('Efficiënt:')).toBeNull()
    expect(screen.getByText('Duurzaam:')).toBeTruthy()
    expect(
      screen.getByText(
        'één duurzame bron verwarmt alle aangesloten woningen, in plaats van een gasketel per huis.',
        { exact: false },
      ),
    ).toBeTruthy()
    expect(
      screen.getByText(
        'In Warande komt 96% van de warmte uit lokale houtsnippers, met maximaal 4% aardgas.',
        { exact: false },
      ),
    ).toBeTruthy()
    expect(screen.getByText('Nieuwe wet:')).toBeTruthy()
    expect(
      screen.getByText(
        'sinds 1 januari 2027 geldt de Wet collectieve warmte (Wcw). De gemeente wijst het warmtebedrijf aan; dat moet op termijn in meerderheid publiek zijn.',
      ),
    ).toBeTruthy()
    expect(screen.getByText('Vastrecht:')).toBeTruthy()
    expect(
      screen.getByText(
        'Alleen woningen op het warmtenet betalen vastrecht: €903,53 per jaar in 2027. Woningen in Warande zonder aansluiting betalen dat niet.',
      ),
    ).toBeTruthy()
    expect(screen.getByText('Vastrecht:').closest('li')?.textContent).toMatch(
      /Alleen woningen op het warmtenet betalen vastrecht: €903,53 per jaar in 2027\. Woningen in Warande zonder aansluiting betalen dat niet\.\s*\[5\]/,
    )
    expect(screen.getByText('Warmtepompen verhogen wel de kans op netcongestie', { exact: false })).toBeTruthy()
    expect(
      screen.getByText(
        'en op koude winterdagen gebruiken centrales extra gas, ook voor de stroom van warmtepompen.',
        { exact: false },
      ),
    ).toBeTruthy()
    expect(nl.footer.body).not.toContain('Monopolie:')
    expect(document.querySelector('.site-footer')?.textContent).toContain(nl.footer.body)
    expect(screen.getByRole('link', { name: 'Mijn Warmte' })).toHaveProperty(
      'href',
      'https://www.mijnwarmte.nl/',
    )
    expect(nl.footer.body).toContain(
      'Je voorschot kan al hoger zijn; doe vanaf 1 januari een voorschotcheck.',
    )
    expect(screen.getByText(nl.footer.updated)).toBeTruthy()
    expect(
      nl.footer.body.startsWith(
        'Deze site is gemaakt door bewoners van Warande om onafhankelijk te informeren en context te geven bij de prijsstijging van het warmtenet.',
      ),
    ).toBe(true)
    expect(nl.footer.body).toContain(
      'Gebaseerd op openbare bronnen; niet gelieerd aan Ennatuurlijk, Primco of Gemeente Lelystad.',
    )
    expect(screen.getByRole('heading', { name: nl.calc.title })).toBeTruthy()
    expect(screen.getByRole('slider', { name: nl.calc.usageAria })).toHaveProperty('value', '35')
    expect(screen.getByText(nl.calc.customUsage)).toBeTruthy()
    expect(screen.queryByRole('button', { name: '30 GJ' })).toBeNull()
    await userEvent.setup().click(screen.getByRole('button', { name: nl.showCalculation }))
    expect(document.getElementById('calc-breakdown')?.textContent).not.toMatch(
      /kostengebaseerd|kostendekkend|Geschatte kosten per GJ|Verschil door de gasprijskoppeling/,
    )
    expect(screen.getByRole('heading', { name: nl.calc.suppliersTitle })).toBeTruthy()
    expect(screen.getByRole('heading', { name: nl.tariffs.title })).toBeTruthy()
    expect(screen.getByRole('heading', { name: nl.faq.title })).toBeTruthy()
    expect(screen.getByText(nl.gas.lede('€59,31'), { exact: false })).toBeTruthy()
    expect(nl.gas.lede('€59,31')).toContain('maximaal 4% aardgas')
    expect(nl.gas.lede('€59,31')).not.toContain('0–4%')
    expect(screen.getByText('max. 4% gas')).toBeTruthy()
    expect(screen.getAllByText('100% gas').length).toBeGreaterThan(0)
    expect(screen.getByText(nl.gas.sourceNote, { exact: false })).toBeTruthy()
    expect(nl.gas.sourceNote).toContain('Donkergrijs is de aardgasketel, lichtgrijs is aardgas-wkk')
    expect(nl.gas.sourceNote).not.toMatch(/Donkerrood|oker/)
    expect(screen.getByRole('button', { name: nl.langNl }).getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByRole('button', { name: nl.langSwitchToEn }).getAttribute('aria-pressed')).toBe(
      'false',
    )
    expect(
      screen.getByText(nl.tariffs.fine('€18,34', '€903,54', '€903,53', '€0,01')),
    ).toBeTruthy()
    expect(
      screen.getAllByRole('link', { name: nl.footer.contactEmail })[0],
    ).toHaveProperty('href', `mailto:${nl.footer.contactEmail}`)
    expect(screen.getByText(nl.footer.contactBefore, { exact: false })).toBeTruthy()
    expect(screen.getByText(nl.biomass.destatis('24,0', '3,0'))).toBeTruthy()
    expect(
      screen.getByText(nl.biomass.chips('59', '6,6', '9', '83', '7,6', '11')),
    ).toBeTruthy()
    expect(screen.queryByText(/Baltpool/)).toBeNull()
    expect(screen.queryByText(/Litouw/)).toBeNull()
    expect(screen.queryByText(/€65 tot €75 per ton/)).toBeNull()
    expect(screen.queryByText(/€8–€10 per GJ/)).toBeNull()
    await userEvent.setup().click(screen.getByRole('button', { name: nl.showAllSources(sources.length) }))
    for (const href of destatisCitationHrefs) {
      const number = sourceNumber(href)
      const cite = screen.getByRole('link', {
        name: nl.sources.cite(number, nl.sources.titles[href]),
      })
      expect(cite).toHaveProperty('hash', `#${sourceAnchorId(number)}`)
      expect(document.getElementById(sourceAnchorId(number))).toBeTruthy()
    }
    {
      const number = sourceNumber(pblCitationHref)
      const cite = screen.getByRole('link', {
        name: nl.sources.cite(number, nl.sources.titles[pblCitationHref]),
      })
      expect(cite).toHaveProperty('hash', `#${sourceAnchorId(number)}`)
      expect(document.getElementById(sourceAnchorId(number))).toBeTruthy()
    }
    {
      const number = sourceNumber(acmRendementCitationHref)
      const cite = screen.getByRole('link', {
        name: nl.sources.cite(number, nl.sources.titles[acmRendementCitationHref]),
      })
      expect(cite).toHaveProperty('hash', `#${sourceAnchorId(number)}`)
      expect(document.getElementById(sourceAnchorId(number))).toBeTruthy()
    }
    await userEvent.setup().click(
      screen.getByRole('button', {
        name: nl.faq.items.find((item) => item.id === 'koppeling')!.question,
      }),
    )
    {
      const number = sourceNumber(acmCostBasedCitationHref)
      const cite = screen.getByRole('link', {
        name: nl.sources.cite(number, nl.sources.titles[acmCostBasedCitationHref]),
      })
      expect(cite).toHaveProperty('hash', `#${sourceAnchorId(number)}`)
      expect(document.getElementById(sourceAnchorId(number))).toBeTruthy()
    }
    sources.forEach((_, index) => {
      expect(document.getElementById(sourceAnchorId(index + 1))).toBeTruthy()
    })
    expect(
      screen.getByRole('link', {
        name: /NOS – Gebruik warmtenet wordt fors duurder \(dec 2026\)/,
      }),
    ).toHaveProperty(
      'href',
      'https://nos.nl/artikel/2644048-warmtenet-fors-duurder-aantal-bedrijven-voert-maximaal-toegestane-prijs-in',
    )
    expect(
      screen.getByRole('link', {
        name: /Gemeente Lelystad – Op weg naar nieuwe energie/,
      }),
    ).toHaveProperty('href', 'https://www.gemeentelelystad.nl/nieuweenergie')
    expect(
      screen.getByRole('link', {
        name: /AD\.nl – Gemiddeld huishouden met stadsverwarming betaalt bijna 2400 euro \(dec 2026\)/,
      }),
    ).toHaveProperty(
      'href',
      'https://www.ad.nl/binnenland/gemiddeld-huishouden-met-stadsverwarming-betaalt-straks-bijna-2400-euro-per-jaar-na-forse-tariefstijging~a78276d1/',
    )
    expect(
      screen.getByRole('link', {
        name: /Destatis – FAQ producentenprijzen houtpellets en houtsnippers \(GP 1610 23\).*opent in een nieuw tabblad/,
      }),
    ).toHaveProperty(
      'href',
      'https://www.destatis.de/DE/Themen/Wirtschaft/Preise/Erzeugerpreisindex-gewerbliche-Produkte/FAQ/holzpellets.html',
    )
    expect(
      screen.getByRole('link', {
        name: /PBL – Eindadvies basisbedragen SDE\+\+ 2026 \(Tabel 10\.2, feb 2026\).*opent in een nieuw tabblad/,
      }),
    ).toHaveProperty(
      'href',
      'https://www.pbl.nl/downloads/pbl-2026-eindadvies-sde-plus-plus-2026-5698pdf',
    )
    expect(
      screen.getByRole('link', {
        name: /ACM – Rendementsmonitor warmteleveranciers 2024 \(PDF\).*opent in een nieuw tabblad/,
      }),
    ).toHaveProperty(
      'href',
      'https://www.acm.nl/system/files/documents/rendementsmonitor-warmteleveranciers-2024.pdf',
    )
    expect(
      screen.getByRole('link', {
        name: /ACM – Onderzoek: Mogelijk grote tariefverschillen bij kostengebaseerde tarieven voor warmte.*opent in een nieuw tabblad/,
      }),
    ).toHaveProperty(
      'href',
      'https://www.acm.nl/nl/publicaties/onderzoek-mogelijk-grote-tariefverschillen-bij-kostengebaseerde-tarieven-voor-warmte',
    )
    expect(
      screen.getByRole('link', {
        name: /Radio Lelystad – PVV wil verder nadenken over stadsverwarming nu de tarieven stijgen \(4 dec 2026\).*opent in een nieuw tabblad/,
      }),
    ).toHaveProperty(
      'href',
      'https://radiolelystad.nl/pvv-wil-verder-nadenken-over-stadsverwarming-nu-de-tarieven-stijgen',
    )
    expect(
      screen.getByRole('link', {
        name: /Radio Lelystad – Bewoners Warande stellen kritische vragen over verplichting stadsverwarming \(29 dec 2026\).*opent in een nieuw tabblad/,
      }),
    ).toHaveProperty(
      'href',
      'https://radiolelystad.nl/bewoners-warande-stellen-kritische-vragen-over-verplichting-stadsverwarming',
    )
    for (const source of sources) {
      expect(nl.sources.titles[source.href]).toBeTruthy()
      expect(en.sources.titles[source.href]).toBeTruthy()
    }
  })

  it('switches to English from the top-right control and back to Dutch', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('button', { name: nl.langSwitchToEn }))

    expect(document.documentElement.lang).toBe('en')
    expect(document.title).toBe('Lelystad district heating: what are you paying for in 2027?')
    expect(en.title).toBe('Lelystad district heating: what are you paying for in 2027?')
    expect(en.hero.title).toBe('Our heat comes from wood. So why do we pay the gas price?')
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('en')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(en.hero.title)
    expect(document.querySelector('.hero-purpose')?.textContent).toBe(
      `${en.hero.purpose.before}${en.hero.purpose.emphasis}${en.hero.purpose.after}`,
    )
    expect(document.querySelector('.hero-purpose strong')?.textContent).toBe(
      'the steep price increase',
    )
    expect(screen.getByText(en.hero.deck('€40.97', '€59.31', '+45%'))).toBeTruthy()
    expect(document.querySelector('.hero-house-costs')).toBeNull()
    expect(document.querySelector('.hero-intro-copy table')).toBeNull()
    expect(screen.getByText(en.brandName)).toBeTruthy()
    expect(screen.getByText(en.independenceMark)).toBeTruthy()
    expect(
      screen.getAllByText(
        'This site was made by residents of Warande to provide independent information and context on the heat network price increase.',
        { exact: false },
      ),
    ).toHaveLength(1)
    expect(screen.getByRole('heading', { name: 'What you need to know' })).toBeTruthy()
    expect(screen.getByText('Monopoly:')).toBeTruthy()
    expect(
      screen.getByText('residents are required to be connected', { exact: false }),
    ).toBeTruthy()
    expect(
      screen.getByText('and cannot switch to another supplier.', { exact: false }),
    ).toBeTruthy()
    expect(
      screen.getByText('the government also charges 21% VAT on that higher tariff, so the treasury earns along.'),
    ).toBeTruthy()
    expect(screen.queryByText('Efficient:')).toBeNull()
    expect(screen.getByText('Sustainable:')).toBeTruthy()
    expect(
      screen.getByText(
        'one sustainable source heats all connected homes instead of a gas boiler in every house.',
        { exact: false },
      ),
    ).toBeTruthy()
    expect(
      screen.getByText(
        "In Warande, 96% of the heat comes from local wood chips, with at most 4% natural gas.",
        { exact: false },
      ),
    ).toBeTruthy()
    expect(screen.getByText('New law:')).toBeTruthy()
    expect(
      screen.getByText(
        'since 1 January 2027 the Collective Heat Act (Wcw) applies. The municipality designates the heat company, which must eventually be majority publicly owned.',
      ),
    ).toBeTruthy()
    expect(screen.getByText('Fixed charge:')).toBeTruthy()
    expect(
      screen.getByText(
        'Only homes on the heat network pay a fixed charge: €903.53 per year in 2027. Homes in Warande without a connection do not.',
      ),
    ).toBeTruthy()
    expect(screen.getByText('Fixed charge:').closest('li')?.textContent).toMatch(
      /Only homes on the heat network pay a fixed charge: €903\.53 per year in 2027\. Homes in Warande without a connection do not\.\s*\[5\]/,
    )
    expect(
      screen.getByText('Heat pumps do raise the risk of grid congestion', { exact: false }),
    ).toBeTruthy()
    expect(
      screen.getByText(
        'and on cold winter days power plants use extra gas, including for the electricity heat pumps need.',
        { exact: false },
      ),
    ).toBeTruthy()
    expect(en.footer.body).not.toContain('Monopoly:')
    expect(document.querySelector('.site-footer')?.textContent).toContain(en.footer.body)
    expect(screen.getByRole('link', { name: 'Mijn Warmte' })).toHaveProperty(
      'href',
      'https://www.mijnwarmte.nl/',
    )
    expect(en.footer.body).toContain(
      'Your advance payment may already be higher; from 1 January, do an advance check.',
    )
    expect(screen.getByText(en.footer.updated)).toBeTruthy()
    expect(
      en.footer.body.startsWith(
        'This site was made by residents of Warande to provide independent information and context on the heat network price increase.',
      ),
    ).toBe(true)
    expect(en.footer.body).toContain(
      'Based on public sources; not affiliated with Ennatuurlijk, Primco or the Municipality of Lelystad.',
    )
    expect(screen.getByRole('heading', { name: en.calc.title })).toBeTruthy()
    await user.click(screen.getByRole('button', { name: en.showCalculation }))
    expect(document.getElementById('calc-breakdown')?.textContent).not.toMatch(
      /cost-based tariff|cost-covering|Estimated cost per GJ|Difference due to the gas-price link/,
    )
    expect(screen.getByRole('heading', { name: en.calc.suppliersTitle })).toBeTruthy()
    expect(screen.getByRole('heading', { name: en.tariffs.title })).toBeTruthy()
    expect(screen.getByRole('heading', { name: en.generation.title })).toBeTruthy()
    expect(screen.getByRole('heading', { name: en.gas.title })).toBeTruthy()
    expect(screen.getByText(en.gas.lede('€59.31'), { exact: false })).toBeTruthy()
    expect(en.gas.lede('€59.31')).toContain('at most 4% natural gas')
    expect(en.gas.lede('€59.31')).not.toContain('0–4%')
    expect(screen.getByText('max. 4% gas')).toBeTruthy()
    expect(screen.getAllByText('100% gas').length).toBeGreaterThan(0)
    expect(en.gas.sourceNote).toContain('Dark grey is the gas boiler, light grey is gas CHP')
    expect(en.gas.sourceNote).not.toMatch(/Dark red|ochre/)
    expect(screen.getByRole('heading', { name: en.biomass.title })).toBeTruthy()
    expect(screen.getByRole('heading', { name: en.faq.title })).toBeTruthy()
    expect(screen.getByRole('heading', { name: en.sources.title })).toBeTruthy()
    await user.click(screen.getByRole('button', { name: en.showAllSources(sources.length) }))
    expect(
      screen.getByRole('link', {
        name: /Municipality of Lelystad – Towards new energy/,
      }),
    ).toHaveProperty('href', 'https://www.gemeentelelystad.nl/nieuweenergie')
    expect(
      screen.getByRole('link', {
        name: /AD\.nl – Average district-heating household will pay nearly 2400 euros \(Dec 2026\)/,
      }),
    ).toHaveProperty(
      'href',
      'https://www.ad.nl/binnenland/gemiddeld-huishouden-met-stadsverwarming-betaalt-straks-bijna-2400-euro-per-jaar-na-forse-tariefstijging~a78276d1/',
    )
    expect(
      screen.getByRole('link', {
        name: /Destatis – FAQ producer prices for wood pellets and wood chips \(GP 1610 23\).*opens in a new tab/,
      }),
    ).toHaveProperty(
      'href',
      'https://www.destatis.de/DE/Themen/Wirtschaft/Preise/Erzeugerpreisindex-gewerbliche-Produkte/FAQ/holzpellets.html',
    )
    expect(
      screen.getByRole('link', {
        name: /PBL – Final Advice SDE\+\+ 2026 Base Rates \(Table 10\.2, Feb 2026\).*opens in a new tab/,
      }),
    ).toHaveProperty(
      'href',
      'https://www.pbl.nl/downloads/pbl-2026-eindadvies-sde-plus-plus-2026-5698pdf',
    )
    expect(
      screen.getByRole('link', {
        name: /ACM – Rate-of-return monitor for heat suppliers 2024 \(PDF\).*opens in a new tab/,
      }),
    ).toHaveProperty(
      'href',
      'https://www.acm.nl/system/files/documents/rendementsmonitor-warmteleveranciers-2024.pdf',
    )
    expect(
      screen.getByRole('link', {
        name: /ACM – Study: Potentially large tariff differences under cost-based heat tariffs.*opens in a new tab/,
      }),
    ).toHaveProperty(
      'href',
      'https://www.acm.nl/nl/publicaties/onderzoek-mogelijk-grote-tariefverschillen-bij-kostengebaseerde-tarieven-voor-warmte',
    )
    expect(
      screen.getByRole('link', {
        name: /Radio Lelystad – PVV wants further reflection on district heating now that tariffs are rising \(4 Dec 2026\).*opens in a new tab/,
      }),
    ).toHaveProperty(
      'href',
      'https://radiolelystad.nl/pvv-wil-verder-nadenken-over-stadsverwarming-nu-de-tarieven-stijgen',
    )
    expect(
      screen.getByRole('link', {
        name: /Radio Lelystad – Warande residents ask critical questions about the district-heating obligation \(29 Dec 2026\).*opens in a new tab/,
      }),
    ).toHaveProperty(
      'href',
      'https://radiolelystad.nl/bewoners-warande-stellen-kritische-vragen-over-verplichting-stadsverwarming',
    )
    expect(document.querySelector('.site-footer')?.textContent).toContain(en.footer.body)
    expect(
      screen.getAllByRole('link', { name: en.footer.contactEmail })[0],
    ).toHaveProperty('href', `mailto:${en.footer.contactEmail}`)
    expect(screen.getByText(en.footer.contactBefore, { exact: false })).toBeTruthy()
    expect(screen.getAllByText('€59.31').length).toBeGreaterThan(0)
    expect(
      screen.getByText(en.tariffs.fine('€18.34', '€903.54', '€903.53', '€0.01')),
    ).toBeTruthy()
    expect(screen.getByText(en.biomass.destatis('24.0', '3.0'))).toBeTruthy()
    expect(
      screen.getByText(en.biomass.chips('59', '6.6', '9', '83', '7.6', '11')),
    ).toBeTruthy()
    expect(screen.queryByText(/Baltpool/)).toBeNull()
    expect(screen.queryByText(/Lithuan/)).toBeNull()
    expect(screen.queryByText(/€65 to €75 per tonne/)).toBeNull()
    expect(screen.queryByText(/€8–€10 per GJ/)).toBeNull()
    for (const href of destatisCitationHrefs) {
      const number = sourceNumber(href)
      expect(
        screen.getByRole('link', {
          name: en.sources.cite(number, en.sources.titles[href]),
        }),
      ).toHaveProperty('hash', `#${sourceAnchorId(number)}`)
    }
    {
      const number = sourceNumber(pblCitationHref)
      expect(
        screen.getByRole('link', {
          name: en.sources.cite(number, en.sources.titles[pblCitationHref]),
        }),
      ).toHaveProperty('hash', `#${sourceAnchorId(number)}`)
    }
    {
      const number = sourceNumber(acmRendementCitationHref)
      expect(
        screen.getByRole('link', {
          name: en.sources.cite(number, en.sources.titles[acmRendementCitationHref]),
        }),
      ).toHaveProperty('hash', `#${sourceAnchorId(number)}`)
    }
    await user.click(
      screen.getByRole('button', {
        name: en.faq.items.find((item) => item.id === 'koppeling')!.question,
      }),
    )
    {
      const number = sourceNumber(acmCostBasedCitationHref)
      expect(
        screen.getByRole('link', {
          name: en.sources.cite(number, en.sources.titles[acmCostBasedCitationHref]),
        }),
      ).toHaveProperty('hash', `#${sourceAnchorId(number)}`)
    }
    expect(screen.getByRole('button', { name: en.langEn }).getAttribute('aria-pressed')).toBe('true')

    await user.click(screen.getByRole('button', { name: en.langSwitchToNl }))

    expect(document.documentElement.lang).toBe('nl')
    expect(document.title).toBe(nl.title)
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('nl')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(nl.hero.title)
    expect(screen.getByText(nl.independenceMark)).toBeTruthy()
    expect(screen.getAllByText('€59,31').length).toBeGreaterThan(0)
    expect(screen.getByRole('button', { name: nl.langNl }).getAttribute('aria-pressed')).toBe('true')
  })
})
