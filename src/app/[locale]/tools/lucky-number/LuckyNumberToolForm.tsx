'use client';

import React, { useEffect, useState } from 'react';
import { CalculateButton } from '@/components/tools/calculate-button';
import { useResultPage } from '@/components/tools/use-result-page';
import { toDateText } from '@/lib/numerology/core';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import { loadSharedBirthDate, saveSharedBirthDate, saveToolInputs } from '@/lib/tools/result-session';

interface Props {
  locale: 'en' | 'hi';
}

export function LuckyNumberToolForm({ locale }: Props) {
  const isHi = locale === 'hi';
  const { open, opening: busy, warm } = useResultPage('lucky-number');
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const savedIso = loadSharedBirthDate();
    if (savedIso && /^\d{4}-\d{2}-\d{2}$/.test(savedIso)) {
      const [y, m, d] = savedIso.split('-').map(Number);
      const parsed = new Date(y, m - 1, d);
      if (!Number.isNaN(parsed.getTime())) setBirthDate(parsed);
    }
  }, []);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!birthDate) {
      setError(isHi ? 'कृपया अपनी जन्म तिथि चुनें' : 'Please select your birth date');
      return;
    }
    const iso = toDateText(birthDate);
    setError(null);
    saveSharedBirthDate(iso);
    saveToolInputs('lucky-number', { dateOfBirth: iso });
    open();
  };

  return (
    <form className="ln-form-card" onSubmit={onSubmit} noValidate>
      <img
        className="ln-form-art"
        src="/images/dynamic/tools/lucky-number/hero-wide.webp"
        alt=""
        aria-hidden="true"
      />

      <div className="ln-form-body">
        <span className="ln-tag">{isHi ? '01 · जन्म तिथि' : '01 · Your Birth Date'}</span>

        <div>
          <span
            style={{
              display: 'block',
              fontFamily: 'var(--vc-font-serif)',
              fontSize: 'clamp(24px, 2.2vw, 30px)',
              fontWeight: 700,
              color: 'var(--vc-oxblood)',
              marginBottom: 10,
            }}
          >
            {isHi ? 'अपनी जन्म तिथि चुनें *' : 'Date of Birth *'}
          </span>
          <BirthDatePicker
            value={birthDate}
            onChange={(d) => {
              setBirthDate(d);
              if (error) setError(null);
            }}
            minYear={1900}
            maxYear={new Date().getFullYear()}
            locale={locale}
            required
          />
          <p className="ln-helper" style={{ marginTop: 10 }}>
            {isHi
              ? 'जन्म समय की आवश्यकता नहीं है — केवल जन्म तिथि से मूलांक, भाग्यांक, शुभ तारीखें, दिन, महीने और पर्सनल ईयर की गणना होती है।'
              : 'No birth time needed — calculates your primary & secondary lucky numbers, 1–31 lucky dates calendar, days, months, and Personal Year.'}
          </p>
        </div>

        {error && <p className="ln-error" role="alert">{error}</p>}

        <CalculateButton className="ln-cta vc-cta-btn" busy={busy} warm={warm} busyLabel={isHi ? 'गणना हो रही है…' : 'Calculating…'}>
          <span>
            {busy
              ? (isHi ? 'गणना हो रही है…' : 'Calculating…')
              : (isHi ? 'मेरे शुभ अंक निकालें →' : 'Calculate My Lucky Numbers →')}
          </span>
        </CalculateButton>

        <span className="ln-privacy-note">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          <span>
            {isHi
              ? 'आपकी जन्म तिथि केवल आपके डिवाइस पर सुरक्षित रहती है।'
              : 'Your birth date stays privately on this device.'}
          </span>
        </span>
      </div>
    </form>
  );
}
