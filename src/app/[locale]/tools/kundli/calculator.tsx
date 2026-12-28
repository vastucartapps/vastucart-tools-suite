'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Calculator, RefreshCw, Loader2, Crown, Printer } from 'lucide-react';

import { BirthFields, useBirthForm } from '@/components/tools/birth-form';
import { ToolLayout } from '@/components/tools/tool-layout';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ShareResult } from '@/components/tools/share-result';
import { EducationalSection } from '@/components/tools/educational-section';
import { RelatedToolsSection, RelatedTool } from '@/components/tools/related-tools-section';

import { NorthChart } from '@/components/tools/north-chart';
import { PlanetBoxes } from '@/components/tools/planet-boxes';
import { YogaCard } from '@/components/tools/yoga-card';
import { Link } from '@/i18n/navigation';
import { buildKundli, type KundliReport } from '@/lib/astrology/kundli-report';

import {
  PLANET_ABBREVIATIONS,
  PLANET_FULL_NAMES,
  RASHI_NAMES,
  NAKSHATRA_NAMES,
  HOUSE_NAMES,
  HOUSE_SIGNIFICATIONS,
  PLANET_COLORS,
  formatDegree,
} from '@/lib/astrology/data/kundli-data';

interface KundliCalculatorProps {
  locale: 'en' | 'hi';
}

