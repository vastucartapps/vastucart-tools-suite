/**
 * Sade Sati named dates from an average of 2.45 years a sign. On 2026-12-28 that put Saturn's entry into
 * Pisces three months early and never showed a retrograde return, so people were told the wrong phase.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { analyseSadeSati, getSadeSatiPeriods } from '../lib/astrology/data/sadesati-data';
import { getSignStays } from '../lib/astrology/engine/transits';
import { SATURN_SIGNS } from '../content/saturn-signs';

const day = (d: Date) => d.toISOString().slice(0, 10);
const AQUARIUS = 10;
const PISCES = 11;

describe('Sade Sati follows Saturn itself', () => {
  it('gives an Aquarius moon the real start, returns and end', () => {
    const { current, phase } = analyseSadeSati(AQUARIUS, new Date('2026-12-28T00:00Z'));
    expect(phase).toBe('setting');
    expect(day(current!.start)).toBe('2020-01-24');
    // Aries, June to October 2027, then back into Pisces: it is not over in June.
    expect(day(current!.end)).toBe('2028-02-23');
    expect(current!.stays.map((s) => s.phase)).toEqual(['rising', 'peak', 'rising', 'peak', 'setting', 'setting']);
  });

  it('says a pause is a pause, not the end', () => {
    const paused = analyseSadeSati(AQUARIUS, new Date('2027-08-01T00:00Z'));
    expect(paused.phase).toBe('none');
    expect(paused.current).not.toBeNull();
    expect(day(paused.resumes!)).toBe('2027-10-20');
  });

  it('never offers a next period that has already begun', () => {
    for (let moon = 0; moon < 12; moon++) for (const y of [2024, 2026, 2027, 2029, 2035, 2050]) {
      const now = new Date(Date.UTC(y, 6, 1));
      const { current, next } = analyseSadeSati(moon, now);
      expect(next.start.getTime()).toBeGreaterThan(now.getTime());
      if (current) expect(next.start.getTime()).toBeGreaterThan(current.end.getTime());
      expect(next.stays.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('finds two to four periods in a hundred years, each six to nine years long', () => {
    for (let moon = 0; moon < 12; moon++) {
      const periods = getSadeSatiPeriods(moon, new Date('1970-01-01T00:00Z'), new Date('2070-01-01T00:00Z'));
      expect(periods.length).toBeGreaterThanOrEqual(2);
      expect(periods.length).toBeLessThanOrEqual(4);
      for (const p of periods) {
        const years = (p.end.getTime() - p.start.getTime()) / 31_557_600_000;
        expect(years).toBeGreaterThan(6);
        expect(years).toBeLessThan(9);
      }
    }
  });

  it('names Saturn in Pisces for the moon signs it really touches', () => {
    expect([9, 10, 11, 0, 1].map((m) => analyseSadeSati(m, new Date('2026-06-01T00:00Z')).phase)).toEqual(['none', 'setting', 'peak', 'rising', 'none']);
    expect(PISCES).toBe(11);
  });

  it('shows the article the same dates the sky gives', () => {
    const NAMES = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
    const india = (d: Date) => day(new Date(d.getTime() + 5.5 * 3_600_000));
    const stays = getSignStays('saturn', new Date('2025-01-01T00:00Z'), new Date('2034-01-01T00:00Z')).slice(1, 1 + SATURN_SIGNS.length);
    expect(SATURN_SIGNS).toEqual(stays.map((s) => ({
      sign: NAMES[s.sign], from: india(s.start), to: india(s.end), moon: [11, 0, 1].map((n) => NAMES[(s.sign + n) % 12]).join(', '),
    })));
  });

  it('does not type Saturn dates by hand in the article', () => {
    const post = readFileSync('src/components/blog/posts/sade-sati-post.tsx', 'utf8');
    expect(post).not.toMatch(/(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) 20[2-3]\d/);
  });
});
