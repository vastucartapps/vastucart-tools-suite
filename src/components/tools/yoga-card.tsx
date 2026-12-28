import { GRAHA_NAMES } from '@/lib/astrology/engine/rules';
import { monthYear } from '@/lib/astrology/engine/periods';
import type { Yoga, YogaStrength, YogaTime } from '@/lib/astrology/yogas';

const STRENGTH: Record<YogaStrength, { en: string; hi: string; className: string }> = {
  strong: { en: 'Strong', hi: 'बलवान', className: 'bg-warmaccent-700 text-white' },
  average: { en: 'Average', hi: 'मध्यम', className: 'bg-deepteal-700 text-white' },
  weak: { en: 'Weak', hi: 'कमज़ोर', className: 'bg-gray-600 text-white' },
};

const Line = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <p className="text-sm text-gray-800"><span className="font-semibold text-deepteal-800">{label}: </span>{children}</p>
);

/** One yoga: what was found, how strong it is, what it means and when it is active. */
export function YogaCard({ yoga, when, locale }: { yoga: Yoga; when: YogaTime | null; locale: 'en' | 'hi' }) {
  const hi = locale === 'hi';
  const strength = STRENGTH[yoga.strength];
  const period = when && [when.mahadasha, when.antardasha].map((planet) => GRAHA_NAMES[planet][locale]).join(hi ? ' में ' : ' and ');
  return (
    <div className={`p-5 rounded-xl border-l-4 shadow-sm ${yoga.category === 'challenging' ? 'border-l-warmaccent-600 bg-warmaccent-50' : 'border-l-deepteal-600 bg-deepteal-50'}`}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <h4 className="font-bold text-lg text-gray-900">{yoga.name[locale]}</h4>
        <span className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap ${strength.className}`}>{strength[locale]}</span>
      </div>
      <div className="space-y-2">
        <Line label={hi ? 'आपकी कुंडली में' : 'In your chart'}>{yoga.found[locale]}</Line>
        <Line label={hi ? 'नियम' : 'Rule'}>{yoga.rule[locale]}</Line>
        <Line label={hi ? 'अर्थ' : 'Meaning'}>{yoga.effects[locale]}</Line>
        {when && (
          <Line label={hi ? 'सक्रिय समय' : 'Active time'}>
            {hi
              ? `${when.now ? 'अभी चल रहा है' : `${monthYear(when.start, 'hi')} से`}, ${monthYear(when.end, 'hi')} तक (${period} की दशा)`
              : `${when.now ? 'running now, until' : `from ${monthYear(when.start, 'en')} to`} ${monthYear(when.end, 'en')} (${period} period)`}
          </Line>
        )}
        {yoga.remedies && <Line label={hi ? 'उपाय' : 'Remedies'}>{yoga.remedies[locale]}</Line>}
      </div>
    </div>
  );
}
