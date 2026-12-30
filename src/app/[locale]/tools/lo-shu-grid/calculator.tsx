'use client';

import { type FormEvent, type ReactNode, useEffect, useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { Calculator, RefreshCw } from 'lucide-react';

import { ToolLayout } from '@/components/tools/tool-layout';
import { Button } from '@/components/ui/button';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import { EducationalSection } from '@/components/tools/educational-section';
import { SectionCard } from '@/components/ui/section-card';

import { useRouter } from '@/i18n/navigation';
import { clearInputs, dateToText, saveInputs, textToDate, useSavedInputs } from '@/lib/tools/saved-inputs';
import { GRID_LABELS, LO_SHU_TOOL, type LoShuInputs } from './inputs';

interface LoShuCalculatorProps {
  /** Shown between the form and the explanation: the Quick Answer. */
  children?: ReactNode;
  locale: string;
}

export function LoShuCalculator({ locale, children }: LoShuCalculatorProps) {
  const t = useTranslations('tools.numerology.loshuGrid');
  const tCommon = useTranslations('common');
  const router = useRouter();

  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isOpening, startOpening] = useTransition();

  // Coming back from the result, by the Back button or by "Edit details", finds the entry as it was.
  const saved = useSavedInputs<LoShuInputs>(LO_SHU_TOOL);
  useEffect(() => { if (saved) setBirthDate(textToDate(saved.birthDate)); }, [saved]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!birthDate) {
      setError(locale === 'en' ? 'Please select your date of birth' : 'कृपया अपनी जन्म तिथि चुनें');
      return;
    }
    setError(null);
    saveInputs(LO_SHU_TOOL, { birthDate: dateToText(birthDate) } satisfies LoShuInputs);
    startOpening(() => router.push(`/tools/${LO_SHU_TOOL}/result`));
  };

  const handleReset = () => {
    setBirthDate(null);
    setError(null);
    clearInputs(LO_SHU_TOOL);
  };

  // Get educational content
  const educational = t.raw('educational') as {
    title: string;
    content: string[];
    sections?: Array<{ heading: string; paragraphs: string[] }>;
  };

  return (
    <ToolLayout
      title={t('title')}
      description={t('subtitle')}
      icon="" iconName="LayoutGrid"
      category="numerology"
      categoryLabel={locale === 'en' ? 'Numerology' : 'अंकशास्त्र'}
      showRelated={false}
    >
      {/* Reference Grid */}
      <SectionCard
        title={locale === 'en' ? 'Lo Shu Grid Layout' : 'लो शू ग्रिड लेआउट'}
        accentBorder="deepteal"
        className="mb-8"
      >
        <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
          {[
            [4, 9, 2],
            [3, 5, 7],
            [8, 1, 6],
          ].map((row, rowIdx) =>
            row.map((num, colIdx) => {
              const key = `${rowIdx}-${colIdx}` as keyof typeof GRID_LABELS;
              const label = GRID_LABELS[key];
              return (
                <div
                  key={`${rowIdx}-${colIdx}`}
                  className="aspect-square bg-gray-100 rounded-lg flex flex-col items-center justify-center p-2 border border-gray-200"
                >
                  <span className="text-2xl font-bold text-deepteal-600">{num}</span>
                  <span className="text-xs text-gray-500 text-center">
                    {label[locale as 'en' | 'hi']}
                  </span>
                </div>
              );
            })
          )}
        </div>
        <p className="text-sm text-gray-500 mt-4 text-center">
          {locale === 'en'
            ? 'The Chinese magic square where every row, column, and diagonal sums to 15'
            : 'चीनी जादुई वर्ग, जहाँ हर पंक्ति, स्तंभ और विकर्ण का योग 15 होता है'}
        </p>
      </SectionCard>

      {/* Input Form */}
      <SectionCard
        title={locale === 'en' ? 'Enter Your Birth Date' : 'अपनी जन्म तिथि दर्ज करें'}
        icon={<Calculator className="w-5 h-5 text-deepteal-600" />}
        accentBorder="gradient"
        className="mb-8"
      >

        <form onSubmit={handleSubmit} noValidate>
        <div className="max-w-sm mb-6">
          <BirthDatePicker
            label={t('inputLabels.dateOfBirth')}
            value={birthDate}
            onChange={(date) => { setBirthDate(date); setError(null); }}
            locale={locale as 'en' | 'hi'}
            minYear={1900}
            maxYear={new Date().getFullYear()}
            required
            error={error || undefined}
          />
        </div>

        <div className="flex gap-3">
          <Button type="submit" isLoading={isOpening} leftIcon={<Calculator className="w-5 h-5" aria-hidden="true" />}>
            {tCommon('calculate')}
          </Button>
          {birthDate && (
            <Button type="button" variant="secondary" onClick={handleReset} leftIcon={<RefreshCw className="w-5 h-5" aria-hidden="true" />}>
              {tCommon('reset')}
            </Button>
          )}
        </div>
        </form>
      </SectionCard>

      {children}
      <EducationalSection
        className="my-8"
        title={educational.title}
        content={educational.content}
        sections={educational.sections}
        blogLink="/blog/lo-shu-grid-calculator-magic-square"
        blogLinkText={locale === 'hi' ? 'पूरी गाइड पढ़ें' : 'Read Complete Guide'}
      />
    </ToolLayout>
  );
}
