/**
 * The calculators are only as good as the sky underneath them.
 *
 * Until 2026-12-28 Mercury to Saturn were taken from orbital elements fixed to the year 2000 and never
 * carried to the date of birth, so they stood up to a degree out and 5.9% of charts had a planet in the
 * wrong sign. These figures come from Swiss Ephemeris, not from this code, so the engine cannot
 * agree with itself and pass.
 */
import { describe, expect, it } from 'vitest';
import reference from './fixtures/swiss-ephemeris.json';
import { calculateFullChart, type BirthDetails } from '../lib/astrology';
import { getSignIngresses, getSiderealSign } from '../lib/astrology/engine/transits';
import { calculateAntardashas, calculateMahadashas } from '../lib/astrology/engine/dasha';
import { VIMSHOTTARI_ORDER } from '../lib/astrology/constants';

const gap = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180);
const birth = (b: number[]): BirthDetails => ({
  year: b[0], month: b[1], day: b[2], hour: b[3], minute: b[4], latitude: b[5], longitude: b[6], timezone: b[7],
});
const DAY = 86_400_000;

describe('birth charts agree with Swiss Ephemeris', () => {
  const charts = reference.charts.map((ref) => ({ ref, chart: calculateFullChart(birth(ref.b)) }));

  it('places every planet and the rising degree within 0.01 degrees', () => {
    const wrong = charts.flatMap(({ ref, chart }) => [
      ...Object.entries(ref.lon).map(([planet, lon]) => ({ b: ref.b, planet, off: gap(chart.planets[planet].longitude, lon) })),
      { b: ref.b, planet: 'ascendant', off: gap(chart.ascendant, ref.asc) },
    ]).filter((x) => x.off > 0.01);
    expect(wrong).toEqual([]);
  });

  it('never puts a planet in the wrong sign', () => {
    const wrong = charts.flatMap(({ ref, chart }) => Object.entries(ref.lon)
      .filter(([planet, lon]) => Math.floor(chart.planets[planet].longitude / 30) !== Math.floor(lon / 30) && Math.min(lon % 30, 30 - (lon % 30)) > 0.01)
      .map(([planet]) => [ref.b, planet]));
    expect(wrong).toEqual([]);
  });

  it('knows which planets are retrograde', () => {
    const wrong = charts.flatMap(({ ref, chart }) => ['mercury', 'venus', 'mars', 'jupiter', 'saturn']
      .filter((p) => !(ref.near as string[]).includes(p) && chart.planets[p].retrograde !== (ref.retro as string[]).includes(p))
      .map((p) => [ref.b, p]));
    expect(wrong).toEqual([]);
  });
});

describe('sign changes are the real ones, with every retrograde return', () => {
  for (const planet of ['saturn', 'jupiter'] as const) {
    it(`${planet}, 1950 to 2060`, () => {
      const ours = getSignIngresses(planet, new Date('1950-01-01T00:00Z'), new Date('2060-01-01T00:00Z'));
      const ref = reference.ingress[planet] as [string, number][];
      expect(ours.map((i) => i.sign)).toEqual(ref.map(([, sign]) => sign));
      const late = ours.filter((i, n) => Math.abs(i.date.getTime() - new Date(ref[n][0]).getTime()) > DAY / 2);
      expect(late).toEqual([]);
    });
  }

  it('has Saturn enter Pisces on 29 March 2025, not in December 2024', () => {
    expect(getSiderealSign('saturn', new Date('2025-03-01T00:00Z'))).toBe(10);
    expect(getSiderealSign('saturn', new Date('2025-04-05T00:00Z'))).toBe(11);
  });
});

describe('dasha sub-periods in the period running at birth', () => {
  it('counts from when that period truly began, before birth', () => {
    // Moon 3/4 through Ashwini: Ketu's 7 years are 5.25 years old at birth, so its first sub-periods are over.
    const born = new Date(2000, 0, 1);
    const [first] = calculateMahadashas((360 / 27) * 0.75, born);
    const subs = calculateAntardashas(first, VIMSHOTTARI_ORDER);
    expect(first.planet).toBe('ketu');
    expect(subs[0].planet).not.toBe('ketu');
    expect(subs[0].startDate.getTime()).toBe(born.getTime());
    expect(subs.at(-1)!.planet).toBe('mercury');
    expect(Math.abs(subs.at(-1)!.endDate.getTime() - first.endDate.getTime())).toBeLessThan(1000);
    // Mercury's share of Ketu is 7 x 17 / 120 years, whatever part of Ketu was left at birth.
    const last = subs.at(-1)!;
    expect((last.endDate.getTime() - last.startDate.getTime()) / DAY / 365.25).toBeCloseTo((7 * 17) / 120, 3);
  });
});
