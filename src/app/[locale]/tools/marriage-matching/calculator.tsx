'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Calculator, RefreshCw, Loader2, Heart, AlertTriangle } from 'lucide-react';

import { ToolLayout } from '@/components/tools/tool-layout';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import { TimePicker } from '@/components/ui/time-picker';
import { PlacePicker } from '@/components/ui/place-picker';
import { HeroResultCard } from '@/components/ui/hero-result-card';
import { SectionCard, SectionInfoRow } from '@/components/ui/section-card';
import { ShareResult } from '@/components/tools/share-result';
import { EducationalSection } from '@/components/tools/educational-section';
import { RelatedToolsSection, RelatedTool } from '@/components/tools/related-tools-section';

import {
  calculateFullChart,
  type Place,
} from '@/lib/astrology';

import { CustomSelect } from '@/components/ui/custom-select';
import { matchMoons, type MatchLevel, type MatchResult } from '@/lib/astrology/guna-milan';
import { manglikOf, manglikPair } from '@/lib/astrology/manglik';
import { longitudeOfQuarter, STARS, type MoonPlace } from '@/lib/astrology/engine/stars';
import { ZODIAC_SIGNS } from '@/lib/astrology';

const LEVEL: Record<MatchLevel, { en: string; hi: string }> = {
  low: { en: 'Low by points', hi: 'अंक कम हैं' },
  acceptable: { en: 'Acceptable match', hi: 'स्वीकार्य मिलान' },
  good: { en: 'Good match', hi: 'अच्छा मिलान' },
  excellent: { en: 'Excellent match', hi: 'उत्तम मिलान' },
};

const DOSHA = {
  nadi: {
    name: { en: 'Nadi Dosha', hi: 'नाड़ी दोष' },
    text: { en: 'Both have the same Nadi. Tradition links this with the health of the couple and their children. It is a belief, not a medical finding.', hi: 'दोनों की नाड़ी एक है। परंपरा इसे दंपति और संतान के स्वास्थ्य से जोड़ती है। यह मान्यता है, चिकित्सकीय निष्कर्ष नहीं।' },
  },
  bhakoot: {
    name: { en: 'Bhakoot Dosha', hi: 'भकूट दोष' },
    text: { en: 'The two Moon signs stand 2 and 12, 5 and 9, or 6 and 8 apart, which tradition links with strain in the home.', hi: 'दोनों चंद्र राशियाँ 2-12, 5-9 या 6-8 की दूरी पर हैं, जिसे परंपरा गृहस्थी के तनाव से जोड़ती है।' },
  },
};

type ManglikPair = ReturnType<typeof manglikPair>;

interface MarriageMatchingCalculatorProps {
  locale: 'en' | 'hi';
}

