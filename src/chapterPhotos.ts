export const chapterPhotoIds = [
  'prijsvraag',
  'tarieven',
  'opwekking',
  'gas-per-warmtenet',
  'biomassa',
  'vragen',
] as const

export type ChapterPhotoId = (typeof chapterPhotoIds)[number]

export type ChapterPhoto = {
  file: string
  href: string
  author: string
  license: string
  licenseHref: string | null
  shareAlike: boolean
}

export const chapterPhotos: Record<ChapterPhotoId, ChapterPhoto> = {
  prijsvraag: {
    file: 'prijsvraag',
    href: 'https://commons.wikimedia.org/wiki/File:Pre-installation_insulated_underground_pipes_for_district_heating.jpg',
    author: 'Mike1024',
    license: 'Public domain',
    licenseHref: null,
    shareAlike: false,
  },
  tarieven: {
    file: 'tarieven',
    href: 'https://commons.wikimedia.org/wiki/File:Radiator_op_blauw-wit-gestreepte_tegels.JPG',
    author: 'Bios',
    license: 'CC BY-SA 3.0',
    licenseHref: 'https://creativecommons.org/licenses/by-sa/3.0/',
    shareAlike: true,
  },
  opwekking: {
    file: 'opwekking',
    href: 'https://commons.wikimedia.org/wiki/File:BioWarmteCentrale_de_Purmer_20221022_121603.jpg',
    author: 'Hobbema',
    license: 'CC BY-SA 4.0',
    licenseHref: 'https://creativecommons.org/licenses/by-sa/4.0/',
    shareAlike: true,
  },
  'gas-per-warmtenet': {
    file: 'gas',
    href: 'https://commons.wikimedia.org/wiki/File:Gas_stove_burner_flame.jpg',
    author: 'Lisafern',
    license: 'CC0',
    licenseHref: 'https://creativecommons.org/publicdomain/zero/1.0/',
    shareAlike: false,
  },
  biomassa: {
    file: 'biomassa',
    href: 'https://commons.wikimedia.org/wiki/File:Wood_Chips_pile_ET5A3082_(26916422455).jpg',
    author: 'Intermountain Forest Service, USDA Region 4 Photography',
    license: 'Public domain',
    licenseHref: null,
    shareAlike: false,
  },
  vragen: {
    file: 'vragen',
    href: 'https://commons.wikimedia.org/wiki/File:Overzicht_voorzijde_van_het_stadhuis,_gezien_vanaf_Stadshuisplein_-_Lelystad_-_20409986_-_RCE.jpg',
    author: 'A. J. van der Wal / RCE',
    license: 'CC BY-SA 4.0',
    licenseHref: 'https://creativecommons.org/licenses/by-sa/4.0/',
    shareAlike: true,
  },
}

export function chapterPhotoSrc(file: string, width: 600 | 1200, ext: 'webp' | 'jpg') {
  return `${import.meta.env.BASE_URL}images/chapters/${file}-${width}.${ext}`
}
