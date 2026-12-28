/**
 * What tradition asks for in each kind of muhurat. Stars, tithis, yogas and karanas are numbered from 0 in the
 * order of the almanac: Ashwini 0, Shukla Pratipada 0, Vishkumbha 0.
 *
 * Marriage stars, seasons and forbidden limbs follow the published practice of the almanacs (Muhurta Chintamani,
 * Dharmasindhu); the marriage dates this gives are checked in the tests against a full published year.
 */

interface Text { en: string; hi: string }

export type MuhuratType =
  | 'marriage' | 'grah-pravesh' | 'vehicle-purchase' | 'business-start' | 'grih-arambh'
  | 'job-joining' | 'partnership' | 'education-start' | 'naming' | 'abhijit';

/** Parts of the year that are left out. */
export type Season = 'kharmas' | 'chaturmas' | 'adhika' | 'combust' | 'pitru-paksha' | 'house-months';

export interface MuhuratRule {
  id: MuhuratType;
  name: Text;
  stars: number[];
  /** Weekdays held to be best, and those left out. 0 is Sunday. */
  bestDays: number[];
  avoidDays: number[];
  avoidSeasons: Season[];
  /** Weddings are held at night too, so the whole day to the next sunrise is searched. */
  atNight?: boolean;
}

const [ASHWINI, ROHINI, MRIGASHIRA, PUNARVASU, PUSHYA, MAGHA, UTTARA_PHALGUNI, HASTA, CHITRA, SWATI, ANURADHA, MULA, UTTARA_ASHADHA, SHRAVANA, DHANISHTHA, SHATABHISHA, UTTARA_BHADRAPADA, REVATI] =
  [0, 3, 4, 6, 7, 9, 11, 12, 13, 14, 16, 18, 20, 21, 22, 23, 25, 26];
const FIXED = [ROHINI, UTTARA_PHALGUNI, UTTARA_ASHADHA, UTTARA_BHADRAPADA];
const GENTLE = [MRIGASHIRA, CHITRA, ANURADHA, REVATI];
const LIGHT = [ASHWINI, PUSHYA, HASTA];
const MOVABLE = [PUNARVASU, SWATI, SHRAVANA, DHANISHTHA, SHATABHISHA];

export const MUHURAT_RULES: MuhuratRule[] = [
  {
    id: 'marriage', name: { en: 'Marriage', hi: 'विवाह' },
    stars: [...FIXED, MRIGASHIRA, MAGHA, HASTA, SWATI, ANURADHA, MULA, REVATI],
    bestDays: [1, 3, 4, 5], avoidDays: [], avoidSeasons: ['kharmas', 'chaturmas', 'adhika', 'combust'], atNight: true,
  },
  {
    id: 'grah-pravesh', name: { en: 'Griha Pravesh', hi: 'गृह प्रवेश' },
    stars: [...FIXED, ...GENTLE], bestDays: [1, 3, 4, 5], avoidDays: [0, 2], avoidSeasons: ['kharmas', 'chaturmas', 'adhika', 'combust', 'house-months'],
  },
  {
    id: 'vehicle-purchase', name: { en: 'Vehicle Purchase', hi: 'वाहन खरीद' },
    stars: [...MOVABLE, ...LIGHT, ...GENTLE, ROHINI], bestDays: [1, 3, 4, 5], avoidDays: [2, 6], avoidSeasons: ['adhika', 'pitru-paksha'],
  },
  {
    id: 'business-start', name: { en: 'Business Start', hi: 'व्यापार शुभारंभ' },
    stars: [...FIXED, ...GENTLE, ...LIGHT, PUNARVASU, SHRAVANA, DHANISHTHA], bestDays: [1, 3, 4, 5], avoidDays: [2], avoidSeasons: ['adhika', 'pitru-paksha'],
  },
  {
    id: 'grih-arambh', name: { en: 'Start of House Construction', hi: 'गृह आरंभ (नींव)' },
    stars: [...FIXED, ...GENTLE, PUSHYA, HASTA, SWATI, DHANISHTHA, SHATABHISHA], bestDays: [1, 3, 4, 5], avoidDays: [0, 2], avoidSeasons: ['kharmas', 'chaturmas', 'adhika', 'combust', 'house-months'],
  },
  {
    id: 'job-joining', name: { en: 'Job Joining', hi: 'नौकरी शुभारंभ' },
    stars: [...FIXED, ...GENTLE, ...LIGHT, SHRAVANA, DHANISHTHA], bestDays: [0, 3, 4, 5], avoidDays: [2], avoidSeasons: [],
  },
  {
    id: 'partnership', name: { en: 'Partnership', hi: 'साझेदारी' },
    stars: [...GENTLE, ...LIGHT, ...FIXED, PUNARVASU, SWATI], bestDays: [1, 3, 4, 5], avoidDays: [2], avoidSeasons: ['adhika', 'pitru-paksha'],
  },
  {
    id: 'education-start', name: { en: 'Education Start', hi: 'शिक्षा शुभारंभ' },
    stars: [...FIXED, ...MOVABLE, ...GENTLE, ...LIGHT], bestDays: [0, 3, 4, 5], avoidDays: [2, 6], avoidSeasons: ['adhika'],
  },
  {
    id: 'naming', name: { en: 'Naming Ceremony', hi: 'नामकरण' },
    stars: [...FIXED, ...GENTLE, ...LIGHT, ...MOVABLE], bestDays: [1, 3, 4, 5], avoidDays: [2, 6], avoidSeasons: [],
  },
  { id: 'abhijit', name: { en: 'Abhijit Muhurat', hi: 'अभिजीत मुहूर्त' }, stars: [], bestDays: [], avoidDays: [3], avoidSeasons: [] },
];

