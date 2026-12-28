/**
 * The classical yogas of a chart, one set for the Raj Yoga tool, the Yoga tool and the kundli.
 *
 * Every yoga says which planets form it, so its strength and its active period are read from the same chart
 * and not from a fixed label.
 */

import { ordinalHi } from '@/lib/astrology/wording';
import type { BirthDetails, FullChartData } from './index';
import { dignityOf, GRAHA_NAMES, isCombust, lordOfHouse, SIGN_LORDS, signOf, signOfHouse, aspectsSign, strengthOf, together, type Graha } from './engine/rules';
import { getSubPeriods, YEAR_MS, type SubPeriod } from './engine/periods';
import { YOGA_TEXTS, type YogaId, type YogaText } from './data/yoga-texts';

interface Text { en: string; hi: string }

export type YogaStrength = 'strong' | 'average' | 'weak';

export interface Yoga extends YogaText {
  id: YogaId;
  planets: Graha[];
  strength: YogaStrength;
  /** What was found in this chart. */
  found: Text;
  /** Kendra and trikona lords joined by an exchange are also listed as an exchange. */
  byExchange?: boolean;
}

const KENDRA = [1, 4, 7, 10];
const TRIKONA = [1, 5, 9];
const DUSTHANA = [6, 8, 12];
const SEVEN: Graha[] = ['sun', 'moon', 'mars', 'mercury', 'jupiter', 'venus', 'saturn'];

const name = (planet: string, lang: 'en' | 'hi') => GRAHA_NAMES[planet][lang];
const nth = (n: number) => `${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}`;
const list = (houses: number[], lang: 'en' | 'hi') =>
  lang === 'en' ? houses.map(nth).join(' and ') : houses.map((h) => `${ordinalHi(h)}`).join(' और ');

function strengthOfAll(chart: FullChartData, planets: Graha[]): YogaStrength {
  const all = planets.map((planet) => strengthOf(chart, planet));
  if (all.includes('weak')) return 'weak';
  return all.every((s) => s === 'strong') ? 'strong' : 'average';
}

const atMostAverage = (s: YogaStrength): YogaStrength => (s === 'strong' ? 'average' : s);
const rulesDifficult = (chart: FullChartData, planet: Graha) => DUSTHANA.some((h) => lordOfHouse(chart, h) === planet);

type Link = 'together' | 'aspect' | 'exchange';

/** How two planets are joined. Each must see the other for an aspect to count. */
export function linkBetween(chart: FullChartData, a: Graha, b: Graha): Link | null {
  if (a === b) return null;
  const [sa, sb] = [signOf(chart, a), signOf(chart, b)];
  if (sa === sb) return 'together';
  if (SIGN_LORDS[sa] === b && SIGN_LORDS[sb] === a) return 'exchange';
  return aspectsSign(a, sa, sb) && aspectsSign(b, sb, sa) ? 'aspect' : null;
}

const LINK: Record<Link, Text> = {
  together: { en: 'are together', hi: 'साथ में हैं' },
  aspect: { en: 'look at each other', hi: 'एक-दूसरे को देखते हैं' },
  exchange: { en: 'have exchanged signs', hi: 'एक-दूसरे की राशि में हैं' },
};