export default function MarriageMatchingCalculator({ locale }: MarriageMatchingCalculatorProps) {
  const t = useTranslations('tools.astrology.marriage');
  const tCommon = useTranslations('common');

  // Groom form state
  const [groomDate, setGroomDate] = useState<Date | null>(null);
  const [groomHour, setGroomHour] = useState('12');
  const [groomMinute, setGroomMinute] = useState('00');
  const [groomPlace, setGroomPlace] = useState<Place | null>(null);

  // Bride form state
  const [brideDate, setBrideDate] = useState<Date | null>(null);
  const [brideHour, setBrideHour] = useState('12');
  const [brideMinute, setBrideMinute] = useState('00');
  const [bridePlace, setBridePlace] = useState<Place | null>(null);

  // "birth" uses date, time and place. "name" uses the first sound of each name.
  const [mode, setMode] = useState<'birth' | 'name'>('birth');
  const [groomSound, setGroomSound] = useState('');
  const [brideSound, setBrideSound] = useState('');

  // Result state
  const [result, setResult] = useState<MatchResult | null>(null);
  const [manglik, setManglik] = useState<ManglikPair | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = () => {
    setError(null);

    if (mode === 'name') {
      if (!groomSound || !brideSound) {
        setError(locale === 'en' ? 'Please choose the first sound of both names' : 'कृपया दोनों नामों का पहला अक्षर चुनें');
        return;
      }
      const moonOf = (sound: string) => longitudeOfQuarter(Math.floor(Number(sound) / 4), Number(sound) % 4);
      setManglik(null);
      setResult(matchMoons(moonOf(groomSound), moonOf(brideSound)));
      return;
    }

    if (!groomDate || !groomPlace) {
      setError(locale === 'en' ? 'Please enter groom\'s birth details' : 'कृपया वर का जन्म विवरण दर्ज करें');
      return;
    }

    if (!brideDate || !bridePlace) {
      setError(locale === 'en' ? 'Please enter bride\'s birth details' : 'कृपया वधू का जन्म विवरण दर्ज करें');
      return;
    }

    setIsCalculating(true);

    setTimeout(() => {
      try {
        // Calculate groom's chart
        const groomChart = calculateFullChart({
          year: groomDate.getFullYear(),
          month: groomDate.getMonth() + 1,
          day: groomDate.getDate(),
          hour: parseInt(groomHour),
          minute: parseInt(groomMinute),
          latitude: groomPlace.lat,
          longitude: groomPlace.lng,
          timezone: groomPlace.tz,
        });

        // Calculate bride's chart
        const brideChart = calculateFullChart({
          year: brideDate.getFullYear(),
          month: brideDate.getMonth() + 1,
          day: brideDate.getDate(),
          hour: parseInt(brideHour),
          minute: parseInt(brideMinute),
          latitude: bridePlace.lat,
          longitude: bridePlace.lng,
          timezone: bridePlace.tz,
        });

        setManglik(manglikPair(manglikOf(groomChart), manglikOf(brideChart)));
        setResult(matchMoons(groomChart.moonSign.moonLongitude, brideChart.moonSign.moonLongitude));
      } catch (err) {
        setError(locale === 'en' ? 'Calculation error. Please check inputs.' : 'गणना त्रुटि। कृपया इनपुट जांचें।');
      } finally {
        setIsCalculating(false);
      }
    }, 500);
  };

  const handleReset = () => {
    setGroomDate(null);
    setGroomHour('12');
    setGroomMinute('00');
    setGroomPlace(null);
    setBrideDate(null);
    setBrideHour('12');
    setBrideMinute('00');
    setBridePlace(null);
    setResult(null);
    setManglik(null);
    setGroomSound('');
    setBrideSound('');
    setError(null);
  };

  const goodMatch = result?.level === 'good' || result?.level === 'excellent';
  const soundOptions = STARS.flatMap((star, i) => star.sounds.map((sound, quarter) => ({
    value: String(i * 4 + quarter),
    label: locale === 'hi' ? `${sound.hi} (${star.name.hi}, चरण ${quarter + 1})` : `${sound.en} ${sound.hi} (${star.name.en}, quarter ${quarter + 1})`,
  })));
  const moonRows = (place: MoonPlace) => (
    <div className="space-y-1">
      <SectionInfoRow label={locale === 'en' ? 'Moon Sign' : 'चंद्र राशि'} value={locale === 'hi' ? ZODIAC_SIGNS[place.sign].name.hi : ZODIAC_SIGNS[place.sign].name.en} />
      <SectionInfoRow
        label={locale === 'en' ? 'Nakshatra' : 'नक्षत्र'}
        value={locale === 'hi' ? `${STARS[place.star].name.hi}, चरण ${place.quarter + 1}` : `${STARS[place.star].name.en}, quarter ${place.quarter + 1}`}
      />
    </div>
  );

  const educational = t.raw('educational') as { title: string; content: string[] };
  const relatedTools = t.raw('relatedTools') as RelatedTool[];

  return (
    <ToolLayout
      title={t('title')}
      description={t('subtitle')}
      icon="" iconName="Users"
      category="astrology"
      categoryLabel={locale === 'en' ? 'Astrology' : 'ज्योतिष'}
    >
      <div className="space-y-8">
        {/* Input Form */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            {t('form.title')}
          </h2>

          <div className="flex flex-wrap gap-3 mb-6">
            {([['birth', 'By birth details', 'जन्म विवरण से'], ['name', 'By name', 'नाम से']] as const).map(([value, en, hi]) => (
              <button
                key={value}
                type="button"
                aria-pressed={mode === value}
                onClick={() => { setMode(value); setResult(null); setError(null); }}
                className={`px-5 py-2 rounded-full border-2 font-medium transition-colors ${mode === value ? 'bg-deepteal-700 border-deepteal-700 text-white' : 'border-deepteal-300 text-deepteal-800 hover:bg-deepteal-800 hover:text-white'}`}
              >
                {locale === 'hi' ? hi : en}
              </button>
            ))}
          </div>

          {mode === 'name' ? (
            <div className="space-y-4">
              <p className="text-sm text-gray-700">
                {locale === 'hi'
                  ? 'जन्म समय न पता हो तो नाम के पहले अक्षर से मिलान होता है। श को स और ब को व मानें, और छोटी मात्रा को बड़ी (सु को सू)। यह तभी ठीक बैठता है जब नाम जन्म नक्षत्र से रखा गया हो। इसमें मांगलिक की जाँच नहीं हो सकती।'
                  : 'When the birth time is not known, the first sound of the name is used. Take श as स, ब as व, and a short vowel as the long one (Su for Sunil). It fits only if the name was given from the birth star, and Manglik cannot be checked this way.'}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {([[t('form.groomDetails'), groomSound, setGroomSound], [t('form.brideDetails'), brideSound, setBrideSound]] as [string, string, (value: string) => void][]).map(([label, value, set]) => (
                  <div key={label} className="space-y-2">
                    <h3 className="text-lg font-medium text-deepteal-700">{label}</h3>
                    <CustomSelect value={value} onChange={set} options={soundOptions} placeholder={locale === 'hi' ? 'नाम का पहला अक्षर' : 'First sound of the name'} />
                  </div>
                ))}
              </div>
            </div>
          ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Groom Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-deepteal-700 flex items-center gap-2">
                <span></span>
                {t('form.groomDetails')}
              </h3>

              <BirthDatePicker
                label={t('form.birthDate')}
                value={groomDate}
                onChange={setGroomDate}
                locale={locale}
                required
              />

              <TimePicker
                label={t('form.birthTime')}
                hour={groomHour}
                minute={groomMinute}
                onHourChange={setGroomHour}
                onMinuteChange={setGroomMinute}
                locale={locale}
                required
              />

              <PlacePicker
                label={t('form.birthPlace')}
                value={groomPlace}
                onChange={setGroomPlace}
                locale={locale}
                required
                showManualInput
              />
            </div>

            {/* Bride Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-pink-700 flex items-center gap-2">
                <span></span>
                {t('form.brideDetails')}
              </h3>

              <BirthDatePicker
                label={t('form.birthDate')}
                value={brideDate}
                onChange={setBrideDate}
                locale={locale}
                required
              />

              <TimePicker
                label={t('form.birthTime')}
                hour={brideHour}
                minute={brideMinute}
                onHourChange={setBrideHour}
                onMinuteChange={setBrideMinute}
                locale={locale}
                required
              />

              <PlacePicker
                label={t('form.birthPlace')}
                value={bridePlace}
                onChange={setBridePlace}
                locale={locale}
                required
                showManualInput
              />
            </div>
          </div>

          )}

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              {error}
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <Button onClick={handleCalculate} disabled={isCalculating}>
              {isCalculating ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Heart className="w-4 h-4 mr-2" />
              )}
              {t('form.calculate')}
            </Button>
            <Button onClick={handleReset} variant="secondary">
              <RefreshCw className="w-4 h-4 mr-2" />
              {tCommon('reset')}
            </Button>
          </div>
        </Card>

        {!result && (
          <EducationalSection
            title={educational.title}
            content={educational.content}
          />
        )}

        {/* Results Section */}
          {result && (
            <div className="animate-fade-in-up space-y-6">
              {/* Main Score Card - Use warmaccent for high match */}
              <HeroResultCard
                title={locale === 'en' ? 'Kundli Milan Result' : 'कुंडली मिलान परिणाम'}
                subtitle={locale === 'en' ? 'Ashtakoota Matching Analysis' : 'अष्टकूट मिलान विश्लेषण'}
                icon={<Heart className="w-6 h-6 text-white" />}
                colorScheme={goodMatch ? 'warmaccent' : 'deepteal'}
              >
                <div className="text-center py-6">
                  <div className="flex justify-center mb-4">
                    {goodMatch ? (
                      <Heart className="w-16 h-16 fill-current text-white" />
                    ) : (
                      <AlertTriangle className="w-16 h-16 text-white" />
                    )}
                  </div>

                  <div className="text-6xl font-bold text-white mb-2">
                    {result.total}/36
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-3">{LEVEL[result.level][locale]}</h2>
                  <p className="max-w-2xl mx-auto text-white">{result.verdict[locale]}</p>
                </div>

                <div className="mt-6">
                  <ShareResult
                    title={`Kundli Milan Result - ${result.total}/36 Points`}
                    text={`We got ${result.total}/36 points in Kundli Milan! Check your compatibility:`}
                    url={locale === 'en' ? `https://www.vastucart.in/tools/marriage-matching` : `https://www.vastucart.in/${locale}/tools/marriage-matching`}
                    shareLabel={tCommon('share')}
                    copiedLabel={locale === 'en' ? 'Copied!' : 'कॉपी हो गया!'}
                  />
                </div>
              </HeroResultCard>

              <p className="text-[13px] text-gray-500">
                <a href="https://wedding.vastucart.in" className="text-deepteal-600 hover:text-deepteal-700 underline">
                  {locale === 'hi' ? 'पूर्ण विवाह विश्लेषण और मुहूर्त के लिए →' : 'Get complete wedding analysis with personalized muhurta dates →'}
                </a>
              </p>

              {/* Partner Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SectionCard title={` ${locale === 'en' ? 'Groom' : 'वर'}`} accentBorder="deepteal">
                  {moonRows(result.groom)}
                </SectionCard>

                <SectionCard title={` ${locale === 'en' ? 'Bride' : 'वधू'}`} accentBorder="warmaccent">
                  {moonRows(result.bride)}
                </SectionCard>
              </div>

              {/* Koota Details */}
              <SectionCard title={t('results.kootaBreakdown')}>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4">{locale === 'en' ? 'Koota' : 'कूट'}</th>
                        <th className="text-left py-3 px-4">{locale === 'en' ? 'Groom' : 'वर'}</th>
                        <th className="text-left py-3 px-4">{locale === 'en' ? 'Bride' : 'वधू'}</th>
                        <th className="text-center py-3 px-4">{locale === 'en' ? 'Points' : 'अंक'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.kootas.map((koota) => (
                        <tr key={koota.id} className="border-b border-gray-100">
                          <td className="py-3 px-4">
                            <div className="font-medium">
                              {locale === 'hi' ? koota.name.hi : koota.name.en}
                            </div>
                            <div className="text-xs text-gray-700">
                              {koota.about[locale]}
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm">{koota.groom[locale]}</td>
                          <td className="py-3 px-4 text-sm">{koota.bride[locale]}</td>
                          <td className="py-3 px-4 text-center">
                            <span className={`font-bold ${koota.points === koota.maxPoints ? 'text-green-600' : koota.points === 0 ? 'text-red-600' : 'text-amber-700'}`}>
                              {koota.points}/{koota.maxPoints}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="bg-gray-50 font-bold">
                        <td colSpan={3} className="py-3 px-4">
                          {locale === 'en' ? 'Total' : 'कुल'}
                        </td>
                        <td className="py-3 px-4 text-center text-lg">
                          {result.total}/36
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </SectionCard>

              {/* Doshas */}
              {result.doshas.length > 0 && (
                <SectionCard title={t('results.doshasFound')} icon={<AlertTriangle className="w-5 h-5 text-amber-700" />}>
                  <div className="space-y-4">
                    {result.doshas.map((dosha) => (
                      <div key={dosha.id} className="p-4 rounded-lg border border-warmaccent-300 bg-warmaccent-50">
                        <h4 className="font-semibold text-gray-900 mb-2">
                          {DOSHA[dosha.id].name[locale]}: {dosha.exceptions.length > 0 ? (locale === 'hi' ? 'निरस्त' : 'cancelled') : (locale === 'hi' ? 'लागू है' : 'applies')}
                        </h4>
                        <p className="text-sm text-gray-800">{DOSHA[dosha.id].text[locale]}</p>
                        {dosha.exceptions.map((reason) => (
                          <p key={reason.en} className="text-sm text-gray-800 mt-2">
                            {locale === 'hi' ? 'अपवाद: ' : 'Exception: '}{reason[locale]}.
                          </p>
                        ))}
                      </div>
                    ))}
                  </div>
                </SectionCard>
              )}

              {/* Manglik, from the full charts */}
              {manglik && (
                <SectionCard title={locale === 'hi' ? 'मांगलिक जाँच' : 'Manglik check'} accentBorder={manglik.balanced ? 'warmaccent' : 'deepteal'}>
                  <p className="text-gray-800">{manglik.text[locale]}</p>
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
