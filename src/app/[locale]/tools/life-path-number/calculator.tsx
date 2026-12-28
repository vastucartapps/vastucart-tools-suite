'use client';

import { useState } from 'react';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { reduce } from '@/lib/numerology/core';
import { Calculator, RefreshCw } from 'lucide-react';

import { LIFE_PATH_NUMBERS } from '@/lib/numerology/life-path-pages';
import { ToolLayout } from '@/components/tools/tool-layout';
import { Button } from '@/components/ui/button';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import {
  ResultCard,
  TraitList,
  CompatibilityBadges,
  CelebrityList,
} from '@/components/tools/result-display';
import { CalculationSteps } from '@/components/tools/calculation-steps';
import { ShareResult } from '@/components/tools/share-result';
import { EducationalSection } from '@/components/tools/educational-section';
import { RelatedToolsSection, RelatedTool } from '@/components/tools/related-tools-section';
import { HeroResultCard } from '@/components/ui/hero-result-card';
import { SectionCard } from '@/components/ui/section-card';

import { calculateLifePath, getLifePathMeaning } from '@/lib/numerology/life-path';
import { getCelebritiesByLifePath } from '@/lib/data/celebrities';
import type { LifePathResult, LifePathMeaning } from '@/types';

interface LifePathCalculatorProps {
  locale: string;
}

