'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Calculator, RefreshCw, Loader2 } from 'lucide-react';

import { ToolLayout } from '@/components/tools/tool-layout';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import { TimePicker } from '@/components/ui/time-picker';
import { PlacePicker } from '@/components/ui/place-picker';
import { HeroResultCard, HeroStatCard } from '@/components/ui/hero-result-card';
import { SectionCard } from '@/components/ui/section-card';
import { ShareResult } from '@/components/tools/share-result';
import { EducationalSection } from '@/components/tools/educational-section';
import { RelatedToolsSection, RelatedTool } from '@/components/tools/related-tools-section';

import {
  calculateFullChart,
  ZODIAC_SIGNS,
  type Place,
} from '@/lib/astrology';

import { EFFECTS, REMEDIES } from '@/lib/astrology/data/pitra-dosha-data';
import { pitraOf, type Grade, type PitraResult } from '@/lib/astrology/doshas';
import { GRAHA_NAMES } from '@/lib/astrology/engine/rules';

const GRADE_NAMES: Record<Grade, { en: string; hi: string }> = {
  mild: { en: 'Mild', hi: 'हल्का' },
  moderate: { en: 'Moderate', hi: 'मध्यम' },
  severe: { en: 'Strong', hi: 'प्रबल' },
};

interface PitraDoshaCalculatorProps {
  locale: 'en' | 'hi';
}

