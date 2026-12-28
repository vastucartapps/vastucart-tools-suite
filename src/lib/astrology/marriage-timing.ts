/**
 * Marriage timing.
 *
 * The answer is a list of dated sub-periods, each with the reason it was chosen, and every age shown is the
 * person's age inside one of them. Before 2026-12-28 the age was guessed from house positions, separately from
 * the periods, and the two disagreed for half of all charts.
 */

import { calculateFullChart, type BirthDetails, type FullChartData } from './index';
import { ZODIAC_SIGNS } from './constants';
import { birthInstant, findActivePeriods, strongest, YEAR_MS, type ActivePeriod } from './engine/periods';
import {
  aspectsSign, dignityOf, GRAHA_NAMES, isCombust, lordOfHouse, planetsInHouse, SIGN_LORDS, signOf, signOfHouse, strengthOf, together,
  type Graha, type Strength,
} from './engine/rules';

export interface BilingualText {
  en: string;
  hi: string;
}

export interface MarriagePeriod extends ActivePeriod {
  reason: BilingualText;
}

export interface MarriageTimingResult {
  seventhHouse: {
    sign: typeof ZODIAC_SIGNS[number];
    lord: Graha;
    lordPosition: { sign: typeof ZODIAC_SIGNS[number]; house: number };
    planetsIn7th: Graha[];
  };
  venusAnalysis: {
    sign: typeof ZODIAC_SIGNS[number];
    house: number;
    strength: Strength;
    condition: BilingualText;
  };
  /** Ahead of today, in order of date. Never empty. */
  marriageWindows: MarriagePeriod[];
  /** The strongest of them. */
  best: MarriagePeriod;
  /** Already over, so a reader can compare them with what happened. */
  pastWindows: MarriagePeriod[];
  delayFactors: { factor: BilingualText; severity: 'mild' | 'moderate' | 'severe'; remedy: BilingualText }[];
  marriageType: {
    type: 'love' | 'arranged' | 'mixed' | 'unclear';
    love: BilingualText[];
    arranged: BilingualText[];
  };
  partnerIndications: BilingualText[];
  summary: BilingualText;
  /** The rising sign changes within ten minutes either side of the given time, and the marriage house with it. */
  birthTimeSensitive: boolean;
  chartData: FullChartData;
}

/** Nothing is suggested before this age. It is the higher of India's two legal ages for marriage. */
const EARLIEST_AGE = 21;
/** How far ahead the reading looks. */
const YEARS_AHEAD = 10;

const name = (planet: string) => GRAHA_NAMES[planet];

interface Tie { points: number; why: BilingualText }

/** What each planet has to do with marriage in this chart, strongest tie first. */
export function getMarriageTies(chart: FullChartData): Record<string, Tie[]> {
  const seventh = signOfHouse(chart, 7);
  const lord = lordOfHouse(chart, 7);
  const ties: Record<string, Tie[]> = {};
  const tie = (planet: string, points: number, en: string, hi: string) => (ties[planet] ??= []).push({ points, why: { en, hi } });

  tie(lord, 3, 'rules your 7th house of marriage', 'आपके विवाह के 7वें भाव का स्वामी है');
  for (const p of planetsInHouse(chart, 7)) tie(p, 3, 'stands in your 7th house', 'आपके 7वें भाव में स्थित है');
  tie('venus', 3, 'is the natural planet of marriage', 'विवाह का स्वाभाविक कारक है');
  for (const p of Object.keys(chart.planets)) {
    if (together(chart, p, lord)) tie(p, 2, `stands with your 7th lord ${name(lord).en}`, `आपके 7वें भाव के स्वामी ${name(lord).hi} के साथ है`);
    if (aspectsSign(p, signOf(chart, p), seventh)) tie(p, 2, 'looks at your 7th house', 'आपके 7वें भाव पर दृष्टि डालता है');
  }
  for (const node of ['rahu', 'ketu']) {
    if (SIGN_LORDS[signOf(chart, node)] === lord) tie(node, 1, `acts for your 7th lord ${name(lord).en}`, `आपके 7वें भाव के स्वामी ${name(lord).hi} का फल देता है`);
  }
  const fromMoon = SIGN_LORDS[(signOf(chart, 'moon') + 6) % 12];
  tie(fromMoon, 1, 'rules the 7th sign from your Moon', 'चंद्र से 7वीं राशि का स्वामी है');
  tie(lordOfHouse(chart, 2), 1, 'rules your 2nd house of family', 'आपके परिवार के 2रे भाव का स्वामी है');
  tie(lordOfHouse(chart, 11), 1, 'rules your 11th house of wishes fulfilled', 'आपके इच्छापूर्ति के 11वें भाव का स्वामी है');
  for (const list of Object.values(ties)) list.sort((a, b) => b.points - a.points);
  return ties;
}

