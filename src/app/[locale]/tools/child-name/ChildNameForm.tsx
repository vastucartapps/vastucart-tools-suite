'use client';

import React, { useState } from 'react';
import { CalculateButton } from '@/components/tools/calculate-button';
import { useResultPage } from '@/components/tools/use-result-page';
import { AVAILABLE_QUALITIES } from '@/lib/numerology/childName';
import { toDateText } from '@/lib/numerology/core';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import { saveToolInputs } from '@/lib/tools/result-session';

interface Props { locale: 'en' | 'hi'; }

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export function ChildNameForm({ locale }: Props) {
  const isHi = locale === 'hi';
  const { open, opening: busy, warm } = useResultPage('child-name');
  const [fatherDate, setFatherDate] = useState<Date | null>(null);
  const [motherDate, setMotherDate] = useState<Date | null>(null);
  const [childGender, setChildGender] = useState<'male' | 'female' | 'any'>('any');
  const [qualities, setQualities] = useState<string[]>(['wisdom', 'harmony']);
  const [startingLetter, setStartingLetter] = useState('');
  const [error, setError] = useState<string | null>(null);

  const toggleQuality = (val: string) => {
    setQualities((prev) => (prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val]));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fatherDate || !motherDate) {
      setError(
        isHi
          ? 'कृपया माता और पिता दोनों की जन्म तिथि चुनें।'
          : 'Please select birth dates for both father and mother.'
      );
      return;
    }
    setError(null);
    saveToolInputs('child-name', {
      fatherDob: toDateText(fatherDate),
      motherDob: toDateText(motherDate),
      childGender,
      desiredQualities: qualities,
      preferredStartingLetter: startingLetter || undefined,
    });
    open();
  };

  return (
    <form className="b1-form-card" onSubmit={onSubmit} noValidate>
      <img className="b1-form-art" src="/images/dynamic/tools/baby-name-numerology/hero.webp" alt="" aria-hidden="true" />
      <div className="b1-form-body">
        <span className="b1-tag">{isHi ? '01 · माता-पिता और प्राथमिकताएँ' : '01 · Parents & Name Preferences'}</span>

        <div className="b1-2col">
          <div>
            <span className="b1-flabel">{isHi ? 'पिता की जन्म तिथि *' : 'Father’s Date of Birth *'}</span>
            <BirthDatePicker
              value={fatherDate}
              onChange={(d) => { setFatherDate(d); if (error) setError(null); }}
              locale={locale}
              minYear={1940}
              required
            />
          </div>
          <div>
            <span className="b1-flabel">{isHi ? 'माता की जन्म तिथि *' : 'Mother’s Date of Birth *'}</span>
            <BirthDatePicker
              value={motherDate}
              onChange={(d) => { setMotherDate(d); if (error) setError(null); }}
              locale={locale}
              minYear={1940}
              required
            />
          </div>
        </div>

        <div className="b1-2col">
          <div>
            <span className="b1-flabel" style={{ fontSize: 18 }}>{isHi ? 'शिशु का लिंग' : 'Baby Gender'}</span>
            <div className="b1-tabs">
              {[
                { v: 'any', label: isHi ? 'दोनों' : 'Any' },
                { v: 'male', label: isHi ? 'बालक' : 'Boy' },
                { v: 'female', label: isHi ? 'बालिका' : 'Girl' },
              ].map((g) => (
                <button
                  key={g.v}
                  type="button"
                  aria-pressed={childGender === g.v}
                  className={`b1-tab${childGender === g.v ? ' is-active' : ''}`}
                  onClick={() => setChildGender(g.v as 'male' | 'female' | 'any')}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="cn-letter" className="b1-flabel" style={{ fontSize: 18 }}>{isHi ? 'प्रथम अक्षर (वैकल्पिक)' : 'Starting Letter (optional)'}</label>
            <select
              id="cn-letter"
              className="b1-select"
              value={startingLetter}
              onChange={(e) => setStartingLetter(e.target.value)}
            >
              <option value="">{isHi ? 'कोई भी शुभ अक्षर' : 'Any auspicious letter'}</option>
              {ALPHABET.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
        </div>

        <div className="b1-subbox">
          <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--vc-oxblood)' }}>{isHi ? 'मनचाहे गुण (वैकल्पिक — समान स्कोर वाले नामों का क्रम तय करते हैं)' : 'Desired Qualities (optional — breaks ties among top-scoring names)'}</span>
          <div className="b1-chip-grid">
            {AVAILABLE_QUALITIES.map((q) => {
              const active = qualities.includes(q.value);
              return (
                <button
                  key={q.value}
                  type="button"
                  aria-pressed={active}
                  className={`b1-chip${active ? ' is-active' : ''}`}
                  onClick={() => toggleQuality(q.value)}
                >
                  {active ? '✓ ' : ''}{q.label[locale]}
                </button>
              );
            })}
          </div>
        </div>

        {error && <p className="b1-error" role="alert">{error}</p>}

        <CalculateButton className="b1-cta vc-cta-btn" busy={busy} warm={warm}>
          <span>{busy ? (isHi ? 'शुभ नाम खोजे जा रहे हैं…' : 'Finding names…') : (isHi ? 'शुभ शिशु नाम खोजें →' : 'Find Lucky Baby Names →')}</span>
        </CalculateButton>

        <span className="b1-privacy-note">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
          <span>{isHi ? 'जन्म नक्षत्र अक्षर चुनना हो तो ऊपर प्रथम अक्षर चुनें। परिवार डेटा निजी रहता है।' : 'Tip: select your nakshatra’s starting letter above if naming by birth star. Family dates stay private.'}</span>
        </span>
      </div>
    </form>
  );
}
