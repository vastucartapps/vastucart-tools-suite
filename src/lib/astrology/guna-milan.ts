/**
 * Ashtakoot Guna Milan: eight comparisons of two Moon positions, 36 points in all.
 *
 * Yoni, Vashya and Gana points are the published tables of the Saravali documentation
 * (saravali.github.io/astrology), checked against a second Yoni table. Varna follows Parashara: water Brahmin,
 * fire Kshatriya, earth Vaishya, air Shudra. Friendship between the Moon-sign lords comes from the one table
 * the whole site shares.
 */

import { ordinalHi } from '@/lib/astrology/wording';
import { feels } from '../planet-friendship';
import { GRAHA_NAMES, SIGN_LORDS } from './engine/rules';
import { moonPlace, STARS, type Gana, type MoonPlace, type Nadi } from './engine/stars';

interface Text { en: string; hi: string }

export interface Koota {
  id: 'varna' | 'vashya' | 'tara' | 'yoni' | 'maitri' | 'gana' | 'bhakoot' | 'nadi';
  name: Text;
  about: Text;
  points: number;
  maxPoints: number;
  groom: Text;
  bride: Text;
}

export interface MatchDosha {
  id: 'nadi' | 'bhakoot';
  /** The classical exceptions that apply. When there is one, the dosha is taken as cancelled. */
  exceptions: Text[];
}

export type MatchLevel = 'low' | 'acceptable' | 'good' | 'excellent';

export interface MatchResult {
  groom: MoonPlace;
  bride: MoonPlace;
  kootas: Koota[];
  total: number;
  level: MatchLevel;
  doshas: MatchDosha[];
  verdict: Text;
}

// ---- Varna: by element of the sign, fire, earth, air, water in turn
const VARNA = [
  { rank: 3, en: 'Kshatriya', hi: 'क्षत्रिय' },
  { rank: 2, en: 'Vaishya', hi: 'वैश्य' },
  { rank: 1, en: 'Shudra', hi: 'शूद्र' },
  { rank: 4, en: 'Brahmin', hi: 'ब्राह्मण' },
];

// ---- Vashya. Rows: bride, columns: groom
const VASHYA: Text[] = [
  { en: 'Four-footed', hi: 'चतुष्पद' }, { en: 'Human', hi: 'मानव' }, { en: 'Water', hi: 'जलचर' }, { en: 'Lion', hi: 'वनचर' }, { en: 'Scorpion', hi: 'कीट' },
];
const VASHYA_POINTS = [
  [2, 0, 0, 0.5, 0],
  [1, 2, 1, 0.5, 1],
  [0.5, 1, 2, 1, 1],
  [0, 0, 0, 2, 0],
  [1, 1, 1, 0, 2],
];
function vashyaOf({ sign, degreeInSign }: MoonPlace): number {
  if (sign === 8) return degreeInSign < 15 ? 1 : 0;
  if (sign === 9) return degreeInSign < 15 ? 0 : 2;
  return [0, 0, 1, 2, 3, 1, 1, 4, 0, 0, 1, 2][sign];
}

// ---- Yoni
const YONI: Record<string, Text> = {
  horse: { en: 'Horse', hi: 'अश्व' }, elephant: { en: 'Elephant', hi: 'गज' }, sheep: { en: 'Sheep', hi: 'मेष' },
  serpent: { en: 'Serpent', hi: 'सर्प' }, dog: { en: 'Dog', hi: 'श्वान' }, cat: { en: 'Cat', hi: 'मार्जार' },
  rat: { en: 'Rat', hi: 'मूषक' }, cow: { en: 'Cow', hi: 'गौ' }, buffalo: { en: 'Buffalo', hi: 'महिष' },
  tiger: { en: 'Tiger', hi: 'व्याघ्र' }, deer: { en: 'Deer', hi: 'मृग' }, monkey: { en: 'Monkey', hi: 'वानर' },
  mongoose: { en: 'Mongoose', hi: 'नकुल' }, lion: { en: 'Lion', hi: 'सिंह' },
};
/** In the order above, the same both ways. */
const YONI_POINTS = [
  '42232221011321', '24332222312320', '23421213312031', '33242111122202', '22124212210211', '22212402213321', '22111042222212',
  '12312224303221', '03312223412221', '11121120141121', '12220323214221', '33022322212432', '22301212222342', '10121121111224',
].map((row) => [...row].map(Number));

// ---- Gana. Rows: bride, columns: groom
const GANA: Record<Gana, Text> = {
  deva: { en: 'Deva', hi: 'देव' }, manushya: { en: 'Manushya', hi: 'मनुष्य' }, rakshasa: { en: 'Rakshasa', hi: 'राक्षस' },
};
const GANA_POINTS: Record<Gana, Record<Gana, number>> = {
  deva: { deva: 6, manushya: 6, rakshasa: 0 },
  manushya: { deva: 5, manushya: 6, rakshasa: 0 },
  rakshasa: { deva: 1, manushya: 0, rakshasa: 6 },
};

