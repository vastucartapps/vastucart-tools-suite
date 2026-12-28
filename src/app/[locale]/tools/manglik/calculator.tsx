'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Calculator, RefreshCw, Loader2, CheckCircle, AlertTriangle, Heart } from 'lucide-react';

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
  type Place,
} from '@/lib/astrology';

import { manglikOf, type ManglikGrade, type ManglikResult } from '@/lib/astrology/manglik';
import { HOUSE_EFFECTS, REMEDIES } from '@/lib/astrology/data/manglik-data';

const GRADE: Record<ManglikGrade | 'cancelled', { title: { en: string; hi: string }; text: { en: string; hi: string } }> = {
  none: {
    title: { en: 'Not Manglik', hi: 'मांगलिक नहीं' },
    text: { en: 'Mars is in none of the Manglik houses from the ascendant, the Moon or Venus.', hi: 'लग्न, चंद्र या शुक्र से मंगल किसी भी मांगलिक भाव में नहीं है।' },
  },
  mild: {
    title: { en: 'Mildly Manglik (Anshik)', hi: 'आंशिक मांगलिक' },
    text: { en: 'Mars counts from one of the three references. This is common, and most families do not treat it as an obstacle.', hi: 'तीन में से एक गणना से मंगल दोष बनता है। यह आम है और अधिकतर परिवार इसे बाधा नहीं मानते।' },
  },
  medium: {
    title: { en: 'Manglik, medium', hi: 'मध्यम मांगलिक' },
    text: { en: 'Mars counts from two of the three references. Tradition advises comparing it with the partner’s chart.', hi: 'तीन में से दो गणनाओं से मंगल दोष बनता है। परंपरा इसे साथी की कुंडली से मिलाने की सलाह देती है।' },
  },
  full: {
    title: { en: 'Fully Manglik (Purna)', hi: 'पूर्ण मांगलिक' },
    text: { en: 'Mars counts from the ascendant, the Moon and Venus. Tradition advises a partner whose chart has it too.', hi: 'लग्न, चंद्र और शुक्र तीनों से मंगल दोष बनता है। परंपरा ऐसे साथी की सलाह देती है जिसकी कुंडली में भी यह हो।' },
  },
  cancelled: {
    title: { en: 'Manglik, but cancelled', hi: 'मांगलिक, पर दोष निरस्त' },
    text: { en: 'Mars is in a Manglik house, but a traditional exception sets the dosha aside.', hi: 'मंगल मांगलिक भाव में है, पर एक पारंपरिक अपवाद के कारण दोष नहीं माना जाता।' },
  },
};

const FROM = {
  lagna: { en: 'From the ascendant', hi: 'लग्न से' },
  moon: { en: 'From the Moon', hi: 'चंद्र से' },
  venus: { en: 'From Venus', hi: 'शुक्र से' },
};

interface ManglikCalculatorProps {
  locale: 'en' | 'hi';
}