export default function KundliCalculator({ locale }: KundliCalculatorProps) {
  const t = useTranslations('tools.astrology.kundli');
  const tCommon = useTranslations('common');

  // Form state
  const form = useBirthForm(locale);

  // Result state
  const [report, setReport] = useState<KundliReport | null>(null);
  const chart = report?.chart ?? null;
  const [isCalculating, setIsCalculating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chartStyle, setChartStyle] = useState<'simplified' | 'vedic'>('simplified');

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
        setReport(buildKundli(birth));
      } catch (err) {
        setError(locale === 'en' ? 'Calculation error. Please check inputs.' : 'गणना त्रुटि। कृपया इनपुट जांचें।');
      } finally {
        setIsCalculating(false);
      }
    }, 500);
  };

  const handleReset = () => {
    form.reset();
    setReport(null);
    setError(null);
  };

  // Get planets grouped by house
  const getPlanetsByHouse = () => {
    if (!chart) return {};
    const houses: Record<number, string[]> = {};
    for (let i = 1; i <= 12; i++) {
      houses[i] = [];
    }
    for (const [planetId, planetData] of Object.entries(chart.planets)) {
      if (planetData.house >= 1 && planetData.house <= 12) {
        houses[planetData.house].push(planetId);
      }
    }
    return houses;
  };

  const planetsByHouse = chart ? getPlanetsByHouse() : {};

  const hi = locale === 'hi';
  const day = (date: Date) => date.toLocaleDateString(hi ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });

  const educational = t.raw('educational') as { title: string; content: string[] };
  const relatedTools = t.raw('relatedTools') as RelatedTool[];

  return (
    <ToolLayout
      title={t('title')}
      description={t('subtitle')}
      icon="" iconName="ScrollText"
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

        {!chart && (
          <EducationalSection
            title={educational.title}
            content={educational.content}
            blogLink="/blog/kundli-birth-chart-guide"
            blogLinkText={locale === 'hi' ? 'पूरी गाइड पढ़ें' : 'Read Complete Guide'}
          />
        )}

        {/* Results Section */}
          {chart && (
            <div className="animate-fade-in-up space-y-6"
            >
              {/* Basic Info Card - Enhanced with darker deepteal gradient */}
              <Card className="p-6 bg-gradient-to-br from-deepteal-700 via-deepteal-800 to-deepteal-900 text-white shadow-xl">
                <div className="text-center mb-5">
                  <h2 className="text-2xl font-bold mb-1">
                    {locale === 'en' ? 'Your Birth Chart (Kundli)' : 'आपकी जन्मकुंडली'}
                  </h2>
                  <p className="text-white/90 text-sm">
                    {locale === 'en' ? 'Key Astrological Details at a Glance' : 'एक नज़र में मुख्य ज्योतिषीय विवरण'}
                  </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <div className="text-xs text-white/90 uppercase tracking-wider mb-1">
                      {locale === 'en' ? 'Lagna' : 'लग्न'}
                    </div>
                    <div className="text-lg font-bold text-white">
                      {locale === 'hi' ? RASHI_NAMES[chart.lagna.sign.index].hi : RASHI_NAMES[chart.lagna.sign.index].en}
                    </div>
                    <div className="text-2xl mt-1">{RASHI_NAMES[chart.lagna.sign.index].symbol}</div>
                  </div>
                  <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <div className="text-xs text-white/90 uppercase tracking-wider mb-1">
                      {locale === 'en' ? 'Moon Sign' : 'चंद्र राशि'}
                    </div>
                    <div className="text-lg font-bold text-white">
                      {locale === 'hi' ? RASHI_NAMES[chart.moonSign.sign.index].hi : RASHI_NAMES[chart.moonSign.sign.index].en}
                    </div>
                    <div className="text-2xl mt-1">{RASHI_NAMES[chart.moonSign.sign.index].symbol}</div>
                  </div>
                  <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <div className="text-xs text-white/90 uppercase tracking-wider mb-1">
                      {locale === 'en' ? 'Nakshatra' : 'नक्षत्र'}
                    </div>
                    <div className="text-lg font-bold text-white">
                      {locale === 'hi' ? NAKSHATRA_NAMES[chart.moonSign.nakshatra.index].hi : NAKSHATRA_NAMES[chart.moonSign.nakshatra.index].en}
                    </div>
                  </div>
                  <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <div className="text-xs text-white/90 uppercase tracking-wider mb-1">
                      {locale === 'en' ? 'Pada' : 'पाद'}
                    </div>
                    <div className="text-lg font-bold text-white">{chart.moonSign.pada}</div>
                  </div>
                </div>

                <ShareResult
                  title={hi ? 'मेरी जन्मकुंडली' : 'My Kundli - Birth Chart'}
                  text={hi
                    ? `मेरा लग्न ${RASHI_NAMES[chart.lagna.sign.index].hi} और चंद्र राशि ${RASHI_NAMES[chart.moonSign.sign.index].hi} है। अपनी कुंडली बनाएँ:`
                    : `My Lagna is ${RASHI_NAMES[chart.lagna.sign.index].en} and Moon Sign is ${RASHI_NAMES[chart.moonSign.sign.index].en}. Generate your Kundli:`}
                  url={locale === 'en' ? `https://www.vastucart.in/tools/kundli` : `https://www.vastucart.in/${locale}/tools/kundli`}
                  shareLabel={tCommon('share')}
                  copiedLabel={locale === 'en' ? 'Copied!' : 'कॉपी हो गया!'}
                />
              </Card>

              {/* Chart Visualization with Style Selector */}
              <Card className="p-6">
                {/* Chart Style Tabs */}
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {locale === 'en' ? 'Lagna Chart' : 'लग्न कुंडली'}
                  </h3>
                  <div className="flex bg-gray-100 rounded-lg p-1">
                    <button
                      type="button"
                      onClick={() => setChartStyle('simplified')}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                        chartStyle === 'simplified'
                          ? 'bg-white text-deepteal-700 shadow-sm'
                          : 'text-gray-600 hover:text-gray-800'
                      }`}
                    >
                      {locale === 'en' ? 'Simplified' : 'सरल'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setChartStyle('vedic')}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                        chartStyle === 'vedic'
                          ? 'bg-white text-deepteal-700 shadow-sm'
                          : 'text-gray-600 hover:text-gray-800'
                      }`}
                    >
                      {locale === 'en' ? 'Vedic' : 'वैदिक'}
                    </button>
                  </div>
                </div>

                {report && (chartStyle === 'vedic'
                  ? <NorthChart chart={report.charts.rashi} locale={locale} title={hi ? 'उत्तर भारतीय कुंडली। ऊपर का खाना पहला भाव है; अंक राशि के हैं, 1 मेष से 12 मीन तक।' : 'North Indian chart. The top box is the 1st house; the numbers are signs, 1 for Aries to 12 for Pisces.'} />
                  : (
                    <>
                      <PlanetBoxes chart={report.charts.rashi} locale={locale} />
                      <p className="text-xs text-gray-600 text-center mt-3">{hi ? 'सरल लग्न कुंडली। अंक भाव के हैं।' : 'Simplified Lagna chart. The numbers are houses.'}</p>
                    </>
                  ))}
              </Card>

              {/* Divisional charts */}
              {report && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">{hi ? 'नवांश कुंडली (D-9)' : 'Navamsha Chart (D-9)'}</h3>
                    <NorthChart chart={report.charts.navamsha} locale={locale} title={hi ? 'विवाह और ग्रहों के वास्तविक बल के लिए देखी जाती है।' : 'Read for marriage and for how strong each planet really is.'} />
                  </Card>
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">{hi ? 'दशमांश कुंडली (D-10)' : 'Dashamsha Chart (D-10)'}</h3>
                    <NorthChart chart={report.charts.dashamsha} locale={locale} title={hi ? 'करियर के लिए देखी जाती है। इसका लग्न लगभग हर 12 मिनट में बदलता है, इसलिए सही जन्म समय चाहिए।' : 'Read for career. Its rising sign changes about every 12 minutes, so it needs an exact birth time.'} />
                  </Card>
                </div>
              )}

              {/* Planetary Positions Table */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {t('results.planetPositions')}
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="text-left py-3 px-4">{locale === 'en' ? 'Planet' : 'ग्रह'}</th>
                        <th className="text-left py-3 px-4">{locale === 'en' ? 'Sign' : 'राशि'}</th>
                        <th className="text-left py-3 px-4">{locale === 'en' ? 'Degree' : 'अंश'}</th>
                        <th className="text-left py-3 px-4">{locale === 'en' ? 'Nakshatra' : 'नक्षत्र'}</th>
                        <th className="text-center py-3 px-4">{locale === 'en' ? 'Pada' : 'पाद'}</th>
                        <th className="text-center py-3 px-4">{locale === 'en' ? 'House' : 'भाव'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(chart.planets).map(([planetId, data]) => (
                        <tr key={planetId} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <span
                              className="font-medium"
                              style={{ color: PLANET_COLORS[planetId] }}
                            >
                              {locale === 'hi' ? PLANET_FULL_NAMES[planetId].hi : PLANET_FULL_NAMES[planetId].en}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            {RASHI_NAMES[data.sign.index].symbol}{' '}
                            {locale === 'hi' ? RASHI_NAMES[data.sign.index].hi : RASHI_NAMES[data.sign.index].en}
                          </td>
                          <td className="py-3 px-4 font-mono text-gray-600">
                            {formatDegree(data.longitude)}
                          </td>
                          <td className="py-3 px-4">
                            {locale === 'hi' ? NAKSHATRA_NAMES[data.nakshatra.index].hi : NAKSHATRA_NAMES[data.nakshatra.index].en}
                          </td>
                          <td className="py-3 px-4 text-center">
                            {data.pada}
                          </td>
                          <td className="py-3 px-4 text-center font-medium">
                            {data.house}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>

              {/* House Significations */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {t('results.houseSignifications')}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {HOUSE_NAMES.map((house, idx) => {
                    const houseNum = idx + 1;
                    const signIndex = (chart.lagna.sign.index + idx) % 12;
                    const planetsInHouse = planetsByHouse[houseNum] || [];

                    return (
                      <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-deepteal-700">
                            {locale === 'hi' ? house.hi : house.en}
                          </span>
                          <span className="text-lg">{RASHI_NAMES[signIndex].symbol}</span>
                        </div>
                        <div className="text-xs text-gray-500 mb-2">
                          {locale === 'hi' ? RASHI_NAMES[signIndex].hi : RASHI_NAMES[signIndex].en}
                        </div>
                        {planetsInHouse.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-2">
                            {planetsInHouse.map(p => (
                              <span
                                key={p}
                                className="px-2 py-0.5 rounded text-xs text-white"
                                style={{ backgroundColor: PLANET_COLORS[p] }}
                              >
                                {locale === 'hi' ? PLANET_ABBREVIATIONS[p].hi : PLANET_ABBREVIATIONS[p].en}
                              </span>
                            ))}
                          </div>
                        )}
                        <p className="text-xs text-gray-600">
                          {locale === 'hi' ? HOUSE_SIGNIFICATIONS[idx].hi : HOUSE_SIGNIFICATIONS[idx].en}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </Card>

              {/* Current Dasha */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {t('results.currentDasha')}
                </h3>
                <div className="space-y-3">
                  {chart.dasha.mahadasha && (
                    <div className="p-4 bg-deepteal-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-deepteal-800">
                          {locale === 'en' ? 'Mahadasha' : 'महादशा'}
                        </span>
                        <span
                          className="font-bold text-lg"
                          style={{ color: PLANET_COLORS[chart.dasha.mahadasha.planet.toLowerCase()] }}
                        >
                          {locale === 'hi'
                            ? PLANET_FULL_NAMES[chart.dasha.mahadasha.planet.toLowerCase()]?.hi
                            : PLANET_FULL_NAMES[chart.dasha.mahadasha.planet.toLowerCase()]?.en}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        {day(chart.dasha.mahadasha.startDate)} -{' '}
                        {day(chart.dasha.mahadasha.endDate)}
                      </div>
                    </div>
                  )}

                  {chart.dasha.antardasha && (
                    <div className="p-3 bg-gray-50 rounded-lg flex items-center justify-between">
                      <span className="text-sm">
                        {locale === 'en' ? 'Antardasha' : 'अंतर्दशा'}:{' '}
                        <span
                          className="font-medium"
                          style={{ color: PLANET_COLORS[chart.dasha.antardasha.planet.toLowerCase()] }}
                        >
                          {locale === 'hi'
                            ? PLANET_FULL_NAMES[chart.dasha.antardasha.planet.toLowerCase()]?.hi
                            : PLANET_FULL_NAMES[chart.dasha.antardasha.planet.toLowerCase()]?.en}
                        </span>
                      </span>
                      <span className="text-xs text-gray-500">
                        {day(chart.dasha.antardasha.startDate)} -{' '}
                        {day(chart.dasha.antardasha.endDate)}
                      </span>
                    </div>
                  )}

                  {chart.dasha.pratyantardasha && (
                    <div className="p-3 bg-gray-50 rounded-lg flex items-center justify-between">
                      <span className="text-sm">
                        {locale === 'en' ? 'Pratyantardasha' : 'प्रत्यंतर्दशा'}:{' '}
                        <span
                          className="font-medium"
                          style={{ color: PLANET_COLORS[chart.dasha.pratyantardasha.planet.toLowerCase()] }}
                        >
                          {locale === 'hi'
                            ? PLANET_FULL_NAMES[chart.dasha.pratyantardasha.planet.toLowerCase()]?.hi
                            : PLANET_FULL_NAMES[chart.dasha.pratyantardasha.planet.toLowerCase()]?.en}
                        </span>
                      </span>
                      <span className="text-xs text-gray-500">
                        {day(chart.dasha.pratyantardasha.startDate)} -{' '}
                        {day(chart.dasha.pratyantardasha.endDate)}
                      </span>
                    </div>
                  )}
                </div>
              </Card>

              {report && (
                <>
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">{hi ? 'महादशा समय-रेखा (120 वर्ष)' : 'Mahadasha Timeline (120 years)'}</h3>
                    <ul className="divide-y divide-gray-200">
                      {report.mahadashas.map((m) => {
                        const running = m.startDate.getTime() === chart.dasha.mahadasha?.startDate.getTime();
                        return (
                          <li key={m.startDate.getTime()} className={`flex justify-between gap-4 py-2 px-3 text-sm ${running ? 'bg-deepteal-50 font-semibold' : ''}`}>
                            <span className="text-gray-900">{PLANET_FULL_NAMES[m.planet][locale]}{running && (hi ? ' (चल रही है)' : ' (running)')}</span>
                            <span className="text-gray-700">{day(m.startDate)} - {day(m.endDate)}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </Card>

                  <Card className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">{hi ? 'दोष' : 'Doshas'}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {report.doshas.map((dosha) => (
                        <div key={dosha.id} className={`p-4 rounded-lg border ${dosha.present ? 'bg-warmaccent-50 border-warmaccent-200' : 'bg-green-50 border-green-200'}`}>
                          <h4 className="font-semibold text-gray-900">{dosha.name[locale]}</h4>
                          <p className="font-medium text-deepteal-800 mt-1">{dosha.status[locale]}</p>
                          <p className="text-sm text-gray-700 mt-1">{dosha.detail[locale]}</p>
                          <Link href={dosha.link} className="inline-block mt-2 text-sm text-deepteal-700 underline">{hi ? 'कारण और उपाय देखें' : 'See the reasons and remedies'}</Link>
                        </div>
                      ))}
                    </div>
                  </Card>

                  <Card className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">{hi ? 'आपकी कुंडली के योग' : 'Yogas in Your Chart'}</h3>
                    {report.yogas.length > 0 ? (
                      <div className="space-y-4">{report.yogas.map(({ yoga, when }, i) => <YogaCard key={`${yoga.id}-${i}`} yoga={yoga} when={when} locale={locale} />)}</div>
                    ) : (
                      <p className="text-gray-700">{hi ? 'कोई बलवान या मध्यम योग नहीं बना। अधिकतर कुंडलियों में एक-दो योग ही होते हैं।' : 'No strong or average yoga is formed. Most charts have only one or two.'}</p>
                    )}
                  </Card>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">{hi ? 'करियर (10वाँ भाव)' : 'Career (10th House)'}</h3>
                      <p className="text-gray-700">{report.career.summary[locale]}</p>
                      <Link href="/tools/career-predictor" className="inline-block mt-3 text-sm text-deepteal-700 underline">{hi ? 'करियर का पूरा विश्लेषण' : 'Full career reading'}</Link>
                    </Card>
                    <Card className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">{hi ? 'विवाह (7वाँ भाव)' : 'Marriage (7th House)'}</h3>
                      <p className="text-gray-700">{report.marriage.summary[locale]}</p>
                      <Link href="/tools/marriage-timing-predictor" className="inline-block mt-3 text-sm text-deepteal-700 underline">{hi ? 'विवाह समय का पूरा विश्लेषण' : 'Full marriage timing'}</Link>
                    </Card>
                  </div>

                  <div className="text-center print:hidden">
                    <Button onClick={() => window.print()} variant="secondary">
                      <Printer className="w-4 h-4 mr-2" />
                      {hi ? 'प्रिंट करें या PDF सहेजें' : 'Print or save as PDF'}
                    </Button>
                  </div>
                </>
              )}
            </div>
          )}

        {/* Premium Kundali CTA */}
        {chart && (
          <Card className="p-8 bg-gradient-to-br from-amber-50 via-warmaccent-50 to-amber-100 border-2 border-amber-200">
            <div className="text-center">
              <a
                href="https://kundali.vastucart.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-500 to-warmaccent-600 text-white rounded-xl font-bold text-lg hover:from-amber-600 hover:to-warmaccent-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <Crown className="w-6 h-6" />
                {locale === 'en' ? 'Explore Your Kundali in Depth' : 'अपनी कुंडली विस्तार से जानें'}
              </a>
              <p className="mt-4 text-amber-800 font-medium text-lg">
                {locale === 'en'
                  ? 'Simple, Interactive & in Plain Language — with Personalized Remedies'
                  : 'सरल, इंटरैक्टिव और आसान भाषा में — व्यक्तिगत उपायों के साथ'}
              </p>
            </div>
          </Card>
        )}

        {chart && (
          <RelatedToolsSection
            tools={relatedTools}
            locale={locale as 'en' | 'hi'}
          />
        )}
      </div>
    </ToolLayout>
  );
}
