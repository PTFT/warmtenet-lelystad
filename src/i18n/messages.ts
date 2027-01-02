import type { Locale } from './language.ts'

export type FaqLink = {
  text: string
  href: string
  external?: boolean
}

export type FaqSegment = string | FaqLink

export type Messages = {
  title: string
  description: string
  skip: string
  noscript: string
  mastheadKicker: string
  mastheadPlace: string
  brandName: string
  brandPlace: string
  independenceMark: string
  independenceRest: string
  navLabel: string
  chapterMenu: string
  chapterMenuClose: string
  chapterProgress: (current: string, total: string, label: string) => string
  showCalculation: string
  hideCalculation: string
  showDetails: string
  hideDetails: string
  showAllSources: (total: number) => string
  showFewerSources: string
  nav: {
    waarom: string
    rekentool: string
    prijsvraag: string
    tarieven: string
    opwekking: string
    gas: string
    biomassa: string
    vragen: string
    bronnen: string
    doen: string
  }
  langGroup: string
  langNl: string
  langEn: string
  langSwitchToEn: string
  langSwitchToNl: string
  scrollHint: string
  opensNewTab: string
  hero: {
    purpose: {
      before: string
      emphasis: string
      after: string
    }
    title: string
    deck: (from: string, to: string, change: string) => string
    pointsHeading: string
    points: (
      vat: number,
      fixedCharge: string,
      biomass: number,
      gas: number,
    ) => {
      lead: string
      text?: string
      cite?: string
      segments?: { text: string; cite?: string }[]
    }[]
    chipGj: (change: string) => string
    chipBiomass: (share: number) => string
    chipSameRate: string
    perGj2027: string
    vs2026: (change: string, previous: string) => string
    fixedPerYear: string
    biomass: string
    biomassNote: string
    fine: string
    cta: string
    ctaPrimary: string
    ctaSecondary: string
    video: {
      invite: string
      playAria: string
      caption: string
      iframeTitle: string
      watchOnYoutube: string
      duration: string
    }
  }
  calc: {
    title: string
    lede: string
    usageLabel: string
    usageAria: string
    usageValue: (gj: string) => string
    usageHint: (min: number, max: number, example: number) => string
    housePicker: string
    housePickerHint: string
    houseWarandeNote: string
    houseUsage: (gj: string) => string
    houseCardAria: (name: string, gj: string) => string
    customUsage: string
    houses: {
      flat: string
      terrace: string
      corner: string
      semi: string
      detached: string
    }
    extraKicker: string
    extraTitle: (from: string, to: string) => string
    extraDetail: (year: string, month: string, percent: string) => string
    year2026: string
    year2027: string
    extraYear: string
    extraMonth: string
    extraMonthFormula: string
    extraPercent: string
    suppliersTitle: string
    suppliersFine: string
  }
  bridge: {
    title: (biomass: number) => string
    artAlt: string
    readMore: string
    answers: { text: string; href: string; cite?: string }[]
  }
  closing: {
    title: string
    body: string
    share: string
    copied: string
    shareText: string
  }
  tariffs: {
    title: string
    artAlt: string
    summary: string
    lede: string
    caption: string
    item: string
    increase: string
    rows: {
      gj: string
      heat: string
      meter: string
      unit: string
      fixed: string
    }
    fine: (delta: string, published: string, acm: string, rounding: string) => string
    suppliersCaption: string
    supplier: string
    perGj: string
    fixedPerYear: string
    notes: {
      ennatuurlijk: string
      eneco: string
      vattenfall: string
    }
    suppliersFine: string
  }
  generation: {
    title: string
    summaryLine: string
    lede: string
    operator: string
    operatorValue: string
    started: string
    startedValue: string
    customers: string
    customersValue: string
    process: string
    processBody: (efficiency: number) => string
    processBackup: string
    feedstock: string
    feedstockBody: (km: number) => string
    feedstockCert: (tons: string) => string
    labelTitle: string
    labelCaption: string
    item: string
    sales: string
    biomass: string
    gas: string
    co2: string
    loss: string
    kgPerGj: (value: string) => string
    lossBarSales: string
    lossBarLost: (loss: number) => string
    summary: (
      networkIn: string,
      sales: string,
      loss: number,
      co2: string,
      saving: number,
    ) => string
    fine2024: (loss: number) => string
  }
  gas: {
    title: string
    summary: string
    lede: (tariff: string) => string
    naturalGas: string
    sales: (gj: string) => string
    weighted: string
    weightedSub: string
    highLow: string
    highGas: string
    lowGas: string
    sortLabel: string
    sortGasDesc: string
    sortGasAsc: string
    sortSales: string
    search: string
    searchPlaceholder: string
    showAll: (total: number) => string
    showCompact: string
    countAll: (total: number) => string
    countSome: (shown: number, total: number) => string
    legendBoiler: string
    legendChp: string
    legendNone: string
    empty: string
    pinned: string
    barAria: (
      name: string,
      total: number,
      boiler: number,
      chp: number,
      sales: string,
    ) => string
    source: string
    sourceTitle: string
    sourceNote: string
    missingWarande: string
  }
  biomass: {
    title: string
    summary: string
    lede: string
    priceTitle: string
    destatis: (percent: string, energiehout: string) => string
    baltpool: (percent: number, from: number, to: number, perGj: number) => string
    chips: (
      pruningTon: string,
      pruningGj: string,
      pruningGjPerTon: string,
      chipsTon: string,
      chipsGj: string,
      chipsGjPerTon: string,
    ) => string
    causes: string
    explainKicker: string
    explainRange: (low: number, high: number) => string
    perGj: string
    explainBody: (pctLow: number, pctHigh: number, fixedLow: number, fixedHigh: number) => string
    tariffKicker: string
    tariffBody: (percent: string, fixed: string) => string
    closing: string
  }
  faq: {
    title: string
    summary: string
    lede: string
    items: {
      id: string
      question: string
      paragraphs: string[]
      richParagraphs?: FaqSegment[][]
      citeHref?: string
    }[]
    standingCharge: (amount: string) => string
  }
  sources: {
    title: string
    summary: string
    lede: string
    titles: Record<string, string>
    cite: (number: number, title: string) => string
  }
  footer: {
    updated: string
    body: string
    contactBefore: string
    contactEmail: string
  }
}