export default function ManglikCalculator({ locale }: ManglikCalculatorProps) {
  const t = useTranslations('tools.astrology.manglik');
  const tCommon = useTranslations('common');

  // Form state
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [birthHour, setBirthHour] = useState('12');
  const [birthMinute, setBirthMinute] = useState('00');
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  // Result state
  const [result, setResult] = useState<ManglikResult | null>(null);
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

        setResult(manglikOf(chart));
      } catch (err) {
        setError(locale === 'en' ? 'Calculation error. Please check inputs.' : 'गणना त्रुटि। कृपया इनपुट जांचें।');
      } finally {
        setIsCalculating(false);
      }
    }, 500);
  };

  const handleReset = () => {
    setBirthDate(null);
    setBirthHour('12');
    setBirthMinute('00');
    setSelectedPlace(null);
    setResult(null);
    setError(null);
  };

  const isManglik = !!result && result.grade !== 'none';
  const stillCounts = isManglik && !result.cancelled;
  const shown = result ? GRADE[result.cancelled ? 'cancelled' : result.grade] : null;

  // Get severity color
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'none': return 'bg-green-500';
      case 'cancelled': return 'bg-deepteal-500';
      case 'low': return 'bg-yellow-500';
      case 'medium': return 'bg-orange-500';
      case 'high': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  // FAQ data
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
      icon="" iconName="Shield"
      category="astrology"
      categoryLabel={locale === 'en' ? 'Astrology' : 'ज्योतिष'}
    >
      <div className="space-y-8">
        {/* Input Form */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            {t('form.title')}
          </h2>

          <div className="space-y-6">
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

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                {error}
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-4">
              <Button onClick={handleCalculate} disabled={isCalculating}>
                {isCalculating ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Calculator className="w-4 h-4 mr-2" />
                )}
                {t('form.calculate')}
              </Button>
              <Button onClick={handleReset} variant="secondary">
                <RefreshCw className="w-4 h-4 mr-2" />
                {tCommon('reset')}
              </Button>
            </div>
          </div>
        </Card>

        {!result && (
          <EducationalSection
            title={educational.title}
            content={educational.content}
            sections={educational.sections}
            blogLink="/blog/manglik-dosha-calculator-mars-affliction"
            blogLinkText={locale === 'hi' ? 'पूरी गाइड पढ़ें' : 'Read Complete Guide'}
          />
        )}

        {/* Results Section */}
          {result && shown && (
            <div className="animate-fade-in-up space-y-6">
              {/* Main Result Card - Use warmaccent for positive results */}
              <HeroResultCard
                title={locale === 'en' ? 'Manglik Dosha Analysis' : 'मांगलिक दोष विश्लेषण'}
                subtitle={locale === 'en' ? 'Mars Position Assessment' : 'मंगल स्थिति मूल्यांकन'}
                icon={<Heart className="w-6 h-6 text-white" />}
                colorScheme={stillCounts ? 'deepteal' : 'warmaccent'}
              >
                <div className="text-center py-6">
                  <div className="flex justify-center mb-4">
                    {stillCounts ? <AlertTriangle className="w-16 h-16 text-white" /> : <CheckCircle className="w-16 h-16 text-white" />}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {shown.title[locale]}
                  </h2>
                  <p className="text-white max-w-2xl mx-auto">
                    {shown.text[locale]}
                  </p>
                </div>

                {/* Mars Position Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                  {result.marks.map((mark) => (
                    <HeroStatCard
                      key={mark.from}
                      label={FROM[mark.from][locale]}
                      value={`${t(`results.house${mark.house}`)}: ${mark.counts ? (locale === 'hi' ? 'दोष' : 'counts') : (locale === 'hi' ? 'दोष नहीं' : 'clear')}`}
                      colorScheme={stillCounts ? 'deepteal' : 'warmaccent'}
                    />
                  ))}
                </div>

                <div className="mt-6">
                  <ShareResult
                    title={`Manglik Dosha Check Result`}
                    text={isManglik
                      ? `I checked my Manglik status - ${shown.title.en}. Check yours:`
                      : `I'm not Manglik! Check your Manglik status:`}
                    url={locale === 'en' ? `https://www.vastucart.in/tools/manglik` : `https://www.vastucart.in/${locale}/tools/manglik`}
                    shareLabel={tCommon('share')}
                    copiedLabel={locale === 'en' ? 'Copied!' : 'कॉपी हो गया!'}
                  />
                </div>
              </HeroResultCard>

              {isManglik && (
                <div className="text-[13px] text-gray-500 space-y-1">
                  <p>
                    <a href="https://stotra.vastucart.in/purpose/mangal-dosh" className="text-deepteal-600 hover:text-deepteal-700 underline">
                      {locale === 'hi' ? 'मांगलिक दोष निवारण के लिए स्तोत्र →' : 'Recite these stotras to remedy Mangal Dosha →'}
                    </a>
                  </p>
                  <p>
                    <a href="https://wedding.vastucart.in" className="text-deepteal-600 hover:text-deepteal-700 underline">
                      {locale === 'hi' ? 'विवाह कुंडली मिलान करें →' : 'Check wedding compatibility with Manglik analysis →'}
                    </a>
                  </p>
                </div>
              )}

              {/* What sets it aside, and what softens it */}
              {(result.cancellations.length > 0 || result.softenings.length > 0) && (
                <SectionCard
                  title={result.cancelled ? t('results.cancellations') : (locale === 'hi' ? 'क्या इसे कम करता है' : 'What softens it')}
                  accentBorder="warmaccent"
                  icon={<CheckCircle className="w-5 h-5 text-warmaccent-600" />}
                >
                  <ul className="list-disc list-inside space-y-2 text-gray-800">
                    {[...result.cancellations, ...result.softenings].map((reason) => <li key={reason.en}>{reason[locale]}</li>)}
                  </ul>
                </SectionCard>
              )}

              {/* Affected Areas */}
              {stillCounts && (
                <SectionCard title={t('results.affectedAreas')}>
                  <ul className="list-disc list-inside space-y-2 text-gray-800">
                    {[...new Set(result.marks.filter((mark) => mark.counts).map((mark) => mark.house))].map((house) => (
                      <li key={house}>{HOUSE_EFFECTS[house][locale]}</li>
                    ))}
                  </ul>
                </SectionCard>
              )}

              {/* Remedies */}
              {stillCounts && (
                <SectionCard title={t('results.remedies')} accentBorder="gradient">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {REMEDIES.map((remedy) => (
                      <div
                        key={remedy.id}
                        className="p-4 bg-gradient-to-r from-deepteal-50 to-warmaccent-50 rounded-lg border border-deepteal-100"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-lg">
                          </span>
                          <h4 className="font-medium text-gray-900">
                            {locale === 'hi' ? remedy.name.hi : remedy.name.en}
                          </h4>
                        </div>
                        <p className="text-sm text-gray-600">
                          {locale === 'hi' ? remedy.description.hi : remedy.description.en}
                        </p>
                      </div>
                    ))}
                  </div>
                </SectionCard>
              )}

              {/* Not Manglik - Good News */}
              {!isManglik && (
                <SectionCard title={t('results.noManglikTitle')} accentBorder="warmaccent">
                  <div className="text-center py-4">
                    <CheckCircle className="w-12 h-12 text-warmaccent-600 mx-auto mb-3" />
                    <p className="text-warmaccent-700">
                      {t('results.noManglikDescription')}
                    </p>
                  </div>
                </SectionCard>
              )}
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
