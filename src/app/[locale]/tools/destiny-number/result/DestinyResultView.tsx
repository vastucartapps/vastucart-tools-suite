'use client';

import { EcosystemPlacements } from '@/components/heritage';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { calculateDestiny, getDestinyMeaning } from '@/lib/numerology/destiny';
import { calculateChaldean } from '@/lib/numerology/chaldean';
import { compoundSense } from '@/lib/numerology/chaldean-compound';
import {
  birthNumbersFromText,
  lettersOf,
  planetNameOf,
  PYTHAGOREAN,
  reduce,
  relationOfNumbers,
} from '@/lib/numerology/core';
import { getCelebritiesByDestiny } from '@/lib/data/celebrities';
import { toolCategoryPath } from '@/config/routes';
import { loadToolInputs } from '@/lib/tools/result-session';
import { ShareToolOrResult } from '@/components/heritage/ShareToolOrResult';
import { ContinueExploration } from '@/components/heritage/ContinueExploration';
import { LegalDisclaimerBanner } from '@/components/heritage/LegalDisclaimerBanner';
import type { DestinyStoredInputs } from '../DestinyToolForm';

const TOOL_SLUG = 'destiny-number';

export default function DestinyResultView({ locale }: { locale: 'en' | 'hi' }) {
  const isHi = locale === 'hi';
  const [fullName, setFullName] = useState<string | null>(null);
  const [dateOfBirth, setDateOfBirth] = useState<string | null>(null);
  const [systemView, setSystemView] = useState<'both' | 'pyth' | 'chal'>('both');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = loadToolInputs<DestinyStoredInputs>(TOOL_SLUG);
    setFullName(saved?.fullName ?? null);
    setDateOfBirth(saved?.dateOfBirth && /^\d{4}-\d{2}-\d{2}$/.test(saved.dateOfBirth) ? saved.dateOfBirth : null);
    setReady(true);
  }, []);

  const computed = useMemo(() => {
    if (!fullName || !/[a-zA-Z]/.test(fullName)) return null;
    const result = calculateDestiny(fullName);
    if (!result.destinyNumber) return null;
    const meaning = getDestinyMeaning(result.destinyNumber) ?? getDestinyMeaning(4)!;
    const celebs = getCelebritiesByDestiny(result.destinyNumber);

    // TS-GAP-017: Vowel (Soul Urge) & Consonant (Personality) split from Pythagorean letters
    const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);
    const letters = [...lettersOf(result.name)];
    const vowelItems = letters.filter((c) => VOWELS.has(c)).map((c) => ({ ch: c, val: PYTHAGOREAN[c] }));
    const consItems = letters.filter((c) => !VOWELS.has(c)).map((c) => ({ ch: c, val: PYTHAGOREAN[c] }));
    const vowelSum = vowelItems.reduce((s, i) => s + i.val, 0);
    const consSum = consItems.reduce((s, i) => s + i.val, 0);
    const soulUrge = vowelSum > 0 ? reduce(vowelSum, true) : 0;
    const personality = consSum > 0 ? reduce(consSum, true) : 0;

    // TS-GAP-018: Inline Chaldean comparison
    const chaldean = calculateChaldean(result.name);
    const chaldeanCompound = compoundSense(chaldean.totalSum);

    // TS-GAP-015: Optional DOB synergy (Destiny × Life Path / Mulank)
    let harmony: {
      mulank: number;
      lifePath: number;
      feeling: 'friend' | 'neutral' | 'enemy';
      destPlanet: string;
      lpPlanet: string;
    } | null = null;
    if (dateOfBirth) {
      const bn = birthNumbersFromText(dateOfBirth);
      harmony = {
        mulank: bn.mulank,
        lifePath: bn.lifePath,
        feeling: relationOfNumbers(result.destinyNumber, bn.lifePath),
        destPlanet: planetNameOf(result.destinyNumber)[locale],
        lpPlanet: planetNameOf(bn.lifePath)[locale],
      };
    }

    return {
      result,
      meaning,
      celebs,
      vowelItems,
      consItems,
      vowelSum,
      consSum,
      soulUrge,
      personality,
      chaldean,
      chaldeanCompound,
      harmony,
    };
  }, [fullName, dateOfBirth, locale]);

  const toolUrl = isHi
    ? 'https://www.vastucart.in/hi/tools/destiny-number'
    : 'https://www.vastucart.in/tools/destiny-number';

  if (!ready) {
    return (
      <div className="dn-stage" style={{ minHeight: '60vh', padding: '64px 20px', textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>
          {isHi ? 'आपका परिणाम तैयार हो रहा है…' : 'Preparing your reading…'}
        </p>
      </div>
    );
  }

  if (!computed) {
    return (
      <div className="dn-stage" style={{ padding: '32px 16px 64px' }}>
        <div className="dn-empty">
          <h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>
            {isHi ? 'पहले अपना पूरा नाम दर्ज करें' : 'Enter your full birth name first'}
          </h1>
          <p style={{ fontSize: 15, color: 'var(--vc-espresso)', lineHeight: 1.55, margin: '0 0 22px' }}>
            {isHi
              ? 'गोपनीयता के लिए आपका नाम केवल आपके ब्राउज़र सेशन में सहेजा जाता है, URL में नहीं।'
              : 'For privacy, your name is kept only in your browser session — never in the URL.'}
          </p>
          <Link href="/tools/destiny-number" className="dn-cta" style={{ textDecoration: 'none' }}>
            {isHi ? 'डेस्टिनी नंबर कैलकुलेटर खोलें →' : 'Open Destiny Number Tool →'}
          </Link>
        </div>
      </div>
    );
  }

  const { result, meaning, celebs } = computed;
  const dn = result.destinyNumber;
  const title = meaning.title[locale];

  return (
    <div className="dn-stage">
      {/* Full-Bleed Heritage Noir Hero */}
      <section className="dn-hero">
        <img className="dn-hero-bg" src="/images/dynamic/tools/destiny-number/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="dn-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap">
          <div className="dn-hero-in">
            <nav className="vc-crumb dn-no-print" aria-label="Breadcrumb">
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link>
              <span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('numerology')}>{isHi ? 'अंकशास्त्र' : 'Numerology'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools/destiny-number">{isHi ? 'डेस्टिनी नंबर' : 'Destiny Number'}</Link>
              <span aria-hidden="true">/</span>
              <span>{isHi ? 'आपका पठन' : 'Your Reading'}</span>
            </nav>
            <div className="dn-kicker">{isHi ? 'अंकशास्त्र पठन' : 'Numerology Reading'}</div>
            <h1 className="dn-h1">{isHi ? 'आपका डेस्टिनी नंबर' : 'Your Destiny Number'}</h1>
            <p className="dn-sub">
              {isHi
                ? 'आपके पूरे जन्म नाम का विस्तृत पाइथागोरियन विश्लेषण — प्राकृतिक प्रतिभाएँ, लक्ष्य और करियर दिशा।'
                : 'A detailed Pythagorean reading of your full birth name, revealing natural talents, life goals and career direction.'}
            </p>
          </div>
        </div>
      </section>

      {/* Jewelry-Grade Brushed-Gold Coin Trust Strip */}
      <div className="vc-trust-strip dn-no-print">
        <div className="ts-wrap">
          <div className="vc-trust-row">
            <span className="vc-trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 20c0-6-3-10 0-15 3 5 0 9 0 15Z" /><path d="M12 20C8 17 4.5 13 4 8c4 1 7 4.5 8 12Z" /><path d="M12 20c4-3 7.5-7 8-12-4 1-7 4.5-8 12Z" />
              </svg>
              <span>{isHi ? 'निशुल्क उपयोग' : 'Free to use'}</span>
            </span>
            <span className="vc-trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" />
              </svg>
              <span>{isHi ? 'कोई साइन-अप नहीं' : 'No sign-up required'}</span>
            </span>
            <span className="vc-trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /><circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none" />
              </svg>
              <span>{isHi ? 'आपके ही डिवाइस पर गणना' : 'Private on this device'}</span>
            </span>
            <span className="vc-trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" />
              </svg>
              <span>{isHi ? 'पाइथागोरियन विधि' : 'Pythagorean method'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Reading Details Bar */}
      <div className="ts-wrap dn-no-print">
        <div className="dn-dp-bar">
          <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 19, color: 'var(--vc-oxblood)' }}>
            {isHi ? 'विश्लेषित विवरण' : 'Reading Details'}
          </strong>
          <span>{isHi ? 'नाम:' : 'Name Analysed:'} <strong>{result.name}</strong></span>
          <span>{isHi ? 'विधि:' : 'Method:'} <strong>{isHi ? 'पाइथागोरियन प्रणाली' : 'Pythagorean System'}</strong></span>
          <Link href="/tools/destiny-number" className="dn-act-btn" style={{ minHeight: 36, padding: '6px 16px' }}>
            ✎ {isHi ? 'नाम बदलें' : 'Edit Name'}
          </Link>
        </div>
      </div>

      {/* Hero Reading Card */}
      <section className="dn-band">
        <div className="ts-wrap">
          <div className="dn-res-card">
            <div className="dn-ogee">
              <svg viewBox="0 0 160 140" aria-hidden="true">
                <path
                  d="M80 6 C94 18, 108 21, 124 21 C141 21, 149 36, 151 53 C153 62, 155 68, 157 72 C155 76, 153 82, 151 91 C149 108, 141 123, 124 123 C108 123, 94 126, 80 136 C66 126, 52 123, 36 123 C19 123, 11 108, 9 91 C7 82, 5 76, 3 72 C5 68, 7 62, 9 53 C11 36, 19 21, 36 21 C52 21, 66 18, 80 6 Z"
                  fill="#432326"
                  stroke="#dfbe83"
                  strokeWidth="2.8"
                />
              </svg>
              <strong>{dn}</strong>
            </div>

            <div>
              <span className="dn-tag">
                {result.isMasterNumber
                  ? isHi ? 'मास्टर डेस्टिनी नंबर' : 'Master Destiny Number'
                  : isHi ? 'आपका डेस्टिनी नंबर' : 'Your Destiny Number is'}
              </span>
              <h2 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 42, color: 'var(--vc-oxblood)', margin: '6px 0', lineHeight: 1.04 }}>
                {title}
              </h2>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.5, color: 'var(--vc-charcoal)' }}>
                {meaning.headline[locale]}
              </p>
              <div style={{ marginTop: 10 }}>
                {meaning.microTags.map((tag) => (
                  <span key={tag.en} className="dn-tag">{tag[locale]}</span>
                ))}
              </div>
            </div>

            <div className="dn-vdiv" aria-hidden="true" />

            <div>
              <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 20, color: 'var(--vc-oxblood)', display: 'block', marginBottom: 8 }}>
                {isHi ? 'प्रमुख जीवन लक्ष्य' : 'Key Indication'}
              </strong>
              <ul className="dn-chk-list">
                {meaning.lifeGoals.map((g) => (
                  <li key={g.en}><span className="dn-chk-ico" aria-hidden="true">✓</span>{g[locale]}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Letter-by-Letter Calculation */}
      <section className="dn-band dn-band--rule">
        <div className="ts-wrap">
          <div className="dn-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2>{isHi ? 'अक्षर-दर-अक्षर गणना' : 'Letter-by-Letter Calculation'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <div className="dn-calc-strip">
            {result.letterBreakdown.map((item, idx) => (
              <div key={`${item.letter}-${idx}`} className="dn-ltile">
                <strong>{item.letter}</strong>
                <span>{item.value}</span>
              </div>
            ))}
            <span style={{ fontSize: 22, color: 'var(--vc-gold-aa)', fontWeight: 700, padding: '0 6px' }} aria-hidden="true">→</span>
            <div className="dn-sum-box">
              <small style={{ display: 'block', fontSize: 10, textTransform: 'uppercase' }}>{isHi ? 'योग' : 'Total'}</small>
              <strong style={{ fontSize: 26 }}>{result.totalSum}</strong>
            </div>
            <span style={{ fontSize: 22, color: 'var(--vc-gold-aa)', fontWeight: 700, padding: '0 6px' }} aria-hidden="true">→</span>
            <div className="dn-sum-box dn-sum-box--dark">
              <small style={{ display: 'block', fontSize: 10, textTransform: 'uppercase' }}>
                {result.reductionSteps.join(' → ')}
              </small>
              <strong style={{ fontSize: 26 }}>{dn}</strong>
            </div>
          </div>
        </div>
      </section>

      {/* What Your Destiny Number Means + Strengths / Challenges */}
      <section className="dn-band dn-band--rule">
        <div className="ts-wrap">
          <p style={{ maxWidth: 820, margin: '0 auto 24px', textAlign: 'center', fontSize: 15.5, lineHeight: 1.66, color: 'var(--vc-charcoal)' }}>
            {meaning.overview[locale]}
          </p>
          <div className="dn-split2">
            <div className="dn-panel">
              <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 24, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>
                {isHi ? 'आपकी प्राकृतिक प्रतिभाएँ' : 'Your Key Strengths'}
              </h3>
              <ul className="dn-chk-list">
                {meaning.talents.map((tr) => (
                  <li key={tr.en}><span className="dn-chk-ico" aria-hidden="true">✓</span>{tr[locale]}</li>
                ))}
              </ul>
            </div>
            <div className="dn-panel">
              <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 24, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>
                {isHi ? 'ध्यान देने योग्य चुनौतियाँ' : 'Life Challenges to Be Aware Of'}
              </h3>
              <ul className="dn-chk-list">
                {meaning.challenges.map((ch) => (
                  <li key={ch.en}><span className="dn-chk-ico" aria-hidden="true">⚑</span>{ch[locale]}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Traditional & Modern Career Paths + Advice + Celebrities */}
      <section className="dn-band dn-band--rule">
        <div className="ts-wrap">
          <div className="dn-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2>{isHi ? 'उपयुक्त करियर और आधुनिक भूमिकाएँ' : 'Suitable Career Paths & Modern Roles'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <div className="dn-careers">
            {meaning.careers.map((c) => (
              <div key={c.en} className="dn-info-card">
                <h3 style={{ fontSize: 20, margin: '0 0 4px' }}>{c[locale]}</h3>
                <p style={{ fontSize: 12 }}>{isHi ? 'पारंपरिक क्षेत्र' : 'Traditional path'}</p>
              </div>
            ))}
          </div>
          <div className="dn-panel" style={{ marginTop: 14, textAlign: 'center' }}>
            <strong style={{ color: 'var(--vc-oxblood)' }}>{isHi ? 'आधुनिक भूमिकाएँ:' : 'Modern Roles:'}</strong>{' '}
            {meaning.modernCareers.map((c) => c[locale]).join(' · ')}
          </div>
          <div className="dn-panel" style={{ marginTop: 14, textAlign: 'center', fontStyle: 'italic', color: 'var(--vc-espresso)' }}>
            {meaning.advice[locale]}
          </div>

          {celebs.length > 0 && (
            <div className="dn-fam-bar" style={{ marginTop: 18 }}>
              <div>
                <h2 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 24, color: 'var(--vc-oxblood)', margin: '0 0 4px' }}>
                  {isHi ? 'इस अंक से जुड़े प्रसिद्ध लोग' : 'Famous People with This Number'}
                </h2>
                <span style={{ fontSize: 11, fontStyle: 'italic', color: '#6e5a49' }}>
                  {isHi ? 'केवल उदाहरणात्मक।' : 'Illustrative examples only.'}
                </span>
              </div>
              <div className="dn-fam-3">
                {celebs.slice(0, 3).map((c) => (
                  <div key={c.name} className="dn-fam-item">
                    <span className="dn-fam-ico" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                        <circle cx="12" cy="8" r="4" /><path d="M5 20a7 7 0 0 1 14 0" />
                      </svg>
                    </span>
                    <div>
                      <strong style={{ display: 'block', fontSize: 13.5, color: 'var(--vc-oxblood)' }}>
                        {isHi ? c.nameHi : c.name}
                      </strong>
                      <span style={{ display: 'block', fontSize: 11.5, fontStyle: 'italic', color: '#6e5a49' }}>
                        {isHi ? c.professionHi : c.profession}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TS-GAP-017: Soul Urge (Vowels) & Personality (Consonants) Split */}
          {(computed.soulUrge > 0 || computed.personality > 0) && (
            <div style={{ marginTop: 22 }}>
              <div className="dn-sec-head">
                <span className="ln" aria-hidden="true" />
                <h2>{isHi ? 'स्वर और व्यंजन विभाजन (Soul Urge & Personality)' : 'Soul Urge & Personality Split'}</h2>
                <span className="ln r" aria-hidden="true" />
              </div>
              <div className="dn-split2">
                <div className="dn-panel">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                    <div>
                      <span className="dn-tag">{isHi ? 'स्वर (A, E, I, O, U)' : 'Vowels (A, E, I, O, U)'}</span>
                      <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 24, color: 'var(--vc-oxblood)', margin: '6px 0 4px' }}>
                        {isHi ? 'सोल अर्ज नंबर (आंतरिक प्रेरणा)' : 'Soul Urge Number'}
                      </h3>
                    </div>
                    <span className="dn-seal" style={{ width: 52, height: 52, fontSize: 24 }}>{computed.soulUrge}</span>
                  </div>
                  <p style={{ margin: '6px 0 0', fontSize: 13.5, lineHeight: 1.5, color: 'var(--vc-espresso)' }}>
                    {isHi
                      ? `योग ${computed.vowelSum} → ${computed.soulUrge}। यह आपकी गहरी इच्छाओं और भावनात्मक प्रेरणा को दर्शाता है।`
                      : `Vowel sum ${computed.vowelSum} → ${computed.soulUrge}. Reflects your inner motivation and what truly fulfils you.`}
                  </p>
                  <div className="dn-letter-mini">
                    {computed.vowelItems.map((it, i) => (
                      <span key={`v-${i}`}>{it.ch}<small>{it.val}</small></span>
                    ))}
                  </div>
                </div>

                <div className="dn-panel">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                    <div>
                      <span className="dn-tag">{isHi ? 'व्यंजन (Consonants)' : 'Consonants'}</span>
                      <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 24, color: 'var(--vc-oxblood)', margin: '6px 0 4px' }}>
                        {isHi ? 'पर्सनैलिटी नंबर (बाहरी छवि)' : 'Personality Number'}
                      </h3>
                    </div>
                    <span className="dn-seal" style={{ width: 52, height: 52, fontSize: 24 }}>{computed.personality}</span>
                  </div>
                  <p style={{ margin: '6px 0 0', fontSize: 13.5, lineHeight: 1.5, color: 'var(--vc-espresso)' }}>
                    {isHi
                      ? `योग ${computed.consSum} → ${computed.personality}। यह दिखाता है कि लोग पहली मुलाकात में आपको कैसे देखते हैं।`
                      : `Consonant sum ${computed.consSum} → ${computed.personality}. Shows the outward impression others sense when meeting you.`}
                  </p>
                  <div className="dn-letter-mini">
                    {computed.consItems.map((it, i) => (
                      <span key={`c-${i}`}>{it.ch}<small>{it.val}</small></span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TS-GAP-015: Optional DOB Synergy (Destiny × Life Path Harmony) */}
          <div style={{ marginTop: 22 }}>
            <div className="dn-sec-head">
              <span className="ln" aria-hidden="true" />
              <h2>{isHi ? 'डेस्टिनी × जन्म तिथि तालमेल' : 'Destiny × Birth-Date Harmony'}</h2>
              <span className="ln r" aria-hidden="true" />
            </div>
            {computed.harmony ? (
              <div className="dn-harmony-card">
                <div className="dn-harmony-pair">
                  <span className="dn-seal" style={{ width: 50, height: 50, fontSize: 22 }}>{dn}</span>
                  <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--vc-gold-aa)' }}>×</span>
                  <span className="dn-seal" style={{ width: 50, height: 50, fontSize: 22 }}>{computed.harmony.lifePath}</span>
                </div>
                <div>
                  <span className={`dn-harmony-badge${computed.harmony.feeling === 'neutral' ? ' is-neutral' : computed.harmony.feeling === 'enemy' ? ' is-enemy' : ''}`}>
                    {computed.harmony.feeling === 'friend'
                      ? (isHi ? 'अनुकूल ग्रह मित्रता' : 'Harmonious / Friendly')
                      : computed.harmony.feeling === 'neutral'
                      ? (isHi ? 'संतुलित / सम संबंध' : 'Neutral / Balanced')
                      : (isHi ? 'संतुलन आवश्यक' : 'Needs Balancing')}
                  </span>
                  <p style={{ margin: '8px 0 0', fontSize: 14.5, lineHeight: 1.55, color: 'var(--vc-charcoal)' }}>
                    {isHi
                      ? `आपका डेस्टिनी नंबर ${dn} (${computed.harmony.destPlanet}) और भाग्यांक ${computed.harmony.lifePath} (${computed.harmony.lpPlanet}, मूलांक ${computed.harmony.mulank}) आपस में ${computed.harmony.feeling === 'friend' ? 'मित्र हैं — नाम और जन्म तिथि की ऊर्जा एक-दूसरे का समर्थन करती है।' : computed.harmony.feeling === 'neutral' ? 'सम हैं — यह संबंध संतुलित है और प्रयास के साथ अच्छा फल देता है।' : 'विरोधी ग्रह हैं — व्यक्तिगत वर्तनी सुझाव के लिए नाम सुधार टूल देखें।'}`
                      : `Your Destiny Number ${dn} (${computed.harmony.destPlanet}) and birth-date Life Path ${computed.harmony.lifePath} (${computed.harmony.lpPlanet}, Mulank ${computed.harmony.mulank}) share a ${computed.harmony.feeling === 'friend' ? 'friendly' : computed.harmony.feeling === 'neutral' ? 'neutral' : 'challenging'} planetary relationship.`}
                  </p>
                </div>
              </div>
            ) : (
              <div className="dn-panel" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
                <p style={{ margin: 0, fontSize: 14.5, color: 'var(--vc-espresso)' }}>
                  {isHi
                    ? 'यह देखने के लिए कि आपका नाम अंक (Namank) आपके जन्म भाग्यांक (Bhagyank) के साथ मित्र है या नहीं, वैकल्पिक जन्म तिथि जोड़ें।'
                    : 'Add your optional Date of Birth to check whether your Expression Name Number harmonises with your birth-date Life Path (Bhagyank).'}
                </p>
                <Link href="/tools/destiny-number" className="dn-act-btn" style={{ minHeight: 40, padding: '6px 18px' }}>
                  {isHi ? '+ जन्म तिथि जोड़ें →' : '+ Add Birth Date →'}
                </Link>
              </div>
            )}
          </div>

          {/* TS-GAP-018: Inline Pythagorean ↔ Chaldean Dual Score Toggle */}
          <div style={{ marginTop: 22 }}>
            <div className="dn-sec-head">
              <span className="ln" aria-hidden="true" />
              <h2>{isHi ? 'पाइथागोरियन बनाम कैल्डियन तुलना' : 'Compare Pythagorean vs. Chaldean'}</h2>
              <span className="ln r" aria-hidden="true" />
            </div>
            <div className="dn-dual-tabs" role="tablist" aria-label={isHi ? 'पद्धति चुनें' : 'Select numerology system'}>
              <button type="button" role="tab" aria-selected={systemView === 'both'} className={`dn-dual-tab${systemView === 'both' ? ' is-active' : ''}`} onClick={() => setSystemView('both')}>
                {isHi ? 'दोनों देखें' : 'Side by Side'}
              </button>
              <button type="button" role="tab" aria-selected={systemView === 'pyth'} className={`dn-dual-tab${systemView === 'pyth' ? ' is-active' : ''}`} onClick={() => setSystemView('pyth')}>
                {isHi ? 'पाइथागोरियन (1–9)' : 'Pythagorean (1–9)'}
              </button>
              <button type="button" role="tab" aria-selected={systemView === 'chal'} className={`dn-dual-tab${systemView === 'chal' ? ' is-active' : ''}`} onClick={() => setSystemView('chal')}>
                {isHi ? 'कैल्डियन (1–8)' : 'Chaldean (1–8)'}
              </button>
            </div>
            <div className="dn-split2" style={systemView !== 'both' ? { gridTemplateColumns: 'minmax(0, 1fr)' } : undefined}>
              {(systemView === 'both' || systemView === 'pyth') && (
                <div className="dn-panel">
                  <span className="dn-tag">{isHi ? 'पाइथागोरियन प्रणाली' : 'Pythagorean System (1–9)'}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 10 }}>
                    <span className="dn-seal" style={{ width: 52, height: 52, fontSize: 24 }}>{dn}</span>
                    <div>
                      <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)', display: 'block' }}>{title}</strong>
                      <span style={{ fontSize: 13, color: 'var(--vc-espresso)' }}>
                        {isHi ? `कुल योग ${result.totalSum} → ${dn}` : `Total ${result.totalSum} → ${dn}`}
                      </span>
                    </div>
                  </div>
                </div>
              )}
              {(systemView === 'both' || systemView === 'chal') && (
                <div className="dn-panel">
                  <span className="dn-tag">{isHi ? 'कैल्डियन प्रणाली' : 'Chaldean System (1–8)'}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 10 }}>
                    <span className="dn-seal" style={{ width: 52, height: 52, fontSize: 24 }}>{computed.chaldean.finalNumber}</span>
                    <div>
                      <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)', display: 'block' }}>
                        {isHi ? `संयुक्त ${computed.chaldean.totalSum} → ${computed.chaldean.finalNumber}` : `Compound ${computed.chaldean.totalSum} → ${computed.chaldean.finalNumber}`}
                      </strong>
                      <Link href="/tools/chaldean-numerology" style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--vc-oxblood)', textDecoration: 'underline' }}>
                        {isHi ? 'पूरा कैल्डियन पठन खोलें →' : 'Open full Chaldean reading →'}
                      </Link>
                    </div>
                  </div>
                  {computed.chaldeanCompound && (
                    <p style={{ margin: '10px 0 0', fontSize: 13.5, lineHeight: 1.5, color: 'var(--vc-charcoal)' }}>
                      {computed.chaldeanCompound[locale]}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="dn-act-4 dn-no-print">
            <Link href="/tools/destiny-number" className="dn-act-btn">✎ {isHi ? 'नाम बदलें' : 'Edit Name'}</Link>
            <Link href="/tools/destiny-number" className="dn-act-btn dark">↻ {isHi ? 'अन्य नाम जाँचें' : 'Calculate Another Name'}</Link>
            <a href="#dn-result-share" className="dn-act-btn">{isHi ? 'परिणाम साझा करें' : 'Share Result'}</a>
            <button type="button" className="dn-act-btn" onClick={() => window.print()}>
              {isHi ? 'PDF डाउनलोड' : 'Download PDF'}
            </button>
          </div>
        </div>
      </section>

      {/* LOCKED Component 01: Share Result (Option A Mode 2 — NEVER includes user's name!) */}
      <div id="dn-result-share" className="dn-no-print">
        <ShareToolOrResult
          mode="result"
          heading={isHi ? 'अपना पठन साझा करें' : 'Share your reading'}
          subtitle={
            isHi
              ? 'केवल मुख्य डेस्टिनी नंबर साझा होता है — आपका नाम कभी साझा नहीं होता।'
              : 'Shares your headline Destiny Number only — never your personal name.'
          }
          cardEyebrow="VastuCart"
          cardTitle={isHi ? `डेस्टिनी नंबर ${dn} · ${title}` : `Destiny Number ${dn} · ${title}`}
          cardSub={isHi ? 'पाइथागोरियन पठन' : 'Destiny Number Reading'}
          cardOgeeValue={String(dn)}
          cardImageSrc="/images/dynamic/tools/destiny-number/hero-wide.webp"
          shareUrl={toolUrl}
          shareText={
            isHi
              ? `मेरा डेस्टिनी नंबर ${dn} (${title}) निकला। अपना भी जानें:`
              : `My Destiny Number is ${dn} — ${title}. Calculate yours free on VastuCart:`
          }
          labels={{
            copy: isHi ? 'लिंक कॉपी' : 'Copy link',
            copied: isHi ? 'कॉपी हो गया' : 'Copied',
            whatsapp: 'WhatsApp',
            facebook: 'Facebook',
            pinterest: 'Pinterest',
            email: isHi ? 'ईमेल' : 'Email',
            nativeShare: isHi ? 'शेयर' : 'Share',
          }}
        />
      </div>

      {/* LOCKED Component 07: Continue Your Exploration */}
      <div className="dn-no-print">
        <EcosystemPlacements slug="destiny-number" locale={locale} context="destiny-number" />
        <ContinueExploration
          heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'}
          subtitle={
            isHi
              ? 'अपने नाम के डेस्टिनी नंबर को जन्म तिथि भाग्यांक और कैल्डियन विधि के साथ जोड़कर देखें।'
              : 'Pair your Destiny Number with your birth-date Life Path & Chaldean name readings.'
          }
          variant="four-up"
          items={[
            {
              id: 'life-path-number',
              name: isHi ? 'भाग्यांक (Life Path)' : 'Life Path Number',
              description: isHi
                ? 'अपने नाम की अभिव्यक्ति के साथ अपनी जन्म तिथि का मुख्य उद्देश्य पढ़ें।'
                : 'Read your birth-date purpose alongside your name’s expression.',
              categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
              inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
              imageSrc: '/images/dynamic/tools/life-path-number/hero.webp',
              href: isHi ? '/hi/tools/life-path-number' : '/tools/life-path-number',
            },
            {
              id: 'chaldean-numerology',
              name: isHi ? 'कैल्डियन नाम अंक' : 'Chaldean Name Number',
              description: isHi
                ? 'पाइथागोरियन डेस्टिनी की तुलना पारंपरिक कैल्डियन 1–8 प्रणाली से करें।'
                : 'Compare Pythagorean Destiny with traditional Chaldean 1–8 name vibration.',
              categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
              inputLabel: isHi ? 'इनपुट: पूरा नाम' : 'Input: Full Name',
              imageSrc: '/images/dynamic/tools/chaldean-name-number/hero.webp',
              href: isHi ? '/hi/tools/chaldean-numerology' : '/tools/chaldean-numerology',
            },
            {
              id: 'lo-shu-grid',
              name: isHi ? 'लो शू ग्रिड' : 'Lo Shu Grid',
              description: isHi
                ? 'जन्म तिथि के 3×3 चार्ट में मौजूद और अनुपस्थित अंक देखें।'
                : 'Map repeating and missing numbers across your 3×3 birth-date chart.',
              categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
              inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
              imageSrc: '/images/dynamic/tools/loshu/hero-board.webp',
              href: isHi ? '/hi/tools/lo-shu-grid' : '/tools/lo-shu-grid',
            },
            {
              id: 'lucky-vehicle-number',
              name: isHi ? 'शुभ वाहन नंबर' : 'Lucky Vehicle Number',
              description: isHi
                ? 'किसी भी भारतीय वाहन नंबर प्लेट का स्वामी ग्रह और अर्थ जानें।'
                : 'Check the numerology ruling planet of any Indian registration plate.',
              categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
              inputLabel: isHi ? 'इनपुट: वाहन नंबर' : 'Input: Plate Number',
              imageSrc: '/images/dynamic/tools/vehicle/hero.webp',
              href: isHi ? '/hi/tools/lucky-vehicle-number' : '/tools/lucky-vehicle-number',
            },
          ]}
          exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
          allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
          allToolsHref={isHi ? '/hi/tools' : '/tools'}
        />
      </div>

      {/* LOCKED Component 09: Legal Disclaimer */}
      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस पठन के बारे में एक नोट' : 'A Note on This Reading'}
        body={
          isHi
            ? 'यह जानकारी केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये गणनाएँ प्राचीन वैदिक परंपराओं पर आधारित हैं और पेशेवर सलाह का स्थान नहीं लेतीं। महत्वपूर्ण निर्णय योग्य विशेषज्ञ की सलाह से लें।'
            : 'For educational and informational purposes only. These calculations are based on ancient Vedic traditions and should not replace professional advice. Consult qualified experts for important life decisions.'
        }
        linkLabel={isHi ? 'हमारा पूरा अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
