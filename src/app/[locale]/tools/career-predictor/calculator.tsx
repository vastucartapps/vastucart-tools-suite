'use client';

import { ordinalHi } from '@/lib/astrology/wording';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Calculator, RefreshCw, Loader2, Briefcase, Building, Building2, Star, TrendingUp, AlertCircle, Check } from 'lucide-react';

import { BirthFields, useBirthForm } from '@/components/tools/birth-form';
import { ToolLayout } from '@/components/tools/tool-layout';
import { Button } from '@/components/ui/button';
import { levelName, PeriodCard } from '@/components/tools/period-card';
import { YogaCard } from '@/components/tools/yoga-card';
import { ShareResult } from '@/components/tools/share-result';
import { EducationalSection } from '@/components/tools/educational-section';
import { RelatedToolsSection, RelatedTool } from '@/components/tools/related-tools-section';
import { HeroResultCard, HeroStatCard } from '@/components/ui/hero-result-card';
import { SectionCard } from '@/components/ui/section-card';

import { calculateCareerPrediction, type CareerMatter, type CareerResult } from '@/lib/astrology/career-predictor';
import { GRAHA_NAMES } from '@/lib/astrology/engine/rules';
import { formatSpan } from '@/lib/astrology/marriage-timing';

interface CareerPredictorCalculatorProps {
  locale: 'en' | 'hi';
}

