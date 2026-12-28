'use client';

import { Sparkles } from 'lucide-react';

import { useState, useMemo, useCallback } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { CustomSelect } from '@/components/ui/custom-select';
import {
  calculateNameCorrection,
  NameCorrectionResult,
} from '@/lib/numerology/name-correction';
import { isRealDate, planetNameOf, type Rating } from '@/lib/numerology/core';
import type { SpellingChange } from '@/lib/numerology/spelling-changes';
import { ratingLabel } from '@/components/tools/rating-panel';
import { EducationalSection } from '@/components/tools/educational-section';
import { RelatedToolsSection, RelatedTool } from '@/components/tools/related-tools-section';

// ============================================================================
// Custom Date Input Component - Modern and Fluid
// ============================================================================
function ModernDateInput({
  value,
  onChange,
  label,
  locale,
}: {
  value: string;
  onChange: (date: string) => void;
  label: string;
  locale: 'en' | 'hi';
}) {
  const [day, setDay] = useState(value ? value.split('-')[2] : '');
  const [month, setMonth] = useState(value ? value.split('-')[1] : '');
  const [year, setYear] = useState(value ? value.split('-')[0] : '');

  const months = useMemo(
    () => [
      { value: '01', en: 'January', hi: 'जनवरी' },
      { value: '02', en: 'February', hi: 'फरवरी' },
      { value: '03', en: 'March', hi: 'मार्च' },
      { value: '04', en: 'April', hi: 'अप्रैल' },
      { value: '05', en: 'May', hi: 'मई' },
      { value: '06', en: 'June', hi: 'जून' },
      { value: '07', en: 'July', hi: 'जुलाई' },
      { value: '08', en: 'August', hi: 'अगस्त' },
      { value: '09', en: 'September', hi: 'सितंबर' },
      { value: '10', en: 'October', hi: 'अक्टूबर' },
      { value: '11', en: 'November', hi: 'नवंबर' },
      { value: '12', en: 'December', hi: 'दिसंबर' },
    ],
    []
  );

  const updateDate = useCallback(
    (d: string, m: string, y: string) => {
      if (d && m && y && y.length === 4) {
        const paddedDay = d.padStart(2, '0');
        const paddedMonth = m.padStart(2, '0');
        onChange(`${y}-${paddedMonth}-${paddedDay}`);
      }
    },
    [onChange]
  );

  const handleDayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 2);
    if (parseInt(val) <= 31 || val === '') {
      setDay(val);
      updateDate(val, month, year);
    }
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 4);
    setYear(val);
    updateDate(day, month, val);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <div className="flex gap-2">
        {/* Day */}
        <div className="relative flex-1">
          <input
            type="text"
            value={day}
            onChange={handleDayChange}
            className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-deepteal-500 focus:ring-4 focus:ring-deepteal-100 transition-all text-center text-lg font-semibold bg-white"
            maxLength={2}
          />
          <span className="absolute -top-2 left-3 bg-white px-1 text-xs text-gray-500">
            {locale === 'en' ? 'Day' : 'दिन'}
          </span>
        </div>

        {/* Month */}
        <div className="relative flex-[2]">
          <CustomSelect
            value={month}
            onChange={(val) => {
              setMonth(val);
              updateDate(day, val, year);
            }}
            options={[
              { value: '', label: locale === 'en' ? 'Month' : 'महीना' },
              ...months.map((m) => ({ value: m.value, label: m[locale] })),
            ]}
          />
          <span className="absolute -top-2 left-3 bg-white px-1 text-xs text-gray-500 z-10">
            {locale === 'en' ? 'Month' : 'महीना'}
          </span>
        </div>

        {/* Year */}
        <div className="relative flex-1">
          <input
            type="text"
            value={year}
            onChange={handleYearChange}
            className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-deepteal-500 focus:ring-4 focus:ring-deepteal-100 transition-all text-center text-lg font-semibold bg-white"
            maxLength={4}
          />
          <span className="absolute -top-2 left-3 bg-white px-1 text-xs text-gray-500">
            {locale === 'en' ? 'Year' : 'वर्ष'}
          </span>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// Animated Number Display
// ============================================================================
function AnimatedNumber({
  value,
  size = 'lg',
  color = 'deepteal',
}: {
  value: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: string;
}) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-lg',
    md: 'w-12 h-12 text-2xl',
    lg: 'w-16 h-16 text-3xl',
    xl: 'w-20 h-20 text-4xl',
  };

  const colorClasses: Record<string, string> = {
    deepteal: 'from-deepteal-400 to-deepteal-600',
    purple: 'from-warmaccent-400 to-deepteal-600',
    indigo: 'from-deepteal-400 to-deepteal-600',
    emerald: 'from-emerald-400 to-emerald-600',
    pink: 'from-pink-400 to-pink-600',
    amber: 'from-warmaccent-400 to-warmaccent-600',
  };

  return (
    <div
      className={`${sizeClasses[size]} rounded-full bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center text-white font-bold shadow-lg animate-fade-in-up`}
    >
      {value}
    </div>
  );
}

