'use client';

import React, { useEffect, useState } from 'react';
import { CalculateButton } from '@/components/tools/calculate-button';
import { useResultPage } from '@/components/tools/use-result-page';
import { toDateText } from '@/lib/numerology/core';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import { loadSharedBirthDate, saveSharedBirthDate, saveToolInputs } from '@/lib/tools/result-session';

interface Props { locale: 'en' | 'hi'; }

export function BhagyodayaForm({ locale }: Props) {
  const isHi = locale === 'hi';
  const { open, opening: busy, warm } = useResultPage('bhagyodaya-year');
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
    const iso = toDateText(birthDate);
    setError(null);
    saveSharedBirthDate(iso);
    saveToolInputs('bhagyodaya-year', { dateOfBirth: iso, fullName: fullName.trim() || undefined });
    open();
  };

  return (
    <form className="b1-form-card" onSubmit={onSubmit} noValidate>
      <img className="b1-form-art" src="/images/dynamic/tools/bhagyodaya/hero.webp" alt="" aria-hidden="true" />
      <div className="b1-form-body">
        <span className="b1-tag">{isHi ? '01 · जन्म तिथि और वैकल्पिक नाम' : '01 · Your Birth Date & Optional Name'}</span>

        <div className="b1-2col">
          <div>
            <span className="b1-flabel">{isHi ? 'जन्म तिथि *' : 'Date of Birth *'}</span>
            <BirthDatePicker
              value={birthDate}
              onChange={(d) => { setBirthDate(d); if (error) setError(null); }}
              locale={locale}
              minYear={1925}
              required
            />
            <p className="b1-helper">{isHi ? 'मूलांक, भाग्यांक और ग्रह परिपक्वता आयु की गणना के लिए।' : 'Calculates planetary ripening ages, pinnacles & fortune years.'}</p>
          </div>
          <div>
            <label htmlFor="bh-name" className="b1-flabel">{isHi ? 'पूरा नाम (वैकल्पिक)' : 'Full Name (optional)'}</label>
            <input
              id="bh-name"
              type="text"
              className="b1-input"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={isHi ? 'जैसे: Aarav Sharma' : 'e.g. Aarav Sharma'}
              autoComplete="name"
            />
            <p className="b1-helper">{isHi ? 'डेस्टिनी नंबर शामिल करने के लिए अंग्रेजी अक्षरों में लिखें।' : 'Add in English letters (A–Z) to include your Destiny Number.'}</p>
          </div>
        </div>

        {error && <p className="b1-error" role="alert">{error}</p>}

        <CalculateButton className="b1-cta vc-cta-btn" busy={busy} warm={warm}>
          <span>{busy ? (isHi ? 'गणना हो रही है…' : 'Calculating…') : (isHi ? 'मेरा भाग्योदय वर्ष जानें →' : 'Find My Bhagyodaya Year →')}</span>
        </CalculateButton>

        <span className="b1-privacy-note">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
          <span>{isHi ? 'आपकी जन्म तिथि व नाम पूरी तरह आपके डिवाइस पर निजी रहते हैं।' : 'Your birth date and name stay strictly private on this device.'}</span>
        </span>
      </div>
    </form>
  );
}
