'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { CalculateButton } from '@/components/tools/calculate-button';
import { useResultPage } from '@/components/tools/use-result-page';
import { calculateChaldean, CHALDEAN_VALUES } from '@/lib/numerology/chaldean';
import { toDateText } from '@/lib/numerology/core';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import {
  loadSharedBirthDate,
  loadToolInputs,
  saveSharedBirthDate,
  saveToolInputs,
} from '@/lib/tools/result-session';

interface Props {
  locale: 'en' | 'hi';
}

export function ChaldeanToolForm({ locale }: Props) {
  const isHi = locale === 'hi';
  const { open, opening: busy, warm } = useResultPage('chaldean-numerology');
  const [name, setName] = useState('Prashant Kumar');
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const saved = loadToolInputs<{ name?: string; dateOfBirth?: string }>('chaldean-numerology');
    if (saved?.name) setName(saved.name);
    const iso = saved?.dateOfBirth || loadSharedBirthDate();
    if (iso && /^\d{4}-\d{2}-\d{2}$/.test(iso)) {
      const [y, m, d] = iso.split('-').map(Number);
      const parsed = new Date(y, m - 1, d);
      if (!Number.isNaN(parsed.getTime())) setBirthDate(parsed);
    }
  }, []);

  const preview = useMemo(() => {
    const clean = name.trim();
    if (!clean || !/[a-zA-Z]/.test(clean)) return null;
    return calculateChaldean(clean);
  }, [name]);

  const firstWordPreview = useMemo(() => {
    const first = name.trim().split(/\s+/)[0] || '';
    const letters = first.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z]/g, '');
    return letters.slice(0, 10).split('').map((ch) => ({ ch, val: CHALDEAN_VALUES[ch] || 0 }));
  }, [name]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = name.trim();
    if (!clean) {
      setError(isHi ? 'कृपया अपना नाम दर्ज करें।' : 'Please enter a name.');
      return;
    }
    if (!/[a-zA-Z]/.test(clean)) {
      setError(
        isHi
          ? 'नाम में कम से कम एक अंग्रेजी अक्षर (A–Z) होना चाहिए।'
          : 'Name must contain at least one English letter (A–Z).'
      );
      return;
    }
    const dobIso = birthDate ? toDateText(birthDate) : undefined;
    if (dobIso) saveSharedBirthDate(dobIso);
    setError(null);
    saveToolInputs('chaldean-numerology', { name: clean, dateOfBirth: dobIso });
    open();
  };

  return (
    <form className="ch-form-card" onSubmit={onSubmit} noValidate>
      <img
        className="ch-form-art"
        src="/images/dynamic/tools/chaldean-numerology/hero-wide.webp"
        alt=""
        aria-hidden="true"
      />

      <div className="ch-form-body">
        <span className="ch-tag">{isHi ? '01 · आपका नाम' : '01 · Your Name'}</span>

        <div className="ch-label-row">
          <label
            htmlFor="ch-name-input"
            style={{
              fontFamily: 'var(--vc-font-serif)',
              fontSize: 'clamp(24px, 2.2vw, 30px)',
              fontWeight: 700,
              color: 'var(--vc-oxblood)',
              margin: 0,
            }}
          >
            {isHi ? 'अपना पूरा नाम दर्ज करें' : 'Full Name as You Use It'}
          </label>
          {preview && preview.totalSum > 0 && (
            <span className="ch-live-pill" aria-live="polite">
              <span>{preview.totalSum}</span>
              <span aria-hidden="true">→</span>
              <span>{preview.finalNumber}</span>
            </span>
          )}
        </div>

        <div className="ch-input-wrap">
          <svg
            className="ch-input-ico"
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
            id="ch-name-input"
            type="text"
            className="ch-input"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError(null);
            }}
            placeholder={isHi ? 'जैसे: प्रशांत कुमार (Prashant Kumar)' : 'e.g. Prashant Kumar'}
            autoComplete="name"
          />
        </div>

        <p className="ch-helper">
          {isHi
            ? 'अपना नाम अंग्रेजी अक्षरों (A–Z) में लिखें। अंक और विशेष चिह्न अनदेखा किए जाते हैं।'
            : 'Enter your name in English letters (A–Z). Numbers and special characters are ignored.'}
        </p>

        {firstWordPreview.length > 0 && (
          <div className="ch-preview-bar" aria-live="polite">
            <span className="ch-preview-lbl">
              {isHi ? 'लाइव अक्षर मान' : 'Letter values (live)'}
            </span>
            <div className="ch-preview-tiles">
              {firstWordPreview.map((item, idx) => (
                <span key={`${item.ch}-${idx}`} className="ch-ptile">
                  <strong>{item.ch}</strong>
                  <span>{item.val}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Optional DOB Harmony Check (TS-GAP-021) */}
        <div className="ch-dob-opt">
          <div className="ch-dob-opt-head">
            <span>{isHi ? 'जन्म तिथि (वैकल्पिक)' : 'Date of Birth (Optional)'}</span>
            <span className="ch-dob-opt-pill">
              {isHi ? 'नाम × मूलांक / भाग्यांक जांच' : 'Name × Mulank / Bhagyank check'}
            </span>
          </div>
          <BirthDatePicker
            value={birthDate}
            onChange={(d) => setBirthDate(d)}
            locale={locale}
          />
          <p className="ch-helper" style={{ marginTop: 2 }}>
            {isHi
              ? 'खासकर 4 या 8 अंक वाले नामों के लिए जन्म तिथि से तालमेल जाँचने हेतु।'
              : 'Especially helpful for 4 and 8 totals — checks planetary harmony with your Mulank & Bhagyank.'}
          </p>
        </div>

        {error && <p className="ch-error" role="alert">{error}</p>}

        <CalculateButton className="ch-cta vc-cta-btn" busy={busy} warm={warm} busyLabel={isHi ? 'गणना हो रही है…' : 'Calculating…'}>
          <span>
            {busy
              ? (isHi ? 'गणना हो रही है…' : 'Calculating…')
              : (isHi ? 'मेरा नेम नंबर निकालें →' : 'Calculate My Name Number →')}
          </span>
        </CalculateButton>

        <span className="ch-privacy-note">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          <span>
            {isHi
              ? 'आपका नाम केवल इसी गणना के लिए उपयोग होता है और आपके डिवाइस पर सुरक्षित रहता है।'
              : 'Your name is used only for this calculation and stays privately on this device.'}
          </span>
        </span>
      </div>
    </form>
  );
}
