/**
 * Single source of truth for each tool's dedicated Heritage Noir dynamic artwork.
 * Prefers panoramic 16:9 hero-wide.webp where generated; falls back strictly to that
 * same tool's own dedicated Heritage Noir square hero.webp (never borrows another tool's image).
 */
export const TOOL_CARD_ART: Record<string, string> = {
  // Numerology
  'life-path-number': '/images/dynamic/tools/life-path-number/hero-wide.webp',
  'chaldean-numerology': '/images/dynamic/tools/chaldean-numerology/hero-wide.webp',
  'lo-shu-grid': '/images/dynamic/tools/lo-shu-grid/hero-wide.webp',
  'destiny-number': '/images/dynamic/tools/destiny-number/hero-wide.webp',
  'lucky-number': '/images/dynamic/tools/lucky-number/hero-wide.webp',
  'name-correction': '/images/dynamic/tools/name-correction/hero-wide.webp',
  'business-name': '/images/dynamic/tools/business-name-numerology/hero.webp',
  'lucky-color': '/images/dynamic/tools/lucky-color/hero.webp',
  'bhagyodaya-year': '/images/dynamic/tools/bhagyodaya/hero.webp',
  'child-name': '/images/dynamic/tools/baby-name-numerology/hero.webp',
  'lucky-mobile-number': '/images/dynamic/tools/lucky-mobile-number/hero.webp',
  'lucky-bank-account-number': '/images/dynamic/tools/lucky-bank-account-number/hero.webp',
  'lucky-vehicle-number': '/images/dynamic/tools/vehicle/hero.webp',
  'love-compatibility-numerology': '/images/dynamic/tools/love-compatibility/hero.webp',
  'wealth-money-predictor': '/images/dynamic/tools/wealth-money-predictor/hero-wide.webp',
  // Astrology
  'moon-sign': '/images/dynamic/tools/moon-sign/hero.webp',
  'nakshatra': '/images/dynamic/tools/nakshatra/hero.webp',
  'lagna': '/images/dynamic/tools/lagna-ascendant/hero.webp',
  'mahadasha': '/images/dynamic/tools/mahadasha/hero.webp',
  'kundli': '/images/dynamic/tools/kundali/hero.webp',
  'raj-yoga': '/images/dynamic/tools/raj-yoga/hero-wide.webp',
  'yoga-calculator': '/images/dynamic/tools/yoga-calculator/hero-wide.webp',
  'sade-sati': '/images/dynamic/tools/sade-sati/hero.webp',
  'manglik': '/images/dynamic/tools/manglik-dosha/hero.webp',
  'kalsarp-dosha': '/images/dynamic/tools/kaal-sarp-dosha/hero.webp',
  'pitra-dosha': '/images/dynamic/tools/pitra-dosha/hero-wide.webp',
  'marriage-matching': '/images/dynamic/tools/marriage-matching/hero-wide.webp',
  'marriage-timing-predictor': '/images/dynamic/tools/marriage-timing-predictor/hero-wide.webp',
  'gemstone-recommender': '/images/dynamic/tools/gemstone-recommender/hero-wide.webp',
  'career-predictor': '/images/dynamic/tools/career-predictor/hero-wide.webp',
  // Vastu & Muhurat
  'room-advisor': '/images/dynamic/tools/room-advisor/hero-wide.webp',
  'house-number': '/images/dynamic/tools/house-number/hero-wide.webp',
  'muhurat-finder': '/images/dynamic/tools/muhurat-finder/hero-wide.webp',
};

export function getToolArt(slug: string): string {
  return TOOL_CARD_ART[slug] ?? `/images/dynamic/tools/${slug}/hero-wide.webp`;
}

export const CATEGORY_HERO_ART: Record<string, string> = {
  numerology: '/images/dynamic/tools/lo-shu-grid/hero-wide.webp',
  astrology: '/images/dynamic/tools/gochar-transits/hero-wide.webp',
  vastu: '/images/dynamic/tools/home-vastu-score/hero-wide.webp',
  muhurat: '/images/dynamic/tools/muhurat-finder/hero-wide.webp',
};

/** Articles that share a tool still get a picture of their own. Keyed by the article's picture name. */
const ARTICLE_ART: Record<string, string> = {
  'guru-chandal': '/images/dynamic/tools/gochar-transits/hero-wide.webp',
  'neecha-bhanga': '/images/dynamic/tools/shadbala/hero-wide.webp',
  'angarak-yoga': '/images/dynamic/tools/all-dosha-check/hero-wide.webp',
  'parivartan-yoga': '/images/dynamic/tools/yoga-calculator/hero-wide.webp',
  'ashlesha-nakshatra': '/images/dynamic/tools/naam-rashi/hero-wide.webp',
};
/** `share` is the article's share picture, such as /images/share/guru-chandal.jpg. */
export function getArticleArt(share: string): string {
  const name = share.replace(/^.*\/|\.jpg$/g, '');
  return ARTICLE_ART[name] ?? getToolArt(name);
}
