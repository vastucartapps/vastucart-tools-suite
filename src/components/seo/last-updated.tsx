import { formatPageDate, pageDates } from '@/lib/seo/page-dates';

/** The date a visitor reads. `data-page-date` keeps it out of the fingerprint of the page's own words. */
export function LastUpdated({ locale, path, className }: { locale: string; path: string; className?: string }) {
  const { modified } = pageDates(locale, path);
  return (
    <p data-page-date className={className ?? 'mt-6 text-sm text-[#4a332a]'}>
      {locale === 'hi' ? 'अंतिम अपडेट: ' : 'Last updated: '}
      <time dateTime={modified}>{formatPageDate(modified, locale)}</time>
    </p>
  );
}
