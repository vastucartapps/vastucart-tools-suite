'use client';

import React, { useEffect, useState } from 'react';
import { CalculateButton } from '@/components/tools/calculate-button';
import { useResultPage } from '@/components/tools/use-result-page';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import { toDateText } from '@/lib/numerology/core';
import { loadSharedBirthDate, saveSharedBirthDate, saveToolInputs } from '@/lib/tools/result-session';

interface Props {
  locale: 'en' | 'hi';
}

export function LuckyColorToolForm({ locale }: Props) {
  const isHi = locale === 'hi';
  const { open, opening: busy, warm } = useResultPage('lucky-color');
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [fullName, setFullName] = useState('');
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
      setError(isHi ? 'कृपया अपनी जन्म तिथि चुनें।' : 'Please select your date of birth.');
      return;
    }
    const cleanName = fullName.trim();
    if (!cleanName || !/[a-zA-Z]/.test(cleanName)) {
      setError(
        isHi
          ? 'कृपया अपना पूरा नाम अंग्रेजी अक्षरों (A–Z) में दर्ज करें।'
          : 'Please enter your full name in English letters (A–Z).'
      );
      return;
    }
    const isoDob = toDateText(birthDate);
    setError(null);
    saveSharedBirthDate(isoDob);
    saveToolInputs('lucky-color', { dateOfBirth: isoDob, fullName: cleanName });
    open();
  };

  return (
    <form className="lc-form-card" onSubmit={onSubmit} noValidate>
      <img
        className="lc-form-art"
        src="/images/dynamic/tools/lucky-color/hero.webp"
        alt=""
        aria-hidden="true"
      />

      <div className="lc-form-body">
        <span className="lc-tag">{isHi ? '01 · जन्म विवरण' : '01 · Your Birth Details'}</span>

        <div className="lc-form-fields">
          <div>
            <span className="lc-flabel">{isHi ? 'जन्म तिथि *' : 'Date of Birth *'}</span>
            <BirthDatePicker
              value={birthDate}
              onChange={(d) => {
                setBirthDate(d);
                if (error) setError(null);
              }}
              locale={locale}
              required
            />
            <p className="lc-helper">
              {isHi
                ? 'आपके मूलांक, भाग्यांक और ग्रह स्वामी की गणना के लिए।'
                : 'Used to calculate your Mulank, Bhagyank & ruling planet.'}
            </p>
          </div>

          <div className="lc-fdiv" aria-hidden="true" />

          <div>
            <label htmlFor="lc-name-input" className="lc-flabel">
              {isHi ? 'पूरा नाम *' : 'Full Name *'}
            </label>
            <div className="lc-input-wrap">
              <svg
                className="lc-input-ico"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c1.8-4 14.2-4 16 0" />
              </svg>
              <input
                id="lc-name-input"
                type="text"
                className="lc-input"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder={isHi ? 'जैसे: प्रशांत कुमार (Prashant Kumar)' : 'e.g. Prashant Kumar'}
                autoComplete="name"
              />
            </div>
            <p className="lc-helper">
              {isHi
                ? 'अंग्रेजी अक्षरों (A–Z) में अपना पूरा नाम लिखें।'
                : 'Use your complete name in English letters (A–Z).'}
            </p>
          </div>
        </div>

        {error && <p className="lc-error" role="alert">{error}</p>}

        <CalculateButton className="lc-cta vc-cta-btn" busy={busy} warm={warm} busyLabel={isHi ? 'गणना हो रही है…' : 'Calculating…'}>
          <span>
            {busy
              ? (isHi ? 'रंग निकाले जा रहे हैं…' : 'Calculating palette…')
              : (isHi ? 'मेरे शुभ रंग जानें →' : 'Find My Lucky Colours →')}
          </span>
        </CalculateButton>

        <span className="lc-privacy-note">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          <span>
            {isHi
              ? 'आपकी जन्म तिथि और नाम केवल आपके डिवाइस पर रहते हैं।'
              : 'Your birth date and name stay privately on this device.'}
          </span>
        </span>
      </div>
    </form>
  );
}
