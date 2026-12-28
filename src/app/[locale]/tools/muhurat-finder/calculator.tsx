'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Search, Calendar, MapPin, Clock, Star, AlertTriangle, ChevronDown, ChevronUp, ArrowRight, CalendarClock } from 'lucide-react';

import { ToolLayout } from '@/components/tools/tool-layout';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { EducationalSection } from '@/components/tools/educational-section';
import { RelatedToolsSection, RelatedTool } from '@/components/tools/related-tools-section';
import { HeroResultCard, HeroStatCard } from '@/components/ui/hero-result-card';
import { SectionCard } from '@/components/ui/section-card';

import { closedSeasons, findMuhurats, type Muhurat, type MuhuratQuality } from '@/lib/astrology/engine/muhurat';
import { limbNames, weekdayOf, type Span } from '@/lib/astrology/engine/panchang';
import { getMuhuratRule, MUHURAT_RULES, SEASON_NAMES, type MuhuratType, type Season } from '@/lib/astrology/data/muhurat-rules';
import { getTithiDisplayName } from '@/lib/astrology/data/panchang-data';
import { INDIAN_CITIES as CITIES } from '@/lib/data/indian-cities';

interface MuhuratFinderCalculatorProps {
  locale: string;
}

type Lang = 'en' | 'hi';

const IST = 5.5;
const PERIODS = [7, 30, 90, 365];

const GRADES: Record<MuhuratQuality, { en: string; hi: string; className: string }> = {
  excellent: { en: 'Excellent', hi: 'उत्तम', className: 'bg-deepteal-700 text-white' },
  good: { en: 'Good', hi: 'शुभ', className: 'bg-warmaccent-700 text-white' },
  average: { en: 'Acceptable', hi: 'सामान्य', className: 'bg-gray-600 text-white' },
};

const timeOf = (date: Date, lang: Lang) =>
  date.toLocaleTimeString(lang === 'hi' ? 'hi-IN' : 'en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' });