export function yogasOf(chart: FullChartData): Yoga[] {
  const yogas: Yoga[] = [];
  const house = (planet: string) => chart.planets[planet].house;
  const add = (id: YogaId, planets: Graha[], found: Text, more: Partial<Yoga> = {}) =>
    yogas.push({ ...YOGA_TEXTS[id], id, planets, found, strength: strengthOfAll(chart, planets.filter((p) => p !== 'rahu' && p !== 'ketu')), ...more });
  const fromMoon = (planet: string) => ((signOf(chart, planet) - signOf(chart, 'moon') + 12) % 12) + 1;

  // ---- Lords of a kendra and a trikona joined. One planet can rule two houses, so pairs are gathered first.
  const pairs = new Map<string, { a: Graha; b: Graha; houses: Set<number>; link: Link }>();
  for (const k of KENDRA) for (const t of [5, 9]) {
    const [a, b] = [lordOfHouse(chart, k), lordOfHouse(chart, t)];
    const link = linkBetween(chart, a, b);
    if (!link) continue;
    const key = [a, b].sort().join();
    const pair = pairs.get(key) ?? { a, b, houses: new Set<number>(), link };
    pair.houses.add(k).add(t);
    pairs.set(key, pair);
  }
  for (const { a, b, houses, link } of pairs.values()) {
    const ruled = [...houses].sort((x, y) => x - y);
    add('kendra_trikona', [a, b], {
      en: `${name(a, 'en')} and ${name(b, 'en')}, rulers of the ${ruled.map(nth).join(', ')} houses, ${LINK[link].en}.`,
      hi: `${name(a, 'hi')} और ${name(b, 'hi')}, जो भाव ${ruled.join(', ')} के स्वामी हैं, ${LINK[link].hi}।`,
    }, {
      byExchange: link === 'exchange',
      // A shared look is weaker than standing together, and a planet that also rules a difficult house brings its trouble along.
      strength: link !== 'aspect' && !rulesDifficult(chart, a) && !rulesDifficult(chart, b) ? strengthOfAll(chart, [a, b]) : atMostAverage(strengthOfAll(chart, [a, b])),
    });
  }

  // ---- Gaja Kesari
  if (KENDRA.includes(fromMoon('jupiter'))) {
    add('gaja_kesari', ['jupiter', 'moon'], {
      en: `Jupiter is in the ${nth(fromMoon('jupiter'))} house from the Moon.`, hi: `गुरु चंद्र से ${ordinalHi(fromMoon('jupiter'))} भाव में है।`,
    }, { strength: ['own', 'exalted'].includes(dignityOf(chart, 'jupiter')) ? strengthOf(chart, 'jupiter') : atMostAverage(strengthOf(chart, 'jupiter')) });
  }

  // ---- Panch Mahapurusha
  for (const [id, planet] of [['ruchaka', 'mars'], ['bhadra', 'mercury'], ['hamsa', 'jupiter'], ['malavya', 'venus'], ['shasha', 'saturn']] as [YogaId, Graha][]) {
    const dignity = dignityOf(chart, planet);
    if (!KENDRA.includes(house(planet)) || (dignity !== 'own' && dignity !== 'exalted')) continue;
    add(id, [planet], {
      en: `${name(planet, 'en')} is ${dignity === 'own' ? 'in its own sign' : 'exalted'} in house ${house(planet)}.`,
      hi: `${name(planet, 'hi')} भाव ${house(planet)} में ${dignity === 'own' ? 'अपनी राशि में' : 'उच्च का'} है।`,
    });
  }

  // ---- Budhaditya: only when Mercury is far enough from the Sun to be seen
  if (together(chart, 'sun', 'mercury') && !isCombust(chart, 'mercury')) {
    add('budhaditya', ['sun', 'mercury'], { en: `Both are in house ${house('sun')}, and Mercury is not combust.`, hi: `दोनों भाव ${house('sun')} में हैं और बुध अस्त नहीं है।` });
  }

  // ---- Adhi: Mercury, Jupiter and Venus all in the 6th, 7th or 8th from the Moon
  if (['mercury', 'jupiter', 'venus'].every((planet) => [6, 7, 8].includes(fromMoon(planet)))) {
    add('adhi', ['mercury', 'jupiter', 'venus'], { en: 'All three are in the 6th, 7th or 8th from the Moon.', hi: 'तीनों चंद्र से छठे, सातवें या आठवें भाव में हैं।' });
  }

  // ---- Lakshmi
  const ninth = lordOfHouse(chart, 9);
  if (['own', 'exalted'].includes(dignityOf(chart, ninth)) && [...KENDRA, ...TRIKONA].includes(house(ninth)) && strengthOf(chart, 'venus') === 'strong') {
    add('lakshmi', ninth === 'venus' ? ['venus'] : [ninth, 'venus'], {
      en: `${name(ninth, 'en')}, ruler of the 9th, is strong in house ${house(ninth)}${ninth === 'venus' ? '' : ', and Venus is strong too'}.`,
      hi: `नौवें भाव का स्वामी ${name(ninth, 'hi')} भाव ${house(ninth)} में बलवान है${ninth === 'venus' ? '' : ' और शुक्र भी बलवान है'}।`,
    });
  }

  // ---- Dhana. When one planet rules both the 2nd and the 11th it must itself be strong by sign.
  const [second, eleventh] = [lordOfHouse(chart, 2), lordOfHouse(chart, 11)];
  const wealth = linkBetween(chart, second, eleventh);
  if (wealth) {
    add('dhana', [second, eleventh], {
      en: `${name(second, 'en')} and ${name(eleventh, 'en')}, rulers of the 2nd and 11th, ${LINK[wealth].en}.`,
      hi: `दूसरे और ग्यारहवें भाव के स्वामी ${name(second, 'hi')} और ${name(eleventh, 'hi')} ${LINK[wealth].hi}।`,
    });
  } else if (second === eleventh && ['own', 'exalted'].includes(dignityOf(chart, second))) {
    add('dhana', [second], {
      en: `${name(second, 'en')} rules both the 2nd and the 11th and is strong by sign.`, hi: `${name(second, 'hi')} दूसरे और ग्यारहवें दोनों भावों का स्वामी है और राशि से बलवान है।`,
    });
  }

  // ---- Viparita: at least two of the three difficult lords kept inside the difficult houses
  const difficult = DUSTHANA.map((h) => ({ h, lord: lordOfHouse(chart, h) })).filter(({ lord }) => DUSTHANA.includes(house(lord)));
  if (difficult.length >= 2) {
    const houses = difficult.map(({ h }) => h);
    add('viparita', difficult.map(({ lord }) => lord), {
      en: `The rulers of the ${list(houses, 'en')} houses stand in the 6th, 8th or 12th.`, hi: `${list(houses, 'hi')} भाव के स्वामी छठे, आठवें या बारहवें भाव में हैं।`,
    }, { strength: difficult.length === 3 ? 'strong' : 'average' });
  }

  // ---- Neecha bhanga: the ruler of the sign of debility in a kendra from the ascendant or the Moon
  for (const planet of SEVEN) {
    if (dignityOf(chart, planet) !== 'debilitated') continue;
    const host = SIGN_LORDS[signOf(chart, planet)];
    const [fromLagna, fromTheMoon] = [KENDRA.includes(house(host)), KENDRA.includes(fromMoon(host))];
    if (!fromLagna && !fromTheMoon) continue;
    add('neech_bhang', [planet, host], {
      en: `${name(planet, 'en')} is debilitated, but ${name(host, 'en')}, ruler of that sign, is in a kendra from the ${fromLagna ? 'ascendant' : 'Moon'}.`,
      hi: `${name(planet, 'hi')} नीच का है, पर उस राशि का स्वामी ${name(host, 'hi')} ${fromLagna ? 'लग्न' : 'चंद्र'} से केंद्र में है।`,
    }, { strength: fromLagna ? 'average' : 'weak' });
  }

  // ---- Jupiter or Mars with a node
  for (const [id, planet] of [['guru_chandal', 'jupiter'], ['angarak', 'mars']] as [YogaId, Graha][]) for (const node of ['rahu', 'ketu'] as Graha[]) {
    if (!together(chart, planet, node)) continue;
    add(id, [planet, node], { en: `${name(planet, 'en')} is with ${name(node, 'en')} in house ${house(planet)}.`, hi: `${name(planet, 'hi')} भाव ${house(planet)} में ${name(node, 'hi')} के साथ है।` });
  }

  // ---- Exchanges, named by the houses whose rulers have changed places
  SEVEN.forEach((a, i) => SEVEN.slice(i + 1).forEach((b) => {
    if (linkBetween(chart, a, b) !== 'exchange') return;
    const houses = [house(a), house(b)].sort((x, y) => x - y);
    const id: YogaId = houses.some((h) => DUSTHANA.includes(h)) ? 'dainya_parivartan' : houses.includes(3) ? 'khala_parivartan' : 'maha_parivartan';
    add(id, [a, b], {
      en: `${name(a, 'en')} and ${name(b, 'en')} stand in each other's signs, joining houses ${houses[0]} and ${houses[1]}.`,
      hi: `${name(a, 'hi')} और ${name(b, 'hi')} एक-दूसरे की राशि में हैं, जिससे भाव ${houses[0]} और ${houses[1]} जुड़ते हैं।`,
    });
  }));

  const rank = { strong: 0, average: 1, weak: 2 };
  return yogas.sort((x, y) => rank[x.strength] - rank[y.strength]);
}

export interface YogaTime extends SubPeriod { now: boolean }

/** The running or next sub-period that belongs to the planets of a yoga, within 30 years. */
export function whenActive(yoga: Yoga, chart: FullChartData, birth: BirthDetails, today: Date): YogaTime | null {
  const belongs = (planet: string) => (yoga.planets as string[]).includes(planet);
  const ahead = getSubPeriods(chart, birth, today, new Date(today.getTime() + 30 * YEAR_MS));
  const best = ahead.find((p) => belongs(p.mahadasha) && belongs(p.antardasha)) ?? ahead.find((p) => belongs(p.antardasha));
  return best ? { ...best, now: best.start.getTime() <= today.getTime() } : null;
}

/** Shown when the lagna itself has one planet ruling both a kendra and a trikona. */
export const yogakarakaOf = (chart: FullChartData): Graha | null =>
  SEVEN.find((planet) => {
    const ruled = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((h) => SIGN_LORDS[signOfHouse(chart, h)] === planet);
    return ruled.some((h) => [4, 7, 10].includes(h)) && ruled.some((h) => [5, 9].includes(h));
  }) ?? null;
