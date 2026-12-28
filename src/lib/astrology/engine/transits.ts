/**
 * When a planet really changes sign.
 *
 * Saturn and Jupiter do not spend equal time in each sign: they turn back, leave and return. Anything
 * that names a date, such as Sade Sati, must read it from the sky and not from an average.
 */

import { J2000 } from '../constants';
import { getSignIndex, tropicalToSidereal } from './ayanamsa';
import { calculatePlanetLongitude } from './planets';

const DAY = 86_400_000;
/** 1 January 2000, 12:00 UT, the moment Julian Day 2451545.0 names. */
const J2000_MS = Date.UTC(2000, 0, 1, 12);

export const toJulianDay = (date: Date) => J2000 + (date.getTime() - J2000_MS) / DAY;

export function getSiderealLongitude(planet: string, date: Date): number {
  const jd = toJulianDay(date);
  return tropicalToSidereal(calculatePlanetLongitude(planet, jd), jd);
}

/** 0 for Aries to 11 for Pisces. */
export const getSiderealSign = (planet: string, date: Date) => getSignIndex(getSiderealLongitude(planet, date));

export interface SignIngress {
  /** The sign entered, 0 for Aries. */
  sign: number;
  date: Date;
}

/** The most each planet can move in a day, in degrees, with room to spare. */
const FASTEST: Record<string, number> = { sun: 1.1, moon: 16, mercury: 2.4, venus: 1.4, mars: 0.9, jupiter: 0.3, saturn: 0.16, rahu: 0.06, ketu: 0.06 };

/**
 * Every change of sign between two dates, returns by retrograde motion included.
 *
 * Each step is no longer than the planet would need, at full speed, to reach the nearest border, so a
 * short visit to a sign cannot be stepped over.
 */
export function getSignIngresses(planet: string, from: Date, to: Date): SignIngress[] {
  const found: SignIngress[] = [];
  const fastest = FASTEST[planet];
  if (!fastest) throw new Error(`Unknown planet: ${planet}`);
  const smallest = Math.min(DAY / 2, (0.05 / fastest) * DAY);
  let before = from.getTime();
  let longitude = getSiderealLongitude(planet, from);
  while (before < to.getTime()) {
    const sign = getSignIndex(longitude);
    const toBorder = Math.min(longitude % 30, 30 - (longitude % 30));
    const after = Math.min(before + Math.max(smallest, (toBorder / fastest) * DAY), to.getTime());
    longitude = getSiderealLongitude(planet, new Date(after));
    if (getSignIndex(longitude) !== sign) {
      let low = before;
      let high = after;
      while (high - low > 60_000) {
        const middle = (low + high) / 2;
        if (getSiderealSign(planet, new Date(middle)) === sign) low = middle;
        else high = middle;
      }
      found.push({ sign: getSignIndex(longitude), date: new Date(high) });
    }
    before = after;
  }
  return found;
}

export interface SignStay {
  sign: number;
  start: Date;
  end: Date;
}

/** The unbroken stretches a planet spends in each sign, clipped to the two dates. */
export function getSignStays(planet: string, from: Date, to: Date): SignStay[] {
  const changes = getSignIngresses(planet, from, to);
  const starts = [{ sign: getSiderealSign(planet, from), date: from }, ...changes];
  return starts.map((entry, i) => ({ sign: entry.sign, start: entry.date, end: starts[i + 1]?.date ?? to }));
}
