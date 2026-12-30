'use client';

import { useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowRight, AlertCircle, CheckCircle } from 'lucide-react';

import { ResultCard } from '@/components/tools/result-display';
import { RelatedToolsSection, RelatedTool } from '@/components/tools/related-tools-section';
import { ResultPage } from '@/components/tools/result-page';
import { SectionCard } from '@/components/ui/section-card';
import { cn } from '@/lib/utils/cn';
import { calculateLoShuGrid } from '@/lib/numerology/lo-shu';
import { textToDate, useSavedInputs } from '@/lib/tools/saved-inputs';
import { formatPageDate } from '@/lib/seo/page-dates';
import type { LoShuResult } from '@/types';
import { GRID_LABELS, LO_SHU_TOOL, type LoShuInputs } from '../inputs';

/**
 * Generates a summary analysis based on the Lo Shu Grid result
 */
function generateSummary(result: LoShuResult) {
  const { planes, arrows, grid } = result;

  // Determine strongest and weakest planes
  const planeEntries = [
    { key: 'mental', ...planes.mental },
    { key: 'emotional', ...planes.emotional },
    { key: 'practical', ...planes.practical },
  ];

  const strongestPlane = planeEntries.reduce((a, b) => a.strength > b.strength ? a : b);
  const weakestPlane = planeEntries.reduce((a, b) => a.strength < b.strength ? a : b);

  // Generate headline
  const planeNames: Record<string, { en: string; hi: string }> = {
    mental: { en: 'mental', hi: 'मानसिक' },
    emotional: { en: 'emotional', hi: 'भावनात्मक' },
    practical: { en: 'practical', hi: 'व्यावहारिक' },
  };

  let headline: { en: string; hi: string };
  if (strongestPlane.strength === weakestPlane.strength) {
    headline = {
      en: 'Balanced pattern across all planes.',
      hi: 'सभी तलों में संतुलित पैटर्न।',
    };
  } else {
    headline = {
      en: `Strong ${planeNames[strongestPlane.key].en} plane, ${planeNames[weakestPlane.key].en} plane needs support.`,
      hi: `मजबूत ${planeNames[strongestPlane.key].hi} तल, ${planeNames[weakestPlane.key].hi} तल को सहायता की आवश्यकता।`,
    };
  }

  // Determine primary strength from arrows
  const strengthBadge = arrows.present.length > 0
    ? arrows.present[0].name
    : { en: 'Adaptability', hi: 'अनुकूलनशीलता' };

  // Determine weakness based on weakest plane or arrows
  const weaknessBadge: { en: string; hi: string } = weakestPlane.strength < 50
    ? {
        mental: { en: 'Analytical thinking', hi: 'विश्लेषणात्मक सोच' },
        emotional: { en: 'Emotional expression', hi: 'भावनात्मक अभिव्यक्ति' },
        practical: { en: 'Taking action', hi: 'कार्रवाई करना' },
      }[weakestPlane.key]!
    : { en: 'Minor areas', hi: 'छोटे क्षेत्र' };

  // Determine focus area based on missing numbers
  const missingNumbers = grid.missingNumbers;
  let focusArea: { en: string; hi: string };

  if (missingNumbers.includes(2) || missingNumbers.includes(6)) {
    focusArea = { en: 'Relationships', hi: 'संबंध' };
  } else if (missingNumbers.includes(5)) {
    focusArea = { en: 'Health & Balance', hi: 'स्वास्थ्य और संतुलन' };
  } else if (missingNumbers.includes(1) || missingNumbers.includes(8)) {
    focusArea = { en: 'Career & Finance', hi: 'करियर और वित्त' };
  } else if (missingNumbers.includes(4) || missingNumbers.includes(9)) {
    focusArea = { en: 'Knowledge & Growth', hi: 'ज्ञान और विकास' };
  } else if (missingNumbers.includes(3) || missingNumbers.includes(7)) {
    focusArea = { en: 'Creativity & Expression', hi: 'रचनात्मकता और अभिव्यक्ति' };
  } else {
    focusArea = { en: 'Maintaining balance', hi: 'संतुलन बनाए रखना' };
  }

  return {
    headline,
    strengthBadge,
    weaknessBadge,
    focusArea,
  };
}

/**
 * Gets plane verdict and micro-advice based on strength percentage
 */
