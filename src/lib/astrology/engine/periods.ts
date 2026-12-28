/**
 * Finding the dates when an area of life is active.
 *
 * Two classical tests, used together. First the Vimshottari period and sub-period: do their planets have
 * anything to do with the matter in this chart? Then the double transit: do Jupiter and Saturn both touch
 * the house or its lord at the time? Every date shown comes from one of those two, never from an average age.
 */

import { VIMSHOTTARI_ORDER } from '../constants';
import type { BirthDetails, FullChartData } from '../index';
import { calculateAntardashas, calculateMahadashas } from './dasha';
import { touchesSign } from './rules';
import { getSignStays } from './transits';

export const YEAR_MS = 365.25 * 86_400_000;
const DAY_MS = 86_400_000;

/** The moment of birth itself, whatever clock the reader's device is set to. */
export const birthInstant = (b: BirthDetails) =>
  new Date(Date.UTC(b.year, b.month - 1, b.day, b.hour, b.minute) - b.timezone * 3_600_000);

export const ageAt = (birth: Date, date: Date) => Math.floor((date.getTime() - birth.getTime()) / YEAR_MS);

export interface Span { start: Date; end: Date }

export interface SubPeriod extends Span {
  mahadasha: string;
  antardasha: string;
}

export function getSubPeriods(chart: FullChartData, birth: BirthDetails, from: Date, to: Date): SubPeriod[] {
  return calculateMahadashas(chart.moonSign.moonLongitude, birthInstant(birth))
    .filter((m) => m.endDate > from && m.startDate < to)
    .flatMap((m) => calculateAntardashas(m, VIMSHOTTARI_ORDER).map((a) => ({
      mahadasha: m.planet,
      antardasha: a.planet,
      start: a.startDate < from ? from : a.startDate,
      end: a.endDate > to ? to : a.endDate,
    })))
    .filter((s) => s.end.getTime() - s.start.getTime() > 45 * DAY_MS);
}

/** Stretches when Jupiter and Saturn each stand in, or look at, one of the signs. */
export function getDoubleTransits(signs: number[], from: Date, to: Date): Span[] {
  const active = (planet: 'jupiter' | 'saturn') => getSignStays(planet, from, to)
    .filter((stay) => signs.some((sign) => touchesSign(planet, stay.sign, sign)));
  const saturn = active('saturn');
  const spans: Span[] = [];
  for (const j of active('jupiter')) for (const s of saturn) {
    const start = j.start > s.start ? j.start : s.start;
    const end = j.end < s.end ? j.end : s.end;
    if (start >= end) continue;
    const last = spans.at(-1);
    if (last && start.getTime() - last.end.getTime() < DAY_MS) last.end = end;
    else spans.push({ start, end });
  }
  return spans;
}

export type Level = 'high' | 'medium' | 'low';

export interface ActivePeriod extends SubPeriod {
  level: Level;
  /** The months inside the sub-period when Jupiter and Saturn agree as well. */
  peak: Span | null;
  ageFrom: number;
  ageTo: number;
  score: number;
}

export interface PeriodSearch {
  chart: FullChartData;
  birth: BirthDetails;
  /** How closely each planet is tied to the matter in this chart. 3 or more is a direct tie. */
  ties: Record<string, number>;
  /** Signs that Jupiter and Saturn must touch: the house, and where its lord stands. */
  signs: number[];
  from: Date;
  to: Date;
  limit: number;
}

/** The best sub-periods in a span, in order of date. */
export function findActivePeriods({ chart, birth, ties, signs, from, to, limit }: PeriodSearch): ActivePeriod[] {
  if (from >= to) return [];
  const transits = getDoubleTransits(signs, from, to);
  const born = birthInstant(birth);
  const all = getSubPeriods(chart, birth, from, to).map((sub): ActivePeriod => {
    const peak = transits
      .map((t) => ({ start: t.start > sub.start ? t.start : sub.start, end: t.end < sub.end ? t.end : sub.end }))
      .filter((t) => t.end.getTime() - t.start.getTime() >= 60 * DAY_MS)
      .sort((a, b) => (b.end.getTime() - b.start.getTime()) - (a.end.getTime() - a.start.getTime()))[0] ?? null;
    const outer = ties[sub.mahadasha] ?? 0;
    const inner = ties[sub.antardasha] ?? 0;
    const level: Level = inner >= 3 && outer >= 2 && peak ? 'high' : inner >= 3 && (outer >= 2 || peak) ? 'medium' : 'low';
    const best = peak ?? sub;
    return {
      ...sub, level, peak,
      score: outer + 1.5 * inner + (peak ? 3 : 0),
      ageFrom: ageAt(born, best.start),
      ageTo: ageAt(born, best.end),
    };
  });
  const rank: Record<Level, number> = { high: 2, medium: 1, low: 0 };
  const byStrength = [...all].sort((a, b) => rank[b.level] - rank[a.level] || b.score - a.score || a.start.getTime() - b.start.getTime());
  const tied = byStrength.filter((p) => (ties[p.antardasha] ?? 0) >= 2).slice(0, limit);
  return (tied.length ? tied : byStrength.slice(0, 1)).sort((a, b) => a.start.getTime() - b.start.getTime());
}

/** The strongest of a set, the earlier one when two are equal. */
export function strongest(periods: ActivePeriod[]): ActivePeriod | null {
  const rank: Record<Level, number> = { high: 2, medium: 1, low: 0 };
  return periods.reduce<ActivePeriod | null>((best, p) =>
    !best || rank[p.level] > rank[best.level] || (rank[p.level] === rank[best.level] && p.score > best.score) ? p : best, null);
}

/** The month and year as a reader sees them. */
export const monthYear = (d: Date, lang: 'en' | 'hi') =>
  d.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
