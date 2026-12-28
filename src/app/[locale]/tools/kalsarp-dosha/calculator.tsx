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
import { SectionCard, SectionInfoRow } from '@/components/ui/section-card';
import { ShareResult } from '@/components/tools/share-result';
import { EducationalSection } from '@/components/tools/educational-section';
import { RelatedToolsSection, RelatedTool } from '@/components/tools/related-tools-section';

import {
  calculateFullChart,
  type Place,
} from '@/lib/astrology';

import { REMEDIES } from '@/lib/astrology/data/kalsarp-data';
import { kalsarpOf, type Grade, type KalsarpResult } from '@/lib/astrology/doshas';
import { GRAHA_NAMES } from '@/lib/astrology/engine/rules';

const GRADE_NAMES: Record<Grade, { en: string; hi: string }> = {
  mild: { en: 'Mild', hi: 'हल्का' },
  moderate: { en: 'Moderate', hi: 'मध्यम' },
  severe: { en: 'Strong', hi: 'प्रबल' },
};

interface KalsarpCalculatorProps {
  locale: 'en' | 'hi';
}

export default function KalsarpCalculator({ locale }: KalsarpCalculatorProps) {
  const t = useTranslations('tools.astrology.kalsarp');
  const tCommon = useTranslations('common');

  // Form state
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [birthHour, setBirthHour] = useState('12');
  const [birthMinute, setBirthMinute] = useState('00');
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  // Result state
  const [result, setResult] = useState<KalsarpResult | null>(null);
  const [houses, setHouses] = useState<Record<string, number>>({});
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

    const latitude = selectedPlace.lat;
    const longitude = selectedPlace.lng;
    const timezone = selectedPlace.tz;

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
          latitude,
          longitude,
          timezone,
        });

        setHouses(Object.fromEntries(Object.entries(chart.planets).map(([planet, { house }]) => [planet, house])));
        setResult(kalsarpOf(chart));
      } catch (err) {
        setError(locale === 'en' ? 'Error calculating Kalsarp Dosha' : 'कालसर्प दोष गणना में त्रुटि');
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

  const educational = t.raw('educational') as { title: string; content: string[] };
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
              value={birthDate}
              onChange={setBirthDate}
              locale={locale}
              label={t('form.birthDate')}
              required
            />

            {/* Birth Time */}
            <TimePicker
              hour={birthHour}
              minute={birthMinute}
              onHourChange={setBirthHour}
              onMinuteChange={setBirthMinute}
              locale={locale}
              label={t('form.birthTime')}
            />

            {/* Birth Place */}
            <PlacePicker
              value={selectedPlace}
              onChange={setSelectedPlace}
              locale={locale}
              label={t('form.birthPlace')}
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
            blogLink="/blog/kalsarp-dosha-calculator-serpent-affliction"
            blogLinkText={locale === 'hi' ? 'पूरी गाइड पढ़ें' : 'Read Complete Guide'}
          />
        )}

        {/* Results */}
        {result && (
          <div className="animate-fade-in-up space-y-6">
              {/* Main Status Card */}
              <HeroResultCard
                title={locale === 'en' ? 'Kalsarp Dosha Analysis' : 'कालसर्प दोष विश्लेषण'}
                subtitle={locale === 'en' ? 'Rahu-Ketu Axis Assessment' : 'राहु-केतु अक्ष मूल्यांकन'}
                colorScheme={result.present ? 'deepteal' : 'warmaccent'}
              >
                <div className="text-center py-6">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {result.type ? result.type.name[locale] : (locale === 'en' ? 'No Kalsarp Dosha' : 'कालसर्प दोष नहीं है')}
                  </h3>
                  <p className="text-lg text-white">
                    {result.type
                      ? result.type.effects[locale]
                      : locale === 'en'
                        ? `${result.outside.map((p) => GRAHA_NAMES[p].en).join(', ')} ${result.outside.length === 1 ? 'stands' : 'stand'} on the other side of the line between Rahu and Ketu, so the dosha is not formed.`
                        : `${result.outside.map((p) => GRAHA_NAMES[p].hi).join(', ')} राहु और केतु की रेखा के दूसरी ओर ${result.outside.length === 1 ? 'है' : 'हैं'}, इसलिए दोष नहीं बनता।`}
                  </p>
                  {result.outside.length === 1 && (
                    <p className="text-white mt-2">
                      {locale === 'en'
                        ? 'Some websites call this a partial Kalsarp. One planet outside is enough to break it.'
                        : 'कुछ जगह इसे आंशिक कालसर्प कहा जाता है। एक ग्रह का बाहर होना ही दोष को तोड़ देता है।'}
                    </p>
                  )}
                </div>

                {/* Direction */}
                {result.side && (
                  <div className="rounded-xl p-4 mb-4 border border-white bg-deepteal-800">
                    <h4 className="font-semibold mb-2 text-white">{t('results.direction')}</h4>
                    <p className="text-white">
                      {result.side === 'rahu-to-ketu'
                        ? (locale === 'en' ? 'Counting forward, all seven planets stand after Rahu and before Ketu.' : 'आगे गिनने पर सातों ग्रह राहु के बाद और केतु से पहले हैं।')
                        : (locale === 'en' ? 'Counting forward, all seven planets stand after Ketu and before Rahu.' : 'आगे गिनने पर सातों ग्रह केतु के बाद और राहु से पहले हैं।')}
                    </p>
                    {result.jupiterHelps && (
                      <p className="text-white mt-2">
                        {locale === 'en' ? 'Jupiter touches the Rahu and Ketu line, which softens it.' : 'गुरु का प्रभाव राहु-केतु की रेखा पर है, जो इसे कम करता है।'}
                      </p>
                    )}
                  </div>
                )}

                {/* Rahu-Ketu Position */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <HeroStatCard
                    label={t('results.rahuPosition')}
                    value={locale === 'en' ? `House ${houses.rahu}` : `${houses.rahu} भाव`}
                    subValue=""
                    colorScheme={result.present ? 'deepteal' : 'warmaccent'}
                  />
                  <HeroStatCard
                    label={t('results.ketuPosition')}
                    value={locale === 'en' ? `House ${houses.ketu}` : `${houses.ketu} भाव`}
                    subValue=""
                    colorScheme={result.present ? 'deepteal' : 'warmaccent'}
                  />
                </div>

                {/* Intensity Badge */}
                {result.grade && (
                  <div className="text-center">
                    <span className="px-4 py-2 rounded-full text-sm font-medium bg-white text-deepteal-800">
                      {GRADE_NAMES[result.grade][locale]}
                    </span>
                  </div>
                )}
              </HeroResultCard>

              <div className="text-[13px] text-gray-500 space-y-1">
                <p>
                  <a href="https://stotra.vastucart.in/purpose/kaal-sarp-dosh" className="text-deepteal-600 hover:text-deepteal-700 underline">
                    {locale === 'hi' ? 'काल सर्प दोष निवारण स्तोत्र →' : 'Recite Kaal Sarp Dosh Nivaran Stotras →'}
                  </a>
                </p>
                <p>
                  <a href="https://kundali.vastucart.in/signup?ref=vastucart&tool=kalsarp" className="text-deepteal-600 hover:text-deepteal-700 underline">
                    {locale === 'hi' ? 'विस्तृत काल सर्प दोष विश्लेषण →' : 'Get detailed Kaal Sarp Dosh analysis in your full Kundali →'}
                  </a>
                </p>
              </div>

              {/* Planet Positions */}
              <SectionCard title={t('results.planetPositions')}>
                <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                  {Object.entries(houses).map(([planet, house]) => (
                    <div
                      key={planet}
                      className={`p-3 rounded-lg text-center ${
                        planet === 'rahu' || planet === 'ketu'
                          ? 'bg-deepteal-100'
                          : result.outside.includes(planet)
                            ? 'bg-warmaccent-100'
                            : 'bg-gray-50'
                      }`}
                    >
                      <div className="text-xs text-gray-700">
                        {GRAHA_NAMES[planet][locale]}
                      </div>
                      <div className="font-semibold text-gray-900">
                        {locale === 'en' ? `H${house}` : `भा${house}`}
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>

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
                  title={`Kalsarp Dosha Check Result`}
                  text={result.type ? `I have ${result.type.name.en}. Check yours:` : `I don't have Kalsarp Dosha! Check yours:`}
                  url={locale === 'en' ? `https://www.vastucart.in/tools/kalsarp-dosha` : `https://www.vastucart.in/${locale}/tools/kalsarp-dosha`}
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