function explain(period: ActivePeriod, ties: Record<string, Tie[]>): BilingualText {
  const say = (planet: string, lang: 'en' | 'hi') => {
    const list = (ties[planet] ?? []).slice(0, 2).map((t) => t.why[lang]);
    if (!list.length) return lang === 'en' ? `${name(planet).en} has no direct tie to marriage in your chart` : `${name(planet).hi} का आपकी कुंडली में विवाह से सीधा संबंध नहीं है`;
    return `${name(planet)[lang]} ${list.join(lang === 'en' ? ' and ' : ' और ')}`;
  };
  const planets = period.mahadasha === period.antardasha ? [period.antardasha] : [period.antardasha, period.mahadasha];
  const en = planets.map((p) => say(p, 'en')).join('. ');
  const hi = planets.map((p) => say(p, 'hi')).join('। ');
  return period.peak
    ? { en: `${en}. Jupiter and Saturn both support your marriage house in these months.`, hi: `${hi}। इन महीनों में गुरु और शनि दोनों आपके विवाह भाव का साथ देते हैं।` }
    : { en: `${en}. Jupiter and Saturn do not both support your marriage house here, so this period is weaker.`, hi: `${hi}। यहाँ गुरु और शनि दोनों एक साथ आपके विवाह भाव का साथ नहीं देते, इसलिए यह अवधि कमज़ोर है।` };
}

export function calculateMarriageTiming(birth: BirthDetails, now: Date = new Date()): MarriageTimingResult {
  const chart = calculateFullChart(birth);
  const seventh = signOfHouse(chart, 7);
  const lord = lordOfHouse(chart, 7);
  const ties = getMarriageTies(chart);
  const points = Object.fromEntries(Object.entries(ties).map(([p, list]) => [p, list.reduce((sum, t) => sum + t.points, 0)]));

  const adult = new Date(birthInstant(birth).getTime() + EARLIEST_AGE * YEAR_MS);
  const from = adult > now ? adult : now;
  const search = { chart, birth, ties: points, signs: [seventh, signOf(chart, lord)] };
  const withReason = (p: ActivePeriod): MarriagePeriod => ({ ...p, reason: explain(p, ties) });
  const marriageWindows = findActivePeriods({ ...search, from, to: new Date(from.getTime() + YEARS_AHEAD * YEAR_MS), limit: 4 }).map(withReason);
  const pastWindows = findActivePeriods({ ...search, from: adult, to: now, limit: 3 }).filter((p) => p.level !== 'low').map(withReason);
  const best = strongest(marriageWindows) as MarriagePeriod;
  const lordAt = chart.planets[lord];

  return {
    seventhHouse: {
      sign: ZODIAC_SIGNS[seventh],
      lord,
      lordPosition: { sign: lordAt.sign, house: lordAt.house },
      planetsIn7th: planetsInHouse(chart, 7),
    },
    venusAnalysis: {
      sign: chart.planets.venus.sign,
      house: chart.planets.venus.house,
      strength: strengthOf(chart, 'venus'),
      condition: describeVenus(chart),
    },
    marriageWindows,
    best,
    pastWindows,
    delayFactors: findDelays(chart),
    marriageType: readMarriageType(chart),
    partnerIndications: describePartner(chart),
    summary: summarise(best, marriageWindows),
    birthTimeSensitive: [-10, 10].some((shift) => calculateFullChart(shiftMinutes(birth, shift)).lagna.sign.index !== chart.lagna.sign.index),
    chartData: chart,
  };
}

function shiftMinutes(birth: BirthDetails, minutes: number): BirthDetails {
  const d = new Date(Date.UTC(birth.year, birth.month - 1, birth.day, birth.hour, birth.minute + minutes));
  return { ...birth, year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: d.getUTCHours(), minute: d.getUTCMinutes() };
}

