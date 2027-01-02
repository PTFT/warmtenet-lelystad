/** Verified public figures. Amounts that are money are stored in euro cents. */

export const money = {
  gj2026: 4097,
  gj2027: 5931,
  fixedHeat2026: 61566,
  fixedHeat2027: 68395,
  meter2026: 3373,
  meter2027: 3551,
  unit2026: 17851,
  unit2027: 18408,
  fixed2026: 82790,
  fixed2027: 90354,
  acmFixed2027: 90353,
  enecoGj: 5931,
  enecoFixed: 86517,
  vattenfallGj: 5650,
  vattenfallFixed: 87300,
} as const

export const tariffRows = [
  {
    id: 'gj',
    label: 'Levering per GJ',
    y2026: money.gj2026,
    y2027: money.gj2027,
    emphasize: false,
  },
  {
    id: 'heat',
    label: 'Vaste kosten warmte',
    y2026: money.fixedHeat2026,
    y2027: money.fixedHeat2027,
    emphasize: false,
  },
  {
    id: 'meter',
    label: 'Meetkosten',
    y2026: money.meter2026,
    y2027: money.meter2027,
    emphasize: false,
  },
  {
    id: 'unit',
    label: 'Huur afleverset',
    y2026: money.unit2026,
    y2027: money.unit2027,
    emphasize: false,
  },
  {
    id: 'fixed',
    label: 'Totaal vaste kosten',
    y2026: money.fixed2026,
    y2027: money.fixed2027,
    emphasize: true,
  },
] as const

export const suppliers = [
  {
    id: 'ennatuurlijk',
    name: 'Ennatuurlijk',
    gj: money.gj2027,
    fixed: money.fixed2027,
    note: 'Volle ACM-maximum',
  },
  {
    id: 'eneco',
    name: 'Eneco',
    gj: money.enecoGj,
    fixed: money.enecoFixed,
    note: 'Zelfde GJ-prijs, lager vastrecht',
  },
  {
    id: 'vattenfall',
    name: 'Vattenfall',
    gj: money.vattenfallGj,
    fixed: money.vattenfallFixed,
    note: 'Onder het maximum per GJ',
  },
] as const

export const usageBounds = {
  min: 5,
  max: 55,
  step: 0.1,
  defaultGj: 35,
} as const

/** Average yearly district-heat use by house type. Keuze.nl, 4 December 2026. */
export const houseTypes = [
  { id: 'flat', gj: 24.5 },
  { id: 'terrace', gj: 30.5 },
  { id: 'corner', gj: 36.5 },
  { id: 'semi', gj: 40.9 },
  { id: 'detached', gj: 51 },
] as const

export type HouseTypeId = (typeof houseTypes)[number]['id']

export const heat = {
  y2025: {
    salesGj: 30079,
    biomass: 96,
    gas: 4,
    co2Kg: 3.7,
    savingVsBoiler: 94,
    loss: 42,
    networkInLabel: '51.900',
  },
  y2024: {
    salesGj: 27473,
    biomass: 97,
    gas: 3,
    co2Kg: 3.1,
    loss: 42,
  },
} as const

export const market = {
  destatisPercent: 24.0,
  destatisEnergiehoutPercent: 3.0,
  baltpoolPercent: 60,
  baltpoolFrom: 20,
  baltpoolTo: 32,
  baltpoolPerGj: 9,
  pruningTon: 59,
  pruningGj: 6.6,
  pruningGjPerTon: 9,
  chipsTon: 83,
  chipsGj: 7.6,
  chipsGjPerTon: 11,
} as const

export const costStack = {
  boilerEfficiency: 95,
  vat: 21,
  explainableGjLow: 4,
  explainableGjHigh: 7,
  explainablePctLow: 10,
  explainablePctHigh: 17,
  explainableFixedLow: 3,
  explainableFixedHigh: 4,
  designTons: 30000,
  radiusKm: 70,
} as const

