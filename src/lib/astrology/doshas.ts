/**
 * Pitra dosha and Kaal Sarp dosha. Both read the shared chart rules, so aspects and strengths match the other tools.
 */

import type { FullChartData } from './index';
import { aspectsSign, lordOfHouse, planetsInHouse, signOf, signOfHouse, touchesSign, together, type Graha } from './engine/rules';
import { KALSARP_TYPES, type KalsarpInfo } from './data/kalsarp-data';
import { PITRA_SIGNS, type PitraSign, type PitraSignId } from './data/pitra-dosha-data';

export type Grade = 'mild' | 'moderate' | 'severe';
const GRADES: Grade[] = ['mild', 'moderate', 'severe'];

export interface PitraResult {
  present: boolean;
  grade: Grade | null;
  /** Main signs. One of these is needed for the dosha. */
  main: PitraSign[];
  /** Lesser signs. They add weight to a main sign and mean little alone. */
  lesser: PitraSign[];
  ninthSign: number;
  ninthLord: Graha;
  sunHouse: number;
}

export function pitraOf(chart: FullChartData): PitraResult {
  const ninth = planetsInHouse(chart, 9);
  const ninthLord = lordOfHouse(chart, 9);
  const withShadow = (planet: string) => ['rahu', 'ketu', 'saturn'].some((other) => together(chart, planet, other));

  const checks: [PitraSignId, boolean][] = [
    ['sun_rahu', together(chart, 'sun', 'rahu')],
    ['sun_ketu', together(chart, 'sun', 'ketu')],
    ['rahu_ninth', ninth.includes('rahu')],
    ['sun_saturn', together(chart, 'sun', 'saturn')],
    ['ketu_ninth', ninth.includes('ketu')],
    ['sun_ninth', ninth.includes('sun') && aspectsSign('saturn', signOf(chart, 'saturn'), signOfHouse(chart, 9))],
    ['ninth_lord', [6, 8, 12].includes(chart.planets[ninthLord].house) && withShadow(ninthLord)],
  ];
  const found = checks.filter(([, yes]) => yes).map(([id]) => PITRA_SIGNS[id]);
  const main = found.filter((sign) => sign.main);
  const lesser = found.filter((sign) => !sign.main);
  return {
    present: main.length > 0,
    grade: main.length > 0 ? GRADES[Math.min(found.length, 3) - 1] : null,
    main, lesser, ninthLord,
    ninthSign: signOfHouse(chart, 9),
    sunHouse: chart.planets.sun.house,
  };
}

const SEVEN = ['sun', 'moon', 'mars', 'mercury', 'jupiter', 'venus', 'saturn'];

export interface KalsarpResult {
  present: boolean;
  type: KalsarpInfo | null;
  grade: Grade | null;
  /** Which half holds the planets, counted forward through the signs. */
  side: 'rahu-to-ketu' | 'ketu-to-rahu' | null;
  /** Planets in the smaller half. Empty when the dosha is present. */
  outside: string[];
  /** Jupiter with Rahu or Ketu, or looking at either. */
  jupiterHelps: boolean;
}

export function kalsarpOf(chart: FullChartData): KalsarpResult {
  // By degree, not by house: a planet a few degrees past Rahu or Ketu breaks the dosha even in the same sign.
  const past = (planet: string) => (chart.planets[planet].longitude - chart.planets.rahu.longitude + 360) % 360;
  const ahead = SEVEN.filter((planet) => past(planet) < 180);
  const behind = SEVEN.filter((planet) => past(planet) >= 180);
  const outside = ahead.length > behind.length ? behind : ahead;
  const present = outside.length === 0;
  const jupiter = signOf(chart, 'jupiter');
  const jupiterHelps = touchesSign('jupiter', jupiter, signOf(chart, 'rahu')) || touchesSign('jupiter', jupiter, signOf(chart, 'ketu'));
  const type = present ? KALSARP_TYPES[chart.planets.rahu.house] : null;
  return {
    present, type, outside, jupiterHelps,
    grade: type ? GRADES[Math.max(0, GRADES.indexOf(type.intensity) - (jupiterHelps ? 1 : 0))] : null,
    side: present ? (behind.length === 0 ? 'rahu-to-ketu' : 'ketu-to-rahu') : null,
  };
}
