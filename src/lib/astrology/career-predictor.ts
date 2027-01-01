/**
 * Career reading: what kind of work, job or business, government service, and when.
 *
 * Until 2026-12-28 the scores were sums added to a starting 50 or 30, and Jupiter's "transit" was the person's
 * age rounded up to a multiple of twelve. Now each answer lists the signs it rests on, and every date comes from
 * the Vimshottari sub-periods and the real movement of Jupiter and Saturn.
 */

import { joinReasons, ordinalHi } from '@/lib/astrology/wording';
import { calculateFullChart, type BirthDetails, type FullChartData } from './index';
import { ZODIAC_SIGNS } from './constants';
import { navamshaSign } from './divisional';
import { birthInstant, findActivePeriods, strongest, YEAR_MS, type ActivePeriod } from './engine/periods';
import {
  aspectsSign, dignityOf, GRAHA_NAMES, isCombust, lordOfHouse, ordinal, planetsInHouse, SIGN_LORDS, signOf, signOfHouse, strengthOf, together,
  type Graha, type Strength,
} from './engine/rules';
import { FIELDS, PLANET_WORK } from './data/career-texts';
import { formatAge, formatSpan } from './marriage-timing';
import { linkBetween, whenActive, yogasOf, type Yoga, type YogaTime } from './yogas';

export interface BilingualText { en: string; hi: string }

export interface CareerPeriod extends ActivePeriod { reason: BilingualText }

export type CareerMatter = 'job' | 'government' | 'change';

export interface CareerTiming {
  /** The coming years, in order of date. */
  periods: CareerPeriod[];
  best: CareerPeriod | null;
}

export interface FieldGroup {
  planet: Graha;
  fields: BilingualText[];
  reason: BilingualText;
}

export interface CareerResult {
  tenthHouse: {
    sign: typeof ZODIAC_SIGNS[number];
    lord: Graha;
    lordPosition: { sign: typeof ZODIAC_SIGNS[number]; house: number };
    lordStrength: Strength;
    planetsIn10th: Graha[];
  };
  careerType: { type: 'job' | 'business' | 'both' | 'unclear'; job: BilingualText[]; business: BilingualText[] };
  government: { level: 'strong' | 'fair' | 'mild'; signs: BilingualText[] };
  /** The planets that speak for the profession, the strongest first. */
  fields: FieldGroup[];
  timing: Record<CareerMatter, CareerTiming>;
  yogas: { yoga: Yoga; when: YogaTime | null }[];
  strengths: BilingualText[];
  challenges: BilingualText[];
  summary: BilingualText;
  birthTimeSensitive: boolean;
  chartData: FullChartData;
}

const EARLIEST_AGE = 18;
const LATEST_AGE = 70;
const YEARS_AHEAD = 10;

const name = (planet: string) => GRAHA_NAMES[planet];

interface Tie { points: number; why: BilingualText }
type Ties = Record<string, Tie[]>;