function describeVenus(chart: FullChartData): BilingualText {
  const dignity = dignityOf(chart, 'venus');
  if (dignity === 'debilitated') return { en: 'Venus is in Virgo, its weakest sign. Tradition asks for patience and clear talk in relationships.', hi: 'शुक्र अपनी नीच राशि कन्या में है। परंपरा रिश्तों में धैर्य और स्पष्ट बातचीत की सलाह देती है।' };
  if (isCombust(chart, 'venus')) return { en: 'Venus is very close to the Sun (combust), which weakens it. Tradition links this with delay, not denial.', hi: 'शुक्र सूर्य के बहुत निकट (अस्त) है, जिससे वह कमज़ोर होता है। परंपरा इसे देरी से जोड़ती है, इनकार से नहीं।' };
  if (dignity === 'exalted') return { en: 'Venus is exalted in Pisces, its strongest sign, which supports marriage.', hi: 'शुक्र अपनी उच्च राशि मीन में है, जो विवाह का साथ देता है।' };
  if (dignity === 'own') return { en: 'Venus is in its own sign, which supports marriage.', hi: 'शुक्र अपनी ही राशि में है, जो विवाह का साथ देता है।' };
  const { house } = chart.planets.venus;
  const strength = strengthOf(chart, 'venus');
  if (strength === 'weak') return { en: `Venus is in the ${ordinal(house)} house, a harder place for it.`, hi: `शुक्र ${house}वें भाव में है, जो इसके लिए कठिन स्थान है।` };
  if (strength === 'strong') return { en: `Venus is well placed in the ${ordinal(house)} house.`, hi: `शुक्र ${house}वें भाव में अच्छी स्थिति में है।` };
  return { en: `Venus is in the ${ordinal(house)} house, neither helped nor harmed by its place.`, hi: `शुक्र ${house}वें भाव में है, जहाँ उसे न विशेष बल मिलता है न हानि।` };
}

export const ordinal = (n: number) => `${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}`;

function findDelays(chart: FullChartData): MarriageTimingResult['delayFactors'] {
  const found: MarriageTimingResult['delayFactors'] = [];
  const seventh = signOfHouse(chart, 7);
  const lord = lordOfHouse(chart, 7);
  const inSeventh = planetsInHouse(chart, 7);
  const add = (severity: 'mild' | 'moderate' | 'severe', en: string, hi: string, rEn: string, rHi: string) =>
    found.push({ severity, factor: { en, hi }, remedy: { en: rEn, hi: rHi } });

  if (inSeventh.includes('saturn')) {
    add('severe', 'Saturn is in your 7th house. Tradition reads this as a later marriage that lasts.', 'शनि आपके 7वें भाव में है। परंपरा इसे देर से होने वाले, पर टिकाऊ विवाह का संकेत मानती है।',
      'Shani worship and giving to those in need on Saturdays', 'शनिवार को शनि देव की पूजा और ज़रूरतमंदों को दान');
  } else if (aspectsSign('saturn', signOf(chart, 'saturn'), seventh)) {
    add('moderate', 'Saturn looks at your 7th house, which tends to slow decisions about marriage.', 'शनि आपके 7वें भाव पर दृष्टि डालता है, जिससे विवाह के निर्णय धीमे हो सकते हैं।',
      'Shani worship on Saturdays', 'शनिवार को शनि देव की पूजा');
  }
  if (inSeventh.includes('mars')) {
    add('moderate', 'Mars is in your 7th house, one of the Manglik positions. Check the match with a Manglik reading before deciding.', 'मंगल आपके 7वें भाव में है, जो मांगलिक स्थितियों में से एक है। निर्णय से पहले मांगलिक मिलान देखें।',
      'Hanuman or Mangal worship on Tuesdays', 'मंगलवार को हनुमान जी या मंगल देव की पूजा');
  }
  for (const node of ['rahu', 'ketu'] as const) {
    if (!inSeventh.includes(node)) continue;
    add(node === 'rahu' ? 'moderate' : 'mild', `${name(node).en} is in your 7th house, linked with an unusual path to marriage.`, `${name(node).hi} आपके 7वें भाव में है, जो विवाह के असामान्य मार्ग से जुड़ा माना जाता है।`,
      node === 'rahu' ? 'Durga worship' : 'Ganesha worship', node === 'rahu' ? 'दुर्गा जी की पूजा' : 'गणेश जी की पूजा');
  }
  const { house } = chart.planets[lord];
  if ([6, 8, 12].includes(house)) {
    add('moderate', `Your 7th lord ${name(lord).en} is in the ${ordinal(house)} house, a place that brings obstacles before the matter settles.`, `आपके 7वें भाव का स्वामी ${name(lord).hi} ${house}वें भाव में है, जहाँ बात बनने से पहले बाधाएँ आती हैं।`,
      `Prayer to ${name(lord).en} on its own weekday`, `${name(lord).hi} के वार पर उसकी उपासना`);
  }
  if (lord !== 'venus' && isCombust(chart, lord)) {
    add('mild', `Your 7th lord ${name(lord).en} is combust, very close to the Sun.`, `आपके 7वें भाव का स्वामी ${name(lord).hi} अस्त है, यानी सूर्य के बहुत निकट।`,
      'Offering water to the Sun in the morning', 'प्रातः सूर्य को जल अर्पण');
  }
  if (strengthOf(chart, 'venus') === 'weak') {
    const venus = describeVenus(chart);
    add('mild', venus.en, venus.hi, 'Lakshmi worship on Fridays', 'शुक्रवार को लक्ष्मी जी की पूजा');
  }
  return found;
}

