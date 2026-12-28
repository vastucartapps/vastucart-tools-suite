'use client';

import { useState } from 'react';
import { Star, Heart, Sparkles, Users, Baby } from 'lucide-react';
import { CustomSelect } from '@/components/ui/custom-select';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import { ratingLabel } from '@/components/tools/rating-panel';
import {
  calculateChildNameSuggestions,
  ChildNameResult,
  AVAILABLE_QUALITIES,
} from '@/lib/numerology/childName';

const ORIGIN_HI: Record<string, string> = { Sanskrit: 'संस्कृत', Persian: 'फ़ारसी', Arabic: 'अरबी', Hindi: 'हिंदी', Tamil: 'तमिल', English: 'अंग्रेज़ी', Greek: 'यूनानी', Hebrew: 'हिब्रू', Italian: 'इतालवी' };

interface ChildNameCalculatorProps {
  locale: string;
  translations: {
    title: string;
    fatherDob: string;
    motherDob: string;
    childGender: string;
    genderOptions: {
      male: string;
      female: string;
      any: string;
    };
    desiredQualities: string;
    selectQualities: string;
    startingLetter: string;
    anyLetter: string;
    calculate: string;
    calculating: string;
    results: {
      title: string;
      parentNumbers: string;
      fatherLifePath: string;
      motherLifePath: string;
      fatherBirthDay: string;
      motherBirthDay: string;
      harmonyNumber: string;
      idealNumbers: string;
      recommendedLetters: string;
      nameSuggestions: string;
      compatibilityScore: string;
      meaning: string;
      numerologyNumber: string;
      matchReason: string;
      traits: string;
      guidance: string;
      noResults: string;
    };
    placeholders: {
      day: string;
      month: string;
      year: string;
    };
    months: string[];
  };
}

