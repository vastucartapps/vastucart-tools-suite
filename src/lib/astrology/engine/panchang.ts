/**
 * The five limbs of the day (tithi, nakshatra, yoga, karana, weekday) and the parts of daylight.
 * Every moment is a Date, so nothing here depends on the clock of the reader's device.
 */

import { J2000, NAKSHATRAS } from '../constants';
import { KARANAS, TITHIS, WEEKDAYS, YOGAS } from '../data/panchang-data';
import { tropicalToSidereal } from './ayanamsa';
import { dateToJulianDay, normalizeAngle } from './julian';
import { calculateMoonLongitude, calculateSunLongitude } from './planets';
import { toJulianDay } from './transits';

const MINUTE = 60_000;
export const DAY_MS = 86_400_000;

export interface Place { latitude: number; longitude: number; timezone: number }
export interface Day { year: number; month: number; day: number }
export interface Span { start: Date; end: Date }

export interface Limbs { tithi: number; nakshatra: number; pada: number; yoga: number; karana: number }

/** Karanas run Kimstughna, then Bava to Vishti eight times over, then Shakuni, Chatushpada and Naga. */
function karanaAt(half: number): number {
  if (half === 0) return 0;
  if (half >= 57) return half - 56;
  return 4 + ((half - 1) % 7);
}

export function elongationAt(date: Date): number {
  const jd = toJulianDay(date);
  return normalizeAngle(calculateMoonLongitude(jd) - calculateSunLongitude(jd));
}

export function limbsAt(date: Date): Limbs {
  const jd = toJulianDay(date);
  const [sun, moon] = [calculateSunLongitude(jd), calculateMoonLongitude(jd)];
  const apart = normalizeAngle(moon - sun);
  const siderealMoon = tropicalToSidereal(moon, jd);
  const quarter = Math.floor(siderealMoon / (360 / 108));
  return {
    tithi: Math.floor(apart / 12),
    nakshatra: Math.floor(quarter / 4),
    pada: (quarter % 4) + 1,
    yoga: Math.floor(normalizeAngle(tropicalToSidereal(sun, jd) + siderealMoon) / (360 / 27)),
    karana: karanaAt(Math.floor(apart / 6)),
  };
}

export const limbNames = (limbs: Limbs) => ({
  tithi: TITHIS[limbs.tithi], nakshatra: NAKSHATRAS[limbs.nakshatra], yoga: YOGAS[limbs.yoga], karana: KARANAS[limbs.karana],
});

/** Cuts a span wherever any limb changes, to the minute. */
export function splitByLimbs({ start, end }: Span): (Span & { limbs: Limbs })[] {
  const keys = ['tithi', 'nakshatra', 'pada', 'yoga', 'karana'] as const;
  const cuts = new Set<number>([start.getTime(), end.getTime()]);
  // No limb changes twice within an hour, so each hour is searched once for each limb.
  for (let from = start.getTime(); from < end.getTime(); from += 60 * MINUTE) {
    const to = Math.min(from + 60 * MINUTE, end.getTime());
    const [a, b] = [limbsAt(new Date(from)), limbsAt(new Date(to))];
    for (const key of keys) {
      if (a[key] === b[key]) continue;
      let [low, high] = [from, to];
      while (high - low > MINUTE / 2) {
        const middle = (low + high) / 2;
        if (limbsAt(new Date(middle))[key] === a[key]) low = middle; else high = middle;
      }
      cuts.add(high);
    }
  }
  const times = [...cuts].sort((x, y) => x - y);
  return times.slice(1).map((to, i) => ({
    start: new Date(times[i]), end: new Date(to), limbs: limbsAt(new Date((times[i] + to) / 2)),
  }));
}

/** Local midnight at the start of a day. */
export const midnight = ({ year, month, day }: Day, timezone: number) => new Date(Date.UTC(year, month - 1, day) - timezone * 3_600_000);

/** The calendar day at a place, at a given moment. */
export function dayAt(date: Date, timezone: number): Day {
  const local = new Date(date.getTime() + timezone * 3_600_000);
  return { year: local.getUTCFullYear(), month: local.getUTCMonth() + 1, day: local.getUTCDate() };
}

export const addDays = ({ year, month, day }: Day, n: number): Day => {
  const d = new Date(Date.UTC(year, month - 1, day + n));
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() };
};