/** Signs for each side, listed. No percentage: the texts give indications, not odds. */
function readMarriageType(chart: FullChartData): MarriageTimingResult['marriageType'] {
  const fifth = lordOfHouse(chart, 5);
  const seventh = lordOfHouse(chart, 7);
  const ninth = lordOfHouse(chart, 9);
  const love: BilingualText[] = [];
  const arranged: BilingualText[] = [];

  if (fifth === seventh || together(chart, fifth, seventh)) love.push({ en: 'The lords of romance (5th) and marriage (7th) are together', hi: 'प्रेम (5वें) और विवाह (7वें) भाव के स्वामी साथ हैं' });
  if (chart.planets[fifth].house === 7) love.push({ en: 'The lord of romance is in the house of marriage', hi: 'प्रेम भाव का स्वामी विवाह भाव में है' });
  if (chart.planets[seventh].house === 5) love.push({ en: 'The lord of marriage is in the house of romance', hi: 'विवाह भाव का स्वामी प्रेम भाव में है' });
  if (chart.planets.venus.house === 5) love.push({ en: 'Venus is in the house of romance', hi: 'शुक्र प्रेम भाव में है' });
  if (chart.planets.rahu.house === 7 || together(chart, 'rahu', 'venus')) love.push({ en: 'Rahu touches Venus or the 7th house, a sign of choosing outside custom', hi: 'राहु शुक्र या 7वें भाव से जुड़ा है, जो परंपरा से हटकर चुनाव का संकेत है' });
  if (together(chart, 'venus', 'mars')) love.push({ en: 'Venus and Mars are together', hi: 'शुक्र और मंगल साथ हैं' });

  if (ninth === seventh || together(chart, ninth, seventh)) arranged.push({ en: 'The lords of family tradition (9th) and marriage (7th) are together', hi: 'कुल परंपरा (9वें) और विवाह (7वें) भाव के स्वामी साथ हैं' });
  if (chart.planets[seventh].house === 9 || chart.planets[ninth].house === 7) arranged.push({ en: 'The 7th and 9th houses are joined, so elders have a part in the match', hi: '7वाँ और 9वाँ भाव जुड़े हैं, इसलिए रिश्ते में बड़ों की भूमिका रहती है' });
  if (chart.planets[seventh].house === 2 || chart.planets[lordOfHouse(chart, 2)].house === 7) arranged.push({ en: 'The family house (2nd) is joined to the 7th', hi: 'परिवार का 2रा भाव 7वें भाव से जुड़ा है' });
  if (chart.planets.jupiter.house === 7 || aspectsSign('jupiter', signOf(chart, 'jupiter'), signOfHouse(chart, 7))) arranged.push({ en: 'Jupiter blesses the 7th house, a sign of a match with family approval', hi: 'गुरु की कृपा 7वें भाव पर है, जो परिवार की सहमति वाले रिश्ते का संकेत है' });
  if (chart.planets.saturn.house === 7) arranged.push({ en: 'Saturn in the 7th house favours custom and duty', hi: '7वें भाव में शनि परंपरा और कर्तव्य का पक्षधर है' });

  const type = !love.length && !arranged.length ? 'unclear' : love.length > arranged.length ? 'love' : arranged.length > love.length ? 'arranged' : 'mixed';
  return { type, love, arranged };
}