/** What each planet has to do with one matter of work in this chart, the closest tie first. */
export function getCareerTies(chart: FullChartData, matter: CareerMatter): Ties {
  const ties: Ties = {};
  const tie = (planet: string, points: number, en: string, hi: string) => (ties[planet] ??= []).push({ points, why: { en, hi } });
  const tenth = signOfHouse(chart, 10);
  const lord = lordOfHouse(chart, 10);
  const rules = (house: number, points: number, en: string, hi: string) => tie(lordOfHouse(chart, house), points, `rules your ${ordinal(house)} house of ${en}`, `आपके ${hi} के ${ordinalHi(house)} भाव का स्वामी है`);

  if (matter === 'change') {
    // The 9th is the 12th from the 10th: the present post is left behind.
    rules(9, 3, 'leaving one post for the next', 'एक पद छोड़कर आगे बढ़ने');
    rules(3, 2, 'moves and new efforts', 'स्थान परिवर्तन और नए प्रयास');
    rules(10, 2, 'career', 'करियर');
    rules(8, 1, 'sudden change', 'अचानक बदलाव');
    for (const p of planetsInHouse(chart, 9)) tie(p, 2, 'stands in your 9th house', 'आपके 9वें भाव में स्थित है');
    for (const p of planetsInHouse(chart, 3)) tie(p, 1, 'stands in your 3rd house', 'आपके तीसरे भाव में स्थित है');
    tie('rahu', 2, 'is the natural planet of change', 'बदलाव का स्वाभाविक कारक है');
  } else {
    rules(10, 3, 'career', 'करियर');
    for (const p of planetsInHouse(chart, 10)) tie(p, 3, 'stands in your 10th house', 'आपके 10वें भाव में स्थित है');
    rules(6, 2, 'service and employment', 'सेवा और नौकरी');
    if (matter === 'government') {
      tie('sun', 3, 'is the natural planet of government', 'सरकार का स्वाभाविक कारक है');
      for (const p of Object.keys(chart.planets)) if (together(chart, p, 'sun')) tie(p, 1, 'stands with your Sun', 'आपके सूर्य के साथ है');
    } else {
      rules(11, 1, 'income', 'आय');
      rules(2, 1, 'earnings', 'कमाई');
      tie('saturn', 1, 'is the natural planet of work', 'कर्म का स्वाभाविक कारक है');
    }
    for (const p of Object.keys(chart.planets)) if (aspectsSign(p, signOf(chart, p), tenth)) tie(p, 1, 'looks at your 10th house', 'आपके 10वें भाव पर दृष्टि डालता है');
  }
  for (const p of Object.keys(chart.planets)) if (together(chart, p, lord)) tie(p, 1, `stands with your 10th lord ${name(lord).en}`, `आपके 10वें भाव के स्वामी ${name(lord).hi} के साथ है`);
  for (const node of ['rahu', 'ketu']) if (SIGN_LORDS[signOf(chart, node)] === lord) tie(node, 1, `acts for your 10th lord ${name(lord).en}`, `आपके 10वें भाव के स्वामी ${name(lord).hi} का फल देता है`);
  for (const list of Object.values(ties)) list.sort((a, b) => b.points - a.points);
  return ties;
}

const HOUSE_NAME: Record<CareerMatter, BilingualText> = {
  job: { en: 'your career house', hi: 'आपके करियर भाव' },
  government: { en: 'your career house or your Sun', hi: 'आपके करियर भाव या सूर्य' },
  change: { en: 'your houses of career and change', hi: 'आपके करियर और बदलाव के भाव' },
};

function explain(period: ActivePeriod, ties: Ties, matter: CareerMatter): BilingualText {
  const say = (planet: string, lang: 'en' | 'hi') => {
    const list = (ties[planet] ?? []).slice(0, 2).map((t) => t.why[lang]);
    if (!list.length) return lang === 'en' ? `${name(planet).en} has no direct tie to this in your chart` : `${name(planet).hi} का आपकी कुंडली में इससे सीधा संबंध नहीं है`;
    return `${name(planet)[lang]} ${joinReasons(list, lang)}`;
  };
  const planets = [...new Set([period.antardasha, period.mahadasha])];
  const stripEnd = (s: string) => s.replace(/[.।]+$/, '').trim();
  const [en, hi] = [planets.map((p) => stripEnd(say(p, 'en'))).join('. '), planets.map((p) => stripEnd(say(p, 'hi'))).join('। ')];
  return period.peak
    ? { en: `${en}. Jupiter and Saturn both support ${HOUSE_NAME[matter].en} in these months.`, hi: `${hi}। इन महीनों में गुरु और शनि दोनों ${HOUSE_NAME[matter].hi} का साथ देते हैं।` }
    : { en: `${en}. Jupiter and Saturn do not both support ${HOUSE_NAME[matter].en} here, so this period is weaker.`, hi: `${hi}। यहाँ गुरु और शनि दोनों एक साथ ${HOUSE_NAME[matter].hi} का साथ नहीं देते, इसलिए यह अवधि कमज़ोर है।` };
}