const NADI: Record<Nadi, Text> = {
  adi: { en: 'Adi', hi: 'आदि' }, madhya: { en: 'Madhya', hi: 'मध्य' }, antya: { en: 'Antya', hi: 'अंत्य' },
};

const TARA: Text[] = [
  { en: 'Janma', hi: 'जन्म' }, { en: 'Sampat', hi: 'संपत' }, { en: 'Vipat', hi: 'विपत' }, { en: 'Kshema', hi: 'क्षेम' }, { en: 'Pratyari', hi: 'प्रत्यरि' },
  { en: 'Sadhaka', hi: 'साधक' }, { en: 'Vadha', hi: 'वध' }, { en: 'Mitra', hi: 'मित्र' }, { en: 'Ati Mitra', hi: 'अति मित्र' },
];
/** Counted from one star to the other, both included, in groups of nine. The 3rd, 5th and 7th are unfavourable. */
const taraFrom = (from: number, to: number) => (to - from + 27) % 9;
const taraPoints = (tara: number) => ([2, 4, 6].includes(tara) ? 0 : 1.5);

const FRIENDSHIP_POINTS: Record<string, number> = {
  'friend friend': 5, 'friend neutral': 4, 'neutral neutral': 3, 'enemy friend': 1, 'enemy neutral': 0.5, 'enemy enemy': 0,
};
const friendshipPoints = (a: string, b: string) => FRIENDSHIP_POINTS[[feels(a, b), feels(b, a)].sort().join(' ')];

const LEVEL_TEXT: Record<MatchLevel, Text> = {
  low: {
    en: 'This is below 18, the number tradition asks for. Look at the full charts of both before deciding. The points alone do not settle a marriage.',
    hi: 'यह 18 से कम है, जितने अंक परंपरा माँगती है। निर्णय से पहले दोनों की पूरी कुंडली देखें। केवल अंकों से विवाह तय नहीं होता।',
  },
  acceptable: { en: 'Tradition accepts 18 and above.', hi: 'परंपरा 18 और उससे अधिक अंक स्वीकार करती है।' },
  good: { en: 'This is a good match by points.', hi: 'अंकों के अनुसार यह अच्छा मिलान है।' },
  excellent: { en: 'Few couples score this high.', hi: 'बहुत कम जोड़ों को इतने अंक मिलते हैं।' },
};

const levelOfTotal = (total: number): MatchLevel => (total >= 33 ? 'excellent' : total >= 25 ? 'good' : total >= 18 ? 'acceptable' : 'low');