function describePartner(chart: FullChartData): BilingualText[] {
  const seventh = signOfHouse(chart, 7);
  const sign = ZODIAC_SIGNS[seventh];
  const NATURE: Record<string, BilingualText> = {
    fire: { en: 'energetic, direct and ambitious', hi: 'ऊर्जावान, स्पष्टवादी और महत्वाकांक्षी' },
    earth: { en: 'practical, steady and careful with money', hi: 'व्यावहारिक, स्थिर और धन के प्रति सजग' },
    air: { en: 'talkative, curious and sociable', hi: 'बातचीत पसंद, जिज्ञासु और मिलनसार' },
    water: { en: 'caring, sensitive and close to family', hi: 'स्नेही, संवेदनशील और परिवार के निकट' },
  };
  // Movable, fixed and dual signs repeat in that order from Aries.
  const DISTANCE: BilingualText[] = [
    { en: 'from a distant place', hi: 'दूर के स्थान से' },
    { en: 'from your own area', hi: 'आपके अपने क्षेत्र से' },
    { en: 'from a place neither near nor very far', hi: 'न बहुत पास, न बहुत दूर के स्थान से' },
  ];
  const list: BilingualText[] = [
    { en: `${sign.name.en} on the 7th house points to a partner who is ${NATURE[sign.element].en}.`, hi: `7वें भाव में ${sign.name.hi} राशि ऐसे जीवनसाथी का संकेत देती है जो ${NATURE[sign.element].hi} हो।` },
    { en: `By the nature of that sign, the match may come ${DISTANCE[seventh % 3].en}.`, hi: `उस राशि के स्वभाव से रिश्ता ${DISTANCE[seventh % 3].hi} आ सकता है।` },
  ];
  const TRAITS: Partial<Record<Graha, BilingualText>> = {
    sun: { en: 'proud and used to leading', hi: 'स्वाभिमानी और नेतृत्व का अभ्यस्त' },
    moon: { en: 'gentle and changeable in mood', hi: 'कोमल और बदलते मन वाला' },
    mars: { en: 'bold and quick to act', hi: 'साहसी और तुरंत कदम उठाने वाला' },
    mercury: { en: 'young at heart and good with words', hi: 'मन से युवा और बातों में कुशल' },
    jupiter: { en: 'learned and guided by values', hi: 'ज्ञानी और मूल्यों पर चलने वाला' },
    venus: { en: 'charming and fond of beauty', hi: 'आकर्षक और सौंदर्य प्रेमी' },
    saturn: { en: 'serious, hard working and perhaps older', hi: 'गंभीर, मेहनती और शायद आयु में बड़ा' },
    rahu: { en: 'from a different background', hi: 'भिन्न पृष्ठभूमि का' },
    ketu: { en: 'private and spiritual', hi: 'एकांतप्रिय और आध्यात्मिक' },
  };
  for (const p of planetsInHouse(chart, 7)) list.push({ en: `${name(p).en} in the 7th house adds someone ${TRAITS[p]!.en}.`, hi: `7वें भाव में ${name(p).hi} ऐसा व्यक्ति दर्शाता है जो ${TRAITS[p]!.hi} हो।` });
  return list;
}

const monthYear = (d: Date, lang: 'en' | 'hi') =>
  d.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });

/** The dates a period is shown by: the months when everything agrees, or the whole sub-period. */
export const shownSpan = (p: ActivePeriod) => p.peak ?? { start: p.start, end: p.end };

export function formatSpan(p: ActivePeriod, lang: 'en' | 'hi'): string {
  const { start, end } = shownSpan(p);
  const [a, b] = [monthYear(start, lang), monthYear(end, lang)];
  return a === b ? a : lang === 'hi' ? `${a} से ${b}` : `${a} to ${b}`;
}

export const formatAge = (p: ActivePeriod, lang: 'en' | 'hi') =>
  p.ageFrom === p.ageTo ? `${p.ageFrom}` : lang === 'hi' ? `${p.ageFrom} से ${p.ageTo}` : `${p.ageFrom} to ${p.ageTo}`;

function summarise(best: MarriagePeriod, all: MarriagePeriod[]): BilingualText {
  const first = all[0];
  const strength = {
    high: { en: 'Both the planetary period and the movement of Jupiter and Saturn support it.', hi: 'ग्रह दशा और गुरु व शनि का गोचर, दोनों इसका साथ देते हैं।' },
    medium: { en: 'One of the two classical tests supports it fully and the other in part.', hi: 'दो शास्त्रीय कसौटियों में से एक इसका पूरा और दूसरी आंशिक साथ देती है।' },
    low: { en: 'The signs in the next ten years are mild, so treat it as a possibility only.', hi: 'अगले दस वर्षों में संकेत हल्के हैं, इसलिए इसे केवल संभावना मानें।' },
  }[best.level];
  const en = `Your strongest period for marriage is ${formatSpan(best, 'en')}, at age ${formatAge(best, 'en')}. ${strength.en}`;
  const hi = `विवाह के लिए आपकी सबसे प्रबल अवधि ${formatSpan(best, 'hi')} है, जब आयु ${formatAge(best, 'hi')} वर्ष होगी। ${strength.hi}`;
  return first === best
    ? { en, hi }
    : { en: `${en} An earlier chance comes in ${formatSpan(first, 'en')}.`, hi: `${hi} इससे पहले एक अवसर ${formatSpan(first, 'hi')} में है।` };
}