function timingOf(chart: FullChartData, birth: BirthDetails, matter: CareerMatter, now: Date): CareerTiming {
  const born = birthInstant(birth).getTime();
  const from = new Date(Math.max(now.getTime(), born + EARLIEST_AGE * YEAR_MS));
  const to = new Date(Math.min(from.getTime() + YEARS_AHEAD * YEAR_MS, born + LATEST_AGE * YEAR_MS));
  const ties = getCareerTies(chart, matter);
  const points = Object.fromEntries(Object.entries(ties).map(([p, list]) => [p, list.reduce((sum, t) => sum + t.points, 0)]));
  const tenth = signOfHouse(chart, 10);
  const signs = { job: [tenth, signOf(chart, lordOfHouse(chart, 10))], government: [tenth, signOf(chart, 'sun')], change: [tenth, signOfHouse(chart, 9)] }[matter];
  const periods = findActivePeriods({ chart, birth, ties: points, signs, from, to, limit: 3 }).map((p): CareerPeriod => ({ ...p, reason: explain(p, ties, matter) }));
  return { periods, best: strongest(periods) as CareerPeriod | null };
}

export function calculateCareerPrediction(birth: BirthDetails, now: Date = new Date()): CareerResult {
  const chart = calculateFullChart(birth);
  const lord = lordOfHouse(chart, 10);
  const careerType = readCareerType(chart);
  const government = readGovernment(chart);
  const fields = readFields(chart);
  const timing = { job: timingOf(chart, birth, 'job', now), government: timingOf(chart, birth, 'government', now), change: timingOf(chart, birth, 'change', now) };
  const { strengths, challenges } = readStrengths(chart);
  const shifted = (minutes: number) => {
    const d = new Date(Date.UTC(birth.year, birth.month - 1, birth.day, birth.hour, birth.minute + minutes));
    return calculateFullChart({ ...birth, year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: d.getUTCHours(), minute: d.getUTCMinutes() });
  };
  return {
    tenthHouse: {
      sign: ZODIAC_SIGNS[signOfHouse(chart, 10)], lord,
      lordPosition: { sign: chart.planets[lord].sign, house: chart.planets[lord].house },
      lordStrength: strengthOf(chart, lord),
      planetsIn10th: planetsInHouse(chart, 10),
    },
    careerType, government, fields, timing,
    yogas: yogasOf(chart)
      .filter((yoga) => yoga.category !== 'challenging' && yoga.strength !== 'weak' && !(yoga.id === 'kendra_trikona' && yoga.byExchange))
      .map((yoga) => ({ yoga, when: whenActive(yoga, chart, birth, now) })),
    strengths, challenges,
    summary: summarise(careerType.type, government.level, fields, timing.job),
    birthTimeSensitive: [-10, 10].some((minutes) => shifted(minutes).lagna.sign.index !== chart.lagna.sign.index),
    chartData: chart,
  };
}