export const nl: Messages = {
  title: 'Warmtenet Lelystad: waar betaal je in 2027 voor?',
  description:
    'Ennatuurlijk rekent in 2027 het ACM-maximum voor stadsverwarming. In Lelystad Warande komt 96% van de warmte uit lokale biomassa. Tarieven, uitleg en een rekentool.',
  skip: 'Naar de inhoud',
  noscript:
    'Deze uitlegpagina heeft JavaScript nodig om de tekst, tabellen en rekentool te tonen.',
  mastheadKicker: 'Bewonersuitleg',
  mastheadPlace: 'Stadsverwarming Lelystad',
  brandName: 'Warmtenet Lelystad',
  brandPlace: 'Lelystad',
  independenceMark: 'Onafhankelijk bewonersinitiatief',
  independenceRest: '— niet gelieerd aan Ennatuurlijk, Primco of Gemeente Lelystad',
  navLabel: 'Onderdelen van deze pagina',
  chapterMenu: 'Hoofdstukken',
  chapterMenuClose: 'Sluit hoofdstukken',
  chapterProgress: (current, total, label) => `${current} / ${total} · ${label}`,
  showCalculation: 'Hoe is dit berekend?',
  hideCalculation: 'Verberg berekening',
  showDetails: 'Toon details',
  hideDetails: 'Verberg details',
  showAllSources: (total) => `Toon alle ${total} bronnen`,
  showFewerSources: 'Toon minder bronnen',
  nav: {
    waarom: 'Waarom',
    rekentool: 'Rekentool',
    prijsvraag: 'Prijsvraag',
    tarieven: 'Tarieven',
    opwekking: 'Opwekking',
    gas: 'Gas per warmtenet',
    biomassa: 'Biomassa',
    vragen: 'Vragen',
    bronnen: 'Bronnen',
    doen: 'Wat kun je doen?',
  },
  langGroup: 'Taal',
  langNl: 'Nederlands',
  langEn: 'English',
  langSwitchToEn: 'Schakel naar Engels',
  langSwitchToNl: 'Schakel naar Nederlands',
  scrollHint: 'Op een smal scherm veeg je de tabel opzij.',
  opensNewTab: ' (opent in een nieuw tabblad)',
  hero: {
    purpose: {
      before:
        'Deze site is gemaakt door bewoners van Warande om onafhankelijk te informeren over ',
      emphasis: 'de forse prijsstijging',
      after: ' van het warmtenet.',
    },
    title: 'Onze warmte komt uit hout. Waarom betalen we dan de gasprijs?',
    deck: (from, to, change) =>
      `Ennatuurlijk verhoogt de prijs per GJ van ${from} naar ${to} (${change}).`,
    pointsHeading: 'Wat je moet weten',
    points: (vat, fixedCharge, biomass, gas) => [
      {
        lead: 'Monopolie:',
        segments: [
          {
            text: 'bewoners zijn verplicht aangesloten',
            cite: 'warande',
          },
          {
            text: ' en kunnen niet overstappen naar een andere leverancier.',
            cite: 'consuwijzer',
          },
        ],
      },
      {
        lead: 'Duurzaam:',
        segments: [
          {
            text: 'één duurzame bron verwarmt alle aangesloten woningen, in plaats van een gasketel per huis.',
            cite: 'rijksoverheid',
          },
          {
            text: ` In Warande komt ${biomass}% van de warmte uit lokale houtsnippers, met maximaal ${gas}% aardgas.`,
            cite: 'etiket',
          },
        ],
      },
      {
        lead: 'Minder netcongestie:',
        text: 'dankzij de biomassacentrale hebben woningen geen stroomvretende warmtepompen nodig.',
      },
      {
        lead: 'Tegenstrijdig:',
        text: 'de overheid ontmoedigt gas, maar baseert het maximumtarief voor duurzame warmte wel op de gasprijs.',
        cite: 'acm',
      },
      {
        lead: 'Nieuwe wet:',
        text: 'sinds 1 januari 2027 geldt de Wet collectieve warmte (Wcw). De gemeente wijst het warmtebedrijf aan; dat moet op termijn in meerderheid publiek zijn.',
        cite: 'rijksoverheid',
      },
      {
        lead: 'Btw:',
        text: `over dat hogere tarief rekent de overheid ook nog ${vat}% btw, dus de schatkist verdient mee.`,
      },
      {
        lead: 'Vastrecht:',
        segments: [
          {
            text: `Alleen woningen op het warmtenet betalen vastrecht: ${fixedCharge} per jaar in 2027. Woningen in Warande zonder aansluiting betalen dat niet.`,
            cite: 'acm',
          },
          {
            text: ' Warmtepompen verhogen wel de kans op netcongestie',
            cite: 'netbeheer',
          },
          {
            text: ', en op koude winterdagen gebruiken centrales extra gas, ook voor de stroom van warmtepompen.',
            cite: 'gasunie',
          },
        ],
      },
    ],
    chipGj: (change) => `${change} per GJ`,
    chipBiomass: (share) => `${share}% lokale biomassa`,
    chipSameRate: 'Zelfde tarief als een gasgestookt net',
    perGj2027: 'per GJ in 2027',
    vs2026: (change, previous) => `${change} t.o.v. ${previous} in 2026`,
    fixedPerYear: 'vaste kosten per jaar',
    biomass: 'biomassa',
    biomassNote: '4% aardgas voor piek en back-up. Warmte-etiket 2025.',
    fine: 'Tarieven van leveranciers zijn inclusief btw.',
    cta: 'Reken met je eigen verbruik',
    ctaPrimary: 'Reken het zelf uit',
    ctaSecondary: 'Bekijk tarieven',
    video: {
      invite: 'Bekijk de centrale in beeld',
      playAria: 'Speel de video af: Bekijk de centrale in beeld (0:50)',
      caption:
        'Korte bedrijfsfilm (2019) van installatiebouwer HoSt over de Primco-warmtecentrale in Lelystad, waar snoeihout wordt omgezet in warmte voor het warmtenet.',
      iframeTitle: 'HoSt-bedrijfsfilm: Primco-warmtecentrale Lelystad (2019)',
      watchOnYoutube: 'Bekijk de video op YouTube',
      duration: '0:50',
    },
  },
  calc: {
    title: 'Wat betekent dit voor jouw rekening?',
    lede: 'Vul je jaarverbruik in. Je ziet de jaarkosten van 2026 en 2027 en het verschil.',
    usageLabel: 'Jaarlijks warmteverbruik',
    usageAria: 'Jaarlijks warmteverbruik in gigajoule',
    usageValue: (gj) => `${gj} gigajoule`,
    usageHint: (min, max, example) =>
      `Tussen ${min} en ${max} GJ. ${example} GJ is het rekenvoorbeeld op deze pagina.`,
    housePicker: 'Kies een woningtype',
    housePickerHint: 'Gemiddelden volgens Keuze.nl',
    houseWarandeNote:
      'Warande is energiezuinig gebouwd, dus je verbruik ligt waarschijnlijk lager.',
    houseUsage: (gj) => `${gj} GJ`,
    houseCardAria: (name, gj) => `${name}, gemiddeld ${gj} per jaar`,
    customUsage: 'Eigen verbruik',
    houses: {
      flat: 'Flat / appartement',
      terrace: 'Tussenwoning / rijwoning',
      corner: 'Hoekwoning',
      semi: 'Twee-onder-een-kap',
      detached: 'Vrijstaand',
    },
    extraKicker: 'Extra in 2027, afgerond op hele euro’s',
    extraTitle: (from, to) => `Van ${from} naar ${to}`,
    extraDetail: (year, month, percent) =>
      `${year} per jaar, ongeveer ${month} per maand (${percent}).`,
    year2026: 'Jaarkosten 2026 (Ennatuurlijk)',
    year2027: 'Jaarkosten 2027 (Ennatuurlijk)',
    extraYear: 'Extra kosten in 2027, per jaar',
    extraMonth: 'Extra kosten in 2027, per maand',
    extraMonthFormula: 'Jaarbedrag gedeeld door 12',
    extraPercent: 'Extra kosten in 2027, in procenten',
    suppliersTitle: 'Zelfde verbruik bij drie leveranciers, 2027',
    suppliersFine:
      'Landelijke standaardtarieven, inclusief btw. In Warande levert Ennatuurlijk; overstappen kan niet.',
  },
  bridge: {
    title: (biomass) =>
      `Onze warmte komt voor ${biomass}% uit lokaal snoeihout, niet uit gas. Waarom stijgt de prijs dan mee met de gasprijs?`,
    artAlt:
      'Zo werkt het warmtenet: hout uit het bos wordt in de centrale verbrand en de warmte gaat via buizen onder de grond naar de woningen.',
    readMore: 'Lees meer',
    answers: [
      {
        text: 'Het ACM-maximumtarief volgt de gasprijs en is een bovengrens. Ennatuurlijk kiest ervoor tot dat maximum te verhogen.',
        href: '#vragen',
        cite: 'https://www.acm.nl/nl/publicaties/acm-stelt-maximumtarieven-warmte-2027-vast',
      },
      {
        text: 'Ennatuurlijk rekent één landelijk tarief, ongeacht de brandstof van het net.',
        href: '#gas-per-warmtenet',
      },
      {
        text: 'De hogere houtsnipperprijzen verklaren maar een beperkt deel van de stijging.',
        href: '#biomassa',
      },
    ],
  },
  closing: {
    title: 'Wat kun je doen?',
    body: 'Deel deze site met je buren, zodat zij zelf kunnen zien waar de stijging vandaan komt. Vragen of opmerkingen kun je mailen.',
    share: 'Deel deze site',
    copied: 'Link gekopieerd',
    shareText: 'Uitleg over de warmtetarieven van 2027 in Lelystad.',
  },
  tariffs: {
    title: 'Tarieven 2026 en 2027',
    artAlt: 'Het ACM-tarief is een maximum: leveranciers mogen eronder blijven, maar niet erboven.',
    summary: 'Ennatuurlijk rekent in 2027 het volle ACM-maximum, inclusief btw.',
    lede: 'Inclusief btw. Hieronder de drie grote leveranciers.',
    caption: 'Ennatuurlijk standaardtarief, inclusief btw',
    item: 'Onderdeel',
    increase: 'Stijging',
    rows: {
      gj: 'Levering per GJ',
      heat: 'Vaste kosten warmte',
      meter: 'Meetkosten',
      unit: 'Huur afleverset',
      fixed: 'Totaal vaste kosten',
    },
    fine: (delta, published, acm, rounding) =>
      `Vaste kosten zijn vaste kosten warmte, meetkosten en huur van de afleverset samen. De prijs per GJ komt daar nog bij. Het verschil per GJ is ${delta}. Ennatuurlijk komt op ${published}; de ACM noemt ${acm}. Het verschil van ${rounding} komt door afronding.`,
    suppliersCaption: 'Grote drie warmteleveranciers in 2027, inclusief btw',
    supplier: 'Leverancier',
    perGj: 'Per GJ',
    fixedPerYear: 'Vaste kosten per jaar',
    notes: {
      ennatuurlijk: 'Volle ACM-maximum',
      eneco: 'Zelfde GJ-prijs, lager vastrecht',
      vattenfall: 'Onder het maximum per GJ',
    },
    suppliersFine:
      'Ennatuurlijk rekent het volle ACM-maximum. Eneco: zelfde GJ-prijs, lager vastrecht. Vattenfall: lager per GJ. In Warande levert Ennatuurlijk; overstappen kan niet.',
  },
  generation: {
    title: 'Hoe wordt de warmte in Warande opgewekt?',
    summaryLine: 'De warmte komt uit de Primco-biomassacentrale; gas is alleen back-up.',
    lede: 'Gas is de back-up, niet de basis.',
    operator: 'Exploitant',
    operatorValue: 'Primco BMC Lelystad B.V.\nPerpetual Next',
    started: 'In bedrijf',
    startedValue: 'Sinds oktober 2018',
    customers: 'Afnemers',
    customersValue: 'Ennatuurlijk (Warande), Vattenfall en The Green Solution',
    process: 'Proces',
    processBody: (efficiency) =>
      `De centrale verbrandt houtsnippers alleen voor warmte, zonder elektriciteit of warmtekrachtkoppeling (WKK). Het rendement ligt ruim boven ${efficiency}%.`,
    processBackup:
      'Twee warmtebuffers worden ’s nachts opgeladen en vangen de ochtendpiek op. Gasketels van Ennatuurlijk springen alleen bij op extreem koude dagen, bij onderhoud of bij storingen.',
    feedstock: 'Grondstoffen',
    feedstockBody: (km) =>
      `Houtsnippers van lokaal snoei- en dunningshout, groen- en tuinafval, stormhout en zieke bomen, geen stammen. Herkomst: Flevopolder en Veluwe, binnen ${km} kilometer.`,
    feedstockCert: (tons) =>
      `Better Biomass-gecertificeerd (NTA 8080). Ontwerp: tot ${tons} ton per jaar voor de hele centrale. Het werkelijke jaarverbruik wordt niet gepubliceerd.`,
    labelTitle: 'Warmte-etiket Ennatuurlijk Lelystad Warande',
    labelCaption: 'Warmte-etiket 2025 vergeleken met 2024',
    item: 'Onderdeel',
    sales: 'Afzet',
    biomass: 'Biomassa',
    gas: 'Aardgas',
    co2: 'CO₂',
    loss: 'Distributieverlies',
    kgPerGj: (value) => `${value} kg per GJ`,
    lossBarSales: 'Afzet',
    lossBarLost: (loss) => `Verlies ${loss}%`,
    summary: (networkIn, sales, loss, co2, saving) =>
      `In 2025 ging ongeveer ${networkIn} GJ het net in, bij een afzet van ${sales} GJ. Verlies ${loss}%. CO₂: ${co2} kg per GJ, ${saving}% minder dan een cv-ketel.`,
    fine2024: (loss) =>
      `Voor 2024 staan afzet, mix, CO₂ en hetzelfde verlies van ${loss}% op het etiket. Besparing en invoer op het net staan voor 2024 hier niet apart.`,
  },
  gas: {
    title: 'Aandeel aardgas per warmtenet',
    summary: 'Warande gebruikt weinig gas, maar betaalt hetzelfde GJ-tarief als een gasgestookt net.',
    lede: (tariff) =>
      `Eén landelijk tarief van ${tariff} per GJ, ongeacht centrale of brandstof. Warande (0–4% aardgas, 96% lokale biomassa) betaalt daardoor hetzelfde per GJ als een warmtenet op aardgas. 40 van de 69 warmtenetten van Ennatuurlijk draaien nu voor 100% op aardgas, zoals Zeewolde Polderwijk.`,
    naturalGas: 'aardgas',
    sales: (gj) => `${gj} GJ afzet`,
    weighted: 'Gewogen gemiddelde',
    weightedSub: 'alle Ennatuurlijk-netten, gewogen naar GJ-afzet',
    highLow: 'Hoge en lage gasnetten',
    highGas: 'netten ≥ 50% aardgas',
    lowGas: 'netten ≤ 10% aardgas',
    sortLabel: 'Sortering',
    sortGasDesc: 'Meeste gas eerst',
    sortGasAsc: 'Minste gas eerst',
    sortSales: 'Grootste afzet (GJ)',
    search: 'Zoeken',
    searchPlaceholder: 'Zoek plaats of warmtenet...',
    showAll: (total) => `Toon alle ${total} warmtenetten`,
    showCompact: 'Toon top 15 + Lelystad Warande',
    countAll: (total) => `Alle ${total} warmtenetten`,
    countSome: (shown, total) => `${shown} van ${total} warmtenetten`,
    legendBoiler: 'Aardgasketel (piek/back-up)',
    legendChp: 'Aardgas (WKK)',
    legendNone: 'Geen aardgas',
    empty: 'Geen warmtenet gevonden.',
    pinned: 'Lelystad Warande valt buiten deze top 15 en staat hier extra.',
    barAria: (name, total, boiler, chp, sales) =>
      `${name}: ${total}% aardgas, waarvan ${boiler}% aardgasketel en ${chp}% aardgas-wkk. Afzet ${sales} GJ.`,
    source: 'Bron:',
    sourceTitle: 'Ennatuurlijk – Cijfers warmte-etiketten 2025',
    sourceNote:
      '. De balk loopt van 0% tot 100%. Donkerrood is de aardgasketel, oker is aardgas-wkk. Door afronding in het etiket tellen de bronnen bij een paar netten op tot 99% of 101%.',
    missingWarande: 'Lelystad Warande ontbreekt in het etiket 2025',
  },
  biomass: {
    title: 'Biomassaprijzen en een gerechtvaardigde prijs',
    summary: 'Duurdere houtsnippers verklaren maar een beperkt deel van de tariefstijging.',
    lede: 'Wat duurdere houtsnippers doen met 1 GJ thuis, en welk deel van de stijging dat verklaart.',
    priceTitle: 'Wat er in 2026 met de houtsnipperprijs gebeurde',
    destatis: (percent, energiehout) =>
      `Duitse Destatis-index voor industriële houtsnippers: oktober 2026 ${percent}% hoger dan een jaar eerder (gepubliceerd 10 december 2026). De index meet industriële houtsnippers, niet boshout. Energiehout: september 2026 ${energiehout}% hoger.`,
    baltpool: (percent, from, to, perGj) =>
      `Baltpool, vierde kwartaal: ongeveer ${percent}% hoger dan een jaar eerder, van €${from} naar ruim €${to} per MWh, ongeveer €${perGj} per GJ.`,
    chips: (pruningTon, pruningGj, pruningGjPerTon, chipsTon, chipsGj, chipsGjPerTon) =>
      `PBL SDE++ 2026: €${pruningTon}/ton (€${pruningGj}/GJ bij ${pruningGjPerTon} GJ/ton) voor snoei- en dunningshout bij grote centrales; €${chipsTon}/ton (€${chipsGj}/GJ bij ${chipsGjPerTon} GJ/ton) voor schone houtsnippers.`,
    causes:
      'Oorzaken: minder zaagresten door een zwakke bouw, een natte zomer, en hogere diesel- en transportkosten.',
    explainKicker: 'Uitlegbaar door houtsnippers en inflatie',
    explainRange: (low, high) => `+€${low} tot +€${high}`,
    perGj: ' per GJ',
    explainBody: (pctLow, pctHigh, fixedLow, fixedHigh) =>
      `${pctLow}% tot ${pctHigh}%. Op de vaste kosten is ${fixedLow}% tot ${fixedHigh}% inflatie een houdbare band.`,
    tariffKicker: 'Tarief Ennatuurlijk, 2026 naar 2027',
    tariffBody: (percent, fixed) =>
      `${percent}, afgerond 45%. De vaste kosten stijgen met ${fixed}.`,
    closing:
      'Ook als de houtsnipperstijging volledig wordt doorberekend, blijft de tariefstijging groter dan de brandstof. Het deel daarboven volgt de gasprijs.',
  },
  faq: {
    title: 'Veelgestelde vragen',
    summary:
      'Korte antwoorden over het maximumtarief, lokale afspraken, de gaskoppeling, de aansluitplicht en een klacht.',
    lede: 'Maximumtarief, lokale afspraken, gaskoppeling, aansluitplicht en klachten.',
    standingCharge: (amount) =>
      `Een afnameplicht voor gigajoules staat er meestal niet in. Anders verwarmen mag; het vastrecht van ${amount} per jaar loopt door.`,
    items: [
      {
        id: 'maximum',
        question: 'Waarom kiest Ennatuurlijk voor het maximumtarief?',
        paragraphs: [
          'Het ACM-maximumtarief volgt de gasprijs en is een bovengrens, geen verplichte prijs. Ennatuurlijk kiest ervoor tot dat maximum te verhogen: €59,31 per GJ. Vattenfall rekent €56,50.',
          'Een hogere gasprijs verlaagt de SDE-subsidie. Ennatuurlijk gebruikt één landelijk tarief. Op een warmtenet is er geen concurrentie. De ACM toetst het rendement achteraf via de rendementstoets.',
        ],
      },
      {
        id: 'locatie',
        question: 'Mag Ennatuurlijk tarieven per locatie aanpassen?',
        paragraphs: [
          'Ja. Voor sommige projecten gelden afwijkende afspraken. Anders geldt één landelijk standaardtarief.',
          'Je eigen tarief staat vanaf 1 januari in Mijn Warmte.',
          'Radio Lelystad meldde op 4 december 2026 dat een gemeenteraadsfractie schriftelijke vragen stelde over betaalbaarheid, invloed van de gemeente op de prijzen en harde kostenafspraken.',
        ],
      },
      {
        id: 'koppeling',
        question: 'Wanneer verdwijnt de koppeling met de gasprijs?',
        paragraphs: [
          'De Wet collectieve warmte geldt vanaf 1 januari 2027. De ACM verwacht dat de gaskoppeling tot en met 2030 blijft. Daarna gelden kostengebaseerde tarieven.',
        ],
      },
      {
        id: 'plicht',
        question: 'Wat betekent de aansluitplicht in mijn koopcontract?',
        paragraphs: [
          'In veel nieuwbouwcontracten in Warande staat een aansluitplicht met kettingbeding. De aansluiting moet blijven zitten; het vastrecht ook.',
          'plicht-vastrecht',
          'Radio Lelystad meldde op 29 december 2026 dat een bewoner van Warande de gemeenteraad en het college kritische vragen stelde over de verplichting, het vastrecht en de gevolgen voor huurders van Centrada.',
        ],
      },
      {
        id: 'klacht',
        question: 'Waar kan ik een klacht indienen?',
        paragraphs: [
          'Eerst bij Ennatuurlijk, schriftelijk en binnen 8 weken. Beschrijf de klacht, je onderbouwing en de periode. Via klantenservice@ennatuurlijk.nl, WhatsApp 06-11461151 of 085-2734567 (werkdagen 8.30–17.00).',
          'Geen oplossing? Binnen 12 maanden naar De Geschillencommissie Energie. Klachtengeld €162,50 excl. btw, terug als je gelijk krijgt.',
          'De ACM behandelt geen individuele klachten, maar je kunt een melding doen via ACM ConsuWijzer. Meldingen helpen bij het toezicht.',
        ],
        richParagraphs: [
          [
            'Eerst bij Ennatuurlijk, schriftelijk en binnen 8 weken. Beschrijf de klacht, je onderbouwing en de periode. Via ',
            { text: 'klantenservice@ennatuurlijk.nl', href: 'mailto:klantenservice@ennatuurlijk.nl' },
            ', WhatsApp ',
            {
              text: '06-11461151',
              href: 'https://wa.me/31611461151',
              external: true,
            },
            ' of ',
            { text: '085-2734567', href: 'tel:+31852734567' },
            ' (werkdagen 8.30–17.00).',
          ],
          [
            'Geen oplossing? Binnen 12 maanden naar ',
            {
              text: 'De Geschillencommissie Energie',
              href: 'https://www.degeschillencommissie.nl',
              external: true,
            },
            '. Klachtengeld €162,50 excl. btw, terug als je gelijk krijgt.',
          ],
          [
            'De ACM behandelt geen individuele klachten, maar je kunt een melding doen via ',
            {
              text: 'ACM ConsuWijzer',
              href: 'https://www.consuwijzer.nl/doe-uw-melding-bij-acm-consuwijzer',
              external: true,
            },
            '. Meldingen helpen bij het toezicht.',
          ],
        ],
        citeHref:
          'https://ennatuurlijk.nl/leveringsservice/klantenservice/veelgestelde-vragen/overige-vragen',
      },
    ],
  },
  sources: {
    title: 'Bronnen',
    summary: 'De cijfers op deze pagina komen uit 28 openbare publicaties.',
    lede: 'De openbare publicaties staan hieronder.',
    titles: {
      'https://ennatuurlijk.nl/ennatuurlijk-maakt-warmtetarieven-voor-2027-bekend':
        'Ennatuurlijk – Tarieven 2027',
      'https://ennatuurlijk.nl/leveringsservice/in-jouw-buurt/warmtenet-lelystad':
        'Ennatuurlijk – Warmtenet Lelystad',
      'https://ennatuurlijk.nl/sites/default/files/2026-05/Cijfers%20warmte-etiketten%202025.pdf':
        'Ennatuurlijk – Cijfers warmte-etiketten 2025 (PDF)',
      'https://ennatuurlijk.nl/leveringsservice/inspiratie/waarom-heeft-de-gasprijs-invloed-op-mijn-warmtetarief':
        'Ennatuurlijk – Invloed van de gasprijs op warmtetarieven',
      'https://www.acm.nl/nl/publicaties/acm-stelt-maximumtarieven-warmte-2027-vast':
        'ACM – Maximumtarieven warmte 2027',
      'https://nos.nl/artikel/2644048-warmtenet-fors-duurder-aantal-bedrijven-voert-maximaal-toegestane-prijs-in':
        'NOS – Gebruik warmtenet wordt fors duurder (dec 2026)',
      'https://www.keuze.nl/energie/stadsverwarming-kosten':
        'Keuze.nl – Stadsverwarming kosten 2027 en gemiddeld verbruik per woningtype',
      'https://perpetualnext.com/divisies/locaties/lelystad/':
        'Perpetual Next – Warmtecentrale Lelystad (Primco)',
      'https://www.eef-flevoland.nl/biomassacentrale-primco-lelystad-draait-goed-eerste-jaar/':
        'EEF Flevoland – Primco biomassacentrale',
      'https://groenekolenboer.nl/houtsnippers/prijsontwikkeling/':
        'De Groene Kolenboer / Destatis – Prijsontwikkeling houtsnippers 2026',
      'https://www.destatis.de/DE/Themen/Wirtschaft/Preise/Erzeugerpreisindex-gewerbliche-Produkte/FAQ/holzpellets.html':
        'Destatis – FAQ producentenprijzen houtpellets en houtsnippers (GP 1610 23)',
      'https://www-genesis.destatis.de/datenbank/online/url/a1b89a81':
        'Destatis GENESIS-Online – Producentenprijsindex industriële houtsnippers (tabel 61241-0006)',
      'https://www-genesis.destatis.de/datenbank/online/statistic/61231/table/61231-0002/search/s/cm9oaG9seiUyMFVORCUyMGluZHVzdHJpZWhvbHo=':
        'Destatis GENESIS-Online – Bosbouwprijzen en energiehout (tabel 61231-0002)',
      'https://www.baltpool.eu/en/as-the-heating-season-begins-what-is-driving-biomass-prices-higher/':
        'Baltpool – What is driving biomass prices higher (okt 2026)',
      'https://www.pbl.nl/downloads/pbl-2026-eindadvies-sde-plus-plus-2026-5698pdf':
        'PBL – Eindadvies basisbedragen SDE++ 2026 (Tabel 10.2, feb 2026)',
      'https://www.gemeentelelystad.nl/nieuweenergie':
        'Gemeente Lelystad – Op weg naar nieuwe energie',
      'https://www.ad.nl/binnenland/gemiddeld-huishouden-met-stadsverwarming-betaalt-straks-bijna-2400-euro-per-jaar-na-forse-tariefstijging~a78276d1/':
        'AD.nl – Gemiddeld huishouden met stadsverwarming betaalt bijna 2400 euro (dec 2026)',
      'https://www.acm.nl/system/files/documents/rendementsmonitor-warmteleveranciers-2024.pdf':
        'ACM – Rendementsmonitor warmteleveranciers 2024 (PDF)',
      'https://www.acm.nl/nl/publicaties/onderzoek-mogelijk-grote-tariefverschillen-bij-kostengebaseerde-tarieven-voor-warmte':
        'ACM – Onderzoek: Mogelijk grote tariefverschillen bij kostengebaseerde tarieven voor warmte',
      'https://www.youtube.com/watch?v=eL3DlglY3wo':
        'HoSt Group – Lelystad Heating Plant: Renewable Heat from Prunings (YouTube, 2019)',
      'https://radiolelystad.nl/pvv-wil-verder-nadenken-over-stadsverwarming-nu-de-tarieven-stijgen':
        'Radio Lelystad – PVV wil verder nadenken over stadsverwarming nu de tarieven stijgen (4 dec 2026)',
      'https://radiolelystad.nl/bewoners-warande-stellen-kritische-vragen-over-verplichting-stadsverwarming':
        'Radio Lelystad – Bewoners Warande stellen kritische vragen over verplichting stadsverwarming (29 dec 2026)',
      'https://www.netbeheernederland.nl/artikelen/nieuws/netbeheer-nederland-herkent-de-waarschuwing-van-de-algemene-rekenkamer':
        'Netbeheer Nederland – Warmtepompen in warmtenetwijken verhogen de kans op netcongestie (13 feb 2025)',
      'https://www.gasunietransportservices.nl/nieuws/meer-gastransport-in-2025':
        'Gasunie Transport Services – Meer gastransport in 2025: extra gas naar centrales op koude winterdagen (12 jan 2026)',
      'https://www.rijksoverheid.nl/themas/klimaat-milieu-en-natuur/energie-thuis/meer-huizen-en-gebouwen-aansluiten-op-collectieve-warmte':
        'Rijksoverheid – Wet collectieve warmte vanaf 1 januari 2027',
      'https://www.consuwijzer.nl/node/1724':
        'ACM ConsuWijzer – Uw rechten bij stadsverwarming en blokverwarming',
      'https://ennatuurlijk.nl/leveringsservice/klantenservice/tarieven/voorschot-2027':
        'Ennatuurlijk – Waarom kan mijn voorschot voor 2027 hoger zijn?',
      'https://ennatuurlijk.nl/leveringsservice/klantenservice/veelgestelde-vragen/overige-vragen':
        'Ennatuurlijk – Klacht indienen en Geschillencommissie (FAQ)',
    },
    cite: (number, title) => `Bron ${number}: ${title}`,
  },
  footer: {
    updated: 'Laatst bijgewerkt: januari 2027',
    body: 'Deze site is gemaakt door bewoners van Warande om onafhankelijk te informeren en context te geven bij de prijsstijging van het warmtenet. Gebaseerd op openbare bronnen; niet gelieerd aan Ennatuurlijk, Primco of Gemeente Lelystad. Geen publicatie van een warmteleverancier, de ACM of de gemeente, en geen persoonlijk advies. Op je eigen aansluiting kan een afwijkend tarief gelden; vanaf 1 januari staat dat in Mijn Warmte. Je voorschot kan al hoger zijn; doe vanaf 1 januari een voorschotcheck.',
    contactBefore: 'Vragen of opmerkingen kunnen worden gestuurd naar',
    contactEmail: 'info@warmtenet-lelystad.nl',
  },
}

