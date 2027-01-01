'use client';

import React, { useState } from 'react';
import { useRouter } from '@/i18n/navigation';
import { BirthFields, useBirthForm } from '@/components/tools/birth-form';
import { STARS } from '@/lib/astrology/engine/stars';
import { saveToolInputs } from '@/lib/tools/result-session';

interface Props { locale: 'en' | 'hi'; }

function GroomCrest() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="3.6" />
      <path d="M5.5 19.5c1-3.6 3.5-5.6 6.5-5.6s5.5 2 6.5 5.6" />
      <path d="M9.6 5.2 12 2.4l2.4 2.8" />
    </svg>
  );
}

function BrideCrest() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 19c-2-3.8-2-8.2 0-12 2 3.8 2 8.2 0 12Z" />
      <path d="M12 19c-4.2-1.8-6.4-5.2-5.6-9.2 3 1.4 4.8 4.4 5.6 9.2Z" />
      <path d="M12 19c4.2-1.8 6.4-5.2 5.6-9.2-3 1.4-4.8 4.4-5.6 9.2Z" />
      <path d="M4.5 19.5h15" />
    </svg>
  );
}

export function MarriageMatchingForm({ locale }: Props) {
  const isHi = locale === 'hi';
  const router = useRouter();
  const groom = useBirthForm(locale, 'groom');
  const bride = useBirthForm(locale, 'bride');
  const [mode, setMode] = useState<'birth' | 'name'>('birth');
  const [groomSound, setGroomSound] = useState('');
  const [brideSound, setBrideSound] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const soundOptions = STARS.flatMap((star, i) =>
    star.sounds.map((sound, quarter) => ({
      value: String(i * 4 + quarter),
      label: isHi
        ? `${sound.hi} (${star.name.hi}, चरण ${quarter + 1})`
        : `${sound.en} / ${sound.hi} (${star.name.en}, Pada ${quarter + 1})`,
    }))
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (mode === 'name') {
      if (!groomSound || !brideSound) {
        setError(isHi ? 'कृपया वर और वधू दोनों के नाम का पहला अक्षर चुनें।' : 'Please choose the first sound for both groom and bride.');
        return;
      }
      setBusy(true);
      saveToolInputs('marriage-matching', { mode: 'name', groomSound: Number(groomSound), brideSound: Number(brideSound) });
      router.push('/tools/marriage-matching/result');
      return;
    }
    const gRead = groom.read();
    const bRead = bride.read();
    if (!gRead.birth || !bRead.birth) {
      setError(gRead.error ?? bRead.error ?? (isHi ? 'कृपया दोनों का पूर्ण जन्म विवरण भरें।' : 'Please complete birth details for both partners.'));
      return;
    }
    setBusy(true);
    saveToolInputs('marriage-matching', { mode: 'birth', groom: gRead.birth, bride: bRead.birth });
    router.push('/tools/marriage-matching/result');
  };

  return (
    <form className="b1-form-card b1-form-card--dual" onSubmit={onSubmit} noValidate>
      <div className="b1-match-head">
        <div>
          <span className="b1-tag" style={{ marginBottom: 6, display: 'inline-flex' }}>
            {isHi ? '01 · मिलान विधि चुनें' : '01 · Choose Matching Method'}
          </span>
          <p style={{ margin: '6px 0 0', fontSize: 13.5, color: '#5c4b44', lineHeight: 1.45 }}>
            {isHi
              ? 'पूर्ण कुंडली मिलान में 36 गुण अष्टकूट और युगल मांगलिक संतुलन दोनों एक साथ जाँचे जाते हैं।'
              : 'Full birth-chart mode computes both 36-guna Ashtakoot Milan and paired Manglik balance.'}
          </p>
        </div>
        <div role="tablist" aria-label={isHi ? 'मिलान विधि' : 'Matching mode'} className="b1-match-tabs">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'birth'}
            className={`b1-match-tab${mode === 'birth' ? ' is-active' : ''}`}
            onClick={() => { setMode('birth'); setError(null); }}
          >
            {isHi ? 'जन्म विवरण से (पूर्ण)' : 'By Birth Details (Full)'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'name'}
            className={`b1-match-tab${mode === 'name' ? ' is-active' : ''}`}
            onClick={() => { setMode('name'); setError(null); }}
          >
            {isHi ? 'नाम अक्षर से (त्वरित)' : 'By Name Sound (Quick)'}
          </button>
        </div>
      </div>

      {mode === 'birth' ? (
        <div className="b1-2col" style={{ gap: 22 }}>
          <div className="b1-match-panel">
            <div className="b1-match-panel-head">
              <span className="b1-match-crest"><GroomCrest /></span>
              <div>
                <h2 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, margin: 0, color: '#3b1518', lineHeight: 1.15 }}>
                  {isHi ? 'वर का जन्म विवरण' : "Groom's Details"}
                </h2>
                <p style={{ margin: '3px 0 0', fontSize: 12.5, color: '#6b5347' }}>
                  {isHi ? 'जन्म तिथि, समय और स्थान भरें' : 'First partner · Date, time & birth place'}
                </p>
              </div>
            </div>
            <BirthFields form={groom} locale={locale} />
          </div>

          <div className="b1-match-panel b1-match-panel--bride">
            <div className="b1-match-panel-head">
              <span className="b1-match-crest"><BrideCrest /></span>
              <div>
                <h2 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, margin: 0, color: '#561826', lineHeight: 1.15 }}>
                  {isHi ? 'वधू का जन्म विवरण' : "Bride's Details"}
                </h2>
                <p style={{ margin: '3px 0 0', fontSize: 12.5, color: '#6e4c53' }}>
                  {isHi ? 'जन्म तिथि, समय और स्थान भरें' : 'Second partner · Date, time & birth place'}
                </p>
              </div>
            </div>
            <BirthFields form={bride} locale={locale} />
          </div>
        </div>
      ) : (
        <div className="b1-2col" style={{ gap: 22 }}>
          <label className="b1-match-panel" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="b1-match-panel-head" style={{ marginBottom: 4 }}>
              <span className="b1-match-crest"><GroomCrest /></span>
              <div>
                <span style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 21, color: '#3b1518', display: 'block', lineHeight: 1.15 }}>
                  {isHi ? 'वर के नाम का पहला अक्षर' : "Groom's First Name Sound"}
                </span>
                <span style={{ fontSize: 12.5, color: '#6b5347' }}>
                  {isHi ? 'जन्म नक्षत्र ध्वनि के अनुसार चुनें' : 'Choose the opening syllable of the birth name'}
                </span>
              </div>
            </div>
            <select
              value={groomSound}
              onChange={(e) => setGroomSound(e.target.value)}
              className="b1-match-select"
            >
              <option value="">{isHi ? '— अक्षर चुनें —' : '— Select opening sound —'}</option>
              {soundOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>

          <label className="b1-match-panel b1-match-panel--bride" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="b1-match-panel-head" style={{ marginBottom: 4 }}>
              <span className="b1-match-crest"><BrideCrest /></span>
              <div>
                <span style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 21, color: '#561826', display: 'block', lineHeight: 1.15 }}>
                  {isHi ? 'वधू के नाम का पहला अक्षर' : "Bride's First Name Sound"}
                </span>
                <span style={{ fontSize: 12.5, color: '#6e4c53' }}>
                  {isHi ? 'जन्म नक्षत्र ध्वनि के अनुसार चुनें' : 'Choose the opening syllable of the birth name'}
                </span>
              </div>
            </div>
            <select
              value={brideSound}
              onChange={(e) => setBrideSound(e.target.value)}
              className="b1-match-select"
            >
              <option value="">{isHi ? '— अक्षर चुनें —' : '— Select opening sound —'}</option>
              {soundOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
        </div>
      )}

      {error && <p className="b1-error" role="alert" style={{ marginTop: 16, textAlign: 'center' }}>{error}</p>}

      <div className="b1-match-footer">
        <button type="submit" className="b1-cta vc-cta-btn" disabled={busy} style={{ width: '100%', maxWidth: 420, minHeight: 54 }}>
          <span>{busy ? (isHi ? '36 गुण मिलान हो रहा है…' : 'Calculating 36 Gunas…') : (isHi ? 'कुंडली मिलान करें (36 गुण) →' : 'Match Kundli (36 Gunas) →')}</span>
        </button>
        <span className="b1-privacy-note" style={{ justifyContent: 'center' }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          <span>{isHi ? 'दोनों का जन्म विवरण केवल इसी ब्राउज़र टैब में निजी रहता है।' : 'Both partners’ details stay strictly private in this browser tab.'}</span>
        </span>
      </div>
    </form>
  );
}
