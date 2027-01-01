/**
 * The one set of number rules. Every number tool reads these, so the same person has the same numbers on
 * every page. Until 2026-12-28 twelve files each had their own, and 162 of 800 birth dates got a different
 * Life Path depending on the page.
 */

import type { BilingualText } from '@/types';
import { relationBetween, type Feeling } from '../planet-friendship';

export const PYTHAGOREAN: Readonly<Record<string, number>> = {
  A: 1, J: 1, S: 1, B: 2, K: 2, T: 2, C: 3, L: 3, U: 3, D: 4, M: 4, V: 4, E: 5, N: 5, W: 5,
  F: 6, O: 6, X: 6, G: 7, P: 7, Y: 7, H: 8, Q: 8, Z: 8, I: 9, R: 9,
};

export const CHALDEAN: Readonly<Record<string, number>> = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1, B: 2, K: 2, R: 2, C: 3, G: 3, L: 3, S: 3, D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5, U: 6, V: 6, W: 6, O: 7, Z: 7, F: 8, P: 8,
};

export const PLANET_OF: Readonly<Record<number, string>> = {
  1: 'sun', 2: 'moon', 3: 'jupiter', 4: 'rahu', 5: 'mercury', 6: 'venus', 7: 'ketu', 8: 'saturn', 9: 'mars',
};

const PLANET_NAME: Record<string, BilingualText> = {
  sun: { en: 'Sun', hi: 'सूर्य' }, moon: { en: 'Moon', hi: 'चंद्र' }, jupiter: { en: 'Jupiter', hi: 'गुरु' },
  rahu: { en: 'Rahu', hi: 'राहु' }, mercury: { en: 'Mercury', hi: 'बुध' }, venus: { en: 'Venus', hi: 'शुक्र' },
  ketu: { en: 'Ketu', hi: 'केतु' }, saturn: { en: 'Saturn', hi: 'शनि' }, mars: { en: 'Mars', hi: 'मंगल' },
};

const MASTER = [11, 22, 33];
const addDigits = (n: number) => [...String(n)].reduce((sum, d) => sum + Number(d), 0);

/** Adds the digits until one is left. 11, 22 and 33 are kept when `keepMaster` is set. */
export function reduce(n: number, keepMaster = false): number {
  let value = n;
  while (value > 9 && !(keepMaster && MASTER.includes(value))) value = addDigits(value);
  return value;
}

export const isMaster = (n: number) => MASTER.includes(n);

/** Mulank, the birth-day number: 1 to 9. */
export const mulankOf = (day: number) => reduce(day);

/** Bhagyank, the Life Path: day, month and year are each reduced, then added. Master numbers are kept. */
export const lifePathOf = (day: number, month: number, year: number) =>
  reduce(reduce(day, true) + reduce(month, true) + reduce(year, true), true);

export interface BirthNumbers { mulank: number; lifePath: number }

/** From a date picked on screen, read in the reader's own calendar. Never through toISOString, which is a day early in India. */
export const birthNumbers = (date: Date): BirthNumbers => ({
  mulank: mulankOf(date.getDate()),
  lifePath: lifePathOf(date.getDate(), date.getMonth() + 1, date.getFullYear()),
});

/** The same from 'YYYY-MM-DD'. */
export function birthNumbersFromText(text: string): BirthNumbers {
  const [year, month, day] = text.split('-').map(Number);
  return { mulank: mulankOf(day), lifePath: lifePathOf(day, month, year) };
}

/** False for a date that is not in the calendar, such as 31 February. */
export function isRealDate(text: string): boolean {
  const [year, month, day] = text.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return year >= 1000 && date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

export const planetNameOf = (n: number): BilingualText => PLANET_NAME[PLANET_OF[reduce(n)]];

export const toDateText = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

/** Personal year, 1 to 9: birth day and month added to the calendar year. */
export const personalYearOf = (day: number, month: number, year: number) => reduce(reduce(day) + reduce(month) + reduce(year));

/** Capital letters A to Z only, with accents removed: José counts as JOSE. */
export const lettersOf = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z]/g, '');

/** Digits, with Hindi numerals read as ordinary ones. */
export const digitsOf = (text: string) => text.replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x966)).replace(/\D/g, '');

