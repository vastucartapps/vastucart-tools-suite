'use client';

import { type FormEvent, type ReactNode, useEffect, useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { Calculator, RefreshCw, Car } from 'lucide-react';

import { ToolLayout } from '@/components/tools/tool-layout';
import { Button } from '@/components/ui/button';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import { EducationalSection } from '@/components/tools/educational-section';
import { SectionCard } from '@/components/ui/section-card';

import { useRouter } from '@/i18n/navigation';
import { clearInputs, dateToText, saveInputs, textToDate, useSavedInputs } from '@/lib/tools/saved-inputs';
import { VEHICLE_TOOL, isVehicleNumber, type VehicleInputs } from './inputs';

interface LuckyVehicleNumberCalculatorProps {
  /** Shown between the form and the explanation: the Quick Answer. */
  children?: ReactNode;
  locale: 'en' | 'hi';
}

export default function LuckyVehicleNumberCalculator({ locale, children }: LuckyVehicleNumberCalculatorProps) {
  const t = useTranslations('tools.numerology.luckyVehicleNumber');
  const tCommon = useTranslations('common');
  const router = useRouter();

  // Form state
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [includeBirthDate, setIncludeBirthDate] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [isOpening, startOpening] = useTransition();

  // Coming back from the result, by the Back button or by "Edit details", finds the entries as they were.
  const saved = useSavedInputs<VehicleInputs>(VEHICLE_TOOL);
  useEffect(() => {
    if (!saved) return;
    const date = textToDate(saved.birthDate);
    setVehicleNumber(typeof saved.number === 'string' ? saved.number : '');
    setBirthDate(date);
    setIncludeBirthDate(Boolean(date));
  }, [saved]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!isVehicleNumber(vehicleNumber)) {
      setError(locale === 'en' ? 'Please enter a valid vehicle number (e.g., MH12AB1234)' : 'कृपया एक वैध वाहन नंबर दर्ज करें (जैसे MH12AB1234)');
      return;
    }
    if (includeBirthDate && !birthDate) {
      setError(locale === 'en' ? 'Please select your birth date for compatibility check' : 'संगतता जांच के लिए कृपया अपनी जन्म तिथि चुनें');
      return;
    }
    setError(null);
    saveInputs(VEHICLE_TOOL, { number: vehicleNumber, birthDate: includeBirthDate && birthDate ? dateToText(birthDate) : null } satisfies VehicleInputs);
    startOpening(() => router.push(`/tools/${VEHICLE_TOOL}/result`));
  };

  const handleReset = () => {
    setVehicleNumber('');
    setBirthDate(null);
    setIncludeBirthDate(false);
    setError(null);
    clearInputs(VEHICLE_TOOL);
  };

  // Get educational content
  const educational = t.raw('educational') as { title: string; content: string[] };

  return (
    <ToolLayout
      title={t('title')}
      description={t('subtitle')}
      icon="" iconName="Car"
      category="numerology"
      categoryLabel={locale === 'en' ? 'Numerology' : 'अंकशास्त्र'}
      showRelated={false}
    >
      <div className="space-y-8">
        {/* Input Form */}
        <SectionCard
          title={locale === 'en' ? 'Enter Your Vehicle Number' : 'अपना वाहन नंबर दर्ज करें'}
          icon={<Car className="w-5 h-5 text-deepteal-600" />}
          accentBorder="gradient"
        >

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Vehicle Number Input */}
            <div>
              <label htmlFor="vehicle-number" className="block text-sm font-medium text-gray-700 mb-2">
                {locale === 'en' ? 'Vehicle Number' : 'वाहन नंबर'} *
              </label>
              <div className="relative">
                <Car className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  id="vehicle-number"
                  type="text"
                  autoComplete="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                  aria-required="true"
                  aria-invalid={Boolean(error) && !isVehicleNumber(vehicleNumber)}
                  aria-describedby={error ? 'vehicle-number-help vehicle-error' : 'vehicle-number-help'}
                  value={vehicleNumber}
                  onChange={(e) => { setVehicleNumber(e.target.value.toUpperCase()); setError(null); }}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-deepteal-500 focus:border-deepteal-500 uppercase"
                  maxLength={15}
                />
              </div>
              <p id="vehicle-number-help" className="text-xs text-gray-600 mt-1">
                {locale === 'en' ? 'Enter your car, bike, or vehicle number plate' : 'अपनी कार, बाइक या वाहन नंबर प्लेट दर्ज करें'}
              </p>
            </div>

            {/* Optional Birth Date */}
            <div>
              <label className="flex items-center gap-2 mb-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeBirthDate}
                  onChange={(e) => { setIncludeBirthDate(e.target.checked); setError(null); }}
                  className="w-4 h-4 text-deepteal-600 border-gray-300 rounded focus:ring-deepteal-500"
                />
                <span className="text-sm font-medium text-gray-700">
                  {locale === 'en' ? 'Check compatibility with birth date' : 'जन्म तिथि के साथ संगतता जांचें'}
                </span>
              </label>

              {includeBirthDate && (
                <BirthDatePicker
                  label={locale === 'en' ? 'Birth Date' : 'जन्म तिथि'}
                  value={birthDate}
                  onChange={(date) => { setBirthDate(date); setError(null); }}
                  locale={locale}
                />
              )}
            </div>

            {/* Error Message */}
            {error && (
              <div id="vehicle-error" role="alert" className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-4">
              <Button type="submit" isLoading={isOpening} leftIcon={<Calculator className="w-4 h-4" aria-hidden="true" />}>
                {locale === 'en' ? 'Check My Number' : 'मेरा अंक जाँचें'}
              </Button>
              <Button type="button" onClick={handleReset} variant="secondary" leftIcon={<RefreshCw className="w-4 h-4" aria-hidden="true" />}>
                {tCommon('reset')}
              </Button>
            </div>
          </form>
        </SectionCard>

        {children}
        <EducationalSection
          title={educational.title}
          content={educational.content}
          blogLink="/blog/lucky-vehicle-number-calculator-car"
          blogLinkText={locale === 'hi' ? 'पूरी गाइड पढ़ें' : 'Read Complete Guide'}
        />
      </div>
    </ToolLayout>
  );
}