/** The 6th house stands for service, the 7th for trade. Signs for each are listed; the longer list leads. */
function readCareerType(chart: FullChartData): CareerResult['careerType'] {
  const [tenth, sixth, seventh, eleventh] = [10, 6, 7, 11].map((h) => lordOfHouse(chart, h));
  const at = (planet: string) => chart.planets[planet].house;
  const job: BilingualText[] = [];
  const business: BilingualText[] = [];
  const add = (list: BilingualText[], en: string, hi: string) => list.push({ en, hi });

  if (tenth === sixth || linkBetween(chart, tenth, sixth)) add(job, 'The lords of career (10th) and service (6th) are joined', 'करियर (10वें) और सेवा (6वें) भाव के स्वामी जुड़े हैं');
  if (at(tenth) === 6) add(job, 'The lord of career is in the house of service', 'करियर भाव का स्वामी सेवा भाव में है');
  if (at(sixth) === 10) add(job, 'The lord of service is in the house of career', 'सेवा भाव का स्वामी करियर भाव में है');
  if (at('saturn') === 10 || aspectsSign('saturn', signOf(chart, 'saturn'), signOfHouse(chart, 10))) add(job, 'Saturn, the planet of steady work, touches the 10th house', 'स्थिर कर्म का ग्रह शनि 10वें भाव से जुड़ा है');
  if (strengthOf(chart, sixth) === 'strong') add(job, `The lord of service, ${name(sixth).en}, is strong`, `सेवा भाव का स्वामी ${name(sixth).hi} बलवान है`);
  if (at('sun') === 10) add(job, 'The Sun in the 10th house favours a post with authority', '10वें भाव में सूर्य अधिकार वाले पद का पक्षधर है');

  if (tenth === seventh || linkBetween(chart, tenth, seventh)) add(business, 'The lords of career (10th) and trade (7th) are joined', 'करियर (10वें) और व्यापार (7वें) भाव के स्वामी जुड़े हैं');
  if (at(tenth) === 7) add(business, 'The lord of career is in the house of trade', 'करियर भाव का स्वामी व्यापार भाव में है');
  if (at(seventh) === 10) add(business, 'The lord of trade is in the house of career', 'व्यापार भाव का स्वामी करियर भाव में है');
  if (tenth !== eleventh && linkBetween(chart, tenth, eleventh)) add(business, 'The lords of career (10th) and profit (11th) are joined', 'करियर (10वें) और लाभ (11वें) भाव के स्वामी जुड़े हैं');
  if (at('mercury') === 7 || at('mercury') === 10) add(business, `Mercury, the planet of trade, is in the ${ordinal(at('mercury'))} house`, `व्यापार का ग्रह बुध ${ordinalHi(at('mercury'))} भाव में है`);
  if (strengthOf(chart, seventh) === 'strong') add(business, `The lord of trade, ${name(seventh).en}, is strong`, `व्यापार भाव का स्वामी ${name(seventh).hi} बलवान है`);
  if ([7, 10].includes(at('rahu'))) add(business, `Rahu in the ${ordinal(at('rahu'))} house favours an independent path`, `${ordinalHi(at('rahu'))} भाव में राहु स्वतंत्र मार्ग का पक्षधर है`);

  const gap = job.length - business.length;
  return { type: !job.length && !business.length ? 'unclear' : gap === 0 ? 'both' : gap > 0 ? 'job' : 'business', job, business };
}

function readGovernment(chart: FullChartData): CareerResult['government'] {
  const lord = lordOfHouse(chart, 10);
  const tenth = signOfHouse(chart, 10);
  const signs: BilingualText[] = [];
  const add = (yes: boolean, en: string, hi: string) => { if (yes) signs.push({ en, hi }); };
  add(chart.planets.sun.house === 10, 'The Sun stands in your 10th house, where it is strongest by direction', 'सूर्य आपके 10वें भाव में है, जहाँ उसे दिशा बल मिलता है');
  add(chart.planets.sun.house === 4, 'The Sun looks at your 10th house', 'सूर्य आपके 10वें भाव को देखता है');
  add(lord === 'sun', 'The Sun rules your 10th house', 'सूर्य आपके 10वें भाव का स्वामी है');
  add(lord !== 'sun' && linkBetween(chart, 'sun', lord) !== null, `The Sun is joined to your 10th lord ${name(lord).en}`, `सूर्य आपके 10वें भाव के स्वामी ${name(lord).hi} से जुड़ा है`);
  add(['exalted', 'own'].includes(dignityOf(chart, 'sun')), 'The Sun is in a sign where it is strong', 'सूर्य अपनी बलवान राशि में है');
  add(linkBetween(chart, 'sun', lordOfHouse(chart, 6)) !== null, 'The Sun is joined to the lord of competition and service (6th)', 'सूर्य प्रतियोगिता और सेवा (6वें) भाव के स्वामी से जुड़ा है');
  add(chart.planets.mars.house === 10, 'Mars in the 10th house suits uniformed and administrative service', '10वें भाव में मंगल वर्दी और प्रशासनिक सेवा के अनुकूल है');
  add(chart.planets.jupiter.house === 10 || aspectsSign('jupiter', signOf(chart, 'jupiter'), tenth), 'Jupiter supports your 10th house', 'गुरु आपके 10वें भाव का साथ देता है');
  add(linkBetween(chart, lord, lordOfHouse(chart, 9)) !== null, 'The lords of the 9th and 10th houses are joined', '9वें और 10वें भाव के स्वामी जुड़े हैं');
  return { level: signs.length >= 4 ? 'strong' : signs.length >= 2 ? 'fair' : 'mild', signs };
}

