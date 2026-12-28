'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { RefreshCw, Loader2, Gem, X, AlertTriangle, Info } from 'lucide-react';

import { BirthFields, useBirthForm } from '@/components/tools/birth-form';
import { ToolLayout } from '@/components/tools/tool-layout';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { HeroResultCard, HeroStatCard } from '@/components/ui/hero-result-card';
import { SectionCard, SectionInfoRow } from '@/components/ui/section-card';
import { ShareResult } from '@/components/tools/share-result';
import { EducationalSection } from '@/components/tools/educational-section';
import { RelatedToolsSection, RelatedTool } from '@/components/tools/related-tools-section';

import { PLANET_COLORS } from '@/lib/astrology/data/kundli-data';
import { calculateGemstoneRecommendation, type GemstoneResult, type StoneAdvice } from '@/lib/astrology/gemstone-recommender';
import { GRAHA_NAMES } from '@/lib/astrology/engine/rules';

interface GemstoneRecommenderCalculatorProps {
  locale: 'en' | 'hi';
}

export default function GemstoneRecommenderCalculator({ locale }: GemstoneRecommenderCalculatorProps) {
  const t = useTranslations('tools.astrology.gemstoneRecommender');
  const tCommon = useTranslations('common');

  // Form state
  const form = useBirthForm(locale);

  // Result state
  const [result, setResult] = useState<GemstoneResult | null>(null);
  const [zone, setZone] = useState(5.5);
  const [isCalculating, setIsCalculating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = () => {
    setError(null);

    const { birth, error: missing } = form.read();
    if (!birth) {
      setError(missing);
      return;
    }

    setIsCalculating(true);

    setTimeout(() => {
      try {
        const gemstoneResult = calculateGemstoneRecommendation(birth);

        setZone(birth.timezone);
        setResult(gemstoneResult);
      } catch (err) {
        setError(locale === 'en' ? 'Calculation error. Please check inputs.' : 'गणना त्रुटि। कृपया इनपुट जांचें।');
      } finally {
        setIsCalculating(false);
      }
    }, 500);
  };

  const handleReset = () => {
    form.reset();
    setResult(null);
    setError(null);
  };

  // Get educational content
  const educational = t.raw('educational') as {
    title: string;
    content: string[];
    sections?: Array<{ heading: string; paragraphs: string[] }>;
  };
  const relatedTools = t.raw('relatedTools') as RelatedTool[];

  const hi = locale === 'hi';
  const VERDICT = {
    good: hi ? 'उपयुक्त' : 'Suits you',
    care: hi ? 'सावधानी से' : 'With care',
    neutral: hi ? 'आवश्यक नहीं' : 'Not needed',
    avoid: hi ? 'न पहनें' : 'Avoid',
  };
  const STRENGTH = {
    strong: hi ? 'यह ग्रह पहले से बलवान है, इसलिए रत्न वैकल्पिक है।' : 'This planet is already strong, so the stone is optional.',
    average: hi ? 'इस ग्रह को थोड़ा सहारा लाभ दे सकता है।' : 'This planet could use some support.',
    weak: hi ? 'यह ग्रह कमज़ोर है, इसलिए इसे सहारे की सबसे अधिक आवश्यकता है।' : 'This planet is weak, so it needs support the most.',
  };

  const clock = (date: Date) => new Date(date.getTime() + zone * 3_600_000).toLocaleTimeString(hi ? 'hi-IN' : 'en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' });

  const renderStone = ({ planet, stone, verdict, strength, reason, role, running }: StoneAdvice, isPrimary = false) => (
    <Card key={planet} className={`p-6 ${isPrimary ? 'border-2 border-deepteal-400' : ''}`}>
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: PLANET_COLORS[planet] }}>
          <Gem className="w-7 h-7 text-white" aria-hidden />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <h3 className="text-xl font-bold text-gray-900">{stone.name[locale]}</h3>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${verdict === 'good' ? 'bg-green-100 text-green-900' : 'bg-yellow-100 text-yellow-900'}`}>{VERDICT[verdict]}</span>
          </div>
          <p className="text-gray-800 mb-2">{reason[locale]}</p>
          <p className="text-gray-700 mb-2">{role[locale]} {STRENGTH[strength]}</p>
          {running && (
            <p className="text-gray-800 font-medium mb-2">
              {hi ? `अभी ${GRAHA_NAMES[planet].hi} की ${running === 'mahadasha' ? 'महादशा' : 'अंतर्दशा'} चल रही है।` : `You are in the ${GRAHA_NAMES[planet].en} ${running === 'mahadasha' ? 'Mahadasha' : 'Antardasha'} now.`}
            </p>
          )}
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm mt-4">
            {([
              [hi ? 'परंपरा में किसके लिए' : 'Traditionally worn for', stone.wornFor],
              [hi ? 'वजन' : 'Weight', stone.weight],
              [hi ? 'धातु' : 'Metal', stone.metal],
              [hi ? 'उंगली' : 'Finger', stone.finger],
              [hi ? 'दिन' : 'Day', stone.day],
              [hi ? 'मंत्र (108 बार)' : 'Mantra (108 times)', stone.mantra],
              [hi ? 'उप-रत्न (विकल्प)' : 'Substitutes (upa-ratna)', stone.substitutes],
              [hi ? 'ध्यान दें' : 'Please note', stone.care],
            ] as const).map(([label, value]) => (
              <div key={label}>
                <dt className="text-gray-600">{label}</dt>
                <dd className="font-medium text-gray-900">{value[locale]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Card>
  );

  const renderShort = ({ planet, stone, reason }: StoneAdvice, box: string) => (
    <div key={planet} className={`p-3 rounded-lg border ${box}`}>
      <p className="font-medium text-gray-900">{stone.name[locale]}</p>
      <p className="text-sm text-gray-700">{reason[locale]}</p>
    </div>
  );

  return (
    <ToolLayout
      title={t('title')}
      description={t('subtitle')}
      icon="" iconName="Gem"
      category="astrology"
      categoryLabel={locale === 'en' ? 'Astrology' : 'ज्योतिष'}
    >
      <div className="space-y-8">
        {/* Input Form */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            {locale === 'en' ? 'Enter Birth Details' : 'जन्म विवरण दर्ज करें'}
          </h2>

          <div className="space-y-6">
            <BirthFields form={form} locale={locale} />

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                {error}
              </div>
            )}

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button onClick={handleCalculate} disabled={isCalculating} className="flex-1 sm:flex-initial">
                {isCalculating ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Gem className="w-4 h-4 mr-2" />
                )}
                {locale === 'en' ? 'Find My Lucky Gemstone' : 'मेरा भाग्यशाली रत्न खोजें'}
              </Button>
              <Button onClick={handleReset} variant="secondary" className="w-full sm:w-auto">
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
          />
        )}

        {/* Results Section */}
        {result && (
          <div className="animate-fade-in-up space-y-6">
            {/* Chart Summary Hero */}
            <HeroResultCard
              title={locale === 'en' ? 'Your Lucky Gemstone' : 'आपका भाग्यशाली रत्न'}
              subtitle={locale === 'en' ? 'Personalized Gemstone Recommendation' : 'व्यक्तिगत रत्न सिफारिश'}
              icon={<Gem className="w-6 h-6 text-white" />}
              colorScheme="warmaccent"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <HeroStatCard
                  label={locale === 'en' ? 'Ascendant (Lagna)' : 'लग्न'}
                  value={`${locale === 'hi' ? result.ascendant.sign.name.hi : result.ascendant.sign.name.en}`}
                  subValue={`${locale === 'en' ? 'Lord:' : 'स्वामी:'} ${GRAHA_NAMES[result.ascendant.lord][locale]}`}
                  colorScheme="warmaccent"
                />
                <HeroStatCard
                  label={locale === 'en' ? 'Moon Sign (Rashi)' : 'चंद्र राशि'}
                  value={`${locale === 'hi' ? result.moonSign.sign.name.hi : result.moonSign.sign.name.en}`}
                  subValue={result.moonSign.nakshatra[locale]}
                  colorScheme="warmaccent"
                />
                <HeroStatCard
                  label={hi ? 'आपका रत्न' : 'Your stone'}
                  value={result.primary.stone.name[locale]}
                  subValue={GRAHA_NAMES[result.primary.planet][locale]}
                  colorScheme="warmaccent"
                />
              </div>

              <div className="mt-6">
                <ShareResult
                  title={locale === 'en' ? 'My Lucky Gemstone Recommendation' : 'मेरी भाग्यशाली रत्न सिफारिश'}
                  text={`${locale === 'en' ? `My lucky gemstone is ${result.primary.stone.name.en}!` : `मेरा भाग्यशाली रत्न ${result.primary.stone.name.hi} है!`}`}
                  url={locale === 'en' ? `https://www.vastucart.in/tools/gemstone-recommender` : `https://www.vastucart.in/${locale}/tools/gemstone-recommender`}
                  shareLabel={tCommon('share')}
                  copiedLabel={locale === 'en' ? 'Copied!' : 'कॉपी हो गया!'}
                />
              </div>
            </HeroResultCard>

            {/* Primary Gemstone */}
            <SectionCard title={locale === 'en' ? 'Your Primary Lucky Gemstone' : 'आपका प्राथमिक भाग्यशाली रत्न'} icon={<Gem className="w-5 h-5 text-deepteal-600" />} accentBorder="deepteal">
              {result.birthTimeSensitive && (
                <p className="mb-4 text-gray-800">
                  {hi ? 'आपके दिए समय के दस मिनट के भीतर लग्न बदल जाता है और उसके साथ रत्न भी। कुछ खरीदने से पहले सही जन्म समय जाँच लें।' : 'Your rising sign changes within ten minutes of the time you gave, and the stone changes with it. Check your exact birth time before you buy anything.'}
                </p>
              )}
              {renderStone(result.primary, true)}
            </SectionCard>

            {/* When to wear it first */}
            <SectionCard title={hi ? 'पहली बार कब पहनें' : 'When to Wear It First'} icon={<Info className="w-5 h-5 text-deepteal-600" />} accentBorder="deepteal">
              <p className="text-gray-700 mb-3">
                {hi
                  ? `शुक्ल पक्ष का ${result.primary.stone.day.hi}, सूर्योदय के बाद के पहले घंटे में। यह ${GRAHA_NAMES[result.primary.planet].hi} की होरा होती है। चतुर्थी, नवमी और चतुर्दशी छोड़ी गई हैं।`
                  : `A ${result.primary.stone.day.en} of the waxing Moon, in the first hour after sunrise, which is the hora of ${GRAHA_NAMES[result.primary.planet].en}. The 4th, 9th and 14th lunar days are left out.`}
              </p>
              <ul className="space-y-2">
                {result.wearingDays.map(({ day, from, to }) => (
                  <li key={from.getTime()} className="p-3 rounded-lg bg-deepteal-50 text-gray-900 font-medium">
                    {new Date(Date.UTC(day.year, day.month - 1, day.day)).toLocaleDateString(hi ? 'hi-IN' : 'en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}
                    {', '}{clock(from)} {hi ? 'से' : 'to'} {clock(to)}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-gray-700 mt-3">
                {hi ? 'समय आपके जन्म स्थान के सूर्योदय से हैं। दूसरे शहर में हों तो वहाँ का सूर्योदय लें।' : 'Times follow sunrise at your birth place. If you live elsewhere, use the sunrise there.'}
              </p>
            </SectionCard>

            {/* Moon sign stone */}
            <SectionCard title={hi ? 'आपका राशि रत्न' : 'Your Rashi Ratna'}>
              <p className="text-gray-800">
                {hi
                  ? `${result.moonSign.sign.name.hi} चंद्र राशि का रत्न ${result.rashiStone.stone.name.hi} है। आपके लग्न से देखने पर: ${VERDICT[result.rashiStone.verdict]}। ${result.rashiStone.reason.hi}`
                  : `The stone of the ${result.moonSign.sign.name.en} Moon sign is ${result.rashiStone.stone.name.en}. Checked against your ascendant: ${VERDICT[result.rashiStone.verdict].toLowerCase()}. ${result.rashiStone.reason.en}`}
              </p>
            </SectionCard>

            {result.others.length > 0 && (
              <SectionCard title={locale === 'en' ? 'Other Stones That Suit You' : 'आपके लिए अन्य रत्न'}>
                <div className="space-y-4">{result.others.map((advice) => renderStone(advice))}</div>
              </SectionCard>
            )}

            {result.avoid.length > 0 && (
              <SectionCard title={locale === 'en' ? 'Gemstones to Avoid' : 'बचने योग्य रत्न'} icon={<X className="w-5 h-5 text-red-700" />}>
                <div className="space-y-3">{result.avoid.map((advice) => renderShort(advice, 'bg-red-50 border-red-200'))}</div>
              </SectionCard>
            )}

            {result.neutral.length > 0 && (
              <SectionCard title={hi ? 'जिनकी आवश्यकता नहीं' : 'Stones You Do Not Need'}>
                <div className="space-y-3">{result.neutral.map((advice) => renderShort(advice, 'bg-gray-50 border-gray-200'))}</div>
              </SectionCard>
            )}

            <SectionCard title={hi ? 'गोमेद और लहसुनिया' : "Hessonite and Cat's Eye"}>
              <p className="text-gray-700">
                {hi
                  ? `राहु और केतु किसी राशि के स्वामी नहीं हैं, इसलिए भाव के नियम से उनके रत्न तय नहीं हो सकते।${result.nodePeriod ? ` आपकी ${GRAHA_NAMES[result.nodePeriod].hi} महादशा चल रही है, फिर भी` : ''} इन्हें पूरी कुंडली दिखाए बिना न पहनें।`
                  : `Rahu and Ketu rule no sign, so the rule of houses cannot decide on their stones.${result.nodePeriod ? ` You are in the ${GRAHA_NAMES[result.nodePeriod].en} Mahadasha, but even so,` : ''} ${result.nodePeriod ? 'do' : 'Do'} not wear them until someone has read your whole chart.`}
              </p>
            </SectionCard>

            {/* Consultation Disclaimer */}
            <SectionCard title={locale === 'en' ? 'Important Disclaimer' : 'महत्वपूर्ण अस्वीकरण'} icon={<AlertTriangle className="w-5 h-5 text-warmaccent-600" />} accentBorder="warmaccent">
              <div className="space-y-3 text-warmaccent-800">
                <p>
                  {hi
                    ? 'रत्न पहनना परंपरा और विश्वास का विषय है। इसका प्रभाव विज्ञान से सिद्ध नहीं है और यह इलाज, पढ़ाई या आर्थिक सलाह का स्थान नहीं ले सकता।'
                    : 'Wearing a stone is a matter of tradition and belief. Its effect is not proven by science, and it does not replace medical care, study or financial advice.'}
                </p>
                <p>
                  {hi
                    ? 'ज्योतिषियों में मतभेद है: कुछ केवल लग्नेश का रत्न देते हैं, कुछ चल रही दशा का। महँगा पत्थर लेने से पहले किसी अनुभवी ज्योतिषी को पूरी कुंडली दिखाएँ और प्रयोगशाला की रिपोर्ट लें।'
                    : 'Astrologers differ: some give only the stone of the ascendant lord, others that of the running period. Before paying for a costly stone, show your whole chart to an experienced astrologer and ask for a laboratory report.'}
                </p>
              </div>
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
