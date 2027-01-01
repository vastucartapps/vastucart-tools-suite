'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { CalculateButton } from '@/components/tools/calculate-button';
import { useResultPage } from '@/components/tools/use-result-page';
import { toDateText } from '@/lib/numerology/core';
import { getDateDigits } from '@/lib/utils/numbers';
import {
  loadSharedBirthDate,
  loadToolInputs,
  saveSharedBirthDate,
  saveToolInputs,
} from '@/lib/tools/result-session';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import { LotusFlourish } from '@/components/heritage/HeritageOrnaments';

export interface LoShuStoredInputs {
  birthDateIso: string;
}

const TOOL_SLUG = 'lo-shu-grid';

const REFERENCE_CELLS = [
  { n: 4, en: 'Prosperity', hi: 'समृद्धि' },
  { n: 9, en: 'Fame', hi: 'यश' },
  { n: 2, en: 'Relationships', hi: 'संबंध' },
  { n: 3, en: 'Family', hi: 'परिवार' },
  { n: 5, en: 'Health', hi: 'स्वास्थ्य' },
  { n: 7, en: 'Creativity', hi: 'रचनात्मकता' },
  { n: 8, en: 'Knowledge', hi: 'ज्ञान' },
  { n: 1, en: 'Career', hi: 'करियर' },
  { n: 6, en: 'Helpful People', hi: 'सहयोगी' },
];

export default function LoShuToolForm({ locale }: { locale: 'en' | 'hi' }) {
  const isHi = locale === 'hi';
  const { open, opening: submitting, warm } = useResultPage('lo-shu-grid');
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const saved = loadToolInputs<LoShuStoredInputs>(TOOL_SLUG);
    const iso = saved?.birthDateIso ?? loadSharedBirthDate();
    if (iso) {
      const [y, m, d] = iso.split('-').map(Number);
      if (y && m && d) setBirthDate(new Date(y, m - 1, d));
    }
  }, []);

  const extractedDigits = useMemo(() => {
    if (!birthDate) return [];
    return getDateDigits(birthDate);
  }, [birthDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!birthDate) {
      setError(
        isHi
          ? 'कृपया अपनी जन्म तिथि चुनें।'
          : 'Please select your date of birth to generate your Lo Shu Grid.'
      );
      return;
    }
    const iso = toDateText(birthDate);
    saveSharedBirthDate(iso);
    saveToolInputs<LoShuStoredInputs>(TOOL_SLUG, { birthDateIso: iso });
    open();
  };

  return (
    <form className="lsh-form-card" onSubmit={handleSubmit} noValidate>
      <div className="lsh-form-deco" aria-hidden="true">
        <span className="lsh-form-lotus bl"><LotusFlourish size={152} /></span>
        <span className="lsh-form-lotus br"><LotusFlourish size={152} /></span>
      </div>

      <div className="lsh-form-grid">
        {/* Left: Ornate Mughal Bracket Reference 3×3 Lo Shu Grid */}
        <div className="lsh-board-shell">
          <div className="lsh-board-ribbon">
            {isHi ? 'लो शू ग्रिड संरचना' : 'Lo Shu Grid Layout'}
          </div>
          <div className="lsh-board-bracket">
            <span className="lsh-board-notch tl" aria-hidden="true" />
            <span className="lsh-board-notch tr" aria-hidden="true" />
            <span className="lsh-board-notch bl" aria-hidden="true" />
            <span className="lsh-board-notch br" aria-hidden="true" />
            <div className="lsh-board-grid" role="img" aria-label="Lo Shu magic square 4-9-2, 3-5-7, 8-1-6">
              {REFERENCE_CELLS.map((cell) => (
                <div key={cell.n} className="lsh-cell">
                  <span className="lsh-cell-num">{cell.n}</span>
                  <span className="lsh-cell-area">{isHi ? cell.hi : cell.en}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lsh-board-note">
            <LotusFlourish size={16} />
            <span>
              {isHi
                ? 'हर पंक्ति, स्तंभ और विकर्ण का योग 15 होता है।'
                : 'Every row, column and diagonal adds up to 15.'}
            </span>
            <LotusFlourish size={16} />
          </div>
        </div>

        {/* Center Ornate Lotus Vertical Divider (1:1 V2!) */}
        <div className="lsh-lotus-vdiv" aria-hidden="true">
          <span className="vbar" />
          <LotusFlourish size={28} />
          <span className="vbar b" />
        </div>

        {/* Right: Finalized Heritage Noir BirthDatePicker */}
        <div>
          <h2 className="lsh-form-title">
            {isHi ? 'अपना लो शू ग्रिड बनाएँ' : 'Calculate Your Lo Shu Grid'}
          </h2>
          <p className="lsh-form-desc">
            {isHi
              ? 'अपनी जन्म तिथि चुनें और देखें कौन-से अंक उपस्थित, दोहराए गए या अनुपस्थित हैं।'
              : 'Select your date of birth to map the numbers in your Lo Shu Grid.'}
          </p>

          <BirthDatePicker
            label={isHi ? 'जन्म तिथि' : 'Date of Birth'}
            value={birthDate}
            onChange={(d) => {
              setBirthDate(d);
              if (error) setError(null);
            }}
            locale={locale}
            required
          />

          <p className="lsh-year-hint">
            {isHi ? 'मान्य जन्म वर्ष: 1900 – वर्तमान वर्ष' : 'Valid birth year: 1900 – Current Year'}
          </p>

          {extractedDigits.length > 0 && (
            <div className="lsh-digits-preview" aria-live="polite">
              <span>{isHi ? 'जन्म तिथि के अंक:' : 'Extracted digits:'}</span>
              {extractedDigits.map((d, i) => (
                <span key={`${d}-${i}`} className="lsh-digit-chip">{d}</span>
              ))}
            </div>
          )}

          {error && (
            <div className="lsh-error" role="alert">
              {error}
            </div>
          )}

          <CalculateButton className="lsh-cta-btn" busy={submitting} warm={warm} busyLabel={isHi ? 'गणना हो रही है…' : 'Calculating…'}>
            <span>
              {submitting
                ? (isHi ? 'गणना हो रही है…' : 'Calculating…')
                : (isHi ? 'मेरा लो शू ग्रिड बनाएँ' : 'Calculate My Lo Shu Grid')}
            </span>
            <span aria-hidden="true">→</span>
          </CalculateButton>

          <p className="lsh-privacy">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
              <rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            <span>
              {isHi
                ? 'कोई साइन-अप नहीं। आपका विवरण केवल आपके डिवाइस पर रहता है।'
                : 'No sign-up required. Your details stay on this device.'}
            </span>
          </p>
        </div>
      </div>
    </form>
  );
}