/** Both arguments are the Moon's sidereal longitude in degrees. */
export function matchMoons(groomMoon: number, brideMoon: number): MatchResult {
  const groom = moonPlace(groomMoon);
  const bride = moonPlace(brideMoon);
  const [groomStar, brideStar] = [STARS[groom.star], STARS[bride.star]];
  const [groomLord, brideLord] = [SIGN_LORDS[groom.sign], SIGN_LORDS[bride.sign]];
  const [groomVarna, brideVarna] = [VARNA[groom.sign % 4], VARNA[bride.sign % 4]];
  const [groomVashya, brideVashya] = [vashyaOf(groom), vashyaOf(bride)];
  const toGroom = taraFrom(bride.star, groom.star);
  const toBride = taraFrom(groom.star, bride.star);
  const animals = Object.keys(YONI);
  const apart = ((bride.sign - groom.sign + 12) % 12) + 1;
  const bhakootClear = [1, 3, 4, 7, 10, 11].includes(apart);
  const nadiClear = groomStar.nadi !== brideStar.nadi;
  const nth = (n: number): Text => ({
    en: `${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'} from the other`, hi: `दूसरे से ${ordinalHi(n, 'feminine')} राशि`,
  });

  const kootas: Koota[] = [
    {
      id: 'varna', name: { en: 'Varna', hi: 'वर्ण' }, about: { en: 'Outlook', hi: 'दृष्टिकोण' },
      points: groomVarna.rank >= brideVarna.rank ? 1 : 0, maxPoints: 1, groom: groomVarna, bride: brideVarna,
    },
    {
      id: 'vashya', name: { en: 'Vashya', hi: 'वश्य' }, about: { en: 'Mutual pull', hi: 'आपसी आकर्षण' },
      points: VASHYA_POINTS[brideVashya][groomVashya], maxPoints: 2, groom: VASHYA[groomVashya], bride: VASHYA[brideVashya],
    },
    {
      id: 'tara', name: { en: 'Tara', hi: 'तारा' }, about: { en: 'Birth stars, counted both ways', hi: 'जन्म नक्षत्र, दोनों ओर से' },
      points: taraPoints(toGroom) + taraPoints(toBride), maxPoints: 3, groom: TARA[toGroom], bride: TARA[toBride],
    },
    {
      id: 'yoni', name: { en: 'Yoni', hi: 'योनि' }, about: { en: 'Physical nature', hi: 'शारीरिक स्वभाव' },
      points: YONI_POINTS[animals.indexOf(groomStar.yoni)][animals.indexOf(brideStar.yoni)], maxPoints: 4, groom: YONI[groomStar.yoni], bride: YONI[brideStar.yoni],
    },
    {
      id: 'maitri', name: { en: 'Graha Maitri', hi: 'ग्रह मैत्री' }, about: { en: 'Friendship of the Moon-sign lords', hi: 'राशि स्वामियों की मित्रता' },
      points: friendshipPoints(groomLord, brideLord), maxPoints: 5, groom: GRAHA_NAMES[groomLord], bride: GRAHA_NAMES[brideLord],
    },
    {
      id: 'gana', name: { en: 'Gana', hi: 'गण' }, about: { en: 'Temperament', hi: 'स्वभाव' },
      points: GANA_POINTS[brideStar.gana][groomStar.gana], maxPoints: 6, groom: GANA[groomStar.gana], bride: GANA[brideStar.gana],
    },
    {
      id: 'bhakoot', name: { en: 'Bhakoot', hi: 'भकूट' }, about: { en: 'Distance between the Moon signs', hi: 'चंद्र राशियों की दूरी' },
      points: bhakootClear ? 7 : 0, maxPoints: 7, groom: nth(((groom.sign - bride.sign + 12) % 12) + 1), bride: nth(apart),
    },
    {
      id: 'nadi', name: { en: 'Nadi', hi: 'नाड़ी' }, about: { en: 'Constitution', hi: 'प्रकृति' },
      points: nadiClear ? 8 : 0, maxPoints: 8, groom: NADI[groomStar.nadi], bride: NADI[brideStar.nadi],
    },
  ];

  const doshas: MatchDosha[] = [];
  if (!nadiClear) {
    const exceptions: Text[] = [];
    if (groom.star === bride.star && groom.sign !== bride.sign) {
      exceptions.push({ en: 'The birth star is the same but the Moon signs differ', hi: 'जन्म नक्षत्र एक है पर चंद्र राशियाँ अलग हैं' });
    } else if (groom.star === bride.star && groom.quarter !== bride.quarter) {
      exceptions.push({ en: 'The birth star is the same but the quarters (pada) differ', hi: 'जन्म नक्षत्र एक है पर चरण अलग हैं' });
    } else if (groom.sign === bride.sign && groom.star !== bride.star) {
      exceptions.push({ en: 'The Moon sign is the same but the birth stars differ', hi: 'चंद्र राशि एक है पर जन्म नक्षत्र अलग हैं' });
    }
    doshas.push({ id: 'nadi', exceptions });
  }
  if (!bhakootClear) {
    const exceptions: Text[] = [];
    if (groomLord === brideLord) {
      exceptions.push({ en: `Both Moon signs have the same lord, ${GRAHA_NAMES[groomLord].en}`, hi: `दोनों राशियों के स्वामी एक ही हैं, ${GRAHA_NAMES[groomLord].hi}` });
    } else if (feels(groomLord, brideLord) === 'friend' && feels(brideLord, groomLord) === 'friend') {
      exceptions.push({ en: 'The lords of the two Moon signs are friends of each other', hi: 'दोनों राशियों के स्वामी आपस में मित्र हैं' });
    }
    doshas.push({ id: 'bhakoot', exceptions });
  }

  const total = kootas.reduce((sum, koota) => sum + koota.points, 0);
  const openNadi = doshas.some((dosha) => dosha.id === 'nadi' && dosha.exceptions.length === 0);
  // An uncancelled Nadi dosha is never called a good match, whatever the total.
  const level = openNadi && total >= 25 ? 'acceptable' : levelOfTotal(total);
  const nadiNote = openNadi
    ? { en: ' Both have the same Nadi and no exception applies, which tradition treats as serious. Ask an astrologer before deciding.', hi: ' दोनों की नाड़ी एक है और कोई अपवाद लागू नहीं होता, जिसे परंपरा गंभीर मानती है। निर्णय से पहले ज्योतिषी से पूछें।' }
    : { en: '', hi: '' };

  return {
    groom, bride, kootas, total, level, doshas,
    verdict: {
      en: `${total} out of 36. ${LEVEL_TEXT[level].en}${nadiNote.en}`,
      hi: `36 में से ${total} अंक। ${LEVEL_TEXT[level].hi}${nadiNote.hi}`,
    },
  };
}