export default function PitraDoshaCalculator({ locale }: PitraDoshaCalculatorProps) {
  const t = useTranslations('tools.astrology.pitraDosh');
  const tCommon = useTranslations('common');

  // Form state
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [birthHour, setBirthHour] = useState('12');
  const [birthMinute, setBirthMinute] = useState('00');
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  // Result state
  const [result, setResult] = useState<PitraResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = () => {
    setError(null);

    if (!birthDate) {
      setError(locale === 'en' ? 'Please select birth date' : 'कृपया जन्म तिथि चुनें');
      return;
    }

    if (!selectedPlace) {
      setError(locale === 'en' ? 'Please select a birth place' : 'कृपया जन्म स्थान चुनें');
      return;
    }

    setIsCalculating(true);

    setTimeout(() => {
      try {
        // Calculate birth chart
        const chart = calculateFullChart({
          year: birthDate.getFullYear(),
          month: birthDate.getMonth() + 1,
          day: birthDate.getDate(),
          hour: parseInt(birthHour),
          minute: parseInt(birthMinute),
          latitude: selectedPlace.lat,
          longitude: selectedPlace.lng,
          timezone: selectedPlace.tz,
        });

        setResult(pitraOf(chart));
      } catch (err) {
        setError(locale === 'en' ? 'Error calculating Pitra Dosha' : 'पितृ दोष गणना में त्रुटि');
      } finally {
        setIsCalculating(false);
      }
    }, 100);
  };

  const handleReset = () => {
    setBirthDate(null);
    setBirthHour('12');
    setBirthMinute('00');
    setSelectedPlace(null);
    setResult(null);
    setError(null);
  };

  const educational = t.raw('educational') as {
    title: string;
    content: string[];
    sections?: Array<{ heading: string; paragraphs: string[] }>;
  };
  const relatedTools = t.raw('relatedTools') as RelatedTool[];

  return (
    <ToolLayout
      title={t('title')}
      description={t('subtitle')}
      icon="" iconName="Flame"
      category="astrology"
      categoryLabel={locale === 'en' ? 'Astrology' : 'ज्योतिष'}
    >
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Input Form */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 flex items-center gap-2">
            <Calculator className="w-5 h-5" />
            {t('form.title')}
          </h2>

          <div className="space-y-6 mb-6">
            {/* Birth Date */}
            <BirthDatePicker
              label={t('form.birthDate')}
              value={birthDate}
              onChange={setBirthDate}
              locale={locale}
              required
            />

            {/* Birth Time */}
            <TimePicker
              label={t('form.birthTime')}
              hour={birthHour}
              minute={birthMinute}
              onHourChange={setBirthHour}
              onMinuteChange={setBirthMinute}
              locale={locale}
              required
            />

            {/* Birth Place */}
            <PlacePicker
              label={t('form.birthPlace')}
              value={selectedPlace}
              onChange={setSelectedPlace}
              locale={locale}
              required
              showManualInput
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <Button
              onClick={handleCalculate}
              disabled={isCalculating}
              className="flex-1 bg-gradient-to-r from-deepteal-500 to-deepteal-600 hover:from-deepteal-600 hover:to-deepteal-700"
            >
              {isCalculating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {tCommon('loading')}
                </>
              ) : (
                <>
                  <Calculator className="w-4 h-4 mr-2" />
                  {t('form.calculate')}
                </>
              )}
            </Button>
            <Button
              onClick={handleReset}
              variant="secondary"
              className="px-6"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              {tCommon('reset')}
            </Button>
          </div>

          {error && (
            <p className="mt-4 text-red-500 text-center">{error}</p>
          )}
        </Card>

        {!result && (
          <EducationalSection
            title={educational.title}
            content={educational.content}
            sections={educational.sections}
            blogLink="/blog/pitra-dosha-calculator-ancestral-karma"
            blogLinkText={locale === 'hi' ? 'पूरी गाइड पढ़ें' : 'Read Complete Guide'}
          />
        )}

        {/* Results */}
        {result && (
          <div className="animate-fade-in-up space-y-6">
              {/* Main Status Card */}
              <HeroResultCard
                title={locale === 'en' ? 'Pitra Dosha Analysis' : 'पितृ दोष विश्लेषण'}
                subtitle={locale === 'en' ? 'Ancestral Karmic Assessment' : 'पितृ कर्मिक मूल्यांकन'}
                colorScheme={result.present ? 'deepteal' : 'warmaccent'}
              >
                <div className="text-center py-6">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {result.present
                      ? (locale === 'en' ? 'Pitra Dosha is present' : 'पितृ दोष है')
                      : (locale === 'en' ? 'No Pitra Dosha' : 'पितृ दोष नहीं है')}
                  </h3>
                  <p className="text-lg text-white">
                    {result.present
                      ? (locale === 'en'
                        ? 'Your chart has the signs listed below. Tradition sees them as a debt of remembrance to the forefathers, not as a curse.'
                        : 'आपकी कुंडली में नीचे दिए संकेत हैं। परंपरा इन्हें पूर्वजों के स्मरण का ऋण मानती है, शाप नहीं।')
                      : result.lesser.length > 0
                        ? (locale === 'en'
                          ? 'None of the main signs is in your chart. A lesser sign is listed below. It is not called Pitra dosha by itself.'
                          : 'आपकी कुंडली में कोई मुख्य संकेत नहीं है। नीचे एक गौण संकेत दिया है, जिसे अकेले पितृ दोष नहीं कहते।')
                        : (locale === 'en'
                          ? 'The Sun is not with Rahu or Ketu, and Rahu is not in the 9th house.'
                          : 'सूर्य राहु या केतु के साथ नहीं है, और राहु नौवें भाव में नहीं है।')}
                  </p>
                </div>

                {result.grade && (
                  <div className="text-center mb-4">
                    <span className="px-4 py-2 rounded-full text-sm font-medium bg-white text-deepteal-800">
                      {GRADE_NAMES[result.grade][locale]}
                    </span>
                  </div>
                )}

                {/* Sun and 9th House Details */}
                <div className="grid grid-cols-2 gap-4">
                  <HeroStatCard
                    label={t('results.sunPosition')}
                    value={locale === 'en' ? `House ${result.sunHouse}` : `${result.sunHouse} भाव`}
                    subValue=""
                    colorScheme={result.present ? 'deepteal' : 'warmaccent'}
                  />
                  <HeroStatCard
                    label={t('results.ninthHouse')}
                    value={ZODIAC_SIGNS[result.ninthSign].name[locale]}
                    subValue={`${locale === 'en' ? 'Lord: ' : 'स्वामी: '}${GRAHA_NAMES[result.ninthLord][locale]}`}
                    colorScheme={result.present ? 'deepteal' : 'warmaccent'}
                  />
                </div>
              </HeroResultCard>

              {/* All Indicators */}
              {result.main.length + result.lesser.length > 0 && (
                <SectionCard title={t('results.indicators')}>
                  <div className="space-y-3">
                    {[...result.main, ...result.lesser].map((indicator) => (
                      <div
                        key={indicator.id}
                        className="bg-gray-50 rounded-lg p-4"
                      >
                        <h4 className="font-semibold text-gray-900">
                          {indicator.name[locale]}
                          {!indicator.main && (locale === 'en' ? ' (lesser sign)' : ' (गौण संकेत)')}
                        </h4>
                        <p className="text-sm text-gray-700 mt-1">
                          {indicator.description[locale]}
                        </p>
                      </div>
                    ))}
                  </div>
                </SectionCard>
              )}

              {/* Effects Section */}
              {result.present && (
                <SectionCard title={t('results.effects')}>
                  <p className="text-sm text-gray-700 mb-4">
                    {locale === 'en'
                      ? 'This is what tradition connects with the dosha. It is belief, not a forecast. For health, see a doctor.'
                      : 'परंपरा दोष को इन बातों से जोड़ती है। यह मान्यता है, भविष्यवाणी नहीं। स्वास्थ्य के लिए डॉक्टर से मिलें।'}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {EFFECTS.map((effect, idx) => (
                      <div
                        key={idx}
                        className="bg-gray-50 rounded-lg p-4"
                      >
                        <h4 className="font-semibold text-gray-900 mb-2">
                          {effect.area[locale]}
                        </h4>
                        <p className="text-sm text-gray-700">
                          {effect.effect[locale]}
                        </p>
                      </div>
                    ))}
                  </div>
                </SectionCard>
              )}

              {/* Remedies Section */}
              {result.present && (
                <SectionCard title={t('results.remedies')} accentBorder="gradient">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {REMEDIES.map((remedy) => (
                      <div
                        key={remedy.id}
                        className="bg-gradient-to-r from-deepteal-50 to-warmaccent-50 border border-deepteal-100 rounded-lg p-4"
                      >
                        <div className="flex items-start gap-3">
                          
                          <div>
                            <h4 className="font-semibold text-gray-900">
                              {remedy.name[locale]}
                            </h4>
                            <p className="text-sm text-gray-700 mt-1">
                              {remedy.description[locale]}
                            </p>
                            {remedy.timing && (
                              <p className="text-xs text-warmaccent-800 mt-2">
                                 {remedy.timing[locale]}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </SectionCard>
              )}

              {/* Share Result */}
              <SectionCard title={locale === 'en' ? 'Share Your Result' : 'परिणाम साझा करें'}>
                <ShareResult
                  title={`Pitra Dosha Check Result`}
                  text={result.present
                    ? `I checked for Pitra Dosha - ${GRADE_NAMES[result.grade ?? 'mild'].en.toLowerCase()} level. Check yours:`
                    : `No Pitra Dosha in my chart! Check yours:`}
                  url={locale === 'en' ? `https://www.vastucart.in/tools/pitra-dosha` : `https://www.vastucart.in/${locale}/tools/pitra-dosha`}
                  shareLabel={tCommon('share')}
                  copiedLabel={locale === 'en' ? 'Copied!' : 'कॉपी हो गया!'}
                />
              </SectionCard>
            </div>
          )}

        {result && (
          <RelatedToolsSection
            tools={relatedTools}
            locale={locale as 'en' | 'hi'}
          />
        )}
      </div>
    </ToolLayout>
  );
}
