/**
 * Where the planets stand.
 *
 * Positions come from astronomy-engine (VSOP87 and a full lunar theory, MIT licence), checked in
 * src/__tests__/astrology-accuracy.test.ts against Swiss Ephemeris. The figures this file used to work
 * out for itself were fixed to the ecliptic of the year 2000 and left up to a degree of error in
 * Mercury to Saturn, enough to put one chart in seventeen in the wrong sign.
 *
 * Every longitude returned here is geocentric, in degrees, measured from the mean equinox of the date.
 * That is the equinox the Lahiri ayanamsa in ayanamsa.ts is measured from, so the two subtract cleanly.
 */

import { Body, Ecliptic, EclipticGeoMoon, GeoVector, MakeTime, SunPosition } from 'astronomy-engine';
import { DEG_TO_RAD, J2000 } from '../constants';
import { julianCenturies, normalizeAngle } from './julian';

const BODIES: Record<string, Body> = {
  mercury: Body.Mercury,
  venus: Body.Venus,
  mars: Body.Mars,
  jupiter: Body.Jupiter,
  saturn: Body.Saturn,
};

/** The small nod of the Earth's axis, in degrees. Removing it turns the true equinox into the mean one. */
function nutationInLongitude(jd: number): number {
  const T = julianCenturies(jd);
  const node = (125.04452 - 1934.136261 * T) * DEG_TO_RAD;
  const sun = (280.4665 + 36000.7698 * T) * DEG_TO_RAD;
  const moon = (218.3165 + 481267.8813 * T) * DEG_TO_RAD;
  return (-17.2 * Math.sin(node) - 1.32 * Math.sin(2 * sun) - 0.23 * Math.sin(2 * moon) + 0.21 * Math.sin(2 * node)) / 3600;
}

const time = (jd: number) => MakeTime(jd - J2000);
const fromMeanEquinox = (longitude: number, jd: number) => normalizeAngle(longitude - nutationInLongitude(jd));

export function calculateSunLongitude(jd: number): number {
  return fromMeanEquinox(SunPosition(time(jd)).elon, jd);
}

export function calculateMoonLongitude(jd: number): number {
  return fromMeanEquinox(EclipticGeoMoon(time(jd)).lon, jd);
}

/** Rahu, the Moon's mean ascending node. Most Indian almanacs use the mean node rather than the true one. */
export function calculateRahuLongitude(jd: number): number {
  const T = julianCenturies(jd);
  return normalizeAngle(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T + (T * T * T) / 467441);
}

export function calculatePlanetLongitude(planet: string, jd: number): number {
  if (planet === 'sun') return calculateSunLongitude(jd);
  if (planet === 'moon') return calculateMoonLongitude(jd);
  if (planet === 'rahu') return calculateRahuLongitude(jd);
  if (planet === 'ketu') return normalizeAngle(calculateRahuLongitude(jd) + 180);
  const body = BODIES[planet];
  if (!body) throw new Error(`Unknown planet: ${planet}`);
  return fromMeanEquinox(Ecliptic(GeoVector(body, time(jd), true)).elon, jd);
}

/** Degrees a day. Below zero the planet is retrograde. */
export function calculatePlanetSpeed(planet: string, jd: number): number {
  const step = 0.05;
  const moved = calculatePlanetLongitude(planet, jd + step) - calculatePlanetLongitude(planet, jd - step);
  return (((moved + 540) % 360) - 180) / (2 * step);
}

export const GRAHAS = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'rahu', 'ketu'] as const;

export function getAllPlanetPositions(jd: number): Record<string, number> {
  return Object.fromEntries(GRAHAS.map((planet) => [planet, calculatePlanetLongitude(planet, jd)]));
}
