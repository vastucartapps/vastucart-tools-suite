/**
 * Finding muhurats: first the season, then the hours when all five limbs are acceptable, and from those hours
 * Rahu Kaal, Yamaganda and Gulika are cut out. What is left is a real start and end time, not a fixed slot.
 */

import {
  AVOID_KARANAS, AVOID_TITHIS, AVOID_WEDDING_QUARTERS, AVOID_YOGAS, BEST_TITHIS, getMuhuratRule, HOUSE_MONTHS,
  type MuhuratRule, type MuhuratType, type Season,
} from '../data/muhurat-rules';
import { YOGAS } from '../data/panchang-data';
import { addDays, dayAt, dayParts, limbsAt, lunarMonthAt, splitByLimbs, sunSignAt, sunTimes, weekdayOf, type Day, type DayParts, type Limbs, type Place, type Span } from './panchang';
import { getSiderealLongitude } from './transits';

export type MuhuratQuality = 'excellent' | 'good' | 'average';

export interface Muhurat extends Span {
  day: Day;
  limbs: Limbs;
  quality: MuhuratQuality;
  /** Abhijit falls inside this window. */
  hasAbhijit: boolean;
  /** Bhadra or Amavasya during an Abhijit window. */
  caution: boolean;
  parts: DayParts;
}

const SHORTEST = 30 * 60_000;

/**
 * Too close to the Sun to be seen: Venus within 8 degrees, Jupiter within 11. These are the distances at which
 * the published almanac closed and reopened the seasons of 2026 and 2027, its days of rising and setting included.
 */
function isHidden(planet: 'venus' | 'jupiter', date: Date): boolean {
  const apart = Math.abs(((getSiderealLongitude(planet, date) - getSiderealLongitude('sun', date) + 540) % 360) - 180);
  return apart < (planet === 'jupiter' ? 11 : 8);
}

/** The first part of the year rule that closes this day, if any. */
export function closedSeason(date: Date, seasons: Season[]): Season | null {
  if (seasons.length === 0) return null;
  const month = lunarMonthAt(date);
  const { tithi } = limbsAt(date);
  const closed: Record<Season, () => boolean> = {
    // The Sun in Sagittarius or Pisces
    kharmas: () => [8, 11].includes(sunSignAt(date)),
    // From Shukla Ekadashi of Ashadha to Shukla Ekadashi of Kartika
    chaturmas: () => (month.index === 3 && !month.adhika && tithi >= 10) || [4, 5, 6].includes(month.index) || (month.index === 7 && tithi < 10),
    adhika: () => month.adhika,
    combust: () => isHidden('venus', date) || isHidden('jupiter', date),
    'pitru-paksha': () => month.index === 5 && tithi >= 15,
    'house-months': () => !HOUSE_MONTHS.includes(month.index),
  };
  return seasons.find((season) => closed[season]()) ?? null;
}

function suits(rule: MuhuratRule, limbs: Limbs): boolean {
  return rule.stars.includes(limbs.nakshatra)
    && !AVOID_TITHIS.includes(limbs.tithi) && !AVOID_YOGAS.includes(limbs.yoga) && !AVOID_KARANAS.includes(limbs.karana)
    && !(rule.id === 'marriage' && AVOID_WEDDING_QUARTERS.some(([star, pada]) => star === limbs.nakshatra && pada === limbs.pada));
}

/** All windows here are acceptable. The grade counts what is better than acceptable: tithi, weekday, bright fortnight. */
function gradeOf(rule: MuhuratRule, limbs: Limbs, weekday: number): MuhuratQuality {
  const best = [BEST_TITHIS.includes(limbs.tithi), rule.bestDays.includes(weekday), limbs.tithi < 15 && YOGAS[limbs.yoga].nature === 'auspicious'];
  const count = best.filter(Boolean).length;
  return count === 3 ? 'excellent' : count === 2 ? 'good' : 'average';
}

function without(span: Span, bad: Span[]): Span[] {
  return bad.reduce<Span[]>((left, b) => left.flatMap((s) => {
    if (b.end <= s.start || b.start >= s.end) return [s];
    return [{ start: s.start, end: b.start }, { start: b.end, end: s.end }].filter((x) => x.end > x.start);
  }), [span]);
}

function muhuratsOn(day: Day, rule: MuhuratRule, place: Place): Muhurat[] {
  const parts = dayParts(day, place);
  const weekday = weekdayOf(day).index;
  if (rule.avoidDays.includes(weekday)) return [];

  if (rule.id === 'abhijit') {
    const limbs = limbsAt(new Date((parts.abhijit.start.getTime() + parts.abhijit.end.getTime()) / 2));
    const caution = limbs.karana === 10 || limbs.tithi === 29;
    return [{ ...parts.abhijit, day, limbs, parts, hasAbhijit: true, caution, quality: caution ? 'average' : 'good' }];
  }
  const nextSunrise = sunTimes(addDays(day, 1), place).sunrise;
  // A day on which a season opens or closes belongs to the closed part.
  if ([parts.sunrise, nextSunrise].some((date) => closedSeason(date, rule.avoidSeasons))) return [];

  const span = { start: parts.sunrise, end: rule.atNight ? nextSunrise : parts.sunset };
  const windows: Muhurat[] = [];
  for (const piece of splitByLimbs(span)) {
    if (!suits(rule, piece.limbs)) continue;
    const quality = gradeOf(rule, piece.limbs, weekday);
    for (const free of without(piece, [parts.rahuKaal, parts.yamaganda, parts.gulika])) {
      const last = windows.at(-1);
      // A change of karana or quarter that alters nothing for the reader does not start a new window.
      if (last && last.end.getTime() === free.start.getTime() && last.quality === quality && last.limbs.tithi === piece.limbs.tithi && last.limbs.nakshatra === piece.limbs.nakshatra) {
        last.end = free.end;
      } else {
        windows.push({ ...free, day, limbs: piece.limbs, quality, parts, hasAbhijit: false, caution: false });
      }
    }
  }
  return windows
    .filter((w) => w.end.getTime() - w.start.getTime() >= SHORTEST)
    .map((w) => ({ ...w, hasAbhijit: weekday !== 3 && w.start < parts.abhijit.end && w.end > parts.abhijit.start }));
}

/** In order of date. Hours that have already passed are left out. */
export function findMuhurats(type: MuhuratType, from: Date, days: number, place: Place): Muhurat[] {
  const rule = getMuhuratRule(type);
  const first = dayAt(from, place.timezone);
  return Array.from({ length: days }, (_, i) => muhuratsOn(addDays(first, i), rule, place)).flat()
    .filter((w) => w.end.getTime() - Math.max(w.start.getTime(), from.getTime()) >= (type === 'abhijit' ? 1 : SHORTEST));
}

/** The parts of the year that close days in this search, in the order they are met. */
export function closedSeasons(type: MuhuratType, from: Date, days: number, place: Place): Season[] {
  const { avoidSeasons } = getMuhuratRule(type);
  const first = dayAt(from, place.timezone);
  const met = Array.from({ length: days }, (_, i) => closedSeason(sunTimes(addDays(first, i), place).sunrise, avoidSeasons));
  return [...new Set(met.filter((season): season is Season => season !== null))];
}
