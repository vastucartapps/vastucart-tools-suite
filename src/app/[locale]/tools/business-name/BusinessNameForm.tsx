'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { CalculateButton } from '@/components/tools/calculate-button';
import { useResultPage } from '@/components/tools/use-result-page';
import { INDUSTRIES } from '@/lib/numerology/business-name';
import { toDateText } from '@/lib/numerology/core';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import { loadSharedBirthDate, saveSharedBirthDate, saveToolInputs } from '@/lib/tools/result-session';

interface Props { locale: 'en' | 'hi'; }

const LENGTH_OPTIONS = [4, 5, 6, 7, 8];

export function BusinessNameForm({ locale }: Props) {
  const isHi = locale === 'hi';
  const { open, opening: busy, warm } = useResultPage('business-name');
  const [mode, setMode] = useState<'generate' | 'validate'>('generate');
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [industry, setIndustry] = useState('technology');
  const [industryQuery, setIndustryQuery] = useState('');
  const [customIndustry, setCustomIndustry] = useState('');
  const [existingName, setExistingName] = useState('');
  const [lengths, setLengths] = useState<number[]>([]);
  const [includeEnglish, setIncludeEnglish] = useState(true);
  const [includeDistortions, setIncludeDistortions] = useState(true);
  const [includeSanskrit, setIncludeSanskrit] = useState(true);
  const [includeFusion, setIncludeFusion] = useState(true);
  const [keywordsText, setKeywordsText] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const savedIso = loadSharedBirthDate();
    if (savedIso && /^\d{4}-\d{2}-\d{2}$/.test(savedIso)) {
      const [y, m, d] = savedIso.split('-').map(Number);
      const parsed = new Date(y, m - 1, d);
      if (!Number.isNaN(parsed.getTime())) setBirthDate(parsed);
    }
  }, []);

  const filteredIndustries = useMemo(() => {
    const q = industryQuery.trim().toLowerCase();
    if (!q) return INDUSTRIES;
    return INDUSTRIES.filter(
      (i) => i.name.en.toLowerCase().includes(q) || i.name.hi.toLowerCase().includes(q) || i.id.includes(q)
    );
  }, [industryQuery]);

  const toggleLength = (len: number) => {
    setLengths((prev) => (prev.includes(len) ? prev.filter((x) => x !== len) : [...prev, len]));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!birthDate) {
      setError(isHi ? 'कृपया मालिक की जन्म तिथि चुनें।' : 'Please select the owner’s date of birth.');
      return;
    }
    if (mode === 'validate') {
      const clean = existingName.trim();
      if (!clean || !/[a-zA-Z]/.test(clean)) {
        setError(
          isHi
            ? 'कृपया अपना व्यापार नाम अंग्रेजी अक्षरों (A–Z) में दर्ज करें।'
            : 'Please enter your business name in English letters (A–Z).'
        );
        return;
      }
    } else if (!includeEnglish && !includeDistortions && !includeSanskrit && !includeFusion) {
      setError(isHi ? 'कृपया कम से कम एक नाम शैली चुनें।' : 'Please choose at least one name style.');
      return;
    }
    const iso = toDateText(birthDate);
    setError(null);
    saveSharedBirthDate(iso);
    saveToolInputs('business-name', {
      mode,
      ownerDOB: iso,
      industry,
      customIndustry: customIndustry.trim(),
      existingName: existingName.trim(),
      characterLengths: lengths,
      includeEnglish,
      includeDistortions,
      includeSanskrit,
      includeHindi: false,
      includeFusion,
      baseKeywords: keywordsText
        .split(/[\s,]+/)
        .map((s) => s.trim().toLowerCase())
        .filter((s) => /^[a-z]+$/.test(s)),
    });
    open();
  };

  return (
    <form className="b1-form-card" onSubmit={onSubmit} noValidate>
      <img className="b1-form-art" src="/images/dynamic/tools/business-name-numerology/hero.webp" alt="" aria-hidden="true" />
      <div className="b1-form-body">
        <span className="b1-tag">{isHi ? '01 · ब्रांड नाम जेनरेटर और विश्लेषक' : '01 · Brand Name Generator & Validator'}</span>

        <div className="b1-tabs" role="tablist" aria-label={isHi ? 'मोड चुनें' : 'Select mode'}>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'generate'}
            className={`b1-tab${mode === 'generate' ? ' is-active' : ''}`}
            onClick={() => { setMode('generate'); setError(null); }}
          >
            {isHi ? 'नए नाम बनाएँ' : 'Generate New Names'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'validate'}
            className={`b1-tab${mode === 'validate' ? ' is-active' : ''}`}
            onClick={() => { setMode('validate'); setError(null); }}
          >
            {isHi ? 'मौजूदा नाम जाँचें' : 'Validate Existing Name'}
          </button>
        </div>

        <div className="b1-2col">
          <div>
            <span className="b1-flabel">{isHi ? 'मालिक की जन्म तिथि *' : 'Owner Date of Birth *'}</span>
            <BirthDatePicker
              value={birthDate}
              onChange={(d) => { setBirthDate(d); if (error) setError(null); }}
              locale={locale}
              required
            />
            <p className="b1-helper">{isHi ? 'ब्रांड के अंक मालिक के मूलांक और भाग्यांक से मिलाए जाते हैं।' : 'Brand vibration is scored against the founder’s Mulank & Bhagyank.'}</p>
          </div>

          <div>
            <label htmlFor="bn-industry-select" className="b1-flabel">{isHi ? 'उद्योग / व्यवसाय क्षेत्र' : 'Industry / Sector'}</label>
            <input
              type="search"
              className="b1-input"
              style={{ marginBottom: 8, minHeight: 42, fontSize: 14 }}
              value={industryQuery}
              onChange={(e) => setIndustryQuery(e.target.value)}
              placeholder={isHi ? 'उद्योग खोजें (जैसे Tech, Finance)…' : 'Filter industries (e.g. Tech, Finance)…'}
              aria-label={isHi ? 'उद्योग खोजें' : 'Filter industries'}
            />
            <select
              id="bn-industry-select"
              className="b1-select"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
            >
              {filteredIndustries.map((ind) => (
                <option key={ind.id} value={ind.id}>{ind.name[locale]}</option>
              ))}
              <option value="other">{isHi ? 'अन्य उद्योग' : 'Other Industry'}</option>
            </select>
          </div>
        </div>

        {industry === 'other' && (
          <div>
            <label htmlFor="bn-custom-ind" className="b1-flabel">{isHi ? 'अपना उद्योग लिखें' : 'Specify Your Industry'}</label>
            <input
              id="bn-custom-ind"
              type="text"
              className="b1-input"
              value={customIndustry}
              onChange={(e) => setCustomIndustry(e.target.value)}
              placeholder={isHi ? 'जैसे: Organic spices, Solar energy' : 'e.g. Organic spices, Solar energy'}
            />
          </div>
        )}

        {mode === 'validate' ? (
          <div>
            <label htmlFor="bn-existing" className="b1-flabel">{isHi ? 'व्यापार / ब्रांड नाम दर्ज करें *' : 'Business / Brand Name *'}</label>
            <input
              id="bn-existing"
              type="text"
              className="b1-input"
              value={existingName}
              onChange={(e) => { setExistingName(e.target.value); if (error) setError(null); }}
              placeholder={isHi ? 'जैसे: VastuCart Studio' : 'e.g. VastuCart Studio'}
            />
            <p className="b1-helper">{isHi ? 'अंग्रेजी अक्षरों (A–Z) में नाम लिखें — हम स्कोर और वर्तनी सुझाव दोनों देंगे।' : 'Enter in English letters (A–Z) to receive score, industry fit & spelling edits.'}</p>
          </div>
        ) : (
          <div className="b1-subbox">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--vc-oxblood)' }}>{isHi ? 'नाम की शैली चुनें' : 'Name Styles'}</span>
              <div className="b1-chip-grid">
                {[
                  { key: 'en', label: isHi ? 'अंग्रेजी' : 'English', active: includeEnglish, set: setIncludeEnglish },
                  { key: 'di', label: isHi ? 'मॉडर्न वर्तनी' : 'Styled Spellings', active: includeDistortions, set: setIncludeDistortions },
                  { key: 'sa', label: isHi ? 'संस्कृत मूल' : 'Sanskrit Roots', active: includeSanskrit, set: setIncludeSanskrit },
                  { key: 'fu', label: isHi ? 'फ्यूज़न' : 'Fusion Blends', active: includeFusion, set: setIncludeFusion },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    aria-pressed={opt.active}
                    className={`b1-chip${opt.active ? ' is-active' : ''}`}
                    onClick={() => opt.set(!opt.active)}
                  >
                    {opt.active ? '✓ ' : ''}{opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingTop: 6 }}>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--vc-oxblood)' }}>{isHi ? 'अक्षर लंबाई (वैकल्पिक)' : 'Preferred Length (optional)'}</span>
              <div className="b1-chip-grid">
                {LENGTH_OPTIONS.map((len) => (
                  <button
                    key={len}
                    type="button"
                    aria-pressed={lengths.includes(len)}
                    className={`b1-chip${lengths.includes(len) ? ' is-active' : ''}`}
                    onClick={() => toggleLength(len)}
                  >
                    {len === 8 ? '8+' : `${len}`} {isHi ? 'अक्षर' : 'chars'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="bn-keywords" className="b1-helper" style={{ display: 'block', margin: '4px 0 6px', fontWeight: 700, color: 'var(--vc-oxblood)' }}>
                {isHi ? 'अपने पसंदीदा शब्द (वैकल्पिक, कॉमा से अलग करें)' : 'Seed Keywords (optional, comma-separated)'}
              </label>
              <input
                id="bn-keywords"
                type="text"
                className="b1-input"
                style={{ minHeight: 44, fontSize: 14.5 }}
                value={keywordsText}
                onChange={(e) => setKeywordsText(e.target.value)}
                placeholder={isHi ? 'जैसे: nova, apex, mitra' : 'e.g. nova, apex, mitra'}
              />
            </div>
          </div>
        )}

        {error && <p className="b1-error" role="alert">{error}</p>}

        <CalculateButton className="b1-cta vc-cta-btn" busy={busy} warm={warm} busyLabel={isHi ? 'गणना हो रही है…' : 'Calculating…'}>
          <span>
            {busy
              ? (isHi ? 'तैयार हो रहा है…' : 'Calculating…')
              : mode === 'generate'
              ? (isHi ? 'शुभ व्यापार नाम बनाएँ →' : 'Generate Lucky Names →')
              : (isHi ? 'मेरा व्यापार नाम जाँचें →' : 'Validate Business Name →')}
          </span>
        </CalculateButton>

        <span className="b1-privacy-note">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
          <span>{isHi ? 'कानूनी पंजीकरण से पहले ट्रेडमार्क/MCA उपलब्धता अवश्य जाँचें। आपका डेटा निजी रहता है।' : 'Always verify trademark & company registry availability before registering. Inputs stay on your device.'}</span>
        </span>
      </div>
    </form>
  );
}
