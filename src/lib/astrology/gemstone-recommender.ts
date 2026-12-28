/**
 * Which stone suits a chart.
 *
 * A stone is taken to add to its planet, so the question is what that planet does in this chart: each planet gets
 * one verdict from the houses it rules. Until 2026-12-28 two separate tables answered, and an Aquarius ascendant
 * was told both to wear a ruby and to avoid it.
 */

import { ordinalHi } from '@/lib/astrology/wording';
import { calculateFullChart, type BirthDetails, type FullChartData } from './index';
import { ZODIAC_SIGNS } from './constants';
import { GEMSTONES, type Gemstone } from './data/gemstones';
import { addDays, dayAt, limbsAt, sunTimes, type Day } from './engine/panchang';
import { GRAHA_NAMES, housesRuledBy, lordOfHouse, ordinal, SIGN_LORDS, strengthOf, type Graha, type Strength } from './engine/rules';
import { planetRole } from './planet-role';

export interface BilingualText { en: string; hi: string }

/** good: helps this ascendant. care: helps and hinders. neutral: not needed. avoid: strengthens a difficult house. */
export type Verdict = 'good' | 'care' | 'neutral' | 'avoid';

export interface StoneAdvice {
  planet: Graha;
  stone: Gemstone;
  verdict: Verdict;
  strength: Strength;
  /** What the planet rules, and why that gives this verdict. */
  reason: BilingualText;
  /** Its place in this chart. */
  role: BilingualText;
  running: 'mahadasha' | 'antardasha' | null;
}

export interface WearingDay { day: Day; from: Date; to: Date }

export interface GemstoneResult {
  ascendant: { sign: typeof ZODIAC_SIGNS[number]; lord: Graha };
  moonSign: { sign: typeof ZODIAC_SIGNS[number]; nakshatra: BilingualText };
  primary: StoneAdvice;
  others: StoneAdvice[];
  neutral: StoneAdvice[];
  avoid: StoneAdvice[];
  /** The stone of the Moon sign, which many families ask for, with this chart's verdict on it. */
  rashiStone: StoneAdvice;
  /** Set when Rahu or Ketu rules the present mahadasha. */
  nodePeriod: 'rahu' | 'ketu' | null;
  wearingDays: WearingDay[];
  birthTimeSensitive: boolean;
  chartData: FullChartData;
}

const SEVEN: Graha[] = ['sun', 'moon', 'mars', 'mercury', 'jupiter', 'venus', 'saturn'];
const TRINE = [5, 9];
const ANGLE = [4, 7, 10];
const HARD = [6, 8, 12];

const joinEn = (houses: number[]) => houses.map(ordinal).join(' and ');
const joinHi = (houses: number[]) => houses.map((h) => `${ordinalHi(h)}`).join(' और ');

/** The verdict depends on the ascendant alone. */
export function verdictOf(chart: FullChartData, planet: Graha): { verdict: Verdict; reason: BilingualText } {
  const houses = housesRuledBy(chart, planet);
  const [en, hi] = [GRAHA_NAMES[planet].en, GRAHA_NAMES[planet].hi];
  const trine = houses.filter((h) => TRINE.includes(h));
  const hard = houses.filter((h) => HARD.includes(h));
  if (houses.includes(1)) return { verdict: 'good', reason: { en: `${en} rules your ascendant, so its stone supports you as a whole.`, hi: `${hi} आपके लग्न का स्वामी है, इसलिए इसका रत्न पूरे व्यक्तित्व को सहारा देता है।` } };
  if (trine.length && houses.some((h) => ANGLE.includes(h))) return { verdict: 'good', reason: { en: `${en} is the yogakaraka of your ascendant: it rules the ${joinEn(houses)} houses, an angle and a trine together.`, hi: `${hi} आपके लग्न का योगकारक है: यह ${joinHi(houses)} भाव का, यानी केंद्र और त्रिकोण दोनों का स्वामी है।` } };
  if (trine.length && hard.length) return { verdict: 'care', reason: { en: `${en} rules the fortunate ${joinEn(trine)} house and also the difficult ${joinEn(hard)}, so its stone helps and tests at once. Wear it only in its own period, after a trial.`, hi: `${hi} शुभ ${joinHi(trine)} भाव के साथ कठिन ${joinHi(hard)} भाव का भी स्वामी है, इसलिए इसका रत्न सहायता और परीक्षा दोनों देता है। इसे केवल इसकी दशा में, परखकर पहनें।` } };
  if (trine.length) return { verdict: 'good', reason: { en: `${en} rules your ${joinEn(trine)} house, one of the fortunate houses.`, hi: `${hi} आपके ${joinHi(trine)} भाव का स्वामी है, जो शुभ भावों में से है।` } };
  if (hard.length) return { verdict: 'avoid', reason: { en: `${en} rules your ${joinEn(hard)} house, and its stone would add to the matters of that house.`, hi: `${hi} आपके ${joinHi(hard)} भाव का स्वामी है और इसका रत्न उसी भाव के विषय बढ़ाएगा।` } };
  return { verdict: 'neutral', reason: { en: `${en} rules your ${joinEn(houses)} ${houses.length > 1 ? 'houses' : 'house'}, ${houses.length > 1 ? 'which are neither fortunate nor difficult ones' : 'which is neither a fortunate nor a difficult one'}. Its stone is not needed.`, hi: `${hi} आपके ${joinHi(houses)} भाव का स्वामी है, जो न विशेष शुभ ${houses.length > 1 ? 'हैं' : 'है'} न कठिन। इसके रत्न की आवश्यकता नहीं है।` } };
}

