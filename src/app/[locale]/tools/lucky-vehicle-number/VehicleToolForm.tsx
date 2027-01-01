'use client';

import { plainPlate } from '@/lib/numerology/lucky-vehicle';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CalculateButton } from '@/components/tools/calculate-button';
import { useResultPage } from '@/components/tools/use-result-page';
import { CHALDEAN, digitsOf, lettersOf, reduce, toDateText } from '@/lib/numerology/core';
import { loadSharedBirthDate, loadToolInputs, saveSharedBirthDate, saveToolInputs } from '@/lib/tools/result-session';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import { LotusFlourish } from '@/components/heritage/HeritageOrnaments';

export interface VehicleToolStoredInputs {
  vehicleNumber: string;
  includeBirthDate: boolean;
  birthDateIso: string | null;
  fullName?: string;
}

const TOOL_SLUG = 'lucky-vehicle-number';

export default function VehicleToolForm({ locale }: { locale: 'en' | 'hi' }) {
  const { open, opening: submitting, warm } = useResultPage('lucky-vehicle-number');
  const inputRef = useRef<HTMLInputElement>(null);

  const [vehicleNumber, setVehicleNumber] = useState('');
  const [fullName, setFullName] = useState('');
  const [includeBirthDate, setIncludeBirthDate] = useState(false);
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Restore saved inputs when returning via Back / Edit details
  useEffect(() => {
    const saved = loadToolInputs<VehicleToolStoredInputs>(TOOL_SLUG);
    if (saved) {
      setVehicleNumber(saved.vehicleNumber || '');
      setFullName(saved.fullName || '');
      setIncludeBirthDate(Boolean(saved.includeBirthDate));
      if (saved.birthDateIso) {
        const [y, m, d] = saved.birthDateIso.split('-').map(Number);
        if (y && m && d) setBirthDate(new Date(y, m - 1, d));
      }
      return;
    }
    const sharedIso = loadSharedBirthDate();
    if (sharedIso) {
      const [y, m, d] = sharedIso.split('-').map(Number);
      if (y && m && d) setBirthDate(new Date(y, m - 1, d));
    }
  }, []);

  // Live letter-and-digit breakdown while typing
  const liveBreakdown = useMemo(() => {
    const clean = plainPlate(vehicleNumber);
    const tokens = [...clean].map((ch) => ({
      ch,
      val: /[A-Z]/.test(ch) ? (CHALDEAN[ch] ?? 0) : Number(ch),
    }));
    const sum = tokens.reduce((acc, t) => acc + t.val, 0);
    const reduced = sum > 0 ? reduce(sum, true) : 0;
    return { tokens, sum, reduced };
  }, [vehicleNumber]);

  // Live Chaldean Name Number preview (transparent formula, no fake compatibility score!)
  const liveNameBreakdown = useMemo(() => {
    const clean = fullName.toUpperCase().replace(/[^A-Z]/g, '');
    if (!clean) return null;
    const sum = [...clean].reduce((acc, ch) => acc + (CHALDEAN[ch] ?? 0), 0);
    const reduced = sum > 0 ? reduce(sum, true) : 0;
    return { letters: clean.length, sum, reduced };
  }, [fullName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanDigits = digitsOf(vehicleNumber);
    const cleanLetters = lettersOf(vehicleNumber);
    if (!/[1-9]/.test(cleanDigits) || (cleanLetters + cleanDigits).length < 4) {
      setError(
        locale === 'en'
          ? 'Please enter a valid vehicle number (e.g., RJ14AB1234)'
          : 'कृपया एक वैध वाहन नंबर दर्ज करें (जैसे RJ14AB1234)'
      );
      inputRef.current?.focus();
      return;
    }

    if (includeBirthDate && !birthDate) {
      setError(
        locale === 'en'
          ? 'Please select your birth date for compatibility check'
          : 'संगतता जांच के लिए कृपया अपनी जन्म तिथि चुनें'
      );
      return;
    }

    const birthDateIso = includeBirthDate && birthDate ? toDateText(birthDate) : null;
    if (birthDateIso) saveSharedBirthDate(birthDateIso);

    saveToolInputs<VehicleToolStoredInputs>(TOOL_SLUG, {
      vehicleNumber: vehicleNumber.toUpperCase().trim(),
      includeBirthDate,
      birthDateIso,
      fullName: fullName.trim(),
    });

    open();
  };

  const handleClear = () => {
    setVehicleNumber('');
    setFullName('');
    setIncludeBirthDate(false);
    setBirthDate(null);
    setError(null);
    inputRef.current?.focus();
  };

  const isHi = locale === 'hi';

  return (
    <form className="veh-form-card" onSubmit={handleSubmit} noValidate>
      <div className="veh-form-deco" aria-hidden="true">
        <span className="veh-form-lotus bl"><LotusFlourish size={148} /></span>
        <span className="veh-form-lotus br"><LotusFlourish size={148} /></span>
      </div>

      <div className="veh-form-grid">
        {/* Column 1: Owner Full Name (optional) + Bolted Metallic IND Plate Input */}
        <div className="veh-left-col">
          <div className="veh-name-field">
            <label htmlFor="veh-owner-name" className="veh-name-label">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M5 20a7 7 0 0 1 14 0" />
              </svg>
              <span>{isHi ? 'वाहन स्वामी का पूरा नाम' : 'Owner Full Name'}</span>
              <span className="veh-name-opt">{isHi ? '(वैकल्पिक)' : '(optional)'}</span>
            </label>
            <input
              id="veh-owner-name"
              type="text"
              className="veh-name-input"
              value={fullName}
              maxLength={80}
              autoComplete="name"
              placeholder={isHi ? 'जैसे: Rahul Sharma' : 'e.g. Rahul Sharma'}
              onChange={(e) => setFullName(e.target.value)}
            />
            {liveNameBreakdown && (
              <div className="veh-name-preview" aria-live="polite">
                <span>{isHi ? 'कैल्डियन नाम अंक:' : 'Chaldean Name Number:'}</span>
                <span className="veh-name-pill">
                  {liveNameBreakdown.sum} → {liveNameBreakdown.reduced}
                </span>
              </div>
            )}
          </div>

          <div className="veh-plate-block">
            <label htmlFor="veh-plate-input" className="veh-label">
              <span>{isHi ? 'वाहन पंजीकरण संख्या' : 'Vehicle Registration Number'}</span>
              <span className="req" aria-hidden="true">*</span>
            </label>
            <p className="veh-helper">
              {isHi
                ? '4–15 अक्षर और अंक दर्ज करें — बड़े अक्षरों में अपने आप बदल जाएगा।'
                : 'Enter 4–15 letters and numbers. We’ll format letters automatically.'}
            </p>

            <div className="veh-plate-input-box">
              <div className="veh-ind-band" aria-hidden="true">
                <span className="veh-ind-band-dot" />
                <span>IND</span>
              </div>
              <input
                ref={inputRef}
                id="veh-plate-input"
                type="text"
                className="veh-input-plate"
                value={vehicleNumber}
                maxLength={15}
                autoComplete="off"
                placeholder="RJ14AB1234"
                aria-invalid={Boolean(error)}
                onChange={(e) => {
                  setVehicleNumber(e.target.value.toUpperCase());
                  if (error) setError(null);
                }}
              />
              <span className="veh-rivet tr" aria-hidden="true" />
              <span className="veh-rivet br" aria-hidden="true" />
            </div>

            {liveBreakdown.tokens.length > 0 && (
              <div className="veh-live-tiles" aria-live="polite">
                {liveBreakdown.tokens.map((tok, i) => (
                  <div key={`${tok.ch}-${i}`} className="veh-tile">
                    {tok.ch}
                    <span>{tok.val}</span>
                  </div>
                ))}
                {liveBreakdown.sum > 0 && (
                  <span className="veh-tile-total">
                    = {liveBreakdown.sum} → {liveBreakdown.reduced}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="veh-form-vdiv" aria-hidden="true" />

        {/* Column 2: Sleek Optional Birth-Date Toggle Switch */}
        <div>
          <div className="veh-dob-head">
            <div>
              <h2 className="veh-label" style={{ marginBottom: 4 }}>
                {isHi
                  ? 'जन्म तिथि से गहरी अनुकूलता'
                  : 'Add birth date for a deeper compatibility reading'}
              </h2>
              <p className="veh-helper" style={{ marginBottom: includeBirthDate ? 12 : 0 }}>
                {isHi
                  ? 'आपकी जन्म तिथि वाहन नंबर के साथ व्यक्तिगत अनुकूलता का एक अतिरिक्त स्तर जोड़ती है।'
                  : 'Your birth date adds another layer of personal compatibility with your vehicle number.'}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={includeBirthDate}
              aria-label={isHi ? 'जन्म तिथि शामिल करें' : 'Include birth date'}
              className="veh-switch"
              onClick={() => setIncludeBirthDate((prev) => !prev)}
            >
              <span className="veh-switch-knob" aria-hidden="true" />
            </button>
          </div>

          {includeBirthDate && (
            <div style={{ marginTop: 12 }}>
              <BirthDatePicker
                label={isHi ? 'जन्म तिथि' : 'Birth Date'}
                value={birthDate}
                onChange={setBirthDate}
                locale={locale}
              />
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="veh-error" role="alert">
          {error}
        </div>
      )}

      <div className="veh-actions-row">
        <CalculateButton className="veh-cta-btn" busy={submitting} warm={warm} busyLabel={isHi ? 'गणना हो रही है…' : 'Calculating…'}>
          <span>
            {submitting
              ? (isHi ? 'गणना हो रही है…' : 'Calculating…')
              : (isHi ? 'मेरा अंक जाँचें' : 'Check My Number')}
          </span>
          <span aria-hidden="true">→</span>
        </CalculateButton>
        {(vehicleNumber || includeBirthDate) && (
          <button type="button" className="veh-clear-btn" onClick={handleClear}>
            {isHi ? 'साफ़ करें' : 'Clear'}
          </button>
        )}
      </div>

      <p className="veh-privacy">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="11" width="16" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
        <span>
          {isHi
            ? 'आपका विवरण केवल आपके डिवाइस पर रहता है।'
            : 'Your details stay on this device.'}
        </span>
      </p>
    </form>
  );
}