// Name Card Component
function NameCard({
  suggestion,
  locale,
  translations,
}: {
  suggestion: ChildNameResult['nameSuggestions'][0];
  locale: string;
  translations: ChildNameCalculatorProps['translations']['results'];
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-gray-900">{locale === 'hi' ? `${suggestion.nameHi} (${suggestion.name})` : suggestion.name}</h3>
              <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full capitalize">
                {suggestion.gender === 'male'
                  ? locale === 'hi'
                    ? 'लड़का'
                    : 'Boy'
                  : locale === 'hi'
                    ? 'लड़की'
                    : 'Girl'}
              </span>
            </div>
            <p className="text-sm text-gray-600 mt-1">
              {locale === 'hi' ? suggestion.meaning.hi : suggestion.meaning.en}
            </p>
          </div>

          <div className="flex flex-col items-end gap-1">
            <div className="px-3 py-1 rounded-full bg-deepteal-100 text-deepteal-800 text-sm font-semibold">
              {suggestion.rating.points}/{suggestion.rating.outOf}
            </div>
            <span className="text-xs text-gray-700">{ratingLabel(suggestion.rating.level, locale as 'en' | 'hi')}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-3">
          <div className="flex items-center gap-1 text-sm">
            <span className="text-gray-500">{translations.numerologyNumber}:</span>
            <span className="font-bold text-deepteal-600">{suggestion.nameNumber}</span>
          </div>
          <span className="text-gray-500">|</span>
          <span className="text-xs text-gray-500">{locale === 'hi' ? ORIGIN_HI[suggestion.origin] ?? suggestion.origin : suggestion.origin}</span>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-gray-100 p-4 bg-gray-50 space-y-3">
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase">{translations.matchReason}</span>
            <ul className="text-sm text-gray-700 mt-1 space-y-1">
              {suggestion.rating.reasons.map((reason) => (
                <li key={reason.en}>{locale === 'hi' ? reason.hi : reason.en}</li>
              ))}
              {suggestion.matchesQualities && (
                <li>{locale === 'hi' ? 'इसका अंक आपके चुने हुए गुणों से मेल खाता है' : 'Its number goes with the qualities you chose'}</li>
              )}
            </ul>
          </div>
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase">{translations.traits}</span>
            <p className="text-sm text-gray-700 mt-1">
              {locale === 'hi' ? suggestion.traits.hi : suggestion.traits.en}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ChildNameCalculator({ locale, translations }: ChildNameCalculatorProps) {
  // Father's DOB
  const [fatherDob, setFatherDob] = useState<Date | null>(null);

  // Mother's DOB
  const [motherDob, setMotherDob] = useState<Date | null>(null);

  // Child preferences
  const [childGender, setChildGender] = useState<'male' | 'female' | 'any'>('any');
  const [selectedQualities, setSelectedQualities] = useState<string[]>([]);
  const [startingLetter, setStartingLetter] = useState('');

  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<ChildNameResult | null>(null);

  const handleCalculate = () => {
    if (!fatherDob || !motherDob) return;

    setIsCalculating(true);

    setTimeout(() => {
      const calculatedResult = calculateChildNameSuggestions({
        father: {
          day: fatherDob.getDate(),
          month: fatherDob.getMonth() + 1,
          year: fatherDob.getFullYear(),
        },
        mother: {
          day: motherDob.getDate(),
          month: motherDob.getMonth() + 1,
          year: motherDob.getFullYear(),
        },
        childGender,
        desiredQualities: selectedQualities,
        preferredStartingLetter: startingLetter || undefined,
      });

      setResult(calculatedResult);
      setIsCalculating(false);
    }, 500);
  };

  const toggleQuality = (quality: string) => {
    setSelectedQualities((prev) =>
      prev.includes(quality) ? prev.filter((q) => q !== quality) : [...prev, quality]
    );
  };

  const isFormValid = fatherDob !== null && motherDob !== null;

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  return (
    <div className="space-y-8">
      {/* Calculator Form */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
        <div className="space-y-6">
          {/* Parents' DOB Section */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Father's DOB */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <Users className="w-4 h-4 text-deepteal-500" />
                {translations.fatherDob}
              </div>
              <BirthDatePicker
                value={fatherDob}
                onChange={setFatherDob}
                locale={locale as 'en' | 'hi'}
                minYear={1940}
                maxYear={new Date().getFullYear()}
                required
              />
            </div>

            {/* Mother's DOB */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <Heart className="w-4 h-4 text-pink-500" />
                {translations.motherDob}
              </div>
              <BirthDatePicker
                value={motherDob}
                onChange={setMotherDob}
                locale={locale as 'en' | 'hi'}
                minYear={1940}
                maxYear={new Date().getFullYear()}
                required
              />
            </div>
          </div>

          {/* Child Gender */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <Baby className="w-4 h-4 text-deepteal-500" />
              {translations.childGender}
            </label>
            <div className="grid grid-cols-3 gap-3">
              {(['male', 'female', 'any'] as const).map((gender) => (
                <button
                  key={gender}
                  type="button"
                  onClick={() => setChildGender(gender)}
                  className={`py-3 px-4 rounded-xl border-2 transition-all text-sm font-medium ${
                    childGender === gender
                      ? 'border-deepteal-500 bg-deepteal-50 text-deepteal-700'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {translations.genderOptions[gender]}
                </button>
              ))}
            </div>
          </div>

          {/* Desired Qualities */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <Sparkles className="w-4 h-4 text-amber-500" />
              {translations.desiredQualities}
            </label>
            <p className="text-xs text-gray-500">{translations.selectQualities}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {AVAILABLE_QUALITIES.map((quality) => (
                <button
                  key={quality.value}
                  type="button"
                  onClick={() => toggleQuality(quality.value)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedQualities.includes(quality.value)
                      ? 'bg-deepteal-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {locale === 'hi' ? quality.label.hi : quality.label.en}
                </button>
              ))}
            </div>
          </div>

          {/* Starting Letter */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <Star className="w-4 h-4 text-deepteal-500" />
              {translations.startingLetter}
            </label>
            <CustomSelect
              value={startingLetter}
              onChange={setStartingLetter}
              options={[
                { value: '', label: translations.anyLetter },
                ...alphabet.map((letter) => ({ value: letter, label: letter })),
              ]}
            />
          </div>

          {/* Calculate Button */}
          <button
            onClick={handleCalculate}
            disabled={!isFormValid || isCalculating}
            className="w-full py-4 bg-gradient-to-r from-deepteal-600 to-deepteal-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isCalculating ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                {translations.calculating}
              </span>
            ) : (
              translations.calculate
            )}
          </button>
        </div>
      </div>

      {/* Results */}
      {result && (
        <div className="space-y-6">
          {/* Parent Numbers Overview */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">{translations.results.parentNumbers}</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-deepteal-50 rounded-xl">
                <div className="text-3xl font-bold text-deepteal-600">{result.fatherLifePath}</div>
                <div className="text-sm text-gray-600 mt-1">{translations.results.fatherLifePath}</div>
              </div>
              <div className="text-center p-4 bg-pink-50 rounded-xl">
                <div className="text-3xl font-bold text-pink-600">{result.motherLifePath}</div>
                <div className="text-sm text-gray-600 mt-1">{translations.results.motherLifePath}</div>
              </div>
              <div className="text-center p-4 bg-deepteal-50 rounded-xl">
                <div className="text-3xl font-bold text-deepteal-600">{result.combinedNumber}</div>
                <div className="text-sm text-gray-600 mt-1">{translations.results.harmonyNumber}</div>
              </div>
              <div className="text-center p-4 bg-deepteal-50 rounded-xl">
                <div className="text-lg font-bold text-deepteal-600">{result.idealNumbers.join(', ')}</div>
                <div className="text-sm text-gray-600 mt-1">{translations.results.idealNumbers}</div>
              </div>
            </div>

            {/* Recommended Letters */}
            <div className="mt-4 p-4 bg-amber-50 rounded-xl">
              <div className="text-sm font-medium text-gray-700 mb-2">{translations.results.recommendedLetters}</div>
              <div className="flex flex-wrap gap-2">
                {result.recommendedLetters.map((letter) => (
                  <span
                    key={letter}
                    className="w-8 h-8 flex items-center justify-center bg-amber-500 text-white font-bold rounded-lg"
                  >
                    {letter}
                  </span>
                ))}
              </div>
            </div>

            {/* Guidance */}
            <div className="mt-4 p-4 bg-gray-50 rounded-xl">
              <div className="text-sm font-medium text-gray-700 mb-2">{translations.results.guidance}</div>
              <p className="text-sm text-gray-600">
                {locale === 'hi' ? result.guidance.hi : result.guidance.en}
              </p>
            </div>
          </div>

          {/* Name Suggestions */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {translations.results.nameSuggestions}
              <span className="ml-2 text-sm font-normal text-gray-500">
                ({result.nameSuggestions.length} {locale === 'hi' ? 'नाम' : 'names'})
              </span>
            </h2>

            {result.nameSuggestions.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {result.nameSuggestions.map((suggestion, index) => (
                  <NameCard
                    key={index}
                    suggestion={suggestion}
                    locale={locale}
                    translations={translations.results}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">{translations.results.noResults}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