// ============================================================================
// Rating Meter
// ============================================================================
function RatingMeter({ rating, locale }: { rating: Rating; locale: 'en' | 'hi' }) {
  const colors = {
    excellent: { bg: 'bg-green-500', ring: 'ring-green-200' },
    good: { bg: 'bg-deepteal-500', ring: 'ring-deepteal-200' },
    average: { bg: 'bg-yellow-500', ring: 'ring-yellow-200' },
    challenging: { bg: 'bg-red-500', ring: 'ring-red-200' },
  }[rating.level];

  return (
    <div className={`w-32 h-32 rounded-full ring-8 ${colors.ring} p-2`}>
      <div className="w-full h-full rounded-full bg-gray-100 relative overflow-hidden">
        <div style={{ height: `${(rating.points / rating.outOf) * 100}%` }} className={`absolute bottom-0 left-0 right-0 ${colors.bg}`} />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-gray-900">{rating.points}/{rating.outOf}</span>
          <span className="text-xs text-gray-900">{ratingLabel(rating.level, locale)}</span>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// Letter Suggestion Card - New Design
// ============================================================================
function LetterSuggestionCard({
  suggestion,
  locale,
  index,
}: {
  suggestion: SpellingChange;
  locale: 'en' | 'hi';
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);

  const operationConfig = {
    add: {
      icon: '+',
      color: 'from-emerald-500 to-green-500',
      bg: 'bg-emerald-50',
      text: 'text-emerald-700',
      border: 'border-emerald-200',
      label: { en: 'Add Letter', hi: 'अक्षर जोड़ें' },
    },
    remove: {
      icon: '−',
      color: 'from-red-500 to-rose-500',
      bg: 'bg-red-50',
      text: 'text-red-700',
      border: 'border-red-200',
      label: { en: 'Remove Letter', hi: 'अक्षर हटाएं' },
    },
    double: {
      icon: '×2',
      color: 'from-deepteal-500 to-warmaccent-500',
      bg: 'bg-deepteal-50',
      text: 'text-deepteal-700',
      border: 'border-deepteal-200',
      label: { en: 'Double Letter', hi: 'अक्षर दोहराएं' },
    },
  };

  const config = operationConfig[suggestion.operation];
  const scoreColor = suggestion.to.level === 'excellent' ? 'text-green-600 border-green-400' :
                     suggestion.to.level === 'good' ? 'text-deepteal-600 border-deepteal-400' :
                     'text-amber-600 border-amber-400';

  return (
    <div
      onClick={() => setExpanded(!expanded)}
      className={`relative bg-white rounded-2xl border-2 ${expanded ? 'border-deepteal-400' : 'border-gray-100'} shadow-md hover:shadow-xl transition-all cursor-pointer overflow-hidden animate-fade-in-up`}
    >
      {/* Rank Badge */}
      <div className={`absolute top-0 left-0 w-10 h-10 bg-gradient-to-br ${config.color} rounded-br-2xl flex items-center justify-center text-white font-bold shadow`}>
        {index + 1}
      </div>

      <div className="p-5 pl-14">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            {/* Operation Badge */}
            <div className="flex items-center gap-2 mb-3">
              <span className={`${config.bg} ${config.text} px-3 py-1 rounded-lg text-sm font-semibold flex items-center gap-1.5`}>
                <span className="text-lg font-bold">{config.icon}</span>
                {config.label[locale]}
              </span>
            </div>

            {/* Letter Display */}
            <div className="flex items-center gap-3 mb-3">
              <span className={`w-14 h-14 rounded-xl bg-gradient-to-br ${config.color} flex items-center justify-center text-white text-2xl font-bold shadow-lg`}>
                {suggestion.letter}
              </span>
              <div>
                <p className="text-lg font-semibold text-gray-900">{suggestion.spelling}</p>
              </div>
            </div>

            {/* Vibrational Shift */}
            <div className="flex items-center gap-2 text-sm">
              <span className="px-2 py-1 bg-gray-100 rounded font-medium">
                {planetNameOf(suggestion.fromNumber)[locale]} ({suggestion.fromNumber})
              </span>
              <span className="text-gray-400">→</span>
              <span className={`px-2 py-1 ${config.bg} ${config.text} rounded font-medium`}>
                {planetNameOf(suggestion.toNumber)[locale]} ({suggestion.toNumber})
              </span>
            </div>
          </div>

          {/* Alignment Score */}
          <div className="flex flex-col items-center">
            <div className={`w-16 h-16 rounded-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center border-4 ${scoreColor}`}>
              <span className={`text-xl font-bold ${scoreColor.split(' ')[0]}`}>{suggestion.to.points}/{suggestion.to.outOf}</span>
            </div>
            <span className="text-xs text-gray-500 mt-1">
              {locale === 'en' ? `now ${suggestion.from.points}/${suggestion.from.outOf}` : `अभी ${suggestion.from.points}/${suggestion.from.outOf}`}
            </span>
          </div>
        </div>
      </div>

      {/* Expanded Details */}
      {expanded && (
        <div className={`border-t ${config.border} ${config.bg} animate-fade-in-up`}>
          <div className="p-5 space-y-4">
            {/* Why This Works */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
                <span></span>
                {locale === 'en' ? 'Why it scores higher' : 'अधिक अंक क्यों'}
              </h4>
              <ul className="text-gray-700 text-sm leading-relaxed space-y-1">
                {suggestion.to.reasons.map((reason) => <li key={reason.en}>{reason[locale]}</li>)}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// Quick Test Input
// ============================================================================
function QuickTest({
  dateOfBirth,
  locale,
}: {
  dateOfBirth: string;
  locale: 'en' | 'hi';
}) {
  const [testName, setTestName] = useState('');
  const [testResult, setTestResult] = useState<NameCorrectionResult | null>(null);
  const [unreadable, setUnreadable] = useState(false);

  const handleTest = () => {
    if (testName.trim() && dateOfBirth) {
      const result = calculateNameCorrection(testName.trim(), dateOfBirth);
      setTestResult(result);
      setUnreadable(!result);
    }
  };

  const colors = {
    excellent: 'text-green-800 bg-green-50',
    good: 'text-deepteal-800 bg-deepteal-50',
    average: 'text-amber-900 bg-amber-50',
    challenging: 'text-red-800 bg-red-50',
  };

  return (
    <div className="bg-gradient-to-r from-deepteal-50 to-warmaccent-50 rounded-2xl p-6 border border-deepteal-100">
      <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
        
        {locale === 'en' ? 'Quick Name Test' : 'त्वरित नाम परीक्षण'}
      </h3>
      <p className="text-sm text-gray-600 mb-4">
        {locale === 'en'
          ? 'Test any name variation instantly to see its numerology'
          : 'किसी भी नाम विविधता का अंकशास्त्र देखने के लिए तुरंत परीक्षण करें'}
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={testName}
          onChange={(e) => setTestName(e.target.value)}
          className="flex-1 px-4 py-3 rounded-xl border-2 border-deepteal-200 focus:border-deepteal-500 focus:ring-4 focus:ring-deepteal-100 transition-all"
        />
        <button
          onClick={handleTest}
          disabled={!testName.trim()}
          className="w-full sm:w-auto px-6 py-3 bg-deepteal-500 text-white rounded-xl font-medium hover:bg-deepteal-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all whitespace-nowrap"
        >
          {locale === 'en' ? 'Test' : 'परीक्षण'}
        </button>
      </div>

        {unreadable && <p className="mt-3 text-sm text-amber-800">{WRITE_IN_ENGLISH[locale]}</p>}
        {testResult && (
          <div
            className="mt-4 p-4 bg-white rounded-xl border border-deepteal-100 animate-fade-in-up"
          >
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-lg font-semibold text-gray-800">{testResult.originalName}</p>
                <div className="flex gap-4 text-sm">
                  <span className="text-deepteal-600">Pythagorean: {testResult.pythagoreanNumber}</span>
                  <span className="text-deepteal-600">Chaldean: {testResult.chaldeanNumber}</span>
                </div>
              </div>
              <div className={`px-4 py-2 rounded-xl font-semibold ${colors[testResult.rating.level]}`}>
                {testResult.rating.points}/{testResult.rating.outOf}
              </div>
            </div>
          </div>
        )}
    </div>
  );
}

const WRITE_IN_ENGLISH = {
  en: 'Please write the name in English letters, so each letter can be counted.',
  hi: 'कृपया नाम अंग्रेज़ी अक्षरों में लिखें, ताकि हर अक्षर गिना जा सके।',
};
const NOT_A_DATE = { en: 'That date is not in the calendar. Please check it.', hi: 'यह तिथि कैलेंडर में नहीं है। कृपया जाँचें।' };

// ============================================================================
// Main Component
// ============================================================================
export default function NameCorrectionCalculator() {
  const locale = useLocale() as 'en' | 'hi';
  const t = useTranslations('tools.numerology.nameCorrection');
  const [fullName, setFullName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [result, setResult] = useState<NameCorrectionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const educational = t.raw('educational') as { title: string; content: string[] };
  const relatedTools = t.raw('relatedTools') as RelatedTool[];

  const labels = useMemo(
    () => ({
      fullName: locale === 'en' ? 'Your Full Name' : 'आपका पूरा नाम',
      dateOfBirth: locale === 'en' ? 'Date of Birth' : 'जन्म तिथि',
      analyze: locale === 'en' ? 'Analyze My Name' : 'मेरे नाम का विश्लेषण करें',
      placeholder: locale === 'en' ? 'Enter your full name as you write it' : 'जैसा आप लिखते हैं अपना पूरा नाम दर्ज करें',
      currentAnalysis: locale === 'en' ? 'Your Current Name Analysis' : 'आपका वर्तमान नाम विश्लेषण',
      coreNumbers: locale === 'en' ? 'Core Numbers' : 'मूल अंक',
      lifePathNum: locale === 'en' ? 'Life Path' : 'भाग्यांक',
      birthDayNum: locale === 'en' ? 'Birth Day' : 'जन्म दिन',
      pythagorean: locale === 'en' ? 'Pythagorean' : 'पाइथागोरियन',
      chaldean: locale === 'en' ? 'Chaldean' : 'कैल्डियन',
      soulUrge: locale === 'en' ? 'Soul Urge' : 'आत्मा की इच्छा',
      personality: locale === 'en' ? 'Personality' : 'व्यक्तित्व',
      nameCompatibility: locale === 'en' ? 'Name Compatibility' : 'नाम संगतता',
      traits: locale === 'en' ? 'Personality Traits' : 'व्यक्तित्व लक्षण',
      suggestions: locale === 'en' ? 'Fine-Tune Your Spelling' : 'अपनी वर्तनी को ठीक करें',
      suggestionsDesc: locale === 'en'
        ? 'Tap any suggestion to see details. Add the letter anywhere in your name—you decide the placement!'
        : 'विवरण देखने के लिए किसी भी सुझाव पर टैप करें। अपने नाम में कहीं भी अक्षर जोड़ें—आप स्थान तय करें!',
      noSuggestions: locale === 'en'
        ? 'Your name has excellent numerological harmony! No corrections needed.'
        : 'आपके नाम में उत्कृष्ट अंकशास्त्रीय सामंजस्य है! किसी सुधार की आवश्यकता नहीं।',
      targetNumbers: locale === 'en' ? 'Target Numbers' : 'लक्ष्य अंक',
      targetDesc: locale === 'en'
        ? 'These numbers harmonize best with your birth energy'
        : 'ये अंक आपकी जन्म ऊर्जा के साथ सबसे अच्छा सामंजस्य रखते हैं',
      rulingPlanet: locale === 'en' ? 'Ruling Planet' : 'शासक ग्रह',
    }),
    [locale]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim() && dateOfBirth) {
      const correction = isRealDate(dateOfBirth) ? calculateNameCorrection(fullName.trim(), dateOfBirth) : null;
      setResult(correction);
      setError(correction ? null : (isRealDate(dateOfBirth) ? WRITE_IN_ENGLISH : NOT_A_DATE)[locale]);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Input Form - Modern Card */}
      <div
        className="bg-white rounded-3xl shadow-2xl p-8 mb-8 border border-gray-100 animate-fade-in-up"
      >
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Name Input */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              {labels.fullName}
            </label>
            <div className="relative">
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-deepteal-500 focus:ring-4 focus:ring-deepteal-100 transition-all text-xl font-medium"
                required
              />
              {fullName && (
                <div
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500 animate-fade-in-up"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </div>
          </div>

          {/* Date Input - Custom Component */}
          <ModernDateInput
            value={dateOfBirth}
            onChange={setDateOfBirth}
            label={labels.dateOfBirth}
            locale={locale}
          />

          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 px-6 bg-gradient-to-r from-deepteal-500 via-deepteal-600 to-emerald-600 text-white rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            {labels.analyze}
          </button>
        </form>
      </div>

      {/* Educational Section */}
      {!result && (
        <EducationalSection
          title={educational.title}
          content={educational.content}
          blogLink="/blog/name-correction-numerology-change-luck"
          blogLinkText={locale === 'hi' ? 'पूरी गाइड पढ़ें' : 'Read Complete Guide'}
        />
      )}

      {/* Results */}
        {result && (
          <div
            key="results"
            className="space-y-8 animate-fade-in-up"
          >
            {/* Main Analysis Card */}
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 text-white shadow-2xl">
              <div className="flex flex-col lg:flex-row items-center gap-8">
                {/* Compatibility Meter */}
                <div className="flex-shrink-0">
                  <RatingMeter rating={result.rating} locale={locale} />
                </div>

                {/* Name Display */}
                <div className="flex-1 text-center lg:text-left">
                  <p className="text-sm text-gray-400 mb-2">{labels.currentAnalysis}</p>
                  <h2 className="text-4xl font-bold mb-4 tracking-wide">&ldquo;{result.originalName}&rdquo;</h2>
                  <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                    {result.traits.map((trait, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-1.5 bg-white/10 backdrop-blur rounded-full text-sm font-medium"
                      >
                        {trait[locale]}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Planet Info */}
                <div className="flex-shrink-0 text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-warmaccent-400 to-warmaccent-500 flex items-center justify-center mb-2 mx-auto shadow-lg"><Sparkles className="w-10 h-10" aria-hidden="true" /></div>
                  <p className="text-xs text-gray-400">{labels.rulingPlanet}</p>
                  <p className="font-semibold">{result.planet[locale]}</p>
                </div>
              </div>

              {/* Numbers Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 mt-8 pt-8 border-t border-white/10">
                <div className="text-center">
                  <AnimatedNumber value={result.lifePathNumber} size="md" color="deepteal" />
                  <p className="text-xs text-gray-400 mt-2">{labels.lifePathNum}</p>
                </div>
                <div className="text-center">
                  <AnimatedNumber value={result.birthDayNumber} size="md" color="emerald" />
                  <p className="text-xs text-gray-400 mt-2">{labels.birthDayNum}</p>
                </div>
                <div className="text-center">
                  <AnimatedNumber value={result.pythagoreanNumber} size="md" color="purple" />
                  <p className="text-xs text-gray-400 mt-2">{labels.pythagorean}</p>
                </div>
                <div className="text-center">
                  <AnimatedNumber value={result.chaldeanNumber} size="md" color="indigo" />
                  <p className="text-xs text-gray-400 mt-2">{labels.chaldean}</p>
                </div>
                <div className="text-center">
                  <AnimatedNumber value={result.soulUrge} size="md" color="pink" />
                  <p className="text-xs text-gray-400 mt-2">{labels.soulUrge}</p>
                </div>
                <div className="text-center">
                  <AnimatedNumber value={result.personality} size="md" color="amber" />
                  <p className="text-xs text-gray-400 mt-2">{labels.personality}</p>
                </div>
              </div>
            </div>

            {/* Guidance Message */}
            <div
              className="bg-gradient-to-r from-warmaccent-50 to-warmaccent-100 rounded-2xl p-6 border border-amber-100 animate-fade-in-up"
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl"></div>
                <div className="text-amber-900 leading-relaxed space-y-2">
                  <p>{result.guidance[locale]}</p>
                  <ul className="text-sm">
                    {result.rating.reasons.map((reason) => <li key={reason.en}>{reason[locale]}</li>)}
                  </ul>
                </div>
              </div>
            </div>

            {/* Target Numbers */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <h3 className="text-lg font-bold text-gray-800 mb-2">{labels.targetNumbers}</h3>
              <p className="text-sm text-gray-500 mb-4">{labels.targetDesc}</p>
              <div className="flex flex-wrap gap-3">
                {result.targetNumbers.map((num) => (
                  <div
                    key={num}
                    className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center text-white text-xl font-bold shadow-md animate-fade-in-up"
                  >
                    {num}
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Test */}
            {dateOfBirth && <QuickTest dateOfBirth={dateOfBirth} locale={locale} />}

            {/* Related Tools Section */}
            <RelatedToolsSection
              tools={relatedTools}
              locale={locale as 'en' | 'hi'}
            />

            {/* Letter-Based Suggestions (New) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{labels.suggestions}</h2>
                  <p className="text-sm text-gray-500">{labels.suggestionsDesc}</p>
                </div>
              </div>

              {result.changes.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {result.changes.map((suggestion, idx) => (
                    <LetterSuggestionCard
                      key={idx}
                      suggestion={suggestion}
                      locale={locale}
                      index={idx}
                    />
                  ))}
                </div>
              ) : (
                <div
                  className="text-center py-12 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-100 animate-fade-in-up"
                >
                  <div className="text-6xl mb-4"></div>
                  <p className="text-xl font-semibold text-green-800">{labels.noSuggestions}</p>
                </div>
              )}
            </div>
          </div>
        )}
    </div>
  );
}
