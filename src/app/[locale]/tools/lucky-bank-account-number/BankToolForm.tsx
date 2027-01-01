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

export function BankToolForm({ locale }: Props) {
  const isHi = locale === 'hi';
  const { open, opening: busy, warm } = useResultPage('lucky-bank-account-number');
  const [account, setAccount] = useState('');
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
    const digits = digitsOf(account);
    if (!digits) return null;
    const sum = [...digits].reduce((s, d) => s + Number(d), 0);
    const reduced = reduce(sum, true);
    return { count: digits.length, sum, reduced };
  }, [account]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = account.trim();
    if (/[^0-9०-९\s-]/.test(raw)) {
      setError(
        isHi
          ? 'खाता संख्या में केवल अंक होने चाहिए'
          : 'Account number should contain only digits'
      );
      return;
    }
    const digits = digitsOf(raw);
    if (digits.length < 5 || digits.length > 20) {
      setError(
        isHi
          ? 'कृपया एक मान्य खाता संख्या दर्ज करें (5 से 20 अंक)'
          : 'Please enter a valid account number (at least 5 digits)'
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
    // Privacy rule (T12): keep only computed metadata + last4 digits in sessionStorage!
    saveToolInputs('lucky-bank-account-number', {
      accountDigits: digits,
      dateOfBirth: dobIso,
    });
    open();
  };

  return (
    <form className="ba-form-card" onSubmit={onSubmit} noValidate>
      <img
        className="ba-form-art"
        src="/images/dynamic/tools/lucky-bank-account-number/hero.webp"
        alt=""
        aria-hidden="true"
      />

      <div className="ba-form-body">
        <span className="ba-tag">{isHi ? '01 · खाता संख्या विवरण' : '01 · Account Number'}</span>

        <div className="ba-security-box" role="note">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" style={{ flex: '0 0 auto', marginTop: 1 }} aria-hidden="true">
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          <span>
            {isHi
              ? 'गोपनीयता सुरक्षा: हम कभी भी बैंक का नाम, IFSC कोड या PIN नहीं पूछते। गणना पूरी तरह आपके ब्राउज़र में होती है और परिणाम व PDF में केवल अंतिम 4 अंक दिखते हैं।'
              : 'Privacy first: We never ask for your bank name, IFSC code, or PIN. Calculations run strictly in your browser, and only the last 4 digits are ever shown on the result page or PDF.'}
          </span>
        </div>

        <div className="ba-label-row">
          <label
            htmlFor="ba-acct-input"
            style={{
              fontFamily: 'var(--vc-font-serif)',
              fontSize: 'clamp(22px, 2.1vw, 28px)',
              fontWeight: 700,
              color: 'var(--vc-oxblood)',
              margin: 0,
            }}
          >
            {isHi ? 'बैंक खाता संख्या (5–20 अंक) *' : 'Account Number (5–20 digits) *'}
          </label>
          {liveSum && (
            <span className="ba-live-pill" aria-live="polite">
              <span>{liveSum.sum}</span>
              <span aria-hidden="true">→</span>
              <span>{liveSum.reduced}</span>
            </span>
          )}
        </div>

        <div className="ba-input-wrap">
          <svg className="ba-input-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <path d="M3 10 12 4l9 6" />
            <path d="M5 10v8M9 10v8M15 10v8M19 10v8M3 18h18" />
          </svg>
          <input
            id="ba-acct-input"
            type="text"
            inputMode="numeric"
            maxLength={28}
            className="ba-input"
            value={account}
            onChange={(e) => {
              setAccount(e.target.value);
              if (error) setError(null);
            }}
            placeholder={isHi ? 'जैसे: 1234 5678 9012' : 'e.g. 1234 5678 9012'}
            autoComplete="off"
          />
        </div>
        <p className="ba-helper">
          {isHi
            ? 'केवल अंक दर्ज करें (स्पेस और हाइफ़न अनदेखा किए जाते हैं)।'
            : 'Digits only (spaces and hyphens are ignored automatically).'}
        </p>

        {/* Optional DOB Compatibility Toggle */}
        <div className="ba-toggle-box">
          <label className="ba-toggle-row">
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

        {error && <p className="ba-error" role="alert">{error}</p>}

        <CalculateButton className="ba-cta vc-cta-btn" busy={busy} warm={warm} busyLabel={isHi ? 'गणना हो रही है…' : 'Calculating…'}>
          <span>
            {busy
              ? (isHi ? 'जाँच हो रही है…' : 'Checking account…')
              : (isHi ? 'मेरा खाता नंबर जाँचें →' : 'Check My Number →')}
          </span>
        </CalculateButton>
      </div>
    </form>
  );
}