export const sources = [
  {
    title: 'Ennatuurlijk – Tarieven 2027',
    href: 'https://ennatuurlijk.nl/ennatuurlijk-maakt-warmtetarieven-voor-2027-bekend',
  },
  {
    title: 'Ennatuurlijk – Warmtenet Lelystad',
    href: 'https://ennatuurlijk.nl/leveringsservice/in-jouw-buurt/warmtenet-lelystad',
  },
  {
    title: 'Ennatuurlijk – Cijfers warmte-etiketten 2025 (PDF)',
    href: 'https://ennatuurlijk.nl/sites/default/files/2026-05/Cijfers%20warmte-etiketten%202025.pdf',
  },
  {
    title: 'Ennatuurlijk – Invloed van de gasprijs op warmtetarieven',
    href: 'https://ennatuurlijk.nl/leveringsservice/inspiratie/waarom-heeft-de-gasprijs-invloed-op-mijn-warmtetarief',
  },
  {
    title: 'ACM – Maximumtarieven warmte 2027',
    href: 'https://www.acm.nl/nl/publicaties/acm-stelt-maximumtarieven-warmte-2027-vast',
  },
  {
    title: 'NOS – Gebruik warmtenet wordt fors duurder (dec 2026)',
    href: 'https://nos.nl/artikel/2644048-warmtenet-fors-duurder-aantal-bedrijven-voert-maximaal-toegestane-prijs-in',
  },
  {
    title: 'Keuze.nl – Stadsverwarming kosten 2027 en gemiddeld verbruik per woningtype',
    href: 'https://www.keuze.nl/energie/stadsverwarming-kosten',
  },
  {
    title: 'Perpetual Next – Warmtecentrale Lelystad (Primco)',
    href: 'https://perpetualnext.com/divisies/locaties/lelystad/',
  },
  {
    title: 'EEF Flevoland – Primco biomassacentrale',
    href: 'https://www.eef-flevoland.nl/biomassacentrale-primco-lelystad-draait-goed-eerste-jaar/',
  },
  {
    title: 'De Groene Kolenboer / Destatis – Prijsontwikkeling houtsnippers 2026',
    href: 'https://groenekolenboer.nl/houtsnippers/prijsontwikkeling/',
  },
  {
    title: 'Destatis – FAQ producentenprijzen houtpellets en houtsnippers (GP 1610 23)',
    href: 'https://www.destatis.de/DE/Themen/Wirtschaft/Preise/Erzeugerpreisindex-gewerbliche-Produkte/FAQ/holzpellets.html',
  },
  {
    title: 'Destatis GENESIS-Online – Producentenprijsindex industriële houtsnippers (tabel 61241-0006)',
    href: 'https://www-genesis.destatis.de/datenbank/online/url/a1b89a81',
  },
  {
    title: 'Destatis GENESIS-Online – Bosbouwprijzen en energiehout (tabel 61231-0002)',
    href: 'https://www-genesis.destatis.de/datenbank/online/statistic/61231/table/61231-0002/search/s/cm9oaG9seiUyMFVORCUyMGluZHVzdHJpZWhvbHo=',
  },
  {
    title: 'Baltpool – What is driving biomass prices higher (okt 2026)',
    href: 'https://www.baltpool.eu/en/as-the-heating-season-begins-what-is-driving-biomass-prices-higher/',
  },
  {
    title: 'PBL – Eindadvies basisbedragen SDE++ 2026 (Tabel 10.2, feb 2026)',
    href: 'https://www.pbl.nl/downloads/pbl-2026-eindadvies-sde-plus-plus-2026-5698pdf',
  },
  {
    title: 'Gemeente Lelystad – Op weg naar nieuwe energie',
    href: 'https://www.gemeentelelystad.nl/nieuweenergie',
  },
  {
    title: 'AD.nl – Gemiddeld huishouden met stadsverwarming betaalt bijna 2400 euro (dec 2026)',
    href: 'https://www.ad.nl/binnenland/gemiddeld-huishouden-met-stadsverwarming-betaalt-straks-bijna-2400-euro-per-jaar-na-forse-tariefstijging~a78276d1/',
  },
  {
    title: 'ACM – Rendementsmonitor warmteleveranciers 2024 (PDF)',
    href: 'https://www.acm.nl/system/files/documents/rendementsmonitor-warmteleveranciers-2024.pdf',
  },
  {
    title:
      'ACM – Onderzoek: Mogelijk grote tariefverschillen bij kostengebaseerde tarieven voor warmte',
    href: 'https://www.acm.nl/nl/publicaties/onderzoek-mogelijk-grote-tariefverschillen-bij-kostengebaseerde-tarieven-voor-warmte',
  },
  {
    title: 'HoSt Group – Lelystad Heating Plant: Renewable Heat from Prunings (YouTube, 2019)',
    href: 'https://www.youtube.com/watch?v=eL3DlglY3wo',
  },
  {
    title:
      'Radio Lelystad – PVV wil verder nadenken over stadsverwarming nu de tarieven stijgen (4 dec 2026)',
    href: 'https://radiolelystad.nl/pvv-wil-verder-nadenken-over-stadsverwarming-nu-de-tarieven-stijgen',
  },
  {
    title:
      'Radio Lelystad – Bewoners Warande stellen kritische vragen over verplichting stadsverwarming (29 dec 2026)',
    href: 'https://radiolelystad.nl/bewoners-warande-stellen-kritische-vragen-over-verplichting-stadsverwarming',
  },
  {
    title:
      'Netbeheer Nederland – Warmtepompen in warmtenetwijken verhogen de kans op netcongestie (13 feb 2025)',
    href: 'https://www.netbeheernederland.nl/artikelen/nieuws/netbeheer-nederland-herkent-de-waarschuwing-van-de-algemene-rekenkamer',
  },
  {
    title:
      'Gasunie Transport Services – Meer gastransport in 2025: extra gas naar centrales op koude winterdagen (12 jan 2026)',
    href: 'https://www.gasunietransportservices.nl/nieuws/meer-gastransport-in-2025',
  },
  {
    title: 'Rijksoverheid – Wet collectieve warmte vanaf 1 januari 2027',
    href: 'https://www.rijksoverheid.nl/themas/klimaat-milieu-en-natuur/energie-thuis/meer-huizen-en-gebouwen-aansluiten-op-collectieve-warmte',
  },
  {
    title: 'ACM ConsuWijzer – Uw rechten bij stadsverwarming en blokverwarming',
    href: 'https://www.consuwijzer.nl/node/1724',
  },
  {
    title: 'Ennatuurlijk – Waarom kan mijn voorschot voor 2027 hoger zijn?',
    href: 'https://ennatuurlijk.nl/leveringsservice/klantenservice/tarieven/voorschot-2027',
  },
  {
    title: 'Ennatuurlijk – Klacht indienen en Geschillencommissie (FAQ)',
    href: 'https://ennatuurlijk.nl/leveringsservice/klantenservice/veelgestelde-vragen/overige-vragen',
  },
] as const