/** Planets in the 10th house, its lord, and the ruler of the lord's navamsha, which the old texts name for the profession. */
function readFields(chart: FullChartData): FieldGroup[] {
  const lord = lordOfHouse(chart, 10);
  const inTenth = planetsInHouse(chart, 10);
  const navamsha = SIGN_LORDS[navamshaSign(chart.planets[lord].longitude)];
  const votes = new Map<Graha, { points: number; why: BilingualText[] }>();
  const vote = (planet: Graha, points: number, en: string, hi: string) => {
    const v = votes.get(planet) ?? { points: 0, why: [] };
    votes.set(planet, { points: v.points + points, why: [...v.why, { en, hi }] });
  };
  for (const p of inTenth) vote(p, 3, 'stands in your 10th house', 'आपके 10वें भाव में स्थित है');
  vote(lord, 2.5, 'rules your 10th house', 'आपके 10वें भाव का स्वामी है');
  vote(navamsha, 2, 'rules the navamsha of your 10th lord', 'आपके 10वें भाव के स्वामी के नवांश का स्वामी है');
  for (const p of Object.keys(chart.planets) as Graha[]) {
    if (together(chart, p, lord) && !inTenth.includes(p)) vote(p, 1, 'stands with your 10th lord', 'आपके 10वें भाव के स्वामी के साथ है');
    if (aspectsSign(p, signOf(chart, p), signOfHouse(chart, 10))) vote(p, 1, 'looks at your 10th house', 'आपके 10वें भाव पर दृष्टि डालता है');
  }
  const bonus: Record<Strength, number> = { strong: 0.5, average: 0, weak: -0.5 };
  return [...votes.entries()]
    .sort(([a, x], [b, y]) => (y.points + bonus[strengthOf(chart, b)]) - (x.points + bonus[strengthOf(chart, a)]))
    .slice(0, 3)
    .map(([planet, { why }]) => ({
      planet, fields: FIELDS[planet],
      reason: { en: `${name(planet).en} ${joinReasons(why.map((w) => w.en), 'en')}.`, hi: `${name(planet).hi} ${joinReasons(why.map((w) => w.hi), 'hi')}।` },
    }));
}

