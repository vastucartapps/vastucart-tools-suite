'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Calculator, RefreshCw, Loader2, Crown } from 'lucide-react';

import { ToolLayout } from '@/components/tools/tool-layout';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import { TimePicker } from '@/components/ui/time-picker';
import { PlacePicker } from '@/components/ui/place-picker';
import { HeroResultCard } from '@/components/ui/hero-result-card';
import { SectionCard } from '@/components/ui/section-card';
import { ShareResult } from '@/components/tools/share-result';
import { EducationalSection } from '@/components/tools/educational-section';
import { RelatedToolsSection, RelatedTool } from '@/components/tools/related-tools-section';

import {
  calculateFullChart,
  type Place,
} from '@/lib/astrology';

import { YogaCard } from '@/components/tools/yoga-card';
import { whenActive, yogasOf, type Yoga, type YogaTime } from '@/lib/astrology/yogas';

interface RajYogaCalculatorProps {
  locale: 'en' | 'hi';
}

type Shown = { yoga: Yoga; when: YogaTime | null };

export default function RajYogaCalculator({ locale }: RajYogaCalculatorProps) {
  const t = useTranslations('tools.astrology.rajYoga');
  const tCommon = useTranslations('common');

  // Form state
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [birthHour, setBirthHour] = useState('12');
  const [birthMinute, setBirthMinute] = useState('00');
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  // Result state
  const [result, setResult] = useState<Shown[] | null>(null);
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
        const birth = {
          year: birthDate.getFullYear(),
          month: birthDate.getMonth() + 1,
          day: birthDate.getDate(),
          hour: parseInt(birthHour),
          minute: parseInt(birthMinute),
          latitude: selectedPlace.lat,
          longitude: selectedPlace.lng,
          timezone: selectedPlace.tz,
        };
        const chart = calculateFullChart(birth);
        const today = new Date();
        setResult(yogasOf(chart).filter((yoga) => yoga.category === 'raj').map((yoga) => ({ yoga, when: whenActive(yoga, chart, birth, today) })));
      } catch (err) {
        setError(locale === 'en' ? 'Error checking Raj Yogas' : 'राजयोग जांच में त्रुटि');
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

  const strong = result?.filter(({ yoga }) => yoga.strength === 'strong').length ?? 0;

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
      icon="" iconName="Crown"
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
              className="flex-1 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700"
            >
              {isCalculating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {tCommon('loading')}
                </>
              ) : (
                <>
                  <Crown className="w-4 h-4 mr-2" />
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
            blogLink="/blog/raj-yoga-calculator-success-luck"
            blogLinkText={locale === 'hi' ? 'पूरी गाइड पढ़ें' : 'Read Complete Guide'}
          />
        )}

        {/* Results */}
        {result && (
          <div className="animate-fade-in-up space-y-6">
              {/* Main Status Card - Use warmaccent for yogas found */}
              <HeroResultCard
                title={locale === 'en' ? 'Raj Yoga Analysis' : 'राजयोग विश्लेषण'}
                subtitle={locale === 'en' ? 'Royal Planetary Combinations' : 'शाही ग्रह संयोजन'}
                icon={<Crown className="w-6 h-6 text-white" />}
                colorScheme={strong > 0 ? 'warmaccent' : 'deepteal'}
              >
                <div className="text-center py-6">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {strong > 0
                      ? (locale === 'en' ? `${strong} strong yoga${strong > 1 ? 's' : ''} in your chart` : `आपकी कुंडली में ${strong} बलवान योग`)
                      : result.length > 0
                        ? (locale === 'en' ? 'Yogas present, none of them strong' : 'योग हैं, पर कोई बलवान नहीं')
                        : (locale === 'en' ? 'No Raj Yoga found' : 'राजयोग नहीं मिला')}
                  </h3>
                  <p className="text-lg text-white">
                    {result.length === 0
                      ? (locale === 'en' ? 'Many successful people have none. Look at the 10th house and the running period instead.' : 'बहुत से सफल लोगों की कुंडली में यह नहीं होता। दसवाँ भाव और चल रही दशा देखें।')
                      : (locale === 'en'
                        ? `${result.length} found in all. Most charts have one or more, so look at the strength and the active time of each.`
                        : `कुल ${result.length} योग मिले। अधिकतर कुंडलियों में एक या अधिक योग होते हैं, इसलिए हर योग की शक्ति और सक्रिय समय देखें।`)}
                  </p>
                </div>
              </HeroResultCard>

              {/* Yogas List */}
              {result.length > 0 && (
                <SectionCard title={t('results.yogasFound')} icon={<Crown className="w-5 h-5 text-warmaccent-700" />}>
                  <div className="space-y-4">
                    {result.map(({ yoga, when }) => <YogaCard key={yoga.id + yoga.planets.join()} yoga={yoga} when={when} locale={locale} />)}
                  </div>
                </SectionCard>
              )}

              {/* Share Result */}
              <SectionCard title={locale === 'en' ? 'Share Your Result' : 'परिणाम साझा करें'}>
                <ShareResult
                  title={`Raj Yoga Analysis Result`}
                  text={result.length > 0
                    ? `I have ${result.length} Raj Yoga(s) in my chart! Check yours:`
                    : `Check your Raj Yogas (Royal Combinations):`}
                  url={locale === 'en' ? `https://www.vastucart.in/tools/raj-yoga` : `https://www.vastucart.in/${locale}/tools/raj-yoga`}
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
