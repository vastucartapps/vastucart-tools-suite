import type { Metadata } from 'next';

/**
 * Metadata for a tool's result page.
 *
 * The page shows one visitor's own reading and is empty for anybody else, so it must stay out of search:
 * noindex, and not in the sitemap. It is not blocked in robots.txt, because a crawler has to be able to read
 * the noindex. It names no canonical either: pointing at the tool page would say the two are the same page.
 */
export function resultMetadata(title: string): Metadata {
  return {
    title: { absolute: `${title} | VastuCart` },
    robots: { index: false, follow: true },
    alternates: { canonical: null, languages: {} },
  };
}