/** Only what the chart shows. Either list may be empty. */
function readStrengths(chart: FullChartData): { strengths: BilingualText[]; challenges: BilingualText[] } {
  const lord = lordOfHouse(chart, 10);
  const strengths: BilingualText[] = [];
  const challenges: BilingualText[] = [];
  const { house } = chart.planets[lord];
  const strength = strengthOf(chart, lord);
  if (strength === 'strong') strengths.push({ en: `Your 10th lord ${name(lord).en} is strong, which gives your work a firm base.`, hi: `आपके 10वें भाव का स्वामी ${name(lord).hi} बलवान है, जो काम को मज़बूत आधार देता है।` });
  if ([6, 8, 12].includes(house)) challenges.push({ en: `Your 10th lord ${name(lord).en} is in the ${ordinal(house)} house, so results come after more effort or in unusual ways.`, hi: `आपके 10वें भाव का स्वामी ${name(lord).hi} ${ordinalHi(house)} भाव में है, इसलिए फल अधिक प्रयास से या अलग ढंग से मिलता है।` });
  if (dignityOf(chart, lord) === 'debilitated') challenges.push({ en: `Your 10th lord ${name(lord).en} is debilitated, so confidence at work grows slowly.`, hi: `आपके 10वें भाव का स्वामी ${name(lord).hi} नीच राशि में है, इसलिए काम में आत्मविश्वास धीरे-धीरे बनता है।` });
  if (isCombust(chart, lord)) challenges.push({ en: `Your 10th lord ${name(lord).en} is very close to the Sun, so credit may go to seniors. Keep a record of your work.`, hi: `आपके 10वें भाव का स्वामी ${name(lord).hi} सूर्य के बहुत निकट है, इसलिए श्रेय वरिष्ठों को मिल सकता है। अपने काम का लेखा रखें।` });
  for (const p of planetsInHouse(chart, 10)) {
    const { good, care } = PLANET_WORK[p];
    if (strengthOf(chart, p) !== 'weak') strengths.push(good);
    if (strengthOf(chart, p) === 'weak' || ['saturn', 'rahu', 'ketu', 'mars'].includes(p)) challenges.push(care);
  }
  if (!planetsInHouse(chart, 10).includes('jupiter') && aspectsSign('jupiter', signOf(chart, 'jupiter'), signOfHouse(chart, 10))) strengths.push({ en: 'Jupiter looks at your 10th house, a sign of help from teachers and seniors.', hi: 'गुरु की दृष्टि आपके 10वें भाव पर है, जो गुरुजनों और वरिष्ठों से सहायता का संकेत है।' });
  return { strengths, challenges };
}

function summarise(type: CareerResult['careerType']['type'], government: CareerResult['government']['level'], fields: FieldGroup[], job: CareerTiming): BilingualText {
  const lead: Record<typeof type, BilingualText> = {
    job: { en: 'Your chart has more signs of a job than of business.', hi: 'आपकी कुंडली में व्यापार से अधिक नौकरी के संकेत हैं।' },
    business: { en: 'Your chart has more signs of business than of a job.', hi: 'आपकी कुंडली में नौकरी से अधिक व्यापार के संकेत हैं।' },
    both: { en: 'Your chart has equal signs of a job and of business.', hi: 'आपकी कुंडली में नौकरी और व्यापार दोनों के बराबर संकेत हैं।' },
    unclear: { en: 'Your chart has no clear sign for a job or for business.', hi: 'आपकी कुंडली में नौकरी या व्यापार का स्पष्ट संकेत नहीं है।' },
  };
  const [first] = fields;
  const en = [lead[type].en, `The planet that speaks most for your work is ${name(first.planet).en}, linked with ${first.fields.slice(0, 2).map((f) => f.en.toLowerCase()).join(' and ')}.`];
  const hi = [lead[type].hi, `आपके काम के लिए सबसे अधिक बोलने वाला ग्रह ${name(first.planet).hi} है, जो ${first.fields.slice(0, 2).map((f) => f.hi).join(' और ')} से जुड़ा है।`];
  if (government === 'strong') { en.push('Signs of government service are strong.'); hi.push('सरकारी सेवा के संकेत प्रबल हैं।'); }
  if (job.best) {
    en.push(`Your strongest period for a new job or a rise in the next ten years is ${formatSpan(job.best, 'en')}, at age ${formatAge(job.best, 'en')}.`);
    hi.push(`अगले दस वर्षों में नई नौकरी या उन्नति के लिए आपकी सबसे प्रबल अवधि ${formatSpan(job.best, 'hi')} है, जब आयु ${formatAge(job.best, 'hi')} वर्ष होगी।`);
  }
  return { en: en.join(' '), hi: hi.join(' ') };
}
