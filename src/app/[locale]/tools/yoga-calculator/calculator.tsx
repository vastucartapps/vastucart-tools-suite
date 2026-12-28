'use client';

import { useState } from 'react';
import { Calculator, RefreshCw, Loader2, Sparkles, AlertTriangle, ArrowLeftRight, Crown } from 'lucide-react';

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
import type { YogaCategory } from '@/lib/astrology/data/yoga-texts';

interface YogaCalculatorProps {
  locale: 'en' | 'hi';
}

type Shown = { yoga: Yoga; when: YogaTime | null };

const GROUPS: { id: YogaCategory; title: { en: string; hi: string }; Icon: typeof Crown }[] = [
  { id: 'raj', title: { en: 'Beneficial Yogas (Raj Yogas)', hi: 'शुभ योग (राजयोग)' }, Icon: Crown },
  { id: 'challenging', title: { en: 'Challenging Yogas', hi: 'चुनौतीपूर्ण योग' }, Icon: AlertTriangle },
  { id: 'exchange', title: { en: 'Exchange Yogas (Parivartan)', hi: 'परिवर्तन योग' }, Icon: ArrowLeftRight },
];

export default function YogaCalculator({ locale }: YogaCalculatorProps) {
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
        // An exchange between kendra and trikona rulers is shown once, under exchanges.
        const yogas = yogasOf(chart).filter((yoga) => !(yoga.id === 'kendra_trikona' && yoga.byExchange));
        setResult(yogas.map((yoga) => ({ yoga, when: whenActive(yoga, chart, birth, today) })));
      } catch (err) {
        setError(locale === 'en' ? 'Error checking yogas' : 'योग जांच में त्रुटि');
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

  const title = locale === 'en' ? 'All Yogas Calculator' : 'सभी योग कैलकुलेटर';
  const subtitle = locale === 'en'
    ? 'Check Raj Yogas, Challenging Yogas & Exchange Yogas in your birth chart'
    : 'अपनी कुंडली में राजयोग, चुनौतीपूर्ण योग और परिवर्तन योग जांचें';

  const educational = {
    title: locale === 'en' ? 'Understanding Yogas in Vedic Astrology' : 'वैदिक ज्योतिष में योगों को समझना',
    content: locale === 'en' ? [
      'Yogas are special planetary combinations in Vedic astrology that indicate specific life outcomes.',
      'Raj Yogas indicate success, wealth, and high status. They are formed when the rulers of the kendra and trikona houses are joined, or when a strong planet stands in a kendra.',
      'Challenging Yogas like Guru Chandal and Angarak require awareness and remedies to channel their energy positively.',
      'Exchange Yogas (Parivartan) occur when two planets are in each other\'s signs, creating a powerful connection between houses.',
      'Most charts have several. A weak yoga says little, and any yoga is felt mainly in the periods of its own planets.'
    ] : [
      'योग वैदिक ज्योतिष में विशेष ग्रह संयोजन हैं जो विशिष्ट जीवन परिणामों का संकेत देते हैं।',
      'राजयोग सफलता, धन और उच्च स्थिति का संकेत देते हैं। ये केंद्र और त्रिकोण के स्वामियों के जुड़ने से, या केंद्र में बलवान ग्रह से बनते हैं।',
      'गुरु चांडाल और अंगारक जैसे चुनौतीपूर्ण योगों को उनकी ऊर्जा को सकारात्मक रूप से प्रवाहित करने के लिए जागरूकता और उपायों की आवश्यकता होती है।',
      'परिवर्तन योग तब होते हैं जब दो ग्रह एक-दूसरे की राशियों में होते हैं, जो भावों के बीच शक्तिशाली संबंध बनाते हैं।',
      'अधिकतर कुंडलियों में कई योग होते हैं। कमज़ोर योग बहुत कम बताता है, और हर योग मुख्य रूप से अपने ग्रहों की दशा में फल देता है।'
    ]
  };

  const relatedTools: RelatedTool[] = [
    {
      slug: 'kundli',
      icon: '',
      name: { en: 'Kundli Generator', hi: 'कुंडली जनरेटर' }
    },
    {
      slug: 'raj-yoga',
      icon: '',
      name: { en: 'Raj Yoga Calculator', hi: 'राजयोग कैलकुलेटर' }
    },
    {
      slug: 'nakshatra',
      icon: '',
      name: { en: 'Nakshatra Calculator', hi: 'नक्षत्र कैलकुलेटर' }
    },
    {
      slug: 'mahadasha',
      icon: '',
      name: { en: 'Mahadasha Calculator', hi: 'महादशा कैलकुलेटर' }
    }
  ];

  return (
    <ToolLayout
      title={title}
      description={subtitle}
      icon="" iconName="Crown"
      category="astrology"
      categoryLabel={locale === 'en' ? 'Astrology' : 'ज्योतिष'}
    >
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Input Form */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 flex items-center gap-2">
            <Calculator className="w-5 h-5" />
            {locale === 'en' ? 'Enter Birth Details' : 'जन्म विवरण दर्ज करें'}
          </h2>

          <div className="space-y-6 mb-6">
            {/* Birth Date */}
            <BirthDatePicker
              label={locale === 'en' ? 'Birth Date' : 'जन्म तिथि'}
              value={birthDate}
              onChange={setBirthDate}
              locale={locale}
              required
            />

            {/* Birth Time */}
            <TimePicker
              label={locale === 'en' ? 'Birth Time' : 'जन्म समय'}
              hour={birthHour}
              minute={birthMinute}
              onHourChange={setBirthHour}
              onMinuteChange={setBirthMinute}
              locale={locale}
              required
            />

            {/* Birth Place */}
            <PlacePicker
              label={locale === 'en' ? 'Birth Place' : 'जन्म स्थान'}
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
              className="flex-1 bg-gradient-to-r from-deepteal-500 to-warmaccent-500 hover:from-deepteal-600 hover:to-warmaccent-600"
            >
              {isCalculating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {locale === 'en' ? 'Calculating...' : 'गणना हो रही है...'}
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  {locale === 'en' ? 'Check All Yogas' : 'सभी योग जांचें'}
                </>
              )}
            </Button>
            <Button
              onClick={handleReset}
              variant="secondary"
              className="px-6"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              {locale === 'en' ? 'Reset' : 'रीसेट'}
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
            blogLink="/blog/raj-yoga-calculator-success-luck"
            blogLinkText={locale === 'hi' ? 'पूरी गाइड पढ़ें' : 'Read Complete Guide'}
          />
        )}

        {/* Results */}
        {result && (
          <div className="animate-fade-in-up space-y-6">
            {/* Main Status Card */}
            <HeroResultCard
              title={locale === 'en' ? 'Yoga Analysis Results' : 'योग विश्लेषण परिणाम'}
              subtitle={locale === 'en' ? 'Complete Planetary Combinations' : 'पूर्ण ग्रह संयोजन'}
              icon={<Sparkles className="w-6 h-6 text-white" />}
              colorScheme="deepteal"
            >
              <div className="text-center py-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {result.length === 0
                    ? (locale === 'en' ? 'None of these yogas is in your chart' : 'इनमें से कोई योग आपकी कुंडली में नहीं है')
                    : (locale === 'en' ? `${result.length} yoga${result.length > 1 ? 's' : ''} found, ${strong} strong` : `${result.length} योग मिले, ${strong} बलवान`)}
                </h3>
                <p className="text-lg text-white">
                  {result.length === 0
                    ? (locale === 'en' ? 'That is not a bad sign. The houses and the running period say more.' : 'यह बुरा संकेत नहीं है। भाव और चल रही दशा अधिक बताते हैं।')
                    : (locale === 'en' ? 'Each one below shows what was found, how strong it is and when it is active.' : 'नीचे हर योग का कारण, उसकी शक्ति और सक्रिय समय दिया है।')}
                </p>
              </div>
            </HeroResultCard>

            {GROUPS.map(({ id, title: heading, Icon }) => {
              const group = result.filter(({ yoga }) => yoga.category === id);
              return group.length > 0 && (
                <SectionCard key={id} title={heading[locale]} icon={<Icon className="w-5 h-5 text-deepteal-700" />}>
                  <div className="space-y-4">
                    {group.map(({ yoga, when }) => <YogaCard key={yoga.id + yoga.planets.join()} yoga={yoga} when={when} locale={locale} />)}
                  </div>
                </SectionCard>
              );
            })}

            {/* Share Result */}
            <SectionCard title={locale === 'en' ? 'Share Your Result' : 'परिणाम साझा करें'}>
              <ShareResult
                title={`Yoga Calculator Result`}
                text={result.length > 0
                  ? `I have ${result.length} yoga(s) in my chart! Check yours:`
                  : `Check your yogas (planetary combinations):`}
                url={locale === 'en' ? `https://www.vastucart.in/tools/yoga-calculator` : `https://www.vastucart.in/${locale}/tools/yoga-calculator`}
                shareLabel={locale === 'en' ? 'Share' : 'साझा करें'}
                copiedLabel={locale === 'en' ? 'Copied!' : 'कॉपी हो गया!'}
              />
            </SectionCard>
          </div>
        )}

        {result && (
          <RelatedToolsSection
            tools={relatedTools}
            locale={locale}
          />
        )}
      </div>
    </ToolLayout>
  );
}
