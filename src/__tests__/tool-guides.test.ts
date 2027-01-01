import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ARTICLE, EXPLANATION, getGuide, GUIDE_SLUGS } from '@/content/tool-guides';
import { categoryGuide, allToolsGuide, DIRECTORY } from '@/content/tool-guides/directory';
import { getPostBySlug } from '@/content/blog/posts';
import { CHALDEAN, PYTHAGOREAN, reduce } from '@/lib/numerology/core';
import { calculateChildNameSuggestions } from '@/lib/numerology/childName';
import en from '@/i18n/messages/en.json';
import hi from '@/i18n/messages/hi.json';

const ROOT = 'src/app/[locale]/tools';
const folders = readdirSync(ROOT, { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== 'category' && !d.name.startsWith('[')).map((d) => d.name).sort();
const DEVANAGARI = /[\u0900-\u097F]/;

describe('the reading part of every tool page', () => {
  it('is written for every tool and placed on its page', () => {
    expect([...GUIDE_SLUGS].sort()).toEqual(folders);
    for (const slug of folders) expect(readFileSync(`${ROOT}/${slug}/page.tsx`, 'utf8'), slug).toContain(`<ToolGuide slug="${slug}"`);
  });

  it.each(folders)('%s: both languages say the same amount, with no gaps', (slug) => {
    const [e, h] = [getGuide(slug, 'en'), getGuide(slug, 'hi')];
    expect(e.tables.length).toBeGreaterThan(0);
    expect(h.sections.length).toBe(e.sections.length);
    expect(h.example?.steps.length).toBe(e.example?.steps.length);
    e.tables.forEach((table, i) => {
      expect(h.tables[i].rows.length).toBe(table.rows.length);
      for (const row of [...table.rows, ...h.tables[i].rows]) expect(row.length).toBe(table.head.length);
    });
    for (const g of [e, h]) expect(JSON.stringify(g)).not.toMatch(/undefined|NaN|\[object|Infinity/);
    expect(JSON.stringify(e)).not.toMatch(DEVANAGARI);
    for (const s of h.sections) for (const p of s.paragraphs) expect(p).toMatch(DEVANAGARI);
  });

  it('points only to explanations and articles that exist', () => {
    for (const messages of [en, hi]) for (const path of Object.values(EXPLANATION)) {
      const found = path.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown>)[k], messages) as { educational?: { title?: string } };
      expect(found.educational?.title, path).toBeTruthy();
    }
    for (const article of Object.values(ARTICLE)) expect(getPostBySlug(article), article).toBeTruthy();
  });

  it('lists every tool once on the directory pages', () => {
    expect(Object.values(DIRECTORY).flat().map((x) => x.slug).sort()).toEqual(folders);
    for (const l of ['en', 'hi'] as const) for (const g of [allToolsGuide(l), ...(['astrology', 'numerology', 'vastu', 'muhurat'] as const).map((c) => categoryGuide(c, l))]) {
      for (const t of g.tables) for (const row of t.rows) expect(row.length).toBe(t.head.length);
    }
  });
});

describe('"How we calculate" samples', () => {
  it('add up to the number they show', () => {
    let checked = 0;
    for (const slug of folders) {
      const page = readFileSync(`${ROOT}/${slug}/page.tsx`, 'utf8');
      const tiles = [...page.matchAll(/\{ ch: '(.)', val: (\d) \}/g)].map((m) => ({ ch: m[1], val: Number(m[2]) }));
      const core = page.match(/sampleCoreNumber="(\d+)"/)?.[1];
      if (!tiles.length) { expect(core, slug).toBeUndefined(); continue; }
      const sum = tiles.reduce((s, t) => s + t.val, 0);
      expect([reduce(sum), reduce(sum, true)], slug).toContain(Number(core));
      for (const t of tiles) expect([CHALDEAN[t.ch], PYTHAGOREAN[t.ch], Number(t.ch)], `${slug} ${t.ch}`).toContain(t.val);
      checked++;
    }
    expect(checked).toBeGreaterThan(5);
  });
});

it('names a parent without "your" in the baby name reasons', () => {
  const text = JSON.stringify(calculateChildNameSuggestions({ father: { day: 14, month: 5, year: 1992 }, mother: { day: 21, month: 8, year: 1990 }, childGender: 'any', desiredQualities: [] }));
  expect(text).not.toMatch(/your the |आपके (पिता|माता) के/);
});
