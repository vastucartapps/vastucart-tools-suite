'use client';

import React, { useState } from 'react';
import { CalculateButton } from '@/components/tools/calculate-button';
import { useResultPage } from '@/components/tools/use-result-page';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import { saveToolInputs } from '@/lib/tools/result-session';

interface Props { locale: 'en' | 'hi'; }

export function WealthForm({ locale }: Props) {
  const isHi = locale === 'hi';
  const { open, opening: busy, warm } = useResultPage('wealth-money-predictor');
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!birthDate || Number.isNaN(birthDate.getTime())) {
      setError(isHi ? 'कृपया अपनी जन्म तिथि चुनें।' : 'Please select your date of birth.');
      return;
    }
    setError(null);
    saveToolInputs('wealth-money-predictor', {
      year: birthDate.getFullYear(),
      month: birthDate.getMonth() + 1,
      day: birthDate.getDate(),
    });
    open();
  };

  return (
    <form className="b1-form-card" onSubmit={onSubmit} noValidate>
      <img className="b1-form-art" src="/images/dynamic/tools/wealth-money-predictor/hero.webp" alt="" aria-hidden="true" />
      <div className="b1-form-body">
        <span className="b1-tag">{isHi ? '01 · अपनी जन्म तिथि चुनें' : '01 · Select Your Date of Birth'}</span>
        <div className="b1-birth-stack" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <BirthDatePicker
            label={isHi ? 'जन्म तिथि' : 'Date of Birth'}
            value={birthDate}
            onChange={setBirthDate}
            locale={locale}
          />
        </div>
        {error && <p className="b1-error" role="alert">{error}</p>}
        <CalculateButton className="b1-cta vc-cta-btn" busy={busy} warm={warm}>
          <span>{busy ? (isHi ? 'धन योग विश्लेषण हो रहा है…' : 'Analyzing wealth blueprint…') : (isHi ? 'मेरी धन भविष्यवाणी देखें →' : 'Reveal My Wealth Blueprint →')}</span>
        </CalculateButton>
        <span className="b1-privacy-note">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          <span>{isHi ? 'आपकी जन्म तिथि केवल इसी ब्राउज़र टैब में निजी रहती है।' : 'Your birth date stays strictly private in this browser tab.'}</span>
        </span>
      </div>
    </form>
  );
}