export function LifePathCalculator({ locale }: LifePathCalculatorProps) {
  const t = useTranslations('tools.numerology.lifePathNumber');
  const tCommon = useTranslations('common');

  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [result, setResult] = useState<LifePathResult | null>(null);
  const [meaning, setMeaning] = useState<LifePathMeaning | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = () => {
    setError(null);

    // Validate input
    if (!birthDate) {
      setError(locale === 'en' ? 'Please select your birth date' : 'कृपया अपनी जन्म तिथि चुनें');
      return;
    }

    setIsCalculating(true);

    // Simulate calculation delay for effect
    setTimeout(() => {
      const day = birthDate.getDate();
      const month = birthDate.getMonth() + 1;
      const year = birthDate.getFullYear();

      const calcResult = calculateLifePath(day, month, year);
      const calcMeaning = getLifePathMeaning(calcResult.lifePathNumber);

      setResult(calcResult);
      setMeaning(calcMeaning);
      setIsCalculating(false);
    }, 500);
  };

  const handleReset = () => {
    setBirthDate(null);
    setResult(null);
    setMeaning(null);
    setError(null);
  };

  // Build calculation steps for display
  const getCalculationSteps = () => {
    if (!result) return [];

    return [
      {
        step: 1,
        title: locale === 'en' ? 'Reduce Day' : 'दिन को कम करें',
        calculation: result.calculationSteps.day.steps.join(' → '),
        result: result.calculationSteps.day.reduced,
      },
      {
        step: 2,
        title: locale === 'en' ? 'Reduce Month' : 'माह को कम करें',
        calculation: result.calculationSteps.month.steps.join(' → '),
        result: result.calculationSteps.month.reduced,
      },
      {
        step: 3,
        title: locale === 'en' ? 'Reduce Year' : 'वर्ष को कम करें',
        calculation: result.calculationSteps.year.steps.join(' → '),
        result: result.calculationSteps.year.reduced,
      },
      {
        step: 4,
        title: locale === 'en' ? 'Sum & Final Reduction' : 'योग और अंतिम कमी',
        calculation: `${result.calculationSteps.day.reduced} + ${result.calculationSteps.month.reduced} + ${result.calculationSteps.year.reduced} = ${result.calculationSteps.final.sum} → ${result.calculationSteps.final.steps.join(' → ')}`,
        result: result.lifePathNumber,
      },
    ];
  };

  // Get educational content
  const educational = t.raw('educational') as { title: string; content: string[] };
  const relatedTools = t.raw('relatedTools') as RelatedTool[];

  return (
    <ToolLayout
      title={t('title')}
      description={t('subtitle')}
      icon="" iconName="Hash"
      category="numerology"
      categoryLabel={locale === 'en' ? 'Numerology' : 'अंकशास्त्र'}
    >
      {/* Input Form */}
      <SectionCard
        title={locale === 'en' ? 'Enter Your Birth Date' : 'अपनी जन्म तिथि दर्ज करें'}
        icon={<Calculator className="w-5 h-5 text-deepteal-600" />}
        accentBorder="gradient"
        className="mb-8"
      >
        <div className="mb-6">
          <BirthDatePicker
            label={locale === 'en' ? 'Date of Birth' : 'जन्म तिथि'}
            value={birthDate}
            onChange={setBirthDate}
            locale={locale as 'en' | 'hi'}
            minYear={1900}
            maxYear={new Date().getFullYear()}
            required
            error={error || undefined}
          />
        </div>

        <div className="flex gap-3">
          <Button
            onClick={handleCalculate}
            isLoading={isCalculating}
            leftIcon={<Calculator className="w-5 h-5" />}
          >
            {tCommon('calculate')}
          </Button>
          {result && (
            <Button
              variant="secondary"
              onClick={handleReset}
              leftIcon={<RefreshCw className="w-5 h-5" />}
            >
              {tCommon('reset')}
            </Button>
          )}
        </div>
      </SectionCard>

      {/* Educational Section (shown when no result yet) */}
      {!result && (
        <EducationalSection
          title={educational.title}
          content={educational.content}
          blogLink="/blog/life-path-number-calculator-soul-purpose"
          blogLinkText={locale === 'hi' ? 'पूरी गाइड पढ़ें' : 'Read Complete Guide'}
        />
      )}

      {/* Results */}
      {result && meaning && (
        <div className="animate-fade-in-up">
            {/* Main Result */}
            <HeroResultCard
              title={meaning.title[locale as 'en' | 'hi']}
              subtitle={t('results.yourNumber')}
              
              colorScheme="warmaccent"
              className="mb-6"
            >
              <div className="text-center mb-4">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30 mb-3">
                  <span className="text-5xl font-bold text-white">{result.lifePathNumber}</span>
                </div>
                {result.isMasterNumber && (
                  <p className="text-white/90 text-sm">
                    {locale === 'en' ? 'Master Number' : 'मास्टर नंबर'}
                  </p>
                )}
                <p className="text-white font-semibold">
                  {locale === 'hi' ? `भाग्यांक ${result.lifePathNumber} (पूरी जन्म तिथि से)` : `Life Path ${result.lifePathNumber}, from the whole date`}
                </p>
                <p className="text-white mt-1">
                  {locale === 'hi' ? `मूलांक ${reduce(result.dayNumber)} (जन्म के दिन से)` : `Mulank ${reduce(result.dayNumber)}, from the day of birth alone`}
                </p>
              </div>

              <div className="flex justify-center">
                <ShareResult
                  title={`My Life Path Number is ${result.lifePathNumber}`}
                  text={`I just discovered my Life Path Number is ${result.lifePathNumber} - ${meaning.title.en}! Calculate yours:`}
                  url={locale === 'en' ? `https://www.vastucart.in/tools/life-path-number` : `https://www.vastucart.in/${locale}/tools/life-path-number`}
                  shareLabel={tCommon('share')}
                  copiedLabel={locale === 'en' ? 'Copied!' : 'कॉपी हो गया!'}
                />
              </div>
            </HeroResultCard>

            {/* Meaning */}
            <ResultCard title={t('results.meaning')} className="mb-6">
              <p className="text-gray-700 leading-relaxed">
                {meaning.overview[locale as 'en' | 'hi']}
              </p>
            </ResultCard>

            {/* Life Phases Timeline */}
            {meaning.lifePhases && (
              <ResultCard
                title={locale === 'en' ? 'Life Phases Timeline' : 'जीवन चरण समयरेखा'}
                className="mb-6"
              >
                <div className="space-y-4">
                  <div className="border-l-4 border-green-400 pl-4">
                    <h4 className="font-semibold text-green-700 mb-1">
                      {locale === 'en' ? ' Youth (0-28 years)' : ' युवावस्था (0-28 वर्ष)'}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {meaning.lifePhases.youth[locale as 'en' | 'hi'].replace('Early years (0-28): ', '').replace('प्रारंभिक वर्ष (0-28): ', '')}
                    </p>
                  </div>
                  <div className="border-l-4 border-deepteal-400 pl-4">
                    <h4 className="font-semibold text-deepteal-700 mb-1">
                      {locale === 'en' ? ' Prime Years (29-56)' : ' प्रमुख वर्ष (29-56)'}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {meaning.lifePhases.adult[locale as 'en' | 'hi'].replace('Prime years (29-56): ', '').replace('प्रमुख वर्ष (29-56): ', '')}
                    </p>
                  </div>
                  <div className="border-l-4 border-amber-400 pl-4">
                    <h4 className="font-semibold text-amber-700 mb-1">
                      {locale === 'en' ? ' Wisdom Years (57+)' : ' ज्ञान वर्ष (57+)'}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {meaning.lifePhases.mature[locale as 'en' | 'hi'].replace('Wisdom years (57+): ', '').replace('ज्ञान वर्ष (57+): ', '')}
                    </p>
                  </div>
                </div>
              </ResultCard>
            )}

            {/* Traits */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <ResultCard title={t('results.positiveTraits')}>
                <TraitList
                  title=""
                  traits={meaning.positiveTraits.map((t) => t[locale as 'en' | 'hi'])}
                  type="positive"
                />
              </ResultCard>

              <ResultCard title={t('results.negativeTraits')}>
                <TraitList
                  title=""
                  traits={meaning.negativeTraits.map((t) => t[locale as 'en' | 'hi'])}
                  type="negative"
                />
              </ResultCard>
            </div>

            {/* Career & Compatibility */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <ResultCard title={t('results.career')}>
                <div className="flex flex-wrap gap-2">
                  {meaning.careers.map((career, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-deepteal-100 text-deepteal-800 rounded-full text-sm font-medium"
                    >
                      {career[locale as 'en' | 'hi']}
                    </span>
                  ))}
                </div>
              </ResultCard>

              <ResultCard title={t('results.compatibility')}>
                <CompatibilityBadges
                  numbers={meaning.compatibleNumbers}
                  label=""
                />
              </ResultCard>
            </div>

            {/* Love & Relationships */}
            {meaning.loveRelationships && (
              <ResultCard
                title={locale === 'en' ? ' Love & Relationships' : ' प्रेम और रिश्ते'}
                className="mb-6"
              >
                <p className="text-gray-700 leading-relaxed">
                  {meaning.loveRelationships[locale as 'en' | 'hi']}
                </p>
              </ResultCard>
            )}

            {/* Money & Work */}
            {meaning.moneyWork && (
              <ResultCard
                title={locale === 'en' ? ' Career & Money' : ' करियर और धन'}
                className="mb-6"
              >
                <p className="text-gray-700 leading-relaxed">
                  {meaning.moneyWork[locale as 'en' | 'hi']}
                </p>
              </ResultCard>
            )}

            {/* Celebrities */}
            <ResultCard title={t('results.celebrities')} className="mb-6">
              <CelebrityList
                celebrities={getCelebritiesByLifePath(result.lifePathNumber).map(c => ({
                  name: locale === 'hi' ? c.nameHi : c.name,
                  profession: locale === 'hi' ? c.professionHi : c.profession,
                }))}
                label=""
              />
            </ResultCard>

            {/* Related Tools */}
            <RelatedToolsSection
              tools={relatedTools}
              locale={locale as 'en' | 'hi'}
            />

            {/* Calculation Steps */}
            <SectionCard accentBorder="deepteal" className="mb-6">
              <CalculationSteps
                steps={getCalculationSteps()}
                showLabel={tCommon('showSteps')}
                hideLabel={tCommon('hideSteps')}
                reference="Numerology: The Complete Guide by Matthew Oliver Goodwin"
              />
            </SectionCard>
          </div>
        )}

      {/* Meaning by Number — internal link fan-out to the 12 programmatic pages */}
      <section className="mt-12">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-elevation-2 border border-deepteal-100">
          <h2 className="text-xl md:text-2xl font-bold text-deepteal-800 mb-2">
            {locale === 'hi' ? 'हर मूलांक का अर्थ पढ़ें' : 'Meaning of Each Life Path Number'}
          </h2>
          <p className="text-sm md:text-base text-gray-600 mb-6">
            {locale === 'hi'
              ? 'हर मूलांक की विस्तृत व्यक्तित्व, करियर, प्रेम और जीवन चरण जानकारी।'
              : 'Full personality, career, love, and life-phase breakdown for every Life Path Number.'}
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 md:gap-3">
            {LIFE_PATH_NUMBERS.map((num) => (
              <Link
                key={num}
                href={
                  `/tools/life-path-number/${num}`
                }
                className="aspect-square flex flex-col items-center justify-center rounded-xl bg-gradient-to-br from-deepteal-50 to-cream-50 border border-deepteal-200 hover:border-warmaccent-400 hover:shadow-md transition-all group"
              >
                <span className="text-2xl md:text-3xl font-bold text-deepteal-700 group-hover:text-warmaccent-600 transition-colors">
                  {num}
                </span>
                <span className="text-[10px] md:text-xs text-gray-500 mt-0.5">
                  {(num === 11 || num === 22 || num === 33)
                    ? (locale === 'hi' ? 'मास्टर' : 'Master')
                    : (locale === 'hi' ? 'मूलांक' : 'Life Path')}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </ToolLayout>
  );
}