export default function CareerPredictorCalculator({ locale }: CareerPredictorCalculatorProps) {
  const t = useTranslations('tools.astrology.careerPredictor');
  const tCommon = useTranslations('common');

  // Form state
  const form = useBirthForm(locale);

  // Result state
  const [result, setResult] = useState<CareerResult | null>(null);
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
        const careerResult = calculateCareerPrediction(birth);

        setResult(careerResult);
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
  const TYPE = {
    job: hi ? 'नौकरी' : 'Job',
    business: hi ? 'व्यापार' : 'Business',
    both: hi ? 'दोनों' : 'Both',
    unclear: hi ? 'स्पष्ट नहीं' : 'Not clear',
  };
  const GOVERNMENT = {
    strong: hi ? 'प्रबल संकेत' : 'Strong signs',
    fair: hi ? 'कुछ संकेत' : 'Some signs',
    mild: hi ? 'हल्के संकेत' : 'Few signs',
  };
  const STRENGTH = { strong: hi ? 'बलवान' : 'strong', average: hi ? 'सामान्य बल' : 'average strength', weak: hi ? 'कमज़ोर' : 'weak' };
  const TIMING: { matter: CareerMatter; title: string; note: string }[] = [
    {
      matter: 'job', title: hi ? 'नौकरी कब लगेगी?' : 'When Will I Get a Job?',
      note: hi ? 'नई नौकरी या पदोन्नति के लिए सहायक अवधियाँ। इनके ग्रह आपके करियर, सेवा या आय के भाव से जुड़े हैं।' : 'Periods that favour a new job or a promotion. Their planets are tied to your houses of career, service or income.',
    },
    {
      matter: 'government', title: hi ? 'सरकारी नौकरी के लिए अनुकूल समय' : 'Best Time for a Government Job',
      note: hi ? 'परीक्षा या आवेदन के लिए सहायक अवधियाँ, जिनके ग्रह सूर्य या करियर भाव से जुड़े हैं। चयन आपकी तैयारी और रिक्तियों पर निर्भर करता है।' : 'Periods that favour an exam or application, when planets tied to the Sun or your career house are active. Selection still depends on your preparation and on the vacancies.',
    },
    {
      matter: 'change', title: hi ? 'नौकरी कब बदलेगी?' : 'When Will My Job Change?',
      note: hi ? 'पद, कंपनी या शहर बदलने के लिए सक्रिय अवधियाँ। 9वाँ भाव वर्तमान पद छोड़ने का और 3रा भाव नए प्रयास का है।' : 'Periods active for a change of post, company or city. The 9th house stands for leaving the present post and the 3rd for a new effort.',
    },
  ];

  return (
    <ToolLayout
      title={t('title')}
      description={t('subtitle')}
      icon="" iconName="Target"
      category="astrology"
      categoryLabel={locale === 'en' ? 'Astrology' : 'ज्योतिष'}
    >
      <div className="space-y-8">
        {/* Input Form */}
        <SectionCard
          title={locale === 'en' ? 'Enter Birth Details' : 'जन्म विवरण दर्ज करें'}
          icon={<Calculator className="w-5 h-5 text-deepteal-600" />}
          accentBorder="gradient"
        >

          <div className="space-y-6">
            <BirthFields form={form} locale={locale} />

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
                  <Briefcase className="w-4 h-4 mr-2" />
                )}
                {locale === 'en' ? 'Predict Career Path' : 'करियर पथ की भविष्यवाणी करें'}
              </Button>
              <Button onClick={handleReset} variant="secondary">
                <RefreshCw className="w-4 h-4 mr-2" />
                {tCommon('reset')}
              </Button>
            </div>
          </div>
        </SectionCard>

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
            {/* Summary Card */}
            <HeroResultCard
              title={locale === 'en' ? 'Career Prediction Summary' : 'करियर भविष्यवाणी सारांश'}
              subtitle={locale === 'en' ? 'Based on your birth chart' : 'आपकी जन्म कुंडली के आधार पर'}
              icon={<Briefcase className="w-6 h-6 text-white" />}
              colorScheme="deepteal"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 mb-4">
                <p className="text-white/90 text-center">
                  {locale === 'hi' ? result.summary.hi : result.summary.en}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <HeroStatCard
                  label={locale === 'en' ? 'Career Type' : 'करियर प्रकार'}
                  value={TYPE[result.careerType.type]}
                  colorScheme="deepteal"
                />
                <HeroStatCard
                  label={locale === 'en' ? 'Government service' : 'सरकारी सेवा'}
                  value={GOVERNMENT[result.government.level]}
                  colorScheme="deepteal"
                />
              </div>

              {result.birthTimeSensitive && (
                <p className="mb-4 text-sm text-white">
                  {locale === 'en'
                    ? 'Your rising sign changes within ten minutes of the time you gave, and the career house changes with it. Please check your exact birth time before relying on this reading.'
                    : 'आपके दिए समय के दस मिनट के भीतर लग्न बदल जाता है और उसके साथ करियर भाव भी। इस परिणाम पर भरोसा करने से पहले सही जन्म समय जाँच लें।'}
                </p>
              )}

              <div className="flex justify-center">
                <ShareResult
                  title={locale === 'en' ? 'My Career Prediction' : 'मेरी करियर भविष्यवाणी'}
                  text={`${hi ? 'करियर प्रकार' : 'Career type'}: ${TYPE[result.careerType.type]}`}
                  url={locale === 'en' ? `https://www.vastucart.in/tools/career-predictor` : `https://www.vastucart.in/${locale}/tools/career-predictor`}
                  shareLabel={tCommon('share')}
                  copiedLabel={locale === 'en' ? 'Copied!' : 'कॉपी हो गया!'}
                />
              </div>
            </HeroResultCard>

            {/* 10th House Analysis */}
            <SectionCard
              title={locale === 'en' ? '10th House Analysis (Career House)' : '10वें भाव का विश्लेषण (करियर भाव)'}
              accentBorder="deepteal"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-deepteal-50 rounded-lg text-center border border-deepteal-100">
                  <p className="text-sm text-deepteal-600 mb-1">{locale === 'en' ? '10th House Sign' : '10वें भाव की राशि'}</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {result.tenthHouse.sign.symbol} {locale === 'hi' ? result.tenthHouse.sign.name.hi : result.tenthHouse.sign.name.en}
                  </p>
                </div>
                <div className="p-4 bg-deepteal-50 rounded-lg text-center border border-deepteal-100">
                  <p className="text-sm text-deepteal-600 mb-1">{locale === 'en' ? '10th Lord' : '10वें भाव का स्वामी'}</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {GRAHA_NAMES[result.tenthHouse.lord][locale]}
                  </p>
                  <p className="text-sm text-gray-500">
                    {locale === 'en' ? `in House ${result.tenthHouse.lordPosition.house}` : `${ordinalHi(result.tenthHouse.lordPosition.house)} भाव में`}, {STRENGTH[result.tenthHouse.lordStrength]}
                  </p>
                </div>
                <div className="p-4 bg-deepteal-50 rounded-lg text-center border border-deepteal-100">
                  <p className="text-sm text-deepteal-600 mb-1">{locale === 'en' ? 'Planets in 10th' : '10वें भाव में ग्रह'}</p>
                  <p className="text-lg font-bold text-gray-900">
                    {result.tenthHouse.planetsIn10th.length > 0
                      ? result.tenthHouse.planetsIn10th.map((p) => GRAHA_NAMES[p][locale]).join(', ')
                      : (locale === 'en' ? 'None' : 'कोई नहीं')}
                  </p>
                </div>
              </div>
            </SectionCard>

            {/* When */}
            <SectionCard title={hi ? 'करियर का समय' : 'Career Timing'} icon={<TrendingUp className="w-5 h-5 text-deepteal-600" />} accentBorder="warmaccent">
              <p className="text-gray-700 mb-6">
                {hi
                  ? 'अगले दस वर्ष, तिथि के क्रम में। हर अवधि आपकी विंशोत्तरी दशा से और उस समय गुरु तथा शनि की वास्तविक स्थिति से चुनी गई है।'
                  : 'The next ten years, in order of date. Each period is chosen from your Vimshottari dasha and from where Jupiter and Saturn really are at the time.'}
              </p>
              <div className="space-y-8">
                {TIMING.map(({ matter, title, note }) => {
                  const { periods, best } = result.timing[matter];
                  return (
                    <div key={matter}>
                      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                      <p className="text-sm text-gray-700 mt-1 mb-3">{note}</p>
                      {best && (
                        <p className="mb-3 font-medium text-deepteal-800">
                          {hi ? 'सबसे प्रबल: ' : 'Strongest: '}{formatSpan(best, locale)} ({levelName(best.level, locale)})
                        </p>
                      )}
                      <div className="space-y-3">{periods.map((period) => <PeriodCard key={period.start.getTime()} period={period} locale={locale} />)}</div>
                      {periods.length === 0 && <p className="text-gray-700">{hi ? 'यह गणना 18 से 70 वर्ष की आयु के लिए है।' : 'This reading covers ages 18 to 70.'}</p>}
                    </div>
                  );
                })}
              </div>
              <p className="text-sm text-gray-700 mt-6">
                {hi ? 'ये पारंपरिक संकेत हैं, वचन नहीं। कोई कुंडली नौकरी लगने का दिन नहीं बता सकती।' : 'These are traditional indications, not a promise. No chart can name the day you will be hired.'}
              </p>
            </SectionCard>

            {/* Job vs Business */}
            <SectionCard
              title={locale === 'en' ? 'Job or Business?' : 'नौकरी या व्यापार?'}
              icon={<Building className="w-5 h-5 text-deepteal-600" />}
              accentBorder="gradient"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {([['job', Building], ['business', Building2]] as const).map(([side, Icon]) => (
                  <div key={side} className={`p-4 rounded-lg border ${side === 'job' ? 'bg-deepteal-50 border-deepteal-200' : 'bg-warmaccent-50 border-warmaccent-200'}`}>
                    <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-3">
                      <Icon className="w-5 h-5" aria-hidden />
                      {side === 'job' ? (hi ? 'नौकरी के संकेत' : 'Signs of a job') : (hi ? 'व्यापार के संकेत' : 'Signs of business')}
                    </h3>
                    <SignList signs={result.careerType[side]} locale={locale} />
                  </div>
                ))}
              </div>
            </SectionCard>

            {/* Government */}
            <SectionCard
              title={locale === 'en' ? 'Government Job Potential' : 'सरकारी नौकरी की संभावना'}
              icon={<Building className="w-5 h-5 text-deepteal-600" />}
              accentBorder="deepteal"
            >
              <p className="font-semibold text-gray-900 mb-3">{GOVERNMENT[result.government.level]}</p>
              <SignList signs={result.government.signs} locale={locale} />
            </SectionCard>

            {/* Suitable work */}
            <SectionCard
              title={locale === 'en' ? 'Suitable Career Fields' : 'उपयुक्त करियर क्षेत्र'}
              icon={<Star className="w-5 h-5 text-warmaccent-500" />}
              accentBorder="warmaccent"
            >
              <p className="text-gray-700 mb-4">
                {hi ? 'जो ग्रह आपके काम के लिए सबसे अधिक बोलता है, वह पहले है।' : 'The planet that speaks most for your work comes first.'}
              </p>
              <div className="space-y-4">
                {result.fields.map(({ planet, fields, reason }, idx) => (
                  <div key={planet} className="p-4 rounded-lg border bg-cream-50 border-cream-300">
                    <h3 className="font-semibold text-gray-900 mb-2">{idx + 1}. {GRAHA_NAMES[planet][locale]}</h3>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {fields.map((field) => (
                        <span key={field.en} className="px-3 py-1 rounded-full text-sm bg-deepteal-100 text-deepteal-800">{field[locale]}</span>
                      ))}
                    </div>
                    <p className="text-sm text-gray-700">{reason[locale]}</p>
                  </div>
                ))}
              </div>
            </SectionCard>

            {/* Yogas */}
            <SectionCard
              title={locale === 'en' ? 'Raj Yogas (Success Combinations)' : 'राज योग (सफलता संयोग)'}
              icon={<Star className="w-5 h-5 text-warmaccent-500" />}
              accentBorder="warmaccent"
            >
              {result.yogas.length > 0 ? (
                <div className="space-y-4">{result.yogas.map(({ yoga, when }, idx) => <YogaCard key={`${yoga.id}-${idx}`} yoga={yoga} when={when} locale={locale} />)}</div>
              ) : (
                <p className="text-gray-700">
                  {hi ? 'आपकी कुंडली में कोई बलवान या मध्यम राज योग नहीं बना। काम का आधार 10वाँ भाव और उसका स्वामी है।' : 'No strong or average success yoga is formed in your chart. Your work rests on the 10th house and its lord.'}
                </p>
              )}
            </SectionCard>

            {/* Strengths & Challenges */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {result.strengths.length > 0 && (
                <SectionCard title={locale === 'en' ? 'Career Strengths' : 'करियर की ताकत'} icon={<Check className="w-5 h-5 text-deepteal-600" />} accentBorder="deepteal">
                  <SignList signs={result.strengths} locale={locale} />
                </SectionCard>
              )}
              {result.challenges.length > 0 && (
                <SectionCard title={locale === 'en' ? 'Areas to Work On' : 'सुधार के क्षेत्र'} icon={<AlertCircle className="w-5 h-5 text-warmaccent-700" />} accentBorder="warmaccent">
                  <SignList signs={result.challenges} locale={locale} />
                </SectionCard>
              )}
            </div>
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

function SignList({ signs, locale }: { signs: { en: string; hi: string }[]; locale: 'en' | 'hi' }) {
  if (signs.length === 0) return <p className="text-gray-700">{locale === 'hi' ? 'कोई स्पष्ट संकेत नहीं' : 'No clear sign'}</p>;
  return (
    <ul className="space-y-2">
      {signs.map((sign) => (
        <li key={sign.en} className="flex items-start gap-2 text-gray-800">
          <Check className="w-4 h-4 flex-shrink-0 mt-1 text-deepteal-600" aria-hidden />
          <span>{sign[locale]}</span>
        </li>
      ))}
    </ul>
  );
}
