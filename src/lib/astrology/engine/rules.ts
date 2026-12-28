/**
 * The classical rules every prediction shares: who rules a sign, who looks at whom, and how strong a planet is.
 * One copy, so two calculators cannot disagree about the same chart.
 */

import type { FullChartData } from '../index';

export type Graha = 'sun' | 'moon' | 'mars' | 'mercury' | 'jupiter' | 'venus' | 'saturn' | 'rahu' | 'ketu';

export const GRAHA_NAMES: Record<string, { en: string; hi: string }> = {
  sun: { en: 'Sun', hi: 'सूर्य' },
  moon: { en: 'Moon', hi: 'चंद्र' },
  mars: { en: 'Mars', hi: 'मंगल' },
  mercury: { en: 'Mercury', hi: 'बुध' },
  jupiter: { en: 'Jupiter', hi: 'गुरु' },
  venus: { en: 'Venus', hi: 'शुक्र' },
  saturn: { en: 'Saturn', hi: 'शनि' },
  rahu: { en: 'Rahu', hi: 'राहु' },
  ketu: { en: 'Ketu', hi: 'केतु' },
};

/** Rulers of Aries to Pisces. */
export const SIGN_LORDS: readonly Graha[] = [
  'mars', 'venus', 'mercury', 'moon', 'sun', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'saturn', 'jupiter',
];

/**
 * Whole-sign aspects, counted from the planet's own sign as 1. Every planet sees the 7th; Mars, Jupiter
 * and Saturn have two more each. Traditions differ on Rahu and Ketu, so none is claimed for them.
 */
const ASPECTS: Record<string, readonly number[]> = {
  sun: [7], moon: [7], mercury: [7], venus: [7], mars: [4, 7, 8], jupiter: [5, 7, 9], saturn: [3, 7, 10], rahu: [], ketu: [],
};

const count = (from: number, to: number) => ((to - from + 12) % 12) + 1;

/** Does a planet standing in one sign look at another? Its own sign does not count. */
export const aspectsSign = (planet: string, fromSign: number, toSign: number) =>
  ASPECTS[planet].includes(count(fromSign, toSign));

/** In the sign, or looking at it. */
export const touchesSign = (planet: string, fromSign: number, toSign: number) =>
  fromSign === toSign || aspectsSign(planet, fromSign, toSign);

export const signOf = (chart: FullChartData, planet: string) => chart.planets[planet].sign.index;
export const signOfHouse = (chart: FullChartData, house: number) => (chart.lagna.sign.index + house - 1) % 12;
export const lordOfHouse = (chart: FullChartData, house: number): Graha => SIGN_LORDS[signOfHouse(chart, house)];
export const planetsInHouse = (chart: FullChartData, house: number) =>
  Object.keys(chart.planets).filter((planet) => chart.planets[planet].house === house) as Graha[];
export const together = (chart: FullChartData, a: string, b: string) => a !== b && signOf(chart, a) === signOf(chart, b);

const EXALTED: Record<string, number> = { sun: 0, moon: 1, mars: 9, mercury: 5, jupiter: 3, venus: 11, saturn: 6 };
/** Degrees from the Sun inside which a planet is combust; the second figure is for retrograde motion. (Surya Siddhanta) */
const COMBUST: Record<string, [number, number]> = {
  moon: [12, 12], mars: [17, 17], mercury: [14, 12], jupiter: [11, 11], venus: [10, 8], saturn: [15, 15],
};

export type Dignity = 'exalted' | 'own' | 'debilitated' | 'ordinary';

export function dignityOf(chart: FullChartData, planet: string): Dignity {
  const sign = signOf(chart, planet);
  if (EXALTED[planet] === sign) return 'exalted';
  if (EXALTED[planet] !== undefined && (EXALTED[planet] + 6) % 12 === sign) return 'debilitated';
  return SIGN_LORDS[sign] === planet ? 'own' : 'ordinary';
}

export function isCombust(chart: FullChartData, planet: string): boolean {
  const orb = COMBUST[planet];
  if (!orb) return false;
  const apart = Math.abs(((chart.planets[planet].longitude - chart.planets.sun.longitude + 540) % 360) - 180);
  return apart < orb[chart.planets[planet].retrograde ? 1 : 0];
}

export type Strength = 'strong' | 'average' | 'weak';

/** Dignity first, then combustion and the 6th, 8th and 12th houses. */
export function strengthOf(chart: FullChartData, planet: string): Strength {
  const dignity = dignityOf(chart, planet);
  if (dignity === 'debilitated' || isCombust(chart, planet)) return 'weak';
  if (dignity === 'exalted' || dignity === 'own') return 'strong';
  const { house } = chart.planets[planet];
  if ([6, 8, 12].includes(house)) return 'weak';
  return [1, 4, 5, 7, 9, 10].includes(house) ? 'strong' : 'average';
}

/** A chart reduced to signs, 0 for Aries: enough to draw it. */
export interface ChartSigns { lagna: number; planets: Record<string, number> }

export const housesRuledBy = (chart: FullChartData, planet: string) =>
  Array.from({ length: 12 }, (_, i) => i + 1).filter((house) => lordOfHouse(chart, house) === planet);

export const ordinal = (n: number) => `${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}`;
