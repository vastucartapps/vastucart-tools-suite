'use client';

import React, { useState } from 'react';
import { CalculateButton } from '@/components/tools/calculate-button';
import { useResultPage } from '@/components/tools/use-result-page';
import { toDateText } from '@/lib/numerology/core';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import { saveToolInputs } from '@/lib/tools/result-session';

interface Props { locale: 'en' | 'hi'; }

export function LoveCompatibilityForm({ locale }: Props) {
  const isHi = locale === 'hi';
  const { open, opening: busy, warm } = useResultPage('love-compatibility-numerology');
  const [name1, setName1] = useState('');
  const [dob1, setDob1] = useState<Date | null>(null);
  const [name2, setName2] = useState('');
  const [dob2, setDob2] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dob1 || !dob2) {
      setError(
        isHi
          ? 'कृपया दोनों साझेदारों की जन्म तिथि चुनें।'
          : 'Please select dates of birth for both partners.'
      );
      return;
    }
    setError(null);
    saveToolInputs('love-compatibility-numerology', {
      name1: name1.trim() || (isHi ? 'साथी 1' : 'Partner 1'),
      dob1: toDateText(dob1),
      name2: name2.trim() || (isHi ? 'साथी 2' : 'Partner 2'),
      dob2: toDateText(dob2),
    });
    open();
  };

  return (
    <form className="b1-form-card" onSubmit={onSubmit} noValidate>
      <img className="b1-form-art" src="/images/dynamic/tools/love-compatibility/hero.webp" alt="" aria-hidden="true" />
      <div className="b1-form-body">
        <span className="b1-tag">{isHi ? '01 · दोनों साझेदारों का विवरण' : '01 · Enter Both Partners’ Details'}</span>

        <div className="b1-2col">
          <div className="b1-lux b1-lux--warm" style={{ padding: 20 }}>
            <p className="b1-lux-eye" style={{ marginBottom: 8 }}>{isHi ? 'प्रथम साथी' : 'Partner One'}</p>
            <label htmlFor="lc-name1" className="b1-flabel" style={{ fontSize: 18 }}>{isHi ? 'नाम (वैकल्पिक पर अनुशंसित)' : 'Full Name (recommended)'}</label>
            <input
              id="lc-name1"
              type="text"
              className="b1-input"
              value={name1}
              onChange={(e) => setName1(e.target.value)}
              placeholder={isHi ? 'जैसे: Aarav Mehta' : 'e.g. Aarav Mehta'}
              style={{ marginBottom: 14 }}
            />
            <span className="b1-flabel" style={{ fontSize: 18 }}>{isHi ? 'जन्म तिथि *' : 'Date of Birth *'}</span>
            <BirthDatePicker
              value={dob1}
              onChange={(d) => { setDob1(d); if (error) setError(null); }}
              locale={locale}
              minYear={1940}
              required
            />
          </div>

          <div className="b1-lux b1-lux--rose" style={{ padding: 20 }}>
            <p className="b1-lux-eye" style={{ marginBottom: 8 }}>{isHi ? 'द्वितीय साथी' : 'Partner Two'}</p>
            <label htmlFor="lc-name2" className="b1-flabel" style={{ fontSize: 18, color: '#fdf6e8' }}>{isHi ? 'नाम (वैकल्पिक पर अनुशंसित)' : 'Full Name (recommended)'}</label>
            <input
              id="lc-name2"
              type="text"
              className="b1-input"
              value={name2}
              onChange={(e) => setName2(e.target.value)}
              placeholder={isHi ? 'जैसे: Diya Kapoor' : 'e.g. Diya Kapoor'}
              style={{ marginBottom: 14 }}
            />
            <span className="b1-flabel" style={{ fontSize: 18, color: '#fdf6e8' }}>{isHi ? 'जन्म तिथि *' : 'Date of Birth *'}</span>
            <BirthDatePicker
              value={dob2}
              onChange={(d) => { setDob2(d); if (error) setError(null); }}
              locale={locale}
              minYear={1940}
              required
            />
          </div>
        </div>

        <p className="b1-helper" style={{ margin: 0 }}>
          {isHi
            ? 'दोनों नाम अंग्रेजी अक्षरों (A–Z) में देने पर 8-पॉइंट पूर्ण मिलान (जीवन दिशा, रोज़ का स्वभाव, साथ कार्य और मन की चाह) मिलता है।'
            : 'Include both names in English letters (A–Z) for the full 8-point reading across Life Path, Birth Day, Name Destiny & Heart’s Desire.'}
        </p>

        {error && <p className="b1-error" role="alert">{error}</p>}

        <CalculateButton className="b1-cta vc-cta-btn" busy={busy} warm={warm}>
          <span>{busy ? (isHi ? 'मिलान हो रहा है…' : 'Calculating…') : (isHi ? 'प्रेम अनुकूलता जाँचें →' : 'Check Love Compatibility →')}</span>
        </CalculateButton>

        <span className="b1-privacy-note">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
          <span>{isHi ? 'दोनों के नाम व जन्म तिथि केवल आपके डिवाइस पर सुरक्षित रहते हैं।' : 'Both partners’ names and birth dates stay strictly private on this device.'}</span>
        </span>
      </div>
    </form>
  );
}