export const en: Messages = {
  title: 'Lelystad district heating: what are you paying for in 2027?',
  description:
    'Ennatuurlijk charges the ACM maximum for district heating in 2027. In Lelystad Warande, 96% of the heat comes from local biomass. Tariffs, explanation and a calculator.',
  skip: 'Skip to content',
  noscript:
    'This explainer page needs JavaScript to show the text, tables and calculator.',
  mastheadKicker: 'Residents’ explainer',
  mastheadPlace: 'District heating Lelystad',
  brandName: 'Lelystad district heating',
  brandPlace: 'Lelystad',
  independenceMark: 'Independent residents’ initiative',
  independenceRest:
    '— not affiliated with Ennatuurlijk, Primco or the Municipality of Lelystad',
  navLabel: 'Sections of this page',
  chapterMenu: 'Chapters',
  chapterMenuClose: 'Close chapters',
  chapterProgress: (current, total, label) => `${current} / ${total} · ${label}`,
  showCalculation: 'How is this calculated?',
  hideCalculation: 'Hide calculation',
  showDetails: 'Show details',
  hideDetails: 'Hide details',
  showAllSources: (total) => `Show all ${total} sources`,
  showFewerSources: 'Show fewer sources',
  nav: {
    waarom: 'Why',
    rekentool: 'Calculator',
    prijsvraag: 'Price question',
    tarieven: 'Tariffs',
    opwekking: 'Generation',
    gas: 'Gas per heat network',
    biomassa: 'Biomass',
    vragen: 'Questions',
    bronnen: 'Sources',
    doen: 'What can you do?',
  },
  langGroup: 'Language',
  langNl: 'Nederlands',
  langEn: 'English',
  langSwitchToEn: 'Switch to English',
  langSwitchToNl: 'Switch to Dutch',
  scrollHint: 'On a narrow screen, swipe the table sideways.',
  opensNewTab: ' (opens in a new tab)',
  hero: {
    purpose: {
      before:
        'Residents of Warande made this site to provide independent information about ',
      emphasis: 'the steep price increase',
      after: ' of the heat network.',
    },
    title: 'Our heat comes from wood. So why do we pay the gas price?',
    deck: (from, to, change) =>
      `Ennatuurlijk raises the GJ price from ${from} to ${to} (${change}).`,
    pointsHeading: 'What you need to know',
    points: (vat, fixedCharge, biomass, gas) => [
      {
        lead: 'Monopoly:',
        segments: [
          {
            text: 'residents are required to be connected',
            cite: 'warande',
          },
          {
            text: ' and cannot switch to another supplier.',
            cite: 'consuwijzer',
          },
        ],
      },
      {
        lead: 'Sustainable:',
        segments: [
          {
            text: 'one sustainable source heats all connected homes instead of a gas boiler in every house.',
            cite: 'rijksoverheid',
          },
          {
            text: ` In Warande, ${biomass}% of the heat comes from local wood chips, with at most ${gas}% natural gas.`,
            cite: 'etiket',
          },
        ],
      },
      {
        lead: 'Less grid congestion:',
        text: "thanks to the biomass plant, homes don't need electricity-hungry heat pumps.",
      },
      {
        lead: 'Contradictory:',
        text: 'the government discourages gas, yet bases the maximum tariff for sustainable heat on the gas price.',
        cite: 'acm',
      },
      {
        lead: 'New law:',
        text: 'since 1 January 2027 the Collective Heat Act (Wcw) applies. The municipality designates the heat company, which must eventually be majority publicly owned.',
        cite: 'rijksoverheid',
      },
      {
        lead: 'VAT:',
        text: `the government also charges ${vat}% VAT on that higher tariff, so the treasury earns along.`,
      },
      {
        lead: 'Fixed charge:',
        segments: [
          {
            text: `Only homes on the heat network pay a fixed charge: ${fixedCharge} per year in 2027. Homes in Warande without a connection do not.`,
            cite: 'acm',
          },
          {
            text: ' Heat pumps do raise the risk of grid congestion',
            cite: 'netbeheer',
          },
          {
            text: ', and on cold winter days power plants use extra gas, including for the electricity heat pumps need.',
            cite: 'gasunie',
          },
        ],
      },
    ],
    chipGj: (change) => `${change} per GJ`,
    chipBiomass: (share) => `${share}% local biomass`,
    chipSameRate: 'Same rate as a gas-fired network',
    perGj2027: 'per GJ in 2027',
    vs2026: (change, previous) => `${change} compared with ${previous} in 2026`,
    fixedPerYear: 'fixed costs per year',
    biomass: 'biomass',
    biomassNote: '4% natural gas for peak and backup. Heat label 2025.',
    fine: 'Supplier tariffs include VAT.',
    cta: 'Calculate with your own usage',
    ctaPrimary: 'Work it out yourself',
    ctaSecondary: 'View tariffs',
    video: {
      invite: 'See the plant in action',
      playAria: 'Play the video: See the plant in action (0:50)',
      caption:
        'Short promotional clip (2019) by plant builder HoSt showing the Primco biomass heating plant in Lelystad, which turns local prunings into district heat.',
      iframeTitle: 'HoSt promotional clip: Primco heating plant Lelystad (2019)',
      watchOnYoutube: 'Watch the video on YouTube',
      duration: '0:50',
    },
  },
  calc: {
    title: 'What does this mean for your bill?',
    lede: 'Enter your annual usage. You will see the annual costs for 2026 and 2027 and the difference.',
    usageLabel: 'Annual heat usage',
    usageAria: 'Annual heat usage in gigajoules',
    usageValue: (gj) => `${gj} gigajoules`,
    usageHint: (min, max, example) =>
      `Between ${min} and ${max} GJ. ${example} GJ is the worked example on this page.`,
    housePicker: 'Choose a house type',
    housePickerHint: 'Averages according to Keuze.nl',
    houseWarandeNote:
      'Warande homes are built to be energy-efficient, so your usage is likely lower.',
    houseUsage: (gj) => `${gj} GJ`,
    houseCardAria: (name, gj) => `${name}, average ${gj} per year`,
    customUsage: 'Custom usage',
    houses: {
      flat: 'Apartment',
      terrace: 'Terraced house',
      corner: 'End-of-terrace house',
      semi: 'Semi-detached house',
      detached: 'Detached house',
    },
    extraKicker: 'Extra in 2027, rounded to whole euros',
    extraTitle: (from, to) => `From ${from} to ${to}`,
    extraDetail: (year, month, percent) =>
      `${year} per year, about ${month} per month (${percent}).`,
    year2026: 'Annual costs 2026 (Ennatuurlijk)',
    year2027: 'Annual costs 2027 (Ennatuurlijk)',
    extraYear: 'Extra costs in 2027, per year',
    extraMonth: 'Extra costs in 2027, per month',
    extraMonthFormula: 'Annual amount divided by 12',
    extraPercent: 'Extra costs in 2027, as a percentage',
    suppliersTitle: 'Same usage at three suppliers, 2027',
    suppliersFine:
      'National standard tariffs, including VAT. Ennatuurlijk supplies Warande; switching is not possible.',
  },
  bridge: {
    title: (biomass) =>
      `Our heat comes ${biomass}% from local prunings, not from gas. Why does the price still rise with the gas price?`,
    artAlt:
      'How the heat network works: wood from the forest is burned at the plant and the heat travels through underground pipes to the homes.',
    readMore: 'Read more',
    answers: [
      {
        text: 'The ACM maximum tariff follows the gas price and is a ceiling. Ennatuurlijk chooses to raise its price up to that maximum.',
        href: '#vragen',
        cite: 'https://www.acm.nl/nl/publicaties/acm-stelt-maximumtarieven-warmte-2027-vast',
      },
      {
        text: 'Ennatuurlijk charges one national rate, regardless of the network’s fuel.',
        href: '#gas-per-warmtenet',
      },
      {
        text: 'Higher wood-chip prices explain only a limited part of the increase.',
        href: '#biomassa',
      },
    ],
  },
  closing: {
    title: 'What can you do?',
    body: 'Share this site with your neighbours so they can see for themselves where the increase comes from. Questions or comments can be sent by email.',
    share: 'Share this site',
    copied: 'Link copied',
    shareText: 'Explanation of the 2027 heat tariffs in Lelystad.',
  },
  tariffs: {
    title: 'Tariffs 2026 and 2027',
    artAlt: 'The ACM tariff is a maximum: suppliers may charge less, but not more.',
    summary: 'In 2027 Ennatuurlijk charges the full ACM maximum, including VAT.',
    lede: 'Including VAT. The three large suppliers are below.',
    caption: 'Ennatuurlijk standard tariff, including VAT',
    item: 'Item',
    increase: 'Increase',
    rows: {
      gj: 'Supply per GJ',
      heat: 'Fixed heat costs',
      meter: 'Metering costs',
      unit: 'Delivery set rental',
      fixed: 'Total fixed costs',
    },
    fine: (delta, published, acm, rounding) =>
      `Fixed costs are fixed heat costs, metering costs and delivery-set rental together. The price per GJ comes on top. The difference per GJ is ${delta}. Ennatuurlijk comes to ${published}; the ACM names ${acm}. The ${rounding} difference comes from rounding.`,
    suppliersCaption: 'Three large heat suppliers in 2027, including VAT',
    supplier: 'Supplier',
    perGj: 'Per GJ',
    fixedPerYear: 'Fixed costs per year',
    notes: {
      ennatuurlijk: 'Full ACM maximum',
      eneco: 'Same GJ price, lower standing charge',
      vattenfall: 'Below the maximum per GJ',
    },
    suppliersFine:
      'Ennatuurlijk charges the full ACM maximum. Eneco: same GJ price, lower standing charge. Vattenfall: lower per GJ. Ennatuurlijk supplies Warande; switching is not possible.',
  },
  generation: {
    title: 'How is heat generated in Warande?',
    summaryLine: 'Heat comes from the Primco biomass plant; gas is backup only.',
    lede: 'Gas is the backup, not the base supply.',
    operator: 'Operator',
    operatorValue: 'Primco BMC Lelystad B.V.\nPerpetual Next',
    started: 'In operation',
    startedValue: 'Since October 2018',
    customers: 'Offtakers',
    customersValue: 'Ennatuurlijk (Warande), Vattenfall and The Green Solution',
    process: 'Process',
    processBody: (efficiency) =>
      `The plant burns wood chips for heat only, with no electricity or combined heat and power (CHP). Efficiency is well above ${efficiency}%.`,
    processBackup:
      'Two heat buffers are charged at night and cover the morning peak. Ennatuurlijk’s gas boilers only kick in on extremely cold days, during maintenance or during faults.',
    feedstock: 'Feedstock',
    feedstockBody: (km) =>
      `Wood chips from local pruning and thinning wood, green and garden waste, storm wood and diseased trees; no trunks. Origin: Flevopolder and Veluwe, within ${km} kilometres.`,
    feedstockCert: (tons) =>
      `Better Biomass certified (NTA 8080). Design: up to ${tons} tonnes per year for the whole plant. Actual annual consumption is not published.`,
    labelTitle: 'Heat label Ennatuurlijk Lelystad Warande',
    labelCaption: 'Heat label 2025 compared with 2024',
    item: 'Item',
    sales: 'Sales',
    biomass: 'Biomass',
    gas: 'Natural gas',
    co2: 'CO₂',
    loss: 'Distribution loss',
    kgPerGj: (value) => `${value} kg per GJ`,
    lossBarSales: 'Sales',
    lossBarLost: (loss) => `Loss ${loss}%`,
    summary: (networkIn, sales, loss, co2, saving) =>
      `In 2025 about ${networkIn} GJ entered the network, for sales of ${sales} GJ. Loss ${loss}%. CO₂: ${co2} kg per GJ, ${saving}% less than a gas boiler.`,
    fine2024: (loss) =>
      `For 2024 the label lists sales, mix, CO₂ and the same loss of ${loss}%. Savings and network input are not stated separately here for 2024.`,
  },
  gas: {
    title: 'Natural gas share per heat network',
    summary: 'Warande uses little gas, but pays the same GJ rate as a gas-fired network.',
    lede: (tariff) =>
      `One national rate of ${tariff} per GJ, regardless of plant or fuel. Warande (0–4% natural gas, 96% local biomass) therefore pays the same per GJ as a heat network on natural gas. 40 of Ennatuurlijk's 69 heat networks now run 100% on natural gas, such as Zeewolde Polderwijk.`,
    naturalGas: 'natural gas',
    sales: (gj) => `${gj} GJ sales`,
    weighted: 'Weighted average',
    weightedSub: 'all Ennatuurlijk networks, weighted by GJ sales',
    highLow: 'High- and low-gas networks',
    highGas: 'networks ≥ 50% natural gas',
    lowGas: 'networks ≤ 10% natural gas',
    sortLabel: 'Sorting',
    sortGasDesc: 'Highest gas first',
    sortGasAsc: 'Lowest gas first',
    sortSales: 'Largest sales (GJ)',
    search: 'Search',
    searchPlaceholder: 'Search place or heat network...',
    showAll: (total) => `Show all ${total} heat networks`,
    showCompact: 'Show top 15 + Lelystad Warande',
    countAll: (total) => `All ${total} heat networks`,
    countSome: (shown, total) => `${shown} of ${total} heat networks`,
    legendBoiler: 'Gas boiler (peak/backup)',
    legendChp: 'Natural gas (CHP)',
    legendNone: 'No natural gas',
    empty: 'No heat network found.',
    pinned: 'Lelystad Warande falls outside this top 15 and is shown here as well.',
    barAria: (name, total, boiler, chp, sales) =>
      `${name}: ${total}% natural gas, of which ${boiler}% gas boiler and ${chp}% gas CHP. Sales ${sales} GJ.`,
    source: 'Source:',
    sourceTitle: 'Ennatuurlijk – Heat label figures 2025',
    sourceNote:
      '. The bar runs from 0% to 100%. Dark red is the gas boiler, ochre is gas CHP. Because of rounding on the label, the sources add up to 99% or 101% for a few networks.',
    missingWarande: 'Lelystad Warande is missing from the 2025 heat label',
  },
  biomass: {
    title: 'Biomass prices and a justified price',
    summary: 'More expensive wood chips explain only a limited part of the tariff increase.',
    lede: 'What dearer wood chips do to 1 GJ at home, and which part of the increase that explains.',
    priceTitle: 'What happened to the wood-chip price in 2026',
    destatis: (percent, energiehout) =>
      `German Destatis index for industrial wood chips: October 2026 ${percent}% higher than a year earlier (published 10 December 2026). The index measures industrial wood chips, not forest wood. Energiehout: September 2026 ${energiehout}% higher.`,
    baltpool: (percent, from, to, perGj) =>
      `Baltpool, fourth quarter: about ${percent}% higher than a year earlier, from €${from} to just over €${to} per MWh, about €${perGj} per GJ.`,
    chips: (pruningTon, pruningGj, pruningGjPerTon, chipsTon, chipsGj, chipsGjPerTon) =>
      `PBL SDE++ 2026: €${pruningTon}/tonne (€${pruningGj}/GJ at ${pruningGjPerTon} GJ/tonne) for pruning and thinning wood at large plants; €${chipsTon}/tonne (€${chipsGj}/GJ at ${chipsGjPerTon} GJ/tonne) for clean wood chips.`,
    causes:
      'Causes: fewer sawmill residues due to weak construction, a wet summer, and higher diesel and transport costs.',
    explainKicker: 'Explainable by wood chips and inflation',
    explainRange: (low, high) => `+€${low} to +€${high}`,
    perGj: ' per GJ',
    explainBody: (pctLow, pctHigh, fixedLow, fixedHigh) =>
      `${pctLow}% to ${pctHigh}%. On the fixed costs, ${fixedLow}% to ${fixedHigh}% inflation is a sustainable range.`,
    tariffKicker: 'Ennatuurlijk tariff, 2026 to 2027',
    tariffBody: (percent, fixed) =>
      `${percent}, rounded 45%. Fixed costs rise by ${fixed}.`,
    closing:
      'Even if the wood-chip increase is passed on in full, the tariff increase stays larger than the fuel. The part above that follows the gas price.',
  },
  faq: {
    title: 'Frequently asked questions',
    summary:
      'Short answers on the maximum tariff, local agreements, the gas link, the connection obligation and complaints.',
    lede: 'Maximum tariff, local agreements, gas link, connection obligation and complaints.',
    standingCharge: (amount) =>
      `An obligation to take gigajoules is usually not included. Other heating is allowed; the standing charge of ${amount} per year continues.`,
    items: [
      {
        id: 'maximum',
        question: 'Why does Ennatuurlijk choose the maximum tariff?',
        paragraphs: [
          'The ACM maximum tariff follows the gas price and is a ceiling, not a mandatory price. Ennatuurlijk chooses to raise its price up to that maximum: €59.31 per GJ. Vattenfall charges €56.50.',
          'A higher gas price lowers the SDE subsidy. Ennatuurlijk uses one national tariff. On a heat network there is no competition. The ACM tests the return afterwards via the return test.',
        ],
      },
      {
        id: 'locatie',
        question: 'May Ennatuurlijk adjust tariffs per location?',
        paragraphs: [
          'Yes. Some projects have different agreements. Otherwise one national standard tariff applies.',
          'Your own tariff is listed in Mijn Warmte from 1 January.',
          'On 4 December 2026 Radio Lelystad reported that a municipal council party asked written questions about affordability, municipal influence on prices and firm cost agreements.',
        ],
      },
      {
        id: 'koppeling',
        question: 'When will the link to the gas price disappear?',
        paragraphs: [
          'The Collective Heat Act applies from 1 January 2027. The ACM expects the gas link to remain through 2030. After that, cost-based tariffs apply.',
        ],
      },
      {
        id: 'plicht',
        question: 'What does the connection obligation in my purchase contract mean?',
        paragraphs: [
          'Many new-build contracts in Warande include a connection obligation with a chain clause. The connection must stay; so does the standing charge.',
          'plicht-vastrecht',
          'On 29 December 2026 Radio Lelystad reported that a Warande resident asked the council and the municipal executive critical questions about the obligation, the standing charge and the effect on Centrada tenants.',
        ],
      },
      {
        id: 'klacht',
        question: 'Where can I file a complaint?',
        paragraphs: [
          'First with Ennatuurlijk, in writing and within 8 weeks. Describe the complaint, your supporting facts and the period. Via klantenservice@ennatuurlijk.nl, WhatsApp 06-11461151 or 085-2734567 (weekdays 8.30–17.00).',
          'No solution? Within 12 months, go to De Geschillencommissie Energie. Complaint fee €162.50 excl. VAT, refunded if you win.',
          'The ACM does not handle individual complaints, but you can file a report via ACM ConsuWijzer. Reports help with supervision.',
        ],
        richParagraphs: [
          [
            'First with Ennatuurlijk, in writing and within 8 weeks. Describe the complaint, your supporting facts and the period. Via ',
            { text: 'klantenservice@ennatuurlijk.nl', href: 'mailto:klantenservice@ennatuurlijk.nl' },
            ', WhatsApp ',
            {
              text: '06-11461151',
              href: 'https://wa.me/31611461151',
              external: true,
            },
            ' or ',
            { text: '085-2734567', href: 'tel:+31852734567' },
            ' (weekdays 8.30–17.00).',
          ],
          [
            'No solution? Within 12 months, go to ',
            {
              text: 'De Geschillencommissie Energie',
              href: 'https://www.degeschillencommissie.nl',
              external: true,
            },
            '. Complaint fee €162.50 excl. VAT, refunded if you win.',
          ],
          [
            'The ACM does not handle individual complaints, but you can file a report via ',
            {
              text: 'ACM ConsuWijzer',
              href: 'https://www.consuwijzer.nl/doe-uw-melding-bij-acm-consuwijzer',
              external: true,
            },
            '. Reports help with supervision.',
          ],
        ],
        citeHref:
          'https://ennatuurlijk.nl/leveringsservice/klantenservice/veelgestelde-vragen/overige-vragen',
      },
    ],
  },
  sources: {
    title: 'Sources',
    summary: 'The figures on this page come from 28 public publications.',
    lede: 'The public publications are listed below.',
    titles: {
      'https://ennatuurlijk.nl/ennatuurlijk-maakt-warmtetarieven-voor-2027-bekend':
        'Ennatuurlijk – Tariffs 2027',
      'https://ennatuurlijk.nl/leveringsservice/in-jouw-buurt/warmtenet-lelystad':
        'Ennatuurlijk – Heat network Lelystad',
      'https://ennatuurlijk.nl/sites/default/files/2026-05/Cijfers%20warmte-etiketten%202025.pdf':
        'Ennatuurlijk – Heat label figures 2025 (PDF)',
      'https://ennatuurlijk.nl/leveringsservice/inspiratie/waarom-heeft-de-gasprijs-invloed-op-mijn-warmtetarief':
        'Ennatuurlijk – Influence of the gas price on heat tariffs',
      'https://www.acm.nl/nl/publicaties/acm-stelt-maximumtarieven-warmte-2027-vast':
        'ACM – Maximum heat tariffs 2027',
      'https://nos.nl/artikel/2644048-warmtenet-fors-duurder-aantal-bedrijven-voert-maximaal-toegestane-prijs-in':
        'NOS – Heat network use becomes much more expensive (Dec 2026)',
      'https://www.keuze.nl/energie/stadsverwarming-kosten':
        'Keuze.nl – District heating costs 2027 and average usage by house type',
      'https://perpetualnext.com/divisies/locaties/lelystad/':
        'Perpetual Next – Heat plant Lelystad (Primco)',
      'https://www.eef-flevoland.nl/biomassacentrale-primco-lelystad-draait-goed-eerste-jaar/':
        'EEF Flevoland – Primco biomass plant',
      'https://groenekolenboer.nl/houtsnippers/prijsontwikkeling/':
        'De Groene Kolenboer / Destatis – Wood-chip price trend 2026',
      'https://www.destatis.de/DE/Themen/Wirtschaft/Preise/Erzeugerpreisindex-gewerbliche-Produkte/FAQ/holzpellets.html':
        'Destatis – FAQ producer prices for wood pellets and wood chips (GP 1610 23)',
      'https://www-genesis.destatis.de/datenbank/online/url/a1b89a81':
        'Destatis GENESIS-Online – Producer price index industrial wood chips (table 61241-0006)',
      'https://www-genesis.destatis.de/datenbank/online/statistic/61231/table/61231-0002/search/s/cm9oaG9seiUyMFVORCUyMGluZHVzdHJpZWhvbHo=':
        'Destatis GENESIS-Online – Forestry prices and energy wood (table 61231-0002)',
      'https://www.baltpool.eu/en/as-the-heating-season-begins-what-is-driving-biomass-prices-higher/':
        'Baltpool – What is driving biomass prices higher (Oct 2026)',
      'https://www.pbl.nl/downloads/pbl-2026-eindadvies-sde-plus-plus-2026-5698pdf':
        'PBL – Final Advice SDE++ 2026 Base Rates (Table 10.2, Feb 2026)',
      'https://www.gemeentelelystad.nl/nieuweenergie':
        'Municipality of Lelystad – Towards new energy',
      'https://www.ad.nl/binnenland/gemiddeld-huishouden-met-stadsverwarming-betaalt-straks-bijna-2400-euro-per-jaar-na-forse-tariefstijging~a78276d1/':
        'AD.nl – Average district-heating household will pay nearly 2400 euros (Dec 2026)',
      'https://www.acm.nl/system/files/documents/rendementsmonitor-warmteleveranciers-2024.pdf':
        'ACM – Rate-of-return monitor for heat suppliers 2024 (PDF)',
      'https://www.acm.nl/nl/publicaties/onderzoek-mogelijk-grote-tariefverschillen-bij-kostengebaseerde-tarieven-voor-warmte':
        'ACM – Study: Potentially large tariff differences under cost-based heat tariffs',
      'https://www.youtube.com/watch?v=eL3DlglY3wo':
        'HoSt Group – Lelystad Heating Plant: Renewable Heat from Prunings (YouTube, 2019)',
      'https://radiolelystad.nl/pvv-wil-verder-nadenken-over-stadsverwarming-nu-de-tarieven-stijgen':
        'Radio Lelystad – PVV wants further reflection on district heating now that tariffs are rising (4 Dec 2026)',
      'https://radiolelystad.nl/bewoners-warande-stellen-kritische-vragen-over-verplichting-stadsverwarming':
        'Radio Lelystad – Warande residents ask critical questions about the district-heating obligation (29 Dec 2026)',
      'https://www.netbeheernederland.nl/artikelen/nieuws/netbeheer-nederland-herkent-de-waarschuwing-van-de-algemene-rekenkamer':
        'Netbeheer Nederland – Heat pumps in heat-network districts raise the chance of grid congestion (13 Feb 2025)',
      'https://www.gasunietransportservices.nl/nieuws/meer-gastransport-in-2025':
        'Gasunie Transport Services – More gas transport in 2025: extra gas to power plants on cold winter days (12 Jan 2026)',
      'https://www.rijksoverheid.nl/themas/klimaat-milieu-en-natuur/energie-thuis/meer-huizen-en-gebouwen-aansluiten-op-collectieve-warmte':
        'Government of the Netherlands – Collective Heat Act from 1 January 2027',
      'https://www.consuwijzer.nl/node/1724':
        'ACM ConsuWijzer – Your rights with district heating and block heating',
      'https://ennatuurlijk.nl/leveringsservice/klantenservice/tarieven/voorschot-2027':
        'Ennatuurlijk – Why can my advance payment for 2027 be higher?',
      'https://ennatuurlijk.nl/leveringsservice/klantenservice/veelgestelde-vragen/overige-vragen':
        'Ennatuurlijk – Filing a complaint and the Disputes Committee (FAQ)',
    },
    cite: (number, title) => `Source ${number}: ${title}`,
  },
  footer: {
    updated: 'Last updated: January 2027',
    body: 'This site was made by residents of Warande to provide independent information and context on the heat network price increase. Based on public sources; not affiliated with Ennatuurlijk, Primco or the Municipality of Lelystad. It is not a publication of a heat supplier, the ACM or the municipality, and it is not personal advice. A different tariff may apply to your own connection; from 1 January that is listed in Mijn Warmte. Your advance payment may already be higher; from 1 January, do an advance check.',
    contactBefore: 'Questions or comments can be sent to',
    contactEmail: 'info@warmtenet-lelystad.nl',
  },
}

export function messagesFor(locale: Locale): Messages {
  return locale === 'en' ? en : nl
}
