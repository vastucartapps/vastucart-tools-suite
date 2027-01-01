'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { CalculateButton } from '@/components/tools/calculate-button';
import { useResultPage } from '@/components/tools/use-result-page';
import { digitsOf, reduce, toDateText } from '@/lib/numerology/core';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import { loadSharedBirthDate, saveSharedBirthDate, saveToolInputs } from '@/lib/tools/result-session';

interface Props {
  locale: 'en' | 'hi';
}

export function MobileToolForm({ locale }: Props) {
  const isHi = locale === 'hi';
  const { open, opening: busy, warm } = useResultPage('lucky-mobile-number');
  const [mobile, setMobile] = useState('');
  const [checkDob, setCheckDob] = useState(false);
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

  const liveSum = useMemo(() => {
    const digits = digitsOf(mobile).slice(-10);
    if (!digits) return null;
    const sum = [...digits].reduce((s, d) => s + Number(d), 0);
    const reduced = reduce(sum, true);
    return { count: digits.length, sum, reduced };
  }, [mobile]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = digitsOf(mobile);
    if (digits.length < 10) {
      setError(
        isHi
          ? 'कृपया एक मान्य मोबाइल नंबर दर्ज करें (कम से कम 10 अंक)'
          : 'Please enter a valid mobile number (at least 10 digits)'
      );
      return;
    }
    if (checkDob && !birthDate) {
      setError(
        isHi
          ? 'अनुकूलता जांच के लिए कृपया अपनी जन्म तिथि चुनें'
          : 'Please select your birth date for compatibility check'
      );
      return;
    }

    const dobIso = checkDob && birthDate ? toDateText(birthDate) : undefined;
    if (dobIso) saveSharedBirthDate(dobIso);
    setError(null);
    saveToolInputs('lucky-mobile-number', {
      mobileNumber: digits.slice(-10),
      dateOfBirth: dobIso,
    });
    open();
  };

  return (
    <form className="lm-form-card" onSubmit={onSubmit} noValidate>
      <img
        className="lm-form-art"
        src="/images/dynamic/tools/lucky-mobile-number/hero.webp"
        alt=""
        aria-hidden="true"
      />

      <div className="lm-form-body">
        <span className="lm-tag">{isHi ? '01 · मोबाइल नंबर विवरण' : '01 · Your Mobile Number'}</span>

        <div className="lm-label-row">
          <label
            htmlFor="lm-mobile-input"
            style={{
              fontFamily: 'var(--vc-font-serif)',
              fontSize: 'clamp(24px, 2.2vw, 30px)',
              fontWeight: 700,
              color: 'var(--vc-oxblood)',
              margin: 0,
            }}
          >
            {isHi ? 'मोबाइल नंबर *' : 'Mobile Number *'}
          </label>
          {liveSum && (
            <span className="lm-live-pill" aria-live="polite">
              <span>{liveSum.sum}</span>
              <span aria-hidden="true">→</span>
              <span>{liveSum.reduced}</span>
            </span>
          )}
        </div>

        <div className="lm-input-wrap">
          <svg className="lm-input-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <rect x="6" y="2" width="12" height="20" rx="2.5" />
            <circle cx="12" cy="18" r="1" fill="currentColor" stroke="none" />
          </svg>
          <input
            id="lm-mobile-input"
            type="tel"
            inputMode="tel"
            maxLength={15}
            className="lm-input"
            value={mobile}
            onChange={(e) => {
              setMobile(e.target.value);
              if (error) setError(null);
            }}
            placeholder={isHi ? 'जैसे: +91 98765 43210' : 'e.g. +91 98765 43210'}
            autoComplete="tel"
          />
        </div>
        <p className="lm-helper">
          {isHi
            ? 'कम से कम 10 अंक दर्ज करें (स्पेस, हाइफ़न और + मान्य हैं)। अंतिम 10 अंकों का योग निकाला जाता है।'
            : 'Enter at least 10 digits (spaces, hyphens, and + allowed). Your last 10 digits are summed.'}
        </p>

        {/* Optional DOB Compatibility Toggle (T11 Spec) */}
        <div className="lm-toggle-box">
          <label className="lm-toggle-row">
            <input
              type="checkbox"
              checked={checkDob}
              onChange={(e) => {
                setCheckDob(e.target.checked);
                if (error) setError(null);
              }}
            />
            <span>
              {isHi
                ? 'जन्म तिथि के साथ अनुकूलता जाँचें (मूलांक व भाग्यांक)'
                : 'Check compatibility with birth date'}
            </span>
          </label>
          {checkDob && (
            <BirthDatePicker
              value={birthDate}
              onChange={(d) => {
                setBirthDate(d);
                if (error) setError(null);
              }}
              locale={locale}
              required
            />
          )}
        </div>

        {error && <p className="lm-error" role="alert">{error}</p>}

        <CalculateButton className="lm-cta vc-cta-btn" busy={busy} warm={warm} busyLabel={isHi ? 'गणना हो रही है…' : 'Calculating…'}>
          <span>
            {busy
              ? (isHi ? 'जाँच हो रही है…' : 'Checking number…')
              : (isHi ? 'मेरा नंबर जाँचें →' : 'Check My Number →')}
          </span>
        </CalculateButton>

        <span className="lm-privacy-note">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          <span>
            {isHi
              ? 'आपका मोबाइल नंबर कभी सेव या साझा नहीं किया जाता — सब कुछ आपके डिवाइस पर रहता है।'
              : 'Your phone number is never saved or shared — everything runs privately on this device.'}
          </span>
        </span>
      </div>
    </form>
  );
}
