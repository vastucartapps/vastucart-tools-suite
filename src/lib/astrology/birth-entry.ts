/** Turning what a reader typed into birth details, or into a plain request for what is missing. */

import { calculateMoonSign, type BirthDetails, type Place } from './index';
import { birthInstant } from './engine/periods';

export interface BirthEntry {
  /** Only the calendar day is used. */
  date: Date | null;
  /** Empty until the reader chooses. */
  hour: string;
  minute: string;
  /** The reader said they do not know it. Only offered where the Moon alone decides. */
  timeUnknown?: boolean;
  place: Place | null;
}

export type BirthReading = { birth: BirthDetails; error: null } | { birth: null; error: string };

const MISSING = {
  date: { en: 'birth date', hi: 'जन्म तिथि' },
  time: { en: 'birth time', hi: 'जन्म समय' },
  place: { en: 'birth place', hi: 'जन्म स्थान' },
};
const WHOSE = { groom: { en: "groom's ", hi: 'वर का ' }, bride: { en: "bride's ", hi: 'वधू का ' } };

export function readBirth(entry: BirthEntry, locale: 'en' | 'hi', now: Date, whose?: 'groom' | 'bride'): BirthReading {
  const { date, timeUnknown, place } = entry;
  const [hour, minute] = timeUnknown ? ['12', '00'] : [entry.hour, entry.minute];
  const ask = (what: keyof typeof MISSING): BirthReading => {
    const owner = whose ? WHOSE[whose][locale] : '';
    return { birth: null, error: locale === 'hi' ? `कृपया ${owner}${MISSING[what].hi} चुनें` : `Please choose the ${owner}${MISSING[what].en}` };
  };
  if (!date) return ask('date');
  if (hour === '' || minute === '') return ask('time');
  if (!place) return ask('place');
  const birth: BirthDetails = {
    year: date.getFullYear(), month: date.getMonth() + 1, day: date.getDate(),
    hour: Number(hour), minute: Number(minute),
    latitude: place.lat, longitude: place.lng, timezone: place.tz,
  };
  if (birthInstant(birth) > now && !(timeUnknown && birthInstant({ ...birth, hour: 0 }) <= now)) {
    return { birth: null, error: locale === 'hi' ? 'जन्म का समय अभी से पहले का होना चाहिए' : 'The birth date and time must be in the past' };
  }
  return { birth, error: null };
}

/**
 * Every Moon sign and star the birth day allows, in order. One of each means the time does not matter.
 * The Moon moves about 13 degrees a day, so there are never more than two signs or three stars.
 */
export function moonThroughDay(birth: BirthDetails) {
  const moons = Array.from({ length: 25 }, (_, hour) => calculateMoonSign({ ...birth, hour: Math.min(hour, 23), minute: hour === 24 ? 59 : 0 }));
  const unique = <T extends { index: number }>(items: T[]) => items.filter((item, i) => items.findIndex((x) => x.index === item.index) === i);
  return { signs: unique(moons.map((m) => m.sign)), stars: unique(moons.map((m) => m.nakshatra)) };
}
