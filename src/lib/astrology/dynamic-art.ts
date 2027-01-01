/** Exact verified asset paths inside public/images/dynamic/ for planets, zodiac signs, nakshatras & deities. */

const PLANET_FILES: Record<string, string> = {
  sun: 'surya.webp',
  surya: 'surya.webp',
  moon: 'chandra.webp',
  chandra: 'chandra.webp',
  mars: 'mangala.webp',
  mangala: 'mangala.webp',
  mercury: 'budha.webp',
  budha: 'budha.webp',
  jupiter: 'guru.webp',
  guru: 'guru.webp',
  venus: 'shukra.webp',
  shukra: 'shukra.webp',
  saturn: 'shani.webp',
  shani: 'shani.webp',
  rahu: 'rahu.webp',
  ketu: 'ketu.webp',
};

const ZODIAC_FILES = [
  'aries.webp',
  'taurus.webp',
  'gemini.webp',
  'cancer.webp',
  'leo.webp',
  'virgo.webp',
  'libra.webp',
  'scorpio.webp',
  'sagittarius.webp',
  'capricorn.webp',
  'aquarius.webp',
  'pisces.webp',
];

const NAKSHATRA_FILES = [
  'ashwini.webp',
  'bharani.webp',
  'krittika.webp',
  'rohini.webp',
  'mrigashira.webp',
  'ardra.webp',
  'punarvasu.webp',
  'pushya.webp',
  'ashlesha.webp',
  'magha.webp',
  'purva-phalguni.webp',
  'uttara-phalguni.webp',
  'hasta.webp',
  'chitra.webp',
  'swati.webp',
  'vishakha.webp',
  'anuradha.webp',
  'jyeshtha.webp',
  'mula.webp',
  'purva-ashadha.webp',
  'uttara-ashadha.webp',
  'shravana.webp',
  'dhanishta.webp',
  'shatabhisha.webp',
  'purva-bhadrapada.webp',
  'uttara-bhadrapada.webp',
  'revati.webp',
];

const DEITY_FILES = [
  'ashwini-kumaras.webp', // 0 Ashwini
  'yama.webp',            // 1 Bharani
  'agni.webp',            // 2 Krittika
  'prajapati-brahma.webp',// 3 Rohini
  'soma.webp',            // 4 Mrigashira
  'rudra.webp',           // 5 Ardra
  'aditi.webp',           // 6 Punarvasu
  'brihaspati.webp',      // 7 Pushya
  'nagas.webp',           // 8 Ashlesha
  'pitrs.webp',           // 9 Magha
  'bhaga.webp',           // 10 Purva Phalguni
  'aryaman.webp',         // 11 Uttara Phalguni
  'savitar.webp',         // 12 Hasta
  'vishvakarma.webp',     // 13 Chitra
  'vayu.webp',            // 14 Swati
  'indragni.webp',        // 15 Vishakha
  'mitra.webp',           // 16 Anuradha
  'indra.webp',           // 17 Jyeshtha
  'nirriti.webp',         // 18 Mula
  'apas.webp',            // 19 Purva Ashadha
  'vishvadevas.webp',     // 20 Uttara Ashadha
  'vishnu.webp',          // 21 Shravana
  'vasus.webp',           // 22 Dhanishta
  'varuna.webp',          // 23 Shatabhisha
  'aja-ekapada.webp',     // 24 Purva Bhadrapada
  'ahir-budhnya.webp',    // 25 Uttara Bhadrapada
  'pushan.webp',          // 26 Revati
];

export function planetImage(planet: string): string {
  const key = planet.trim().toLowerCase();
  return `/images/dynamic/planets/${PLANET_FILES[key] ?? 'surya.webp'}`;
}

export function zodiacImage(signIndex: number): string {
  const idx = ((signIndex % 12) + 12) % 12;
  return `/images/dynamic/zodiac/${ZODIAC_FILES[idx]}`;
}

export function nakshatraImage(index: number): string {
  const idx = ((index % 27) + 27) % 27;
  return `/images/dynamic/nakshatras/${NAKSHATRA_FILES[idx]}`;
}

export function nakshatraDeityImage(index: number): string {
  const idx = ((index % 27) + 27) % 27;
  return `/images/dynamic/nakshatra-deities/${DEITY_FILES[idx]}`;
}