function adviseOn(chart: FullChartData, planet: Graha): StoneAdvice {
  const running = chart.dasha.mahadasha?.planet === planet ? 'mahadasha' : chart.dasha.antardasha?.planet === planet ? 'antardasha' : null;
  return { planet, stone: GEMSTONES[planet], ...verdictOf(chart, planet), strength: strengthOf(chart, planet), role: planetRole(chart, planet), running };
}

/** The ascendant lord and the yogakaraka lead. The running period and a clear place in the chart decide between them. */
function rank(chart: FullChartData, { planet, verdict, running }: StoneAdvice): number {
  const houses = housesRuledBy(chart, planet);
  const base = verdict === 'care' ? 1 : houses.includes(1) ? 3 : houses.some((h) => ANGLE.includes(h)) ? 2.75 : 2;
  return base + (running === 'mahadasha' ? 1 : running === 'antardasha' ? 0.5 : 0) - (HARD.includes(chart.planets[planet].house) ? 1 : 0);
}

/**
 * The planet's own weekday in the waxing fortnight, at the first planetary hour, which that planet rules.
 * The fourth, ninth and fourteenth lunar days are left out. Rahu Kaal never falls in the first hour of daylight.
 */
export function findWearingDays(planet: Graha, place: { latitude: number; longitude: number; timezone: number }, now: Date, count = 3): WearingDay[] {
  const found: WearingDay[] = [];
  const today = dayAt(now, place.timezone);
  for (let n = 0; n < 120 && found.length < count; n++) {
    const day = addDays(today, n);
    if (new Date(Date.UTC(day.year, day.month - 1, day.day)).getUTCDay() !== GEMSTONES[planet].weekday) continue;
    const { sunrise, sunset } = sunTimes(day, place);
    const to = new Date(sunrise.getTime() + (sunset.getTime() - sunrise.getTime()) / 12);
    if (to <= now) continue;
    const { tithi } = limbsAt(sunrise);
    if (tithi < 15 && ![3, 8, 13].includes(tithi)) found.push({ day, from: sunrise, to });
  }
  return found;
}

export function calculateGemstoneRecommendation(birth: BirthDetails, now: Date = new Date()): GemstoneResult {
  const chart = calculateFullChart(birth);
  const all = SEVEN.map((planet) => adviseOn(chart, planet));
  const ranked = all.filter((a) => a.verdict === 'good' || a.verdict === 'care').sort((a, b) => rank(chart, b) - rank(chart, a));
  const [primary, ...others] = ranked;
  const moonLord = SIGN_LORDS[chart.moonSign.sign.index];
  const ruler = chart.dasha.mahadasha?.planet;
  const lagnaAt = (minutes: number) => {
    const d = new Date(Date.UTC(birth.year, birth.month - 1, birth.day, birth.hour, birth.minute + minutes));
    return calculateFullChart({ ...birth, year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: d.getUTCHours(), minute: d.getUTCMinutes() }).lagna.sign.index;
  };
  return {
    ascendant: { sign: chart.lagna.sign, lord: lordOfHouse(chart, 1) },
    moonSign: { sign: chart.moonSign.sign, nakshatra: chart.moonSign.nakshatra.name },
    primary, others,
    neutral: all.filter((a) => a.verdict === 'neutral'),
    avoid: all.filter((a) => a.verdict === 'avoid'),
    rashiStone: all.find((a) => a.planet === moonLord)!,
    nodePeriod: ruler === 'rahu' || ruler === 'ketu' ? ruler : null,
    wearingDays: findWearingDays(primary.planet, birth, now),
    birthTimeSensitive: [-10, 10].some((m) => lagnaAt(m) !== chart.lagna.sign.index),
    chartData: chart,
  };
}
