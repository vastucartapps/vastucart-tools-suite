'use client';

import React, { useEffect, useState } from 'react';
import { CalculateButton } from '@/components/tools/calculate-button';
import { useResultPage } from '@/components/tools/use-result-page';
import { toDateText } from '@/lib/numerology/core';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import { loadSharedBirthDate, saveSharedBirthDate, saveToolInputs } from '@/lib/tools/result-session';

interface Props { locale: 'en' | 'hi'; }

export function HouseNumberForm({ locale }: Props) {
  const isHi = locale === 'hi';
  const { open, opening: busy, warm } = useResultPage('house-number');
  const [houseNumber, setHouseNumber] = useState('');
  const [includeDob, setIncludeDob] = useState(true);
  const [ownerDate, setOwnerDate] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const savedIso = loadSharedBirthDate();
    if (savedIso && /^\d{4}-\d{2}-\d{2}$/.test(savedIso)) {
      const [y, m, d] = savedIso.split('-').map(Number);
      const parsed = new Date(y, m - 1, d);
      if (!Number.isNaN(parsed.getTime())) setOwnerDate(parsed);
    }
  }, []);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = houseNumber.trim();
    if (!clean || !/[1-9a-zA-Z]/.test(clean)) {
      setError(isHi ? 'कृपया मान्य मकान या फ्लैट संख्या दर्ज करें (जैसे 402 या B-12)।' : 'Please enter a valid house or flat number (e.g. 402 or B-12).');
      return;
    }
    setError(null);
    let dobIso: string | undefined;
    if (includeDob && ownerDate) {
      dobIso = toDateText(ownerDate);
      saveSharedBirthDate(dobIso);
    }
    saveToolInputs('house-number', { houseNumber: clean, ownerDob: dobIso });
    open();
  };

  return (
    <form className="b1-form-card" onSubmit={onSubmit} noValidate>
      <img className="b1-form-art" src="/images/dynamic/tools/house-number/hero-wide.webp" alt="" aria-hidden="true" />
      <div className="b1-form-body">
        <span className="b1-tag">{isHi ? '01 · घर संख्या और स्वामी मिलान' : '01 · Address & Resident Check'}</span>

        <div>
          <label htmlFor="hn-input" className="b1-flabel">{isHi ? 'मकान / फ्लैट / प्लॉट संख्या *' : 'House / Flat / Apartment Number *'}</label>
          <input
            id="hn-input"
            type="text"
            className="b1-input"
            value={houseNumber}
            onChange={(e) => { setHouseNumber(e.target.value); if (error) setError(null); }}
            placeholder={isHi ? 'जैसे: B-402, 12A, या 108' : 'e.g. B-402, 12A, or 108'}
          />
          <p className="b1-helper">{isHi ? 'अक्षर भी शामिल करें — ब्लॉक और फ्लैट अक्षर भी गणना में गिने जाते हैं।' : 'Include any block letter (e.g. A, B, C) — letters carry numerological weight too.'}</p>
        </div>

        <div className="b1-subbox">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--vc-oxblood)' }}>
              {isHi ? 'गृह स्वामी की जन्म तिथि से अनुकूलता जाँचें (अनुशंसित)' : 'Check harmony with owner’s Date of Birth (recommended)'}
            </span>
            <button
              type="button"
              className={`b1-chip${includeDob ? ' is-active' : ''}`}
              aria-pressed={includeDob}
              onClick={() => setIncludeDob(!includeDob)}
            >
              {includeDob ? (isHi ? '✓ DOB शामिल' : '✓ DOB included') : (isHi ? '+ DOB जोड़ें' : '+ Add DOB')}
            </button>
          </div>
          {includeDob && (
            <div style={{ paddingTop: 4 }}>
              <BirthDatePicker
                value={ownerDate}
                onChange={(d) => { setOwnerDate(d); if (error) setError(null); }}
                locale={locale}
              />
              <p className="b1-helper">{isHi ? 'व्यक्तिगत स्कोर (/5) और नेमप्लेट अक्षर उपाय पाने के लिए चुनें।' : 'Unlocks your personal score (/5) & custom nameplate-letter remedy.'}</p>
            </div>
          )}
        </div>

        {error && <p className="b1-error" role="alert">{error}</p>}

        <CalculateButton className="b1-cta vc-cta-btn" busy={busy} warm={warm}>
          <span>{busy ? (isHi ? 'विश्लेषण हो रहा है…' : 'Analyzing…') : (isHi ? 'मेरा घर अंक जाँचें →' : 'Analyze House Number →')}</span>
        </CalculateButton>

        <span className="b1-privacy-note">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
          <span>{isHi ? 'आपका पता और जन्म तिथि पूरी तरह आपके डिवाइस पर सुरक्षित रहते हैं।' : 'Your address and birth date stay strictly private on this device.'}</span>
        </span>
      </div>
    </form>
  );
}