export const sumLetters = (text: string, table: Readonly<Record<string, number>>) =>
  [...lettersOf(text)].reduce((sum, letter) => sum + table[letter], 0);

export const relationOfNumbers = (a: number, b: number): Feeling => relationBetween(PLANET_OF[reduce(a)], PLANET_OF[reduce(b)]);

export const friendsOf = (n: number) => [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((other) => relationOfNumbers(n, other) === 'friend');
export const enemiesOf = (n: number) => [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((other) => relationOfNumbers(n, other) === 'enemy');

export type RatingLevel = 'excellent' | 'good' | 'average' | 'challenging';

/** A rating the reader can count for themselves: every point has a reason beside it. */
export interface Rating {
  points: number;
  outOf: number;
  level: RatingLevel;
  reasons: BilingualText[];
}

export const levelOf = (points: number, outOf: number): RatingLevel => {
  const share = points / outOf;
  return share >= 0.95 ? 'excellent' : share >= 0.75 ? 'good' : share >= 0.5 ? 'average' : 'challenging';
};

const FEELING_TEXT: Record<Feeling, BilingualText> = {
  friend: { en: 'friendly to', hi: 'का मित्र है' },
  neutral: { en: 'neutral to', hi: 'के प्रति सम है' },
  enemy: { en: 'unfriendly to', hi: 'का शत्रु है' },
};
export const POINTS: Record<Feeling, number> = { friend: 2, neutral: 1, enemy: 0 };

/** `whose` is left out when the other number belongs to the reader, and set when `what` already says whose it is. */
export type Compared = BilingualText & { whose?: 'someone else' };

function compare(n: number, other: number, what: Compared) {
  const feeling = relationOfNumbers(n, other);
  return {
    points: POINTS[feeling],
    reason: {
      en: `${reduce(n)} (${planetNameOf(n).en}) is ${FEELING_TEXT[feeling].en} ${what.whose ? '' : 'your '}${what.en} ${other} (${planetNameOf(other).en}): ${POINTS[feeling]} of 2`,
      hi: `${reduce(n)} (${planetNameOf(n).hi}) ${what.whose ? '' : 'आपके '}${what.hi} ${other} (${planetNameOf(other).hi}) ${FEELING_TEXT[feeling].hi}: 2 में से ${POINTS[feeling]}`,
    },
  };
}

/** Any number of comparisons made into one rating. `base` is where the count begins. */
export function rateCompared(pairs: { n: number; number: number; what: Compared }[], base = 0): Rating {
  const compared = pairs.map((pair) => compare(pair.n, pair.number, pair.what));
  const points = base + compared.reduce((sum, c) => sum + c.points, 0);
  const outOf = base + 2 * pairs.length;
  return { points, outOf, level: levelOf(points, outOf), reasons: compared.map((c) => c.reason) };
}

/** Friend 2, neutral 1, unfriendly 0, for the number against each of the others; 1 to begin with. */
export const rateAgainst = (n: number, others: { number: number; what: Compared }[]): Rating =>
  rateCompared(others.map((other) => ({ n, ...other })), 1);

export const MULANK: BilingualText = { en: 'birth number', hi: 'मूलांक' };
export const BHAGYANK: BilingualText = { en: 'Life Path', hi: 'भाग्यांक' };

/**
 * A number set against its owner's Mulank and Life Path: up to 2 points each, and 1 for being asked. Used
 * for names, houses, phones, accounts and vehicles alike.
 */
export const rateForPerson = (n: number, person: BirthNumbers): Rating =>
  rateAgainst(n, [{ number: person.mulank, what: MULANK }, { number: person.lifePath, what: BHAGYANK }]);

/** The numbers 1 to 9 that suit a person: those rated 4 or 5, or the best there are when none reaches 4. */
export function suitedNumbers(person: BirthNumbers): number[] {
  const rated = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({ n, points: rateForPerson(n, person).points }));
  const best = Math.max(...rated.map((r) => r.points));
  return rated.filter((r) => r.points >= Math.min(4, best)).sort((a, b) => b.points - a.points || a.n - b.n).map((r) => r.n);
}