export const getMuhuratRule = (id: MuhuratType) => MUHURAT_RULES.find((rule) => rule.id === id)!;

/** Chaturthi, Navami and Chaturdashi of both fortnights, and Amavasya. */
export const AVOID_TITHIS = [3, 8, 13, 18, 23, 28, 29];
/** Dwitiya, Tritiya, Panchami, Saptami, Dashami, Ekadashi and Trayodashi of both fortnights. */
export const BEST_TITHIS = [1, 2, 4, 6, 9, 10, 12, 16, 17, 19, 21, 24, 25, 27];
/** Vishkumbha, Atiganda, Shoola, Ganda, Vyaghata, Vajra, Vyatipata, Parigha, Vaidhriti. */
export const AVOID_YOGAS = [0, 5, 8, 9, 12, 14, 16, 18, 26];
/** The four fixed karanas around the new moon (Kimstughna, Shakuni, Chatushpada, Naga) and Vishti (Bhadra). */
export const AVOID_KARANAS = [0, 1, 2, 3, 10];

/** Quarters of otherwise good stars that are kept out of weddings: the first of Magha and Mula, the last of Revati. */
export const AVOID_WEDDING_QUARTERS: [number, number][] = [[MAGHA, 1], [MULA, 1], [REVATI, 4]];

/** Months, from new moon, when a house is entered or begun: Vaishakha, Jyeshtha, Kartika, Margashirsha, Magha, Phalguna. */
export const HOUSE_MONTHS = [1, 2, 7, 8, 10, 11];

/** Said to the reader when a whole search falls in a closed part of the year. */
export const SEASON_NAMES: Record<Season, Text> = {
  kharmas: { en: 'Kharmas, when the Sun is in Sagittarius or Pisces', hi: 'खरमास, जब सूर्य धनु या मीन राशि में होता है' },
  chaturmas: { en: 'Chaturmas, the four months from Devshayani to Devuthani Ekadashi', hi: 'चातुर्मास, देवशयनी से देवउठनी एकादशी तक के चार महीने' },
  adhika: { en: 'Adhik Maas, the extra month', hi: 'अधिक मास' },
  combust: { en: 'the days when Venus or Jupiter is too close to the Sun to be seen', hi: 'शुक्र या गुरु अस्त होने के दिन' },
  'pitru-paksha': { en: 'Pitru Paksha', hi: 'पितृ पक्ष' },
  'house-months': { en: 'a lunar month not used for house work', hi: 'गृह कार्य के लिए वर्जित चंद्र मास' },
};
