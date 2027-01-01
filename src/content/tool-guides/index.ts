import { ASTROLOGY_GUIDES } from './astrology';
import { NUMBER_GUIDES } from './numbers';
import type { Guide, Locale } from './types';

const GUIDES = { ...NUMBER_GUIDES, ...ASTROLOGY_GUIDES };
export const GUIDE_SLUGS = Object.keys(GUIDES);
export const getGuide = (slug: string, locale: Locale): Guide => {
  const make = GUIDES[slug];
  if (!make) throw new Error(`No guide written for the tool "${slug}"`);
  return make(locale);
};

/** Where the longer explanation of each tool lives in the message files. */
export const EXPLANATION: Record<string, string> = {
  'life-path-number': 'tools.numerology.lifePathNumber', 'chaldean-numerology': 'tools.numerology.chaldean', 'lo-shu-grid': 'tools.numerology.loshuGrid',
  'destiny-number': 'tools.numerology.destinyNumber', 'lucky-number': 'tools.numerology.luckyNumber', 'name-correction': 'tools.numerology.nameCorrection',
  'business-name': 'tools.numerology.businessName', 'lucky-color': 'tools.numerology.luckyColor', 'lucky-mobile-number': 'tools.numerology.luckyMobileNumber',
  'lucky-bank-account-number': 'tools.numerology.luckyBankAccountNumber', 'lucky-vehicle-number': 'tools.numerology.luckyVehicleNumber',
  'love-compatibility-numerology': 'tools.numerology.loveCompatibilityNumerology', 'wealth-money-predictor': 'tools.numerology.wealthMoneyPredictor',
  'moon-sign': 'tools.astrology.moonSign', nakshatra: 'tools.astrology.nakshatra', lagna: 'tools.astrology.lagna', mahadasha: 'tools.astrology.mahadasha',
  kundli: 'tools.astrology.kundli', 'raj-yoga': 'tools.astrology.rajYoga', 'sade-sati': 'tools.astrology.sadeSati', manglik: 'tools.astrology.manglik',
  'kalsarp-dosha': 'tools.astrology.kalsarp', 'pitra-dosha': 'tools.astrology.pitraDosh', 'marriage-matching': 'tools.astrology.marriage',
  'marriage-timing-predictor': 'tools.astrology.marriageTimingPredictor', 'gemstone-recommender': 'tools.astrology.gemstoneRecommender',
  'career-predictor': 'tools.astrology.careerPredictor', 'muhurat-finder': 'tools.muhurat.muhuratFinder',
  'child-name': 'childName', 'house-number': 'houseNumber', 'room-advisor': 'roomAdvisor',
};

/** The article on our blog that goes deeper into each tool's subject. */
export const ARTICLE: Record<string, string> = {
  'business-name': 'business-name-analyzer-numerology', 'chaldean-numerology': 'chaldean-vs-pythagorean-numerology-comparison',
  'destiny-number': 'destiny-number-calculator-name-power', 'kalsarp-dosha': 'kalsarp-dosha-calculator-serpent-affliction', kundli: 'kundli-birth-chart-guide',
  lagna: 'lagna-ascendant-guide', 'life-path-number': 'life-path-number-calculator-soul-purpose', 'lo-shu-grid': 'lo-shu-grid-calculator-magic-square',
  'love-compatibility-numerology': 'love-compatibility-numerology-soulmate', 'lucky-bank-account-number': 'lucky-bank-account-number-wealth',
  'lucky-color': 'lucky-color-numerology-chromotherapy', 'lucky-mobile-number': 'lucky-mobile-number-calculator-phone',
  'lucky-number': 'lucky-number-calculator-personal-power', 'lucky-vehicle-number': 'lucky-vehicle-number-calculator-car',
  mahadasha: 'mahadasha-planetary-periods-guide', manglik: 'manglik-dosha-calculator-mars-affliction', 'moon-sign': 'moon-sign-rashi-guide',
  nakshatra: 'nakshatra-birth-star-guide', 'name-correction': 'name-correction-numerology-change-luck', 'pitra-dosha': 'pitra-dosha-calculator-ancestral-karma',
  'raj-yoga': 'raj-yoga-calculator-success-luck', 'yoga-calculator': 'raj-yoga-calculator-success-luck',
  'sade-sati': 'sade-sati-calculator-saturn-cycle', 'wealth-money-predictor': 'wealth-money-predictor-financial-destiny',
};
export type { Cell, Guide, GuideTable, Locale } from './types';
