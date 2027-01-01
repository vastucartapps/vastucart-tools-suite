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

export function NameCorrectionForm({ locale }: Props) {
  const isHi = locale === 'hi';
  const { open, opening: busy, warm } = useResultPage('name-correction');
  const [fullName, setFullName] = useState('');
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
    const clean = fullName.trim();
    if (!clean) {
      setError(isHi ? 'कृपया अपना पूरा नाम दर्ज करें' : 'Please enter your full name');
      return;
    }
    if (!/[a-zA-Z]/.test(clean)) {
      setError(
        isHi
          ? 'कृपया नाम अंग्रेजी अक्षरों (A–Z) में लिखें ताकि हर अक्षर गिना जा सके।'
          : 'Please write the name in English letters, so each letter can be counted.'
      );
      return;
    }
    if (!birthDate) {
      setError(isHi ? 'कृपया अपनी जन्म तिथि चुनें।' : 'Please select your birth date.');
      return;
    }
    const iso = toDateText(birthDate);
    setError(null);
    saveSharedBirthDate(iso);
    saveToolInputs('name-correction', { fullName: clean, dateOfBirth: iso });
    open();
  };

  return (
    <form className="b1-form-card" onSubmit={onSubmit} noValidate>
      <img className="b1-form-art" src="/images/dynamic/tools/name-correction/hero-wide.webp" alt="" aria-hidden="true" />
      <div className="b1-form-body">
        <span className="b1-tag">{isHi ? '01 · नाम और जन्म तिथि' : '01 · Your Name & Birth Date'}</span>

        <div className="b1-2col">
          <div>
            <label htmlFor="nc-name-input" className="b1-flabel">{isHi ? 'आपका पूरा नाम *' : 'Your Full Name *'}</label>
            <input
              id="nc-name-input"
              type="text"
              className="b1-input"
              value={fullName}
              onChange={(e) => { setFullName(e.target.value); if (error) setError(null); }}
              placeholder={isHi ? 'जैसे: Rahul Sharma' : 'e.g. Rahul Sharma'}
              autoComplete="name"
            />
            <p className="b1-helper">{isHi ? 'अंग्रेजी अक्षरों (A–Z) में पूरा नाम दर्ज करें।' : 'Enter your full name in English letters (A–Z).'}</p>
          </div>
          <div>
            <span className="b1-flabel">{isHi ? 'जन्म तिथि *' : 'Date of Birth *'}</span>
            <BirthDatePicker
              value={birthDate}
              onChange={(d) => { setBirthDate(d); if (error) setError(null); }}
              locale={locale}
              required
            />
            <p className="b1-helper">{isHi ? 'मूलांक व भाग्यांक से तालमेल जांचने हेतु।' : 'Matched against your Mulank & Bhagyank.'}</p>
          </div>
        </div>

        {error && <p className="b1-error" role="alert">{error}</p>}

        <CalculateButton className="b1-cta vc-cta-btn" busy={busy} warm={warm}>
          <span>{busy ? (isHi ? 'विश्लेषण हो रहा है…' : 'Analyzing…') : (isHi ? 'मेरे नाम का विश्लेषण करें →' : 'Analyze My Name →')}</span>
        </CalculateButton>

        <span className="b1-privacy-note">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
          <span>{isHi ? 'आपका नाम और जन्म तिथि केवल आपके डिवाइस पर सुरक्षित रहते हैं।' : 'Your name and birth date stay strictly private on this device.'}</span>
        </span>
      </div>
    </form>
  );
}
