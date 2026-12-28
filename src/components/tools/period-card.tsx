import { GRAHA_NAMES } from '@/lib/astrology/engine/rules';
import type { ActivePeriod, Level } from '@/lib/astrology/engine/periods';
import { formatAge, formatSpan } from '@/lib/astrology/marriage-timing';

const LEVEL: Record<Level, { en: string; hi: string; box: string; tag: string }> = {
  high: { en: 'Strong', hi: 'प्रबल', box: 'bg-green-50 border-green-200', tag: 'bg-green-200 text-green-900' },
  medium: { en: 'Fair', hi: 'मध्यम', box: 'bg-yellow-50 border-yellow-200', tag: 'bg-yellow-200 text-yellow-900' },
  low: { en: 'Mild', hi: 'हल्का', box: 'bg-gray-50 border-gray-200', tag: 'bg-gray-200 text-gray-800' },
};

export const levelName = (level: Level, locale: 'en' | 'hi') => LEVEL[level][locale];

/** One dated period with its age, its planets and the reason it was chosen. */
export function PeriodCard({ period, locale }: { period: ActivePeriod & { reason: { en: string; hi: string } }; locale: 'en' | 'hi' }) {
  const { box, tag } = LEVEL[period.level];
  return (
    <div className={`p-4 rounded-lg border ${box}`}>
      <div className="flex justify-between items-start gap-3 mb-2">
        <div>
          <p className="font-semibold text-gray-900">{formatSpan(period, locale)}</p>
          <p className="text-sm text-gray-700">
            {locale === 'en' ? `Age ${formatAge(period, locale)}` : `आयु ${formatAge(period, locale)} वर्ष`}
            {' · '}
            {GRAHA_NAMES[period.mahadasha][locale]} {locale === 'en' ? 'Mahadasha' : 'महादशा'}, {GRAHA_NAMES[period.antardasha][locale]} {locale === 'en' ? 'Antardasha' : 'अंतर्दशा'}
          </p>
        </div>
        <span className={`px-2 py-1 rounded text-xs font-medium ${tag}`}>{levelName(period.level, locale)}</span>
      </div>
      <p className="text-sm text-gray-700">{period.reason[locale]}</p>
    </div>
  );
}
