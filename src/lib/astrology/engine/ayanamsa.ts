/**
 * Ayanamsa Calculator
 * Converts tropical (Western) positions to sidereal (Vedic) positions
 * Using Lahiri (Chitrapaksha) Ayanamsa - the standard for Indian astrology
 */

import { J2000, LAHIRI_ACCELERATION, LAHIRI_AYANAMSA_J2000, LAHIRI_PER_CENTURY } from '../constants';
import { normalizeAngle } from './julian';

/**
 * Lahiri ayanamsa: how far the sidereal zodiac has fallen behind the equinox, in degrees.
 *
 * The three terms reproduce Swiss Ephemeris SIDM_LAHIRI, without nutation, to well under a thousandth of an
 * arc second from 1900 to 2100. The accuracy test holds them there. This is the only ayanamsa in the
 * code; the panchang engine kept a second copy until 2026-12-28.
 */
export function calculateLahiriAyanamsa(jd: number): number {
  const T = (jd - J2000) / 36525;
  return LAHIRI_AYANAMSA_J2000 + LAHIRI_PER_CENTURY * T + LAHIRI_ACCELERATION * T * T;
}

/**
 * Convert tropical longitude to sidereal longitude
 */
export function tropicalToSidereal(tropicalLongitude: number, jd: number): number {
  const ayanamsa = calculateLahiriAyanamsa(jd);
  let sidereal = tropicalLongitude - ayanamsa;
  return normalizeAngle(sidereal);
}

/**
 * Convert sidereal longitude to tropical longitude
 */
export function siderealToTropical(siderealLongitude: number, jd: number): number {
  const ayanamsa = calculateLahiriAyanamsa(jd);
  let tropical = siderealLongitude + ayanamsa;
  return normalizeAngle(tropical);
}

/**
 * Get zodiac sign index (0-11) from longitude
 */
export function getSignIndex(longitude: number): number {
  return Math.floor(longitude / 30);
}

/**
 * Get degree within sign (0-30) from longitude
 */
export function getDegreeInSign(longitude: number): number {
  return longitude % 30;
}

/**
 * Get nakshatra index (0-26) from longitude
 */
export function getNakshatraIndex(longitude: number): number {
  // Each nakshatra spans 13°20' (13.333... degrees)
  return Math.floor(longitude / (360 / 27));
}

/**
 * Get pada (quarter) within nakshatra (1-4)
 */
export function getPada(longitude: number): number {
  const nakshatraSpan = 360 / 27; // 13.333...
  const padaSpan = nakshatraSpan / 4; // 3.333...
  const positionInNakshatra = longitude % nakshatraSpan;
  return Math.floor(positionInNakshatra / padaSpan) + 1;
}

/**
 * Get detailed position information
 */
export interface PositionDetails {
  longitude: number;
  signIndex: number;
  degreeInSign: number;
  minuteInSign: number;
  secondInSign: number;
  nakshatraIndex: number;
  pada: number;
}

export function getPositionDetails(siderealLongitude: number): PositionDetails {
  const signIndex = getSignIndex(siderealLongitude);
  const degInSign = getDegreeInSign(siderealLongitude);
  const degree = Math.floor(degInSign);
  const minuteFloat = (degInSign - degree) * 60;
  const minute = Math.floor(minuteFloat);
  const second = Math.round((minuteFloat - minute) * 60);

  return {
    longitude: siderealLongitude,
    signIndex,
    degreeInSign: degree,
    minuteInSign: minute,
    secondInSign: second,
    nakshatraIndex: getNakshatraIndex(siderealLongitude),
    pada: getPada(siderealLongitude),
  };
}