const dateOf = (date: Date, lang: Lang, weekday: 'long' | 'short' = 'long') =>
  date.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { weekday, year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Kolkata' });

/** Names the date again at the end when a window runs past midnight. */
function spanOf({ start, end }: Span, lang: Lang): string {
  const sameDay = dateOf(start, lang) === dateOf(end, lang);
  const next = end.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' });
  return `${timeOf(start, lang)} – ${timeOf(end, lang)}${sameDay ? '' : `, ${next}`}`;
}

const Grade = ({ quality, lang }: { quality: MuhuratQuality; lang: Lang }) => (
  <span className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${GRADES[quality].className}`}>{GRADES[quality][lang]}</span>
);

function MuhuratDetails({ muhurat, lang }: { muhurat: Muhurat; lang: Lang }) {
  const hi = lang === 'hi';
  const names = limbNames(muhurat.limbs);
  const limbs = [
    [hi ? 'तिथि' : 'Tithi', getTithiDisplayName(muhurat.limbs.tithi, lang)],
    [hi ? 'नक्षत्र' : 'Nakshatra', names.nakshatra.name[lang]],
    [hi ? 'योग' : 'Yoga', names.yoga.name[lang]],
    [hi ? 'करण' : 'Karana', names.karana.name[lang]],
    [hi ? 'वार' : 'Day', weekdayOf(muhurat.day).name[lang]],
  ];
  const { sunrise, sunset, rahuKaal, yamaganda, gulika } = muhurat.parts;
  const avoid: [string, Span][] = [[hi ? 'राहु काल' : 'Rahu Kaal', rahuKaal], [hi ? 'यमगंड' : 'Yamaganda', yamaganda], [hi ? 'गुलिक काल' : 'Gulika Kaal', gulika]];
  return (
    <div className="mt-4 pt-4 border-t border-gray-200 space-y-4">
      <dl className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {limbs.map(([label, value]) => (
          <div key={label} className="p-3 bg-cream-50 border border-cream-300 rounded-lg">
            <dt className="text-xs text-gray-600">{label}</dt>
            <dd className="font-medium text-gray-900">{value}</dd>
          </div>
        ))}
      </dl>
      <div>
        <h4 className="font-semibold text-gray-900 mb-2">{hi ? 'इस दिन इन समयों से बचें' : 'Times to avoid on this day'}</h4>
        <dl className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {avoid.map(([label, span]) => (
            <div key={label} className="p-3 bg-warmaccent-50 border border-warmaccent-200 rounded-lg">
              <dt className="text-xs text-warmaccent-800">{label}</dt>
              <dd className="font-medium text-gray-900">{spanOf(span, lang)}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="text-sm text-gray-700">
        {hi ? `सूर्योदय ${timeOf(sunrise, lang)}, सूर्यास्त ${timeOf(sunset, lang)}` : `Sunrise ${timeOf(sunrise, lang)}, sunset ${timeOf(sunset, lang)}`}
      </p>
    </div>
  );
}

function MuhuratCard({ muhurat, lang, withDate }: { muhurat: Muhurat; lang: Lang; withDate: boolean }) {
  const [open, setOpen] = useState(false);
  const hi = lang === 'hi';
  return (
    <SectionCard accentBorder={muhurat.quality === 'excellent' ? 'deepteal' : 'warmaccent'}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="w-full text-left flex flex-wrap items-center justify-between gap-3">
        <span>
          {withDate && <span className="block text-lg font-semibold text-gray-900 mb-1">{dateOf(muhurat.start, lang)}</span>}
          <span className="flex flex-wrap items-center gap-2 text-gray-800 font-medium">
            <Clock className="w-4 h-4" aria-hidden />
            {spanOf(muhurat, lang)}
            {muhurat.hasAbhijit && (
              <span className="px-2 py-0.5 bg-warmaccent-100 text-warmaccent-800 text-xs font-medium rounded-full">
                {hi ? 'अभिजीत सहित' : 'includes Abhijit'}
              </span>
            )}
          </span>
        </span>
        <span className="flex items-center gap-3">
          <Grade quality={muhurat.quality} lang={lang} />
          {open ? <ChevronUp className="w-5 h-5 text-gray-600" aria-hidden /> : <ChevronDown className="w-5 h-5 text-gray-600" aria-hidden />}
        </span>
      </button>
      {muhurat.caution && (
        <p className="mt-3 text-sm text-warmaccent-800 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4" aria-hidden />
          {hi ? 'इस समय भद्रा या अमावस्या है। बड़े काम के लिए दूसरा दिन चुनें।' : 'Bhadra or Amavasya falls at this time. Choose another day for something important.'}
        </p>
      )}
      {open && <MuhuratDetails muhurat={muhurat} lang={lang} />}
    </SectionCard>
  );
}

interface Found {
  mode: 'specific' | 'today';
  type: MuhuratType;
  days: number;
  cityName: { en: string; hi: string };
  date: Date;
  groups: { type: MuhuratType; windows: Muhurat[] }[];
  closed: Season[];
}

export function MuhuratFinderCalculator({ locale }: MuhuratFinderCalculatorProps) {
  const lang: Lang = locale === 'hi' ? 'hi' : 'en';
  const t = useTranslations('tools.muhurat.muhuratFinder');

  const [searchMode, setSearchMode] = useState<'specific' | 'today'>('specific');
  const [muhuratType, setMuhuratType] = useState<MuhuratType>('marriage');
  const [selectedCity, setSelectedCity] = useState('delhi');
  const [daysToSearch, setDaysToSearch] = useState(90);
  const [found, setFound] = useState<Found | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleSearch = () => {
    setIsCalculating(true);
    // Lets the button show that it is working before the search starts
    setTimeout(() => {
      const city = CITIES.find((c) => c.id === selectedCity) ?? CITIES[0];
      const place = { latitude: city.lat, longitude: city.lon, timezone: IST };
      const date = new Date();
      const today = searchMode === 'today';
      const days = today ? 1 : daysToSearch;
      const types = today ? MUHURAT_RULES.map((rule) => rule.id) : [muhuratType];
      setFound({
        mode: searchMode, type: muhuratType, days, cityName: city.name, date,
        groups: types.map((type) => ({ type, windows: findMuhurats(type, date, days, place) })).filter((group) => group.windows.length > 0),
        closed: today ? [] : closedSeasons(muhuratType, date, days, place),
      });
      setIsCalculating(false);
    }, 50);
  };

  const count = found ? found.groups.reduce((sum, group) => sum + group.windows.length, 0) : 0;

  // Get educational content
  const educational = t.raw('educational') as { title: string; content: string[] };
  const relatedTools = t.raw('relatedTools') as RelatedTool[];

  return (
    <ToolLayout
      title={t('title')}
      description={t('subtitle')}
      icon="" iconName="CalendarClock"
      category="muhurat"
      categoryLabel={locale === 'en' ? 'Muhurat' : 'मुहूर्त'}
    >
      {/* Search Form */}
      <SectionCard
        title={locale === 'en' ? 'Find Auspicious Muhurat' : 'शुभ मुहूर्त खोजें'}
        icon={<Calendar className="w-5 h-5 text-deepteal-600" />}
        accentBorder="gradient"
        className="mb-8"
      >

        {/* Search Mode Toggle */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {locale === 'en' ? 'Search Mode' : 'खोज मोड'}
          </label>
          <div className="flex gap-3">
            <button
              onClick={() => setSearchMode('today')}
              className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                searchMode === 'today'
                  ? 'bg-gradient-to-r from-deepteal-500 to-deepteal-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Star className="w-5 h-5" />
              {locale === 'en' ? "Today's Muhurats" : 'आज के मुहूर्त'}
            </button>
            <button
              onClick={() => setSearchMode('specific')}
              className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                searchMode === 'specific'
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Calendar className="w-5 h-5" />
              {locale === 'en' ? 'Search by Type' : 'प्रकार से खोजें'}
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            {searchMode === 'today'
              ? (locale === 'en'
                  ? 'See all auspicious times available today for different activities'
                  : 'विभिन्न कार्यों के लिए आज उपलब्ध सभी शुभ समय देखें')
              : (locale === 'en'
                  ? 'Search for a specific muhurat type over multiple days'
                  : 'कई दिनों में किसी विशिष्ट मुहूर्त प्रकार की खोज करें')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Muhurat Type Selection - only for specific mode */}
          {searchMode === 'specific' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {locale === 'en' ? 'Muhurat Type' : 'मुहूर्त का प्रकार'}
              </label>
              <Select
                value={muhuratType}
                onChange={(value) => setMuhuratType(value as MuhuratType)}
                options={MUHURAT_RULES.map((rule) => ({ value: rule.id, label: rule.name[lang] }))}
              />
            </div>
          )}

          {/* City Selection */}
          <div className={searchMode === 'today' ? 'md:col-span-2' : ''}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="w-4 h-4 inline mr-1" />
              {locale === 'en' ? 'Your City' : 'आपका शहर'}
            </label>
            <Select
              value={selectedCity}
              onChange={setSelectedCity}
              options={CITIES.map(c => ({
                value: c.id,
                label: c.name[locale as 'en' | 'hi'],
              }))}
            />
          </div>
        </div>

        {/* Days to Search - only for specific mode */}
        {searchMode === 'specific' && (
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="w-4 h-4 inline mr-1" />
              {locale === 'en' ? 'Search Period' : 'खोज अवधि'}
            </label>
            <div className="flex flex-wrap gap-3">
              {PERIODS.map((days) => (
                <button
                  key={days}
                  onClick={() => setDaysToSearch(days)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    daysToSearch === days
                      ? 'bg-amber-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {days} {locale === 'en' ? 'Days' : 'दिन'}
                </button>
              ))}
            </div>
          </div>
        )}

        <Button
          onClick={handleSearch}
          isLoading={isCalculating}
          leftIcon={searchMode === 'today' ? <Star className="w-5 h-5" /> : <Search className="w-5 h-5" />}
          className={searchMode === 'today'
            ? "bg-gradient-to-r from-deepteal-500 to-deepteal-600 hover:from-deepteal-600 hover:to-deepteal-700"
            : "bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700"}
        >
          {searchMode === 'today'
            ? (locale === 'en' ? "Show Today's Muhurats" : 'आज के मुहूर्त दिखाएं')
            : (locale === 'en' ? 'Find Muhurats' : 'मुहूर्त खोजें')}
        </Button>
      </SectionCard>

      {/* Muhurta Portal Hero CTA */}
      <section className="relative rounded-3xl overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-deepteal-600 via-deepteal-500 to-deepteal-600" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 40%)' }} />

        {/* Content */}
        <div className="relative px-6 py-10 md:px-12 md:py-14 text-center">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center mx-auto mb-6">
            <CalendarClock className="w-8 h-8 md:w-10 md:h-10 text-white" />
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
            {locale === 'hi' ? 'मुहूर्त पोर्टल' : 'Muhurta Portal'}
          </h3>
          <p className="text-base md:text-lg text-white/85 max-w-xl mx-auto mb-6 leading-relaxed">
            {locale === 'hi'
              ? 'विवाह, गृह प्रवेश, व्यापार शुरू करने और अन्य शुभ कार्यों के लिए सटीक पंचांग आधारित मुहूर्त। तिथि, नक्षत्र, योग और करण सहित विस्तृत विश्लेषण।'
              : 'Precise Panchang-based muhurta for weddings, housewarming, business launch, and more. Detailed analysis with tithi, nakshatra, yoga, and karana.'}
          </p>

          {/* Feature pills */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8">
            {(locale === 'hi'
              ? ['पंचांग विश्लेषण', 'राहु काल छानना', 'शहर आधारित', '100% मुफ्त']
              : ['Panchang Analysis', 'Rahu Kaal Filter', 'City-Based', '100% Free']
            ).map((feature) => (
              <span key={feature} className="px-3 py-1.5 rounded-full text-xs md:text-sm font-medium bg-white/15 text-white/90 backdrop-blur-sm border border-white/10">
                {feature}
              </span>
            ))}
          </div>

          <a
            href={`https://muhurta.vastucart.in${locale === 'hi' ? '/hi' : ''}`}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-deepteal-700 font-semibold rounded-xl shadow-lg hover:shadow-xl hover:bg-cream-50 transition-all text-base"
          >
            {locale === 'hi' ? 'मुहूर्त खोजें' : 'Find Your Muhurta'}
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {!found && <EducationalSection title={educational.title} content={educational.content} />}

      {found && (
        <div className="animate-fade-in-up space-y-6" aria-live="polite">
          <HeroResultCard
            title={found.mode === 'today' ? (lang === 'hi' ? 'आज के शुभ मुहूर्त' : "Today's Auspicious Muhurats") : getMuhuratRule(found.type).name[lang]}
            subtitle={`${dateOf(found.date, lang)} • ${found.cityName[lang]}`}
            colorScheme={count > 0 ? 'warmaccent' : 'deepteal'}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <HeroStatCard label={lang === 'hi' ? 'शुभ समय मिले' : 'Muhurats found'} value={count.toString()} colorScheme={count > 0 ? 'warmaccent' : 'deepteal'} />
              <HeroStatCard label={lang === 'hi' ? 'खोज अवधि' : 'Search period'} value={`${found.days} ${lang === 'hi' ? 'दिन' : found.days === 1 ? 'day' : 'days'}`} colorScheme={count > 0 ? 'warmaccent' : 'deepteal'} />
            </div>
          </HeroResultCard>

          {found.closed.length > 0 && (
            <SectionCard accentBorder="warmaccent">
              <p className="text-gray-800">
                {lang === 'hi' ? 'इस अवधि में ये दिन छोड़े गए हैं: ' : 'These days are left out of this search: '}
                {found.closed.map((season) => SEASON_NAMES[season][lang]).join('; ')}{lang === 'hi' ? '।' : '.'}
              </p>
            </SectionCard>
          )}

          {found.groups.map((group) => (
            <section key={group.type} className="space-y-4">
              {found.mode === 'today' && <h3 className="text-xl font-semibold text-gray-900">{getMuhuratRule(group.type).name[lang]}</h3>}
              {group.windows.map((muhurat) => (
                <MuhuratCard key={`${group.type}-${muhurat.start.getTime()}`} muhurat={muhurat} lang={lang} withDate={found.mode === 'specific'} />
              ))}
            </section>
          ))}

          {count === 0 && (
            <SectionCard className="text-center py-10">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{lang === 'hi' ? 'कोई मुहूर्त नहीं मिला' : 'No muhurat found'}</h3>
              <p className="text-gray-700">
                {found.mode === 'today'
                  ? (lang === 'hi' ? 'आज के बचे हुए समय में पंचांग अनुकूल नहीं है। आगे के दिनों में खोजें।' : 'The almanac is not favourable for the rest of today. Try the coming days.')
                  : (lang === 'hi' ? 'खोज अवधि बढ़ाकर देखें।' : 'Try a longer search period.')}
              </p>
            </SectionCard>
          )}

          <p className="text-sm text-gray-700">
            {lang === 'hi'
              ? 'ये समय पंचांग से निकले हैं। विवाह जैसे बड़े काम में वर-वधू की कुंडली और लग्न भी देखे जाते हैं, इसलिए तिथि पक्की करने से पहले अपने पंडित जी से पूछें। अलग-अलग पंचांगों में कुछ तिथियाँ अलग हो सकती हैं।'
              : 'These times come from the almanac. For a wedding or another large event the charts of the people involved and the rising sign are also checked, so confirm the date with your priest. Almanacs can differ on some dates.'}
          </p>

          <RelatedToolsSection tools={relatedTools} locale={lang} />
        </div>
      )}
    </ToolLayout>
  );
}
