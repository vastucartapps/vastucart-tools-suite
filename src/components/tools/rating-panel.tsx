import { ScoreMeter } from '@/components/tools/progress-display';
import type { Rating, RatingLevel } from '@/lib/numerology/core';

type Locale = 'en' | 'hi';

const LEVEL: Record<RatingLevel, { en: string; hi: string; tag: string }> = {
  excellent: { en: 'Excellent', hi: 'उत्कृष्ट', tag: 'text-green-800 bg-green-100' },
  good: { en: 'Good', hi: 'अच्छा', tag: 'text-deepteal-800 bg-deepteal-100' },
  average: { en: 'Average', hi: 'सामान्य', tag: 'text-amber-900 bg-amber-100' },
  challenging: { en: 'Not a good fit', hi: 'उपयुक्त नहीं', tag: 'text-red-800 bg-red-100' },
};

export const ratingLabel = (level: RatingLevel, locale: Locale) => LEVEL[level][locale];

/** The rating and the reasons it is made of, always together. */
export function RatingPanel({ rating, level, locale }: { rating: Rating | null; level: RatingLevel; locale: Locale }) {
  return (
    <div className="flex-1 text-center md:text-left">
      {rating && (
        <div className="mb-4">
          <ScoreMeter
            value={rating.points}
            max={rating.outOf}
            size="lg"
            color="auto"
            label={locale === 'en' ? `out of ${rating.outOf}` : `${rating.outOf} में से`}
            showValue
          />
        </div>
      )}
      <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${LEVEL[level].tag}`}>{LEVEL[level][locale]}</span>
      {rating && (
        <ul className="mt-4 space-y-1 text-sm text-gray-700">
          {rating.reasons.map((reason) => <li key={reason.en}>{reason[locale]}</li>)}
          <li>{locale === 'en' ? 'Every number starts with 1' : 'हर अंक 1 से शुरू होता है'}</li>
        </ul>
      )}
    </div>
  );
}
