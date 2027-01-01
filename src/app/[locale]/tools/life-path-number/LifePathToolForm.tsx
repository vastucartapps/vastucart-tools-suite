'use client';

import React, { useEffect, useState } from 'react';
import { CalculateButton } from '@/components/tools/calculate-button';
import { useResultPage } from '@/components/tools/use-result-page';
import { toDateText } from '@/lib/numerology/core';
import {
  loadSharedBirthDate,
  loadToolInputs,
  saveSharedBirthDate,
  saveToolInputs,
} from '@/lib/tools/result-session';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';

export interface LifePathStoredInputs {
  birthDateIso: string;
}

const TOOL_SLUG = 'life-path-number';

export default function LifePathToolForm({ locale }: { locale: 'en' | 'hi' }) {
  const isHi = locale === 'hi';
  const { open, opening: submitting, warm } = useResultPage('life-path-number');
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const saved = loadToolInputs<LifePathStoredInputs>(TOOL_SLUG);
    const iso = saved?.birthDateIso ?? loadSharedBirthDate();
    if (iso) {
      const [y, m, d] = iso.split('-').map(Number);
      if (y && m && d) setBirthDate(new Date(y, m - 1, d));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!birthDate) {
      setError(
        isHi
          ? 'कृपया आगे बढ़ने के लिए अपनी जन्म तिथि चुनें।'
          : 'Please select your date of birth to continue.'
      );
      return;
    }

    const iso = toDateText(birthDate);
    saveSharedBirthDate(iso);
    saveToolInputs<LifePathStoredInputs>(TOOL_SLUG, { birthDateIso: iso });
    open();
  };

  return (
    <form className="lp-form-card" onSubmit={handleSubmit} noValidate>
      <span className="lp-notch tl" aria-hidden="true" />
      <span className="lp-notch tr" aria-hidden="true" />
      <span className="lp-notch bl" aria-hidden="true" />
      <span className="lp-notch br" aria-hidden="true" />
      <div className="lp-form-deco" aria-hidden="true">
        <svg className="lp-form-lotus l" viewBox="0 0 180 120" fill="none" stroke="currentColor" strokeWidth="1.3">
          <path d="M90 108C90 74 72 44 90 14c18 30 0 60 0 94Z" />
          <path d="M90 108C74 96 54 68 58 34c20 18 30 44 32 74Z" />
          <path d="M90 108c16-12 36-40 32-74-20 18-30 44-32 74Z" />
          <path d="M90 108C60 102 30 82 18 52c28 4 54 22 72 56Z" />
          <path d="M90 108c30-6 60-26 72-56-28 4-54 22-72 56Z" />
        </svg>
        <svg className="lp-form-lotus r" viewBox="0 0 180 120" fill="none" stroke="currentColor" strokeWidth="1.3">
          <path d="M90 108C90 74 72 44 90 14c18 30 0 60 0 94Z" />
          <path d="M90 108C74 96 54 68 58 34c20 18 30 44 32 74Z" />
          <path d="M90 108c16-12 36-40 32-74-20 18-30 44-32 74Z" />
          <path d="M90 108C60 102 30 82 18 52c28 4 54 22 72 56Z" />
          <path d="M90 108c30-6 60-26 72-56-28 4-54 22-72 56Z" />
        </svg>
      </div>

      <div className="lp-form-in">
        <BirthDatePicker
          label={isHi ? 'जन्म तिथि' : 'Date of Birth'}
          value={birthDate}
          onChange={(d) => {
            setBirthDate(d);
            if (error) setError(null);
          }}
          locale={locale}
          minYear={1900}
          maxYear={new Date().getFullYear()}
          required
          error={error ?? undefined}
        />
        <p className="lp-helper">
          {isHi
            ? 'अपनी जन्म तिथि चुनें (1900 – वर्तमान वर्ष)।'
            : 'Choose your date of birth (1900 – current year).'}
        </p>
        <CalculateButton className="lp-cta" busy={submitting} warm={warm} busyLabel={isHi ? 'गणना हो रही है…' : 'Calculating…'}>
          {isHi ? 'मेरा भाग्यांक जानें →' : 'Calculate My Life Path →'}
        </CalculateButton>
      </div>
    </form>
  );
}
