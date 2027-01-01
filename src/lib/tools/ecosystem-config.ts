/**
 * Ecosystem placement configuration per tool slug (09-tools-suite.md §C6).
 * Determines product/consultation order, caps, and sensitive exclusions for ads.vastucart.in.
 */
export type PlacementOrder = 'products-first' | 'consult-first' | 'products-only' | 'consult-only';

export interface ToolEcosystemConfig {
  topic: string;
  order: PlacementOrder;
  productLimit: number;
  consultLimit: number;
}

const DEFAULT_CFG: ToolEcosystemConfig = {
  topic: 'astrology',
  order: 'products-first',
  productLimit: 4,
  consultLimit: 1,
};

export const TOOL_ECOSYSTEM_CONFIG: Record<string, ToolEcosystemConfig> = {
  // Numerology — personal numbers (P4 + C1)
  'life-path-number': { topic: 'numerology', order: 'products-first', productLimit: 4, consultLimit: 1 },
  'destiny-number': { topic: 'numerology', order: 'products-first', productLimit: 4, consultLimit: 1 },
  'lucky-number': { topic: 'numerology', order: 'products-first', productLimit: 4, consultLimit: 1 },
  'mulank-bhagyank-namank': { topic: 'numerology', order: 'products-first', productLimit: 4, consultLimit: 1 },
  'personal-year': { topic: 'numerology', order: 'products-first', productLimit: 4, consultLimit: 1 },
  'soul-urge-personality': { topic: 'numerology', order: 'products-first', productLimit: 4, consultLimit: 1 },
  'lo-shu-grid': { topic: 'numerology', order: 'products-first', productLimit: 4, consultLimit: 1 },
  'bhagyodaya-year': { topic: 'numerology', order: 'products-first', productLimit: 4, consultLimit: 1 },
  'wealth-money-predictor': { topic: 'wealth', order: 'products-first', productLimit: 4, consultLimit: 1 },
  // Names (P2 + C1) & Business Name (C1 first)
  'chaldean-numerology': { topic: 'numerology-name', order: 'products-first', productLimit: 2, consultLimit: 1 },
  'name-correction': { topic: 'numerology-name', order: 'products-first', productLimit: 2, consultLimit: 1 },
  'child-name': { topic: 'naming', order: 'products-first', productLimit: 2, consultLimit: 1 },
  'naam-rashi': { topic: 'naming', order: 'products-first', productLimit: 2, consultLimit: 1 },
  'business-name': { topic: 'business', order: 'consult-only', productLimit: 0, consultLimit: 1 },
  // Colour (P6), Vehicle (P4), Mobile/Account (P2 + C1), Love (P3 + C1)
  'lucky-color': { topic: 'colors', order: 'products-only', productLimit: 6, consultLimit: 0 },
  'lucky-vehicle-number': { topic: 'vehicle', order: 'products-only', productLimit: 4, consultLimit: 0 },
  'lucky-mobile-number': { topic: 'numerology', order: 'products-first', productLimit: 2, consultLimit: 1 },
  'lucky-bank-account-number': { topic: 'numerology', order: 'products-first', productLimit: 2, consultLimit: 1 },
  'love-compatibility-numerology': { topic: 'relationships', order: 'products-first', productLimit: 3, consultLimit: 1 },
  // Core signs & dashas (P4+C1 / P3+C1)
  'moon-sign': { topic: 'rashi', order: 'products-first', productLimit: 4, consultLimit: 1 },
  'nakshatra': { topic: 'nakshatra', order: 'products-first', productLimit: 4, consultLimit: 1 },
  'lagna': { topic: 'astrology', order: 'products-first', productLimit: 4, consultLimit: 1 },
  'mahadasha': { topic: 'dasha', order: 'products-first', productLimit: 3, consultLimit: 1 },
  'antardasha-pratyantar-dates': { topic: 'dasha', order: 'products-first', productLimit: 3, consultLimit: 1 },
  'sade-sati': { topic: 'saturn', order: 'products-first', productLimit: 4, consultLimit: 1 },
  'gochar-transits': { topic: 'transits', order: 'products-first', productLimit: 4, consultLimit: 1 },
  'birth-panchang': { topic: 'panchang', order: 'products-first', productLimit: 3, consultLimit: 1 },
  // Charts (C2 + P3, consultation first)
  'kundli': { topic: 'kundli', order: 'consult-first', productLimit: 3, consultLimit: 2 },
  'raj-yoga': { topic: 'kundli', order: 'consult-first', productLimit: 3, consultLimit: 2 },
  'yoga-calculator': { topic: 'kundli', order: 'consult-first', productLimit: 3, consultLimit: 2 },
  'navamsa-chart': { topic: 'kundli', order: 'consult-first', productLimit: 3, consultLimit: 2 },
  'divisional-charts': { topic: 'kundli', order: 'consult-first', productLimit: 3, consultLimit: 2 },
  'special-lagnas': { topic: 'kundli', order: 'consult-first', productLimit: 3, consultLimit: 2 },
  'ashtakavarga': { topic: 'kundli', order: 'consult-first', productLimit: 3, consultLimit: 2 },
  'shadbala': { topic: 'kundli', order: 'consult-first', productLimit: 3, consultLimit: 2 },
  'varshphal': { topic: 'kundli', order: 'consult-first', productLimit: 3, consultLimit: 2 },
  'kp-chart': { topic: 'kundli', order: 'consult-first', productLimit: 3, consultLimit: 2 },
  'lal-kitab': { topic: 'kundli', order: 'consult-first', productLimit: 3, consultLimit: 2 },
  // Doshas (C1 + P3, consultation first)
  'manglik': { topic: 'dosha', order: 'consult-first', productLimit: 3, consultLimit: 1 },
  'kalsarp-dosha': { topic: 'dosha', order: 'consult-first', productLimit: 3, consultLimit: 1 },
  'pitra-dosha': { topic: 'dosha', order: 'consult-first', productLimit: 3, consultLimit: 1 },
  'all-dosha-check': { topic: 'dosha', order: 'consult-first', productLimit: 3, consultLimit: 1 },
  // Marriage (C2 + P3, consultation first)
  'marriage-matching': { topic: 'marriage', order: 'consult-first', productLimit: 3, consultLimit: 2 },
  'marriage-timing-predictor': { topic: 'marriage', order: 'consult-first', productLimit: 3, consultLimit: 2 },
  'future-partner': { topic: 'marriage', order: 'consult-first', productLimit: 3, consultLimit: 2 },
  'love-or-arranged-marriage': { topic: 'marriage', order: 'consult-first', productLimit: 3, consultLimit: 2 },
  // Remedies & Devotion
  'gemstone-recommender': { topic: 'gemstone', order: 'products-first', productLimit: 4, consultLimit: 1 },
  'rudraksha-finder': { topic: 'rudraksha', order: 'products-first', productLimit: 6, consultLimit: 1 },
  'ishta-devata': { topic: 'devotion', order: 'products-first', productLimit: 6, consultLimit: 1 },
  'atmakaraka-darakaraka': { topic: 'astrology', order: 'products-first', productLimit: 6, consultLimit: 1 },
  'muhurat-finder': { topic: 'muhurat', order: 'products-first', productLimit: 4, consultLimit: 1 },
  // Career & Property (consultation first)
  'career-predictor': { topic: 'career', order: 'consult-first', productLimit: 2, consultLimit: 2 },
  'government-job': { topic: 'career', order: 'consult-first', productLimit: 2, consultLimit: 2 },
  'foreign-settlement': { topic: 'career', order: 'consult-first', productLimit: 2, consultLimit: 2 },
  'own-house-property': { topic: 'property', order: 'consult-first', productLimit: 3, consultLimit: 1 },
  // Sensitive tools — consultation ONLY, zero products (§C6)
  'children-timing': { topic: 'family', order: 'consult-only', productLimit: 0, consultLimit: 1 },
  'prashna': { topic: 'prashna', order: 'consult-only', productLimit: 0, consultLimit: 2 },
  // Vastu
  'house-number': { topic: 'vastu', order: 'products-first', productLimit: 6, consultLimit: 1 },
  'room-advisor': { topic: 'vastu', order: 'products-first', productLimit: 6, consultLimit: 1 },
  'home-vastu-score': { topic: 'vastu', order: 'products-first', productLimit: 6, consultLimit: 1 },
  'vastu-compass': { topic: 'vastu', order: 'products-first', productLimit: 6, consultLimit: 1 },
  'plot-shape-vastu': { topic: 'vastu', order: 'consult-first', productLimit: 3, consultLimit: 2 },
  'floor-plan-check': { topic: 'vastu', order: 'consult-first', productLimit: 3, consultLimit: 2 },
};

export function getEcosystemConfig(slug: string): ToolEcosystemConfig {
  return TOOL_ECOSYSTEM_CONFIG[slug] ?? DEFAULT_CFG;
}
