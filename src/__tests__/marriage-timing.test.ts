/**
 * The marriage tool once promised a 20 year window and, on the same screen, an age outside it. That held for
 * half of 600 test births, a third were told an age they had already passed, and 69% "arranged 100%".
 */
import { describe, expect, it } from 'vitest';
import reference from './fixtures/swiss-ephemeris.json';
import { calculateMarriageTiming, getMarriageTies, shownSpan } from '../lib/astrology/marriage-timing';
import { birthInstant, YEAR_MS } from '../lib/astrology/engine/periods';
import type { BirthDetails } from '../lib/astrology';

const NOW = new Date('2026-12-28T06:00Z');
const births: BirthDetails[] = reference.charts.map(({ b }) => ({
  year: 1975 + (b[0] % 35), month: b[1], day: Math.min(b[2], 28), hour: b[3], minute: b[4], latitude: b[5], longitude: b[6], timezone: b[7],
}));
const results = births.map((birth) => ({ birth, r: calculateMarriageTiming(birth, NOW) }));

describe('marriage timing', () => {
  it('always gives a dated period ahead of today, after the legal age', () => {
    for (const { birth, r } of results) {
      const adult = birthInstant(birth).getTime() + 21 * YEAR_MS;
      expect(r.marriageWindows.length).toBeGreaterThan(0);
      for (const w of r.marriageWindows) {
        expect(w.start.getTime()).toBeGreaterThanOrEqual(Math.max(adult, NOW.getTime()));
        expect(w.end.getTime()).toBeGreaterThan(w.start.getTime());
      }
      for (const w of r.pastWindows) expect(w.end.getTime()).toBeLessThanOrEqual(NOW.getTime());
    }
  });

  it('names periods of months or a few years, never decades', () => {
    for (const { r } of results) for (const w of r.marriageWindows) {
      expect((w.end.getTime() - w.start.getTime()) / YEAR_MS).toBeLessThan(3.4);
    }
  });

  it('shows ages that belong to the dates beside them', () => {
    for (const { birth, r } of results) for (const w of r.marriageWindows) {
      const { start, end } = shownSpan(w);
      const born = birthInstant(birth).getTime();
      expect(w.ageFrom).toBe(Math.floor((start.getTime() - born) / YEAR_MS));
      expect(w.ageTo).toBe(Math.floor((end.getTime() - born) / YEAR_MS));
      expect(r.marriageWindows).toContain(r.best);
    }
  });

  it('gives only reasons that are true of the chart', () => {
    for (const { r } of results) {
      const ties = getMarriageTies(r.chartData);
      for (const w of r.marriageWindows) {
        if (w.level !== 'low') expect(ties[w.antardasha].reduce((n, t) => n + t.points, 0)).toBeGreaterThanOrEqual(3);
        expect(w.reason.en.includes('and Saturn both support')).toBe(w.peak !== null);
      }
    }
  });

  it('does not tell nearly everyone the same thing', () => {
    const share = (pick: (r: (typeof results)[number]['r']) => string) => {
      const n: Record<string, number> = {};
      for (const { r } of results) n[pick(r)] = (n[pick(r)] ?? 0) + 1;
      return Math.max(...Object.values(n)) / results.length;
    };
    expect(share((r) => r.marriageType.type)).toBeLessThan(0.6);
    expect(share((r) => r.best.level)).toBeLessThan(0.9);
  });

  it('claims no percentage anywhere', () => {
    for (const { r } of results.slice(0, 60)) expect(JSON.stringify([r.summary, r.marriageWindows, r.marriageType, r.delayFactors, r.partnerIndications])).not.toMatch(/%/);
  });

  it('keeps the worked example on the page true', () => {
    const r = calculateMarriageTiming({ year: 1996, month: 8, day: 14, hour: 7, minute: 20, latitude: 26.9124, longitude: 75.7873, timezone: 5.5 }, NOW);
    const first = r.marriageWindows[0];
    expect([r.chartData.lagna.sign.name.en, r.seventhHouse.sign.name.en, r.seventhHouse.lord]).toEqual(['Leo', 'Aquarius', 'saturn']);
    expect([first.mahadasha, first.antardasha, first.level]).toEqual(['venus', 'mercury', 'high']);
    expect([first.peak!.end, first.end].map((d) => d.toISOString().slice(0, 7))).toEqual(['2027-06', '2028-08']);
  });
});