export const hostPlantVideoHref = 'https://www.youtube.com/watch?v=eL3DlglY3wo'

export const hostPlantVideoEmbedSrc =
  'https://www.youtube-nocookie.com/embed/eL3DlglY3wo?autoplay=1&rel=0'

export const destatisCitationHrefs = [
  'https://groenekolenboer.nl/houtsnippers/prijsontwikkeling/',
  'https://www.destatis.de/DE/Themen/Wirtschaft/Preise/Erzeugerpreisindex-gewerbliche-Produkte/FAQ/holzpellets.html',
  'https://www-genesis.destatis.de/datenbank/online/url/a1b89a81',
  'https://www-genesis.destatis.de/datenbank/online/statistic/61231/table/61231-0002/search/s/cm9oaG9seiUyMFVORCUyMGluZHVzdHJpZWhvbHo=',
] as const

export const pblCitationHref =
  'https://www.pbl.nl/downloads/pbl-2026-eindadvies-sde-plus-plus-2026-5698pdf'

export const acmMaximumCitationHref =
  'https://www.acm.nl/nl/publicaties/acm-stelt-maximumtarieven-warmte-2027-vast'

export const acmRendementCitationHref =
  'https://www.acm.nl/system/files/documents/rendementsmonitor-warmteleveranciers-2024.pdf'

export const acmCostBasedCitationHref =
  'https://www.acm.nl/nl/publicaties/onderzoek-mogelijk-grote-tariefverschillen-bij-kostengebaseerde-tarieven-voor-warmte'

export const keuzeCitationHref = 'https://www.keuze.nl/energie/stadsverwarming-kosten'

export const radioLelystadPvvCitationHref =
  'https://radiolelystad.nl/pvv-wil-verder-nadenken-over-stadsverwarming-nu-de-tarieven-stijgen'

export const radioLelystadWarandeCitationHref =
  'https://radiolelystad.nl/bewoners-warande-stellen-kritische-vragen-over-verplichting-stadsverwarming'

export const netbeheerCongestionCitationHref =
  'https://www.netbeheernederland.nl/artikelen/nieuws/netbeheer-nederland-herkent-de-waarschuwing-van-de-algemene-rekenkamer'

export const gasunieWinterCitationHref =
  'https://www.gasunietransportservices.nl/nieuws/meer-gastransport-in-2025'

export const heatLabelCitationHref =
  'https://ennatuurlijk.nl/sites/default/files/2026-05/Cijfers%20warmte-etiketten%202025.pdf'

export const rijksoverheidWcwCitationHref =
  'https://www.rijksoverheid.nl/themas/klimaat-milieu-en-natuur/energie-thuis/meer-huizen-en-gebouwen-aansluiten-op-collectieve-warmte'

export const consuwijzerHeatCitationHref = 'https://www.consuwijzer.nl/node/1724'

export const ennatuurlijkAdvanceCitationHref =
  'https://ennatuurlijk.nl/leveringsservice/klantenservice/tarieven/voorschot-2027'

export const ennatuurlijkComplaintCitationHref =
  'https://ennatuurlijk.nl/leveringsservice/klantenservice/veelgestelde-vragen/overige-vragen'

export function sourceNumber(href: string): number {
  const index = sources.findIndex((source) => source.href === href)
  if (index < 0) {
    throw new Error(`Unknown source: ${href}`)
  }
  return index + 1
}

export function sourceAnchorId(number: number): string {
  return `source-${number}`
}