function getPlaneAnalysis(strength: number, planeKey: string) {
  // Determine verdict
  let verdict: { label: { en: string; hi: string }; color: string };
  if (strength >= 67) {
    verdict = {
      label: { en: 'Strong', hi: 'मजबूत' },
      color: 'bg-green-100 text-green-700'
    };
  } else if (strength >= 34) {
    verdict = {
      label: { en: 'Balanced', hi: 'संतुलित' },
      color: 'bg-deepteal-100 text-deepteal-700'
    };
  } else {
    verdict = {
      label: { en: 'Needs Support', hi: 'सहायता चाहिए' },
      color: 'bg-amber-100 text-amber-700'
    };
  }

  // Micro-advice per plane and strength level
  const advice: Record<string, Record<string, { en: string; hi: string }>> = {
    mental: {
      high: {
        en: 'Use your analytical skills; avoid overthinking.',
        hi: 'अपनी विश्लेषणात्मक क्षमताओं का उपयोग करें; अति-चिंतन से बचें।'
      },
      medium: {
        en: 'Balance logical thinking with intuition.',
        hi: 'तार्किक सोच को अंतर्ज्ञान के साथ संतुलित करें।'
      },
      low: {
        en: 'Practice puzzles and brain exercises daily.',
        hi: 'रोज़ाना पहेलियाँ और मस्तिष्क व्यायाम करें।'
      },
    },
    emotional: {
      high: {
        en: 'Channel emotions into creativity; maintain boundaries.',
        hi: 'भावनाओं को रचनात्मकता में बदलें; सीमाएं बनाए रखें।'
      },
      medium: {
        en: 'Continue nurturing relationships with open communication.',
        hi: 'खुले संवाद के साथ रिश्तों को पोषित करते रहें।'
      },
      low: {
        en: "Practice expressing feelings; don't suppress emotions.",
        hi: 'भावनाओं को व्यक्त करने का अभ्यास करें; दबाएं नहीं।'
      },
    },
    practical: {
      high: {
        en: 'Lead with action; delegate when overwhelmed.',
        hi: 'कार्य से नेतृत्व करें; जरूरत पड़ने पर काम बांटें।'
      },
      medium: {
        en: 'Set small daily goals to build momentum.',
        hi: 'गति बनाने के लिए छोटे दैनिक लक्ष्य निर्धारित करें।'
      },
      low: {
        en: 'Start with small tasks; build habits step by step.',
        hi: 'छोटे कार्यों से शुरू करें; धीरे-धीरे आदतें बनाएं।'
      },
    },
  };

  const level = strength >= 67 ? 'high' : strength >= 34 ? 'medium' : 'low';
  const microAdvice = advice[planeKey]?.[level] || advice[planeKey]?.medium;

  return { verdict, microAdvice };
}

