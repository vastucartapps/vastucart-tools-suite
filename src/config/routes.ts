/**
 * How internal addresses are formed. Links and the middleware both read this file, so a link can never
 * point at an address the middleware is about to redirect.
 */

/** Sections that exist in English only. Their /hi/ form redirects to the English page. */
const ENGLISH_ONLY = /^\/blog(?=[/?#]|$)/;

export function isEnglishOnlyPath(path: string): boolean {
  return ENGLISH_ONLY.test(path);
}

/** The address a visitor reading in `locale` should be sent to for a bare path such as /tools/kundli. */
export function localizePath(path: string, locale: string): string {
  // External links, mailto:, tel: and #anchors pass through untouched.
  if (!path.startsWith('/')) return path;
  // English is the default and has no prefix.
  if (locale === 'en') return path;
  if (isEnglishOnlyPath(path)) return path;
  // Already prefixed.
  if (path === `/${locale}` || path.startsWith(`/${locale}/`)) return path;
  return `/${locale}${path === '/' ? '' : path}`;
}

/** A category's own page. The older /tools?category= form redirects here. */
export function toolCategoryPath(category: 'numerology' | 'astrology' | 'vastu' | 'muhurat'): string {
  return `/tools/category/${category}`;
}
