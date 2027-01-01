/**
 * The one place a page's dates come from.
 *
 * The date a visitor reads, `datePublished` and `dateModified` in the structured data, and `lastmod` in the
 * sitemap all call this file, so they cannot disagree. Before it existed the sitemap gave the build time for
 * 405 of 437 pages and the question markup said 1 January 2022 on 152 of them.
 *
 * `page-dates.json` is kept by `npm run dates:write` and checked by `npm run dates:check` against the words
 * on the finished pages. Changing words without moving the date fails the check, and so does moving the date
 * without changing words. Never edit a fingerprint by hand.
 */
import record from '@/config/page-dates.json';

export interface PageDates {
  /** Day the page first went live, YYYY-MM-DD. */
  published: string;
  /** Day its words last changed, YYYY-MM-DD. */
  modified: string;
}

interface DateRecord {
  /** Day the structured data or the links of the whole site last changed. Moves `lastmod` only. */
  siteMarkup: { date: string; reason: string };
  pages: Record<string, { published: string; modified: string; words: string }>;
}

const { pages, siteMarkup } = record as DateRecord;

/** The key used in the record: the address as the visitor sees it, without the domain. */
export function datePath(locale: string, path: string): string {
  const bare = path === '/' ? '' : path;
  return (locale === 'hi' ? `/hi${bare}` : bare) || '/';
}

/** Throws for an unknown page, so a new page cannot be built without a date. */
export function pageDates(locale: string, path: string): PageDates {
  const key = datePath(locale, path);
  const entry = pages[key];
  if (!entry) throw new Error(`No date recorded for ${key}. Run "npm run dates:write" after building.`);
  return { published: entry.published, modified: entry.modified };
}

/** `lastmod`: Google counts a real change to the words, the structured data or the links. */
export function sitemapDate(locale: string, path: string): string {
  const { modified } = pageDates(locale, path);
  return modified > siteMarkup.date ? modified : siteMarkup.date;
}

/** "28 December 2026" or "28 दिसंबर 2026". Built from the parts, so no time zone can move the day. */
export function formatPageDate(date: string, locale: string): string {
  const [year, month, day] = date.split('-').map(Number);
  return new Intl.DateTimeFormat(locale === 'hi' ? 'hi-IN' : 'en-IN', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