export function LoShuResultView({ locale, heading }: { locale: 'en' | 'hi'; heading: string }) {
  const t = useTranslations('tools.numerology.loshuGrid');
  const inputs = useSavedInputs<LoShuInputs>(LO_SHU_TOOL);
  const result = useMemo(() => {
    const date = textToDate(inputs?.birthDate);
    return date ? calculateLoShuGrid(date) : null;
  }, [inputs]);
  const list = (numbers: number[]) => numbers.join(', ') || (locale === 'en' ? 'none' : 'कोई नहीं');

  return (
    <ResultPage
      tool={LO_SHU_TOOL}
      locale={locale}
      state={inputs === undefined ? 'loading' : result ? 'ready' : 'empty'}
      heading={heading}
      about={inputs && result ? formatPageDate(inputs.birthDate, locale) : undefined}
      share={result ? {
        title: heading,
        text: locale === 'en'
          ? `My Lo Shu Grid has ${list(result.grid.presentNumbers)}. Missing: ${list(result.grid.missingNumbers)}.`
          : `मेरे लो शू ग्रिड में ये अंक हैं: ${list(result.grid.presentNumbers)}। अनुपस्थित: ${list(result.grid.missingNumbers)}।`,
      } : undefined}
      topic="numerology"
    >
      {result && (
        <div>
          {/* Lo Shu Grid Visualization */}
          <SectionCard
            title={t('results.grid')}
            accentBorder="gradient"
            className="mb-6"
          >

            <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto mb-6">
              {result.grid.grid.map((row, rowIdx) =>
                row.map((cell, colIdx) => {
                  const key = `${rowIdx}-${colIdx}` as keyof typeof GRID_LABELS;
                  const label = GRID_LABELS[key];
                  const hasNumbers = cell.length > 0;
                  const isRepeating = cell.length > 1;

                  return (
                    <div
                      key={`${rowIdx}-${colIdx}`}
                      className={cn(
                        'aspect-square rounded-xl flex flex-col items-center justify-center p-3 border-2 relative',
                        hasNumbers
                          ? isRepeating
                            ? 'bg-warmaccent-50 border-warmaccent-300'
                            : 'bg-deepteal-50 border-deepteal-300'
                          : 'bg-gray-50 border-gray-200 border-dashed'
                      )}
                    >
                      {hasNumbers ? (
                        <>
                          <div className="flex gap-1">
                            {cell.map((num, idx) => (
                              <span
                                key={idx}
                                className={cn(
                                  'text-2xl font-bold',
                                  isRepeating ? 'text-warmaccent-600' : 'text-deepteal-600'
                                )}
                              >
                                {num}
                              </span>
                            ))}
                          </div>
                          {isRepeating && (
                            <span className="absolute top-1 right-1 text-xs bg-warmaccent-200 text-warmaccent-700 px-1.5 rounded">
                              x{cell.length}
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="text-2xl font-bold text-gray-400">
                          {label.num}
                        </span>
                      )}
                      <span className="text-xs text-gray-500 mt-1">
                        {label[locale]}
                      </span>
                    </div>
                  );
                })
              )}
            </div>

            {/* Legend */}
            <div className="flex justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-deepteal-50 border-2 border-deepteal-300 rounded" />
                <span>{locale === 'en' ? 'Present' : 'मौजूद'}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-warmaccent-50 border-2 border-warmaccent-300 rounded" />
                <span>{locale === 'en' ? 'Repeating' : 'दोहराया गया'}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-50 border-2 border-gray-200 border-dashed rounded" />
                <span>{locale === 'en' ? 'Missing' : 'अनुपस्थित'}</span>
              </div>
            </div>

            {/* Mulank and Bhagyank beside the square */}
            <div className="grid sm:grid-cols-2 gap-3 max-w-xl mx-auto mt-6">
              {([
                [locale === 'en' ? 'Mulank' : 'मूलांक', result.core.mulank, result.core.mulankCount],
                [locale === 'en' ? 'Bhagyank' : 'भाग्यांक', result.core.bhagyank, result.core.bhagyankCount],
              ] as [string, number, number][]).map(([name, number, count]) => (
                <div key={name} className="rounded-xl border border-deepteal-200 bg-deepteal-50 p-4 text-center">
                  <div className="font-semibold text-deepteal-800">{name} {number}</div>
                  <p className="text-sm text-gray-700 mt-1">
                    {count === 0
                      ? (locale === 'en' ? 'Not in your square, so its quality has to be practised.' : 'आपके ग्रिड में नहीं है, इसलिए इसका गुण अभ्यास से लाना होगा।')
                      : (locale === 'en' ? `In your square ${count === 1 ? 'once' : `${count} times`}, so its planet has support.` : `आपके ग्रिड में ${count} बार है, इसलिए इसके ग्रह को सहारा है।`)}
                  </p>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Quick Summary Card */}
          {(() => {
            const summary = generateSummary(result);
            return (
              <SectionCard
                title={locale === 'en' ? 'Your Pattern Overview' : 'आपका पैटर्न सारांश'}
                accentBorder="warmaccent"
                className="mb-6"
              >

                {/* Headline */}
                <p className="text-gray-700 mb-4 font-medium">
                  {summary.headline[locale]}
                </p>

                {/* Three badges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* Strength Badge */}
                  <div className="bg-green-100 rounded-xl p-3 border border-green-200">
                    <div className="text-xs text-green-600 font-medium uppercase tracking-wider mb-1">
                      {locale === 'en' ? 'Strength' : 'शक्ति'}
                    </div>
                    <div className="text-green-800 font-semibold flex items-center gap-1">
                      <CheckCircle className="w-4 h-4" />
                      {summary.strengthBadge[locale]}
                    </div>
                  </div>

                  {/* Weakness Badge */}
                  <div className="bg-amber-100 rounded-xl p-3 border border-amber-200">
                    <div className="text-xs text-amber-600 font-medium uppercase tracking-wider mb-1">
                      {locale === 'en' ? 'Growth Area' : 'विकास क्षेत्र'}
                    </div>
                    <div className="text-amber-800 font-semibold flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {summary.weaknessBadge[locale]}
                    </div>
                  </div>

                  {/* Focus Area Badge */}
                  <div className="bg-deepteal-100 rounded-xl p-3 border border-deepteal-200">
                    <div className="text-xs text-deepteal-600 font-medium uppercase tracking-wider mb-1">
                      {locale === 'en' ? 'Start With' : 'पहले इस पर ध्यान दें'}
                    </div>
                    <div className="text-deepteal-800 font-semibold flex items-center gap-1">
                      <ArrowRight className="w-4 h-4" />
                      {summary.focusArea[locale]}
                    </div>
                  </div>
                </div>
              </SectionCard>
            );
          })()}

          {/* Number Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <ResultCard title={t('results.present')}>
              <div className="flex flex-wrap gap-2">
                {result.grid.presentNumbers.length > 0 ? (
                  result.grid.presentNumbers.map((num) => (
                    <span
                      key={num}
                      className="w-10 h-10 rounded-full bg-deepteal-100 text-deepteal-700 font-bold flex items-center justify-center"
                    >
                      {num}
                    </span>
                  ))
                ) : (
                  <span className="text-gray-500">{locale === 'en' ? 'None' : 'कोई नहीं'}</span>
                )}
              </div>
            </ResultCard>

            <ResultCard title={t('results.missing')}>
              <div className="flex flex-wrap gap-2">
                {result.grid.missingNumbers.length > 0 ? (
                  result.grid.missingNumbers.map((num) => (
                    <span
                      key={num}
                      className="w-10 h-10 rounded-full bg-gray-200 text-gray-600 font-bold flex items-center justify-center"
                    >
                      {num}
                    </span>
                  ))
                ) : (
                  <span className="text-deepteal-600 font-medium flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" />
                    {locale === 'en' ? 'All numbers present!' : 'सभी संख्याएं मौजूद!'}
                  </span>
                )}
              </div>
            </ResultCard>

            <ResultCard title={t('results.repeating')}>
              <div className="flex flex-wrap gap-2">
                {result.grid.repeatingNumbers.length > 0 ? (
                  result.grid.repeatingNumbers.map(({ number, count }) => (
                    <span
                      key={number}
                      className="px-3 py-1 bg-warmaccent-100 text-warmaccent-700 font-bold rounded-full"
                    >
                      {number} × {count}
                    </span>
                  ))
                ) : (
                  <span className="text-gray-500">
                    {locale === 'en' ? 'None' : 'कोई नहीं'}
                  </span>
                )}
              </div>
            </ResultCard>
          </div>

          {/* Arrows Analysis */}
          <SectionCard
            title={t('results.arrows')}
            accentBorder="deepteal"
            className="mb-6"
          >

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Arrows of Strength */}
              <div>
                <h3 className="font-medium text-green-700 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  {t('results.arrowsOfStrength')}
                </h3>
                {result.arrows.present.length > 0 ? (
                  <div className="space-y-3">
                    {result.arrows.present.map((arrow) => (
                      <div
                        key={arrow.id}
                        className="p-3 bg-green-50 rounded-lg border border-green-200"
                      >
                        <div className="font-medium text-green-800 mb-1">
                          {arrow.name[locale]}
                        </div>
                        <div className="text-sm text-green-600 mb-1">
                          {locale === 'en' ? 'Numbers:' : 'संख्याएं:'}{' '}
                          {arrow.numbers.join(' - ')}
                        </div>
                        <div className="text-sm text-green-700">
                          {arrow.description[locale]}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">
                    {locale === 'en'
                      ? 'No complete arrows of strength found'
                      : 'शक्ति का कोई पूर्ण तीर नहीं मिला'}
                  </p>
                )}
              </div>

              {/* Arrows of Weakness */}
              <div>
                <h3 className="font-medium text-amber-700 mb-3 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  {t('results.arrowsOfWeakness')}
                </h3>
                {result.arrows.missing.length > 0 ? (
                  <div className="space-y-3">
                    {result.arrows.missing.map((arrow) => (
                      <div
                        key={arrow.id}
                        className="p-3 bg-amber-50 rounded-lg border border-amber-200"
                      >
                        <div className="font-medium text-amber-800 mb-1">
                          {arrow.name[locale]}
                        </div>
                        <div className="text-sm text-amber-600 mb-1">
                          {locale === 'en' ? 'Missing:' : 'अनुपस्थित:'}{' '}
                          {arrow.numbers.join(' - ')}
                        </div>
                        <div className="text-sm text-amber-700">
                          {arrow.description[locale]}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">
                    {locale === 'en'
                      ? 'No arrows of weakness found - great!'
                      : 'कमजोरी का कोई तीर नहीं मिला - बहुत अच्छा!'}
                  </p>
                )}
              </div>
            </div>
          </SectionCard>

          {/* Planes Analysis */}
          <SectionCard
            title={locale === 'en' ? 'Plane Analysis' : 'तल विश्लेषण'}
            accentBorder="gradient"
            className="mb-6"
          >

            <div className="space-y-4">
              {(['mental', 'emotional', 'practical'] as const).map((planeKey) => {
                const plane = result.planes[planeKey];
                const analysis = getPlaneAnalysis(plane.strength, planeKey);
                return (
                  <div key={planeKey} className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-gray-900">
                        {plane.name[locale]}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className={cn('px-2 py-1 rounded-full text-xs font-medium', analysis.verdict.color)}>
                          {analysis.verdict.label[locale]}
                        </span>
                        <span
                          className={cn(
                            'px-2 py-1 rounded-full text-sm font-medium',
                            plane.strength >= 66
                              ? 'bg-green-100 text-green-700'
                              : plane.strength >= 33
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-red-100 text-red-700'
                          )}
                        >
                          {plane.present.length}/{plane.numbers.length}
                        </span>
                      </div>
                    </div>

                    {/* Progress bar */}
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-3">
                      <div
                        style={{ width: `${plane.strength}%` }}
                        className={cn(
                          'h-full rounded-full transition-all duration-500',
                          plane.strength >= 66
                            ? 'bg-green-500'
                            : plane.strength >= 33
                            ? 'bg-yellow-500'
                            : 'bg-red-500'
                        )}
                      />
                    </div>

                    {/* Micro-advice */}
                    <div className="bg-white rounded-lg p-3 border border-gray-200 mb-2">
                      <p className="text-sm text-gray-700 flex items-start gap-2">
                        <span className="text-deepteal-500 mt-0.5"></span>
                        {analysis.microAdvice[locale]}
                      </p>
                    </div>

                    <p className="text-xs text-gray-500">
                      {locale === 'en' ? 'Numbers:' : 'संख्याएं:'} {plane.numbers.join(', ')} |{' '}
                      {locale === 'en' ? 'Present:' : 'मौजूद:'} {plane.present.join(', ') || (locale === 'en' ? 'None' : 'कोई नहीं')}
                    </p>
                  </div>
                );
              })}
            </div>
          </SectionCard>

          {/* Remedies */}
          {result.remedies.length > 0 && (
            <SectionCard
              title={t('results.remedies')}
              accentBorder="warmaccent"
              className="mb-6"
            >

              <div className="space-y-4">
                {result.remedies.map((remedy) => (
                  <div
                    key={remedy.number}
                    className="p-4 bg-deepteal-50 rounded-xl border border-deepteal-200"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="w-10 h-10 rounded-full bg-deepteal-200 text-deepteal-700 font-bold flex items-center justify-center">
                        {remedy.number}
                      </span>
                      <div>
                        <h3 className="font-medium text-deepteal-800">
                          {locale === 'en'
                            ? `Remedies for Missing ${remedy.number}`
                            : `अनुपस्थित ${remedy.number} के लिए उपाय`}
                        </h3>
                        <p className="text-sm text-deepteal-600">
                          {locale === 'en' ? 'Colors:' : 'रंग:'}{' '}
                          {remedy.colors[locale === 'hi' ? 'hi' : 'en']}
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {remedy.remedies.map((r, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-deepteal-700"
                        >
                          <ArrowRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <span>{r[locale]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </SectionCard>
          )}

          <div className="no-print">
            <RelatedToolsSection tools={t.raw('relatedTools') as RelatedTool[]} locale={locale} />
          </div>
        </div>
      )}
    </ResultPage>
  );
}