export const weekdayOf = ({ year, month, day }: Day) => WEEKDAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];

/** Sunrise and sunset by the NOAA method, good to a minute or two in India. */
export function sunTimes(day: Day, { latitude, longitude, timezone }: Place): { sunrise: Date; sunset: Date } {
  const rad = Math.PI / 180;
  const T = (dateToJulianDay(day.year, day.month, day.day, 0, 0, 0) - J2000) / 36525;
  const L0 = normalizeAngle(280.46646 + 36000.76983 * T);
  const M = normalizeAngle(357.52911 + 35999.05029 * T) * rad;
  const e = 0.016708634 - 0.000042037 * T;
  const C = Math.sin(M) * (1.914602 - T * 0.004817) + Math.sin(2 * M) * (0.019993 - T * 0.000101) + Math.sin(3 * M) * 0.000289;
  const omega = (125.04 - 1934.136 * T) * rad;
  const lambda = (L0 + C - 0.00569 - 0.00478 * Math.sin(omega)) * rad;
  const tilt = (23.439291 - 0.0130042 * T + 0.00256 * Math.cos(omega)) * rad;
  const dec = Math.asin(Math.sin(tilt) * Math.sin(lambda));
  const y = Math.tan(tilt / 2) ** 2;
  const L = L0 * rad;
  const equation = (4 / rad) * (y * Math.sin(2 * L) - 2 * e * Math.sin(M) + 4 * e * y * Math.sin(M) * Math.cos(2 * L)
    - 0.5 * y * y * Math.sin(4 * L) - 1.25 * e * e * Math.sin(2 * M));
  const cosHA = Math.cos(90.833 * rad) / (Math.cos(latitude * rad) * Math.cos(dec)) - Math.tan(latitude * rad) * Math.tan(dec);
  const half = 4 * (Math.acos(Math.max(-1, Math.min(1, cosHA))) / rad);
  const noon = 720 - 4 * longitude - equation + timezone * 60;
  const at = (minutes: number) => new Date(midnight(day, timezone).getTime() + Math.round(minutes) * MINUTE);
  return { sunrise: at(noon - half), sunset: at(noon + half) };
}

export interface DayParts { rahuKaal: Span; yamaganda: Span; gulika: Span; abhijit: Span; sunrise: Date; sunset: Date }

/** Daylight in eighths gives Rahu Kaal, Yamaganda and Gulika. In fifteenths, the eighth part is Abhijit. */
export function dayParts(day: Day, place: Place): DayParts {
  const { sunrise, sunset } = sunTimes(day, place);
  const light = sunset.getTime() - sunrise.getTime();
  const part = (n: number, of: number): Span => ({
    start: new Date(sunrise.getTime() + (light * n) / of), end: new Date(sunrise.getTime() + (light * (n + 1)) / of),
  });
  const { raahuKaalSlot, yamagandaSlot, gulikaSlot } = weekdayOf(day);
  return { sunrise, sunset, rahuKaal: part(raahuKaalSlot, 8), yamaganda: part(yamagandaSlot, 8), gulika: part(gulikaSlot, 8), abhijit: part(7, 15) };
}

export interface LunarMonth {
  /** 0 Chaitra to 11 Phalguna, counted from new moon to new moon. */
  index: number;
  /** An extra month, in which the Sun does not change sign. */
  adhika: boolean;
}

const siderealSun = (date: Date) => {
  const jd = toJulianDay(date);
  return Math.floor(tropicalToSidereal(calculateSunLongitude(jd), jd) / 30);
};

function newMoonNear(guess: number): Date {
  let time = guess;
  for (let i = 0; i < 8; i++) {
    const apart = elongationAt(new Date(time));
    time -= ((apart > 180 ? apart - 360 : apart) / 12.19) * DAY_MS;
  }
  return new Date(time);
}

export function lunarMonthAt(date: Date): LunarMonth {
  const start = newMoonNear(date.getTime() - (elongationAt(date) / 12.19) * DAY_MS);
  const sign = siderealSun(start);
  return { index: (sign + 1) % 12, adhika: siderealSun(newMoonNear(start.getTime() + 29.53 * DAY_MS)) === sign };
}

export const sunSignAt = siderealSun;
