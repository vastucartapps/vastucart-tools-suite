'use client';

import { useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { Check, Shield, Sparkles, Star } from 'lucide-react';

import { Card } from '@/components/ui/card';
import { RatingPanel } from '@/components/tools/rating-panel';
import { NumberDisplay } from '@/components/tools/result-display';
import { RelatedToolsSection, RelatedTool } from '@/components/tools/related-tools-section';
import { ResultPage } from '@/components/tools/result-page';
import { CHALDEAN } from '@/lib/numerology/core';
import { analyzeVehicleNumber } from '@/lib/numerology/lucky-vehicle';
import { textToDate, useSavedInputs } from '@/lib/tools/saved-inputs';
import { VEHICLE_TOOL, isVehicleNumber, type VehicleInputs } from '../inputs';

export function VehicleResult({ locale, heading }: { locale: 'en' | 'hi'; heading: string }) {
  const t = useTranslations('tools.numerology.luckyVehicleNumber');
  const inputs = useSavedInputs<VehicleInputs>(VEHICLE_TOOL);
  const result = useMemo(
    () => (inputs && isVehicleNumber(inputs.number) ? analyzeVehicleNumber(inputs.number, textToDate(inputs.birthDate) ?? undefined) : null),
    [inputs],
  );

  return (
    <ResultPage
      tool={VEHICLE_TOOL}
      locale={locale}
      state={inputs === undefined ? 'loading' : result ? 'ready' : 'empty'}
      heading={heading}
      about={result?.vehicleNumber}
      share={result ? { title: heading, text: result.verdict[locale] } : undefined}
      topic="numerology"
    >
      {result && (
        <div className="space-y-6">
        {/* Main Result Card */}
        <Card className={`p-6 ${
          result.level === 'excellent' ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200' :
          result.level === 'good' ? 'bg-gradient-to-r from-deepteal-50 to-warmaccent-50 border-deepteal-200' :
          result.level === 'average' ? 'bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200' :
          'bg-gradient-to-r from-red-50 to-orange-50 border-red-200'
        }`}>
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Number Display */}
            <div className="text-center">
              <NumberDisplay
                number={result.totalNumber}
                label={locale === 'en' ? 'Vehicle Number' : 'वाहन अंक'}
                isMasterNumber={result.isMasterNumber}
              />
              {result.isMasterNumber && (
                <div className="mt-2 flex items-center justify-center gap-1 text-amber-600">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm font-medium">
                    {locale === 'en' ? 'Master Number' : 'मास्टर नंबर'}
                  </span>
                </div>
              )}
            </div>

            <RatingPanel rating={result.rating} level={result.level} locale={locale} />
          </div>

            <p className="mt-6 text-lg leading-relaxed text-gray-900">{result.verdict[locale]}</p>

            {/* The sum, letter by letter, so it can be checked by hand */}
            <div className="mt-6 rounded-lg bg-cream-50 p-4">
              <h2 className="mb-2 text-sm font-semibold text-gray-800">{locale === 'en' ? 'How it adds up' : 'योग कैसे बना'}</h2>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-gray-800">
                {[...result.vehicleNumber].map((mark, index) => (
                  <span key={index}>{/\d/.test(mark) ? mark : `${mark}=${CHALDEAN[mark] ?? 0}`}{index < result.vehicleNumber.length - 1 ? ' +' : ''}</span>
                ))}
                <span className="font-bold">= {result.reductionSteps.join(' → ')}</span>
              </p>
              <p className="mt-2 text-sm text-gray-600">
                {locale === 'en' ? 'Letters take their Chaldean values. Digits count as they are.' : 'अक्षरों को उनके कैल्डियन मान मिलते हैं। अंक जैसे हैं वैसे ही गिने जाते हैं।'}
              </p>
            </div>

          {/* Ruling Planet */}
          <div className="mt-4 p-3 bg-amber-100 rounded-lg">
            <p className="text-sm text-amber-800">
              <span className="font-semibold">{locale === 'en' ? 'Ruling Planet: ' : 'स्वामी ग्रह: '}</span>
              {locale === 'hi' ? result.rulingPlanet.hi : result.rulingPlanet.en}
            </p>
          </div>
        </Card>

        {/* Number Meaning */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" />
            {locale === 'en' ? `Number ${result.totalNumber} Meaning` : `अंक ${result.totalNumber} का अर्थ`}
          </h2>
          <p className="text-gray-700">
            {locale === 'hi' ? result.numberMeaning.hi : result.numberMeaning.en}
          </p>
        </Card>

        {/* Positive Attributes */}
        <Card className="p-6 bg-green-50 border-green-200">
          <h2 className="text-lg font-semibold text-green-800 mb-4 flex items-center gap-2">
            <Check className="w-5 h-5" />
            {locale === 'en' ? 'Positive Attributes' : 'सकारात्मक गुण'}
          </h2>
          <ul className="space-y-2">
            {result.positiveAttributes.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-green-700">
                <Check className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{locale === 'hi' ? item.hi : item.en}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Best Vehicle Types */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {locale === 'en' ? 'Best Vehicle Types for This Number' : 'इस अंक के लिए सर्वोत्तम वाहन प्रकार'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {result.bestVehicleTypes.map((item, idx) => (
              <div key={idx} className="p-3 bg-deepteal-50 rounded-lg border border-deepteal-200 text-center">
                <span className="text-deepteal-800 font-medium">
                  {locale === 'hi' ? item.hi : item.en}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Safety Tips */}
        <Card className="p-6 bg-deepteal-50 border-deepteal-200">
          <h2 className="text-lg font-semibold text-deepteal-800 mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5" />
            {locale === 'en' ? 'Safe Driving, Whatever the Number' : 'नंबर कोई भी हो, सुरक्षित चलाएँ'}
          </h2>
          <ul className="space-y-2">
            {result.safetyTips.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-deepteal-700">
                <Shield className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{locale === 'hi' ? item.hi : item.en}</span>
              </li>
            ))}
          </ul>
        </Card>

          <div className="no-print">
            <RelatedToolsSection tools={t.raw('relatedTools') as RelatedTool[]} locale={locale} />
          </div>
        </div>
      )}
    </ResultPage>
  );
}
