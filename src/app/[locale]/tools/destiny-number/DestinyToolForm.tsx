'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { CalculateButton } from '@/components/tools/calculate-button';
import { useResultPage } from '@/components/tools/use-result-page';
import { calculateDestiny } from '@/lib/numerology/destiny';
import { toDateText } from '@/lib/numerology/core';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import {
  loadSharedBirthDate,
  loadToolInputs,
  saveSharedBirthDate,
  saveToolInputs,
} from '@/lib/tools/result-session';

export interface DestinyStoredInputs {
  fullName: string;
  dateOfBirth?: string;
}

const TOOL_SLUG = 'destiny-number';

export default function DestinyToolForm({ locale }: { locale: 'en' | 'hi' }) {
  const isHi = locale === 'hi';
  const { open, opening: submitting, warm } = useResultPage('destiny-number');
  const [fullName, setFullName] = useState('');
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const saved = loadToolInputs<DestinyStoredInputs>(TOOL_SLUG);
    if (saved?.fullName) setFullName(saved.fullName);
    const iso = saved?.dateOfBirth || loadSharedBirthDate();
    if (iso && /^\d{4}-\d{2}-\d{2}$/.test(iso)) {
      const [y, m, d] = iso.split('-').map(Number);
      const parsed = new Date(y, m - 1, d);
      if (!Number.isNaN(parsed.getTime())) setBirthDate(parsed);
    }
  }, []);

  const liveCalc = useMemo(() => {
    if (!/[a-zA-Z]/.test(fullName)) return null;
    return calculateDestiny(fullName);
  }, [fullName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const cleaned = fullName.trim();
    if (!cleaned || !/[a-zA-Z]/.test(cleaned)) {
      setError(
        isHi
          ? 'कृपया अंग्रेजी अक्षरों (A–Z) में अपना पूरा नाम दर्ज करें।'
          : 'Please enter your full birth name using English letters (A–Z).'
      );
      return;
    }

    const dobIso = birthDate ? toDateText(birthDate) : undefined;
    if (dobIso) saveSharedBirthDate(dobIso);
    saveToolInputs<DestinyStoredInputs>(TOOL_SLUG, { fullName: cleaned, dateOfBirth: dobIso });
    open();
  };

  return (
    <form className="dn-form-card" onSubmit={handleSubmit} noValidate>
      <img
        className="dn-form-art"
        src="/images/dynamic/accents/sandstone-arch.webp"
        alt=""
        aria-hidden="true"
      />
      <div className="dn-form-body">
        <span className="dn-tag">{isHi ? '01 · आपका जन्म नाम' : '01 · Your Birth Name'}</span>
        <div className="dn-label-row">
          <label
            htmlFor="dn-fullname"
            style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, fontWeight: 700, color: 'var(--vc-oxblood)', lineHeight: 1.05 }}
          >
            {isHi ? 'पूरा जन्म नाम' : 'Full Birth Name'}
          </label>
          {liveCalc && liveCalc.totalSum > 0 && (
            <span className="dn-live-pill" aria-live="polite">
              <span>{liveCalc.totalSum}</span>
              <span aria-hidden="true">→</span>
              <span>{liveCalc.destinyNumber}</span>
            </span>
          )}
        </div>

        <div className="dn-input-wrap">
          <svg className="dn-input-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <circle cx="12" cy="8" r="4" /><path d="M5 20a7 7 0 0 1 14 0" />
          </svg>
          <input
            id="dn-fullname"
            className="dn-input"
            type="text"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (error) setError(null);
            }}
            placeholder={isHi ? 'जैसे Aarav Sharma' : 'e.g. Aarav Sharma'}
            autoComplete="name"
          />
        </div>

        {error && <p className="dn-error" role="alert">{error}</p>}

        <p className="dn-helper">
          {isHi
            ? 'जन्म के समय दिया गया अपना पूरा नाम दर्ज करें (प्रथम, मध्य, अंतिम)। अंग्रेजी अक्षर A–Z का उपयोग करें।'
            : 'Enter your full name as given at birth (first, middle, last). Use English letters (A–Z).'}
        </p>

        {/* Optional DOB Synergy Input (TS-GAP-015) */}
        <div className="dn-dob-opt">
          <div className="dn-dob-opt-head">
            <span>{isHi ? 'जन्म तिथि (वैकल्पिक)' : 'Date of Birth (Optional)'}</span>
            <span className="dn-dob-opt-pill">
              {isHi ? 'डेस्टिनी × भाग्यांक मिलान' : 'Destiny × Life Path harmony'}
            </span>
          </div>
          <BirthDatePicker
            value={birthDate}
            onChange={(d) => setBirthDate(d)}
            locale={locale}
          />
          <p className="dn-helper" style={{ marginTop: 4 }}>
            {isHi
              ? 'यह देखने के लिए कि आपका नाम अंक आपके जन्म भाग्यांक का मित्र है या नहीं — खाली छोड़ना भी ठीक है।'
              : 'Optional — checks planetary harmony between your name Expression Number and birth-date Life Path (Bhagyank).'}
          </p>
        </div>

        <CalculateButton className="dn-cta" busy={submitting} warm={warm} busyLabel={isHi ? 'गणना हो रही है…' : 'Calculating…'}>
          {isHi ? 'मेरा डेस्टिनी नंबर जानें →' : 'Calculate My Destiny Number →'}
        </CalculateButton>

        <div>
          <span className="dn-privacy-note">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="4" y="10" width="16" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" />
            </svg>
            {isHi ? 'आपका नाम केवल इसी डिवाइस पर गणना हेतु उपयोग होता है।' : 'Your name is used only for this calculation and stays on this device.'}
          </span>
        </div>
      </div>
    </form>
  );
}
