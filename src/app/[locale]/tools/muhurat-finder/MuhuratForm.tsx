'use client';

import React, { useState } from 'react';
import { CalculateButton } from '@/components/tools/calculate-button';
import { useResultPage } from '@/components/tools/use-result-page';
import { MUHURAT_RULES, type MuhuratType } from '@/lib/astrology/data/muhurat-rules';
import { INDIAN_CITIES as CITIES } from '@/lib/data/indian-cities';
import { saveToolInputs } from '@/lib/tools/result-session';

const PERIODS = [7, 30, 90, 365];
interface Props { locale: 'en' | 'hi'; }

export function MuhuratForm({ locale }: Props) {
  const isHi = locale === 'hi';
  const { open, opening: busy, warm } = useResultPage('muhurat-finder');
  const [mode, setMode] = useState<'specific' | 'today'>('specific');
  const [muhuratType, setMuhuratType] = useState<MuhuratType>('marriage');
  const [cityId, setCityId] = useState('delhi');
  const [days, setDays] = useState(90);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveToolInputs('muhurat-finder', { mode, muhuratType, cityId, days });
    open();
  };

  return (
    <form className="b1-form-card" onSubmit={onSubmit} noValidate>
      <img className="b1-form-art" src="/images/dynamic/tools/muhurat-finder/hero-wide.webp" alt="" aria-hidden="true" />
      <div className="b1-form-body">
        <span className="b1-tag">{isHi ? '01 · अवसर, शहर और अवधि चुनें' : '01 · Choose Occasion, City & Range'}</span>

        <div className="b1-tabs" role="tablist">
          <button type="button" role="tab" aria-selected={mode === 'specific'} className={`b1-tab${mode === 'specific' ? ' is-active' : ''}`} onClick={() => setMode('specific')}>
            {isHi ? 'विशेष अवसर खोजें' : 'Specific Occasion'}
          </button>
          <button type="button" role="tab" aria-selected={mode === 'today'} className={`b1-tab${mode === 'today' ? ' is-active' : ''}`} onClick={() => setMode('today')}>
            {isHi ? 'आज के सभी मुहूर्त' : 'Today’s All Muhurats'}
          </button>
        </div>

        <div className="b1-2col">
          {mode === 'specific' && (
            <div>
              <label htmlFor="mf-type" className="b1-flabel">{isHi ? 'अवसर / कार्य' : 'Occasion / Purpose'}</label>
              <select id="mf-type" className="b1-select" value={muhuratType} onChange={(e) => setMuhuratType(e.target.value as MuhuratType)}>
                {MUHURAT_RULES.map((r) => <option key={r.id} value={r.id}>{r.name[locale]}</option>)}
              </select>
            </div>
          )}
          <div>
            <label htmlFor="mf-city" className="b1-flabel">{isHi ? 'शहर (सूर्योदय गणना)' : 'City (Sunrise Basis)'}</label>
            <select id="mf-city" className="b1-select" value={cityId} onChange={(e) => setCityId(e.target.value)}>
              {CITIES.map((c) => <option key={c.id} value={c.id}>{c.name[locale]}</option>)}
            </select>
          </div>
        </div>

        {mode === 'specific' && (
          <div className="b1-subbox">
            <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--vc-oxblood)' }}>{isHi ? 'खोज अवधि' : 'Look-Ahead Window'}</span>
            <div className="b1-chip-grid">
              {PERIODS.map((p) => (
                <button key={p} type="button" className={`b1-chip${days === p ? ' is-active' : ''}`} onClick={() => setDays(p)}>
                  {p === 365 ? (isHi ? '1 वर्ष' : '1 Year') : (isHi ? `अगले ${p} दिन` : `Next ${p} Days`)}
                </button>
              ))}
            </div>
          </div>
        )}

        <CalculateButton className="b1-cta vc-cta-btn" busy={busy} warm={warm}>
          <span>{busy ? (isHi ? 'पंचांग गणना हो रही है…' : 'Searching panchang…') : (isHi ? 'शुभ मुहूर्त खोजें →' : 'Find Shubh Muhurat →')}</span>
        </CalculateButton>

        <span className="b1-privacy-note">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
          <span>{isHi ? 'राहु काल, यमगंड और गुलिक काल स्वतः हटाकर वास्तविक समय दिखाए जाते हैं।' : 'Rahu Kaal, Yamaganda & Gulika Kaal are automatically excluded from every window.'}</span>
        </span>
      </div>
    </form>
  );
}
