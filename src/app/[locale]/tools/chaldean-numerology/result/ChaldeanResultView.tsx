'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { calculateChaldean, getChaldeanMeaning } from '@/lib/numerology/chaldean';
import { compoundSense } from '@/lib/numerology/chaldean-compound';
import {
  birthNumbersFromText,
  planetNameOf,
  PYTHAGOREAN,
  reduce,
  relationOfNumbers,
  sumLetters,
} from '@/lib/numerology/core';
import { loadToolInputs } from '@/lib/tools/result-session';
import {
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish, EcosystemPlacements } from '@/components/heritage';

function getLuckVerdict(number: number): {
  verdict: 'very_lucky' | 'balanced' | 'needs_correction';
  label: { en: string; hi: string };
} {
  const veryLuckyNumbers = [1, 3, 5, 6];
  const needsCorrectionNumbers = [4, 8];

  if (veryLuckyNumbers.includes(number)) {
    return { verdict: 'very_lucky', label: { en: 'Very Lucky', hi: 'बहुत भाग्यशाली' } };
  }
  if (needsCorrectionNumbers.includes(number)) {
    return { verdict: 'needs_correction', label: { en: 'Depends on your birth date', hi: 'आपकी जन्म तिथि पर निर्भर' } };
  }
  return { verdict: 'balanced', label: { en: 'Balanced', hi: 'संतुलित' } };
}

interface Props {
  locale: 'en' | 'hi';
}

export function ChaldeanResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [savedName, setSavedName] = useState<string | null>(null);
  const [savedDob, setSavedDob] = useState<string | null>(null);
  const [altSpelling, setAltSpelling] = useState('');

  useEffect(() => {
    const stored = loadToolInputs<{ name?: string; dateOfBirth?: string }>('chaldean-numerology');
    const clean = stored?.name?.trim() || '';
    if (clean && /[a-zA-Z]/.test(clean)) {
      setSavedName(clean);
    }
    if (stored?.dateOfBirth && /^\d{4}-\d{2}-\d{2}$/.test(stored.dateOfBirth)) {
      setSavedDob(stored.dateOfBirth);
    }
    setReady(true);
  }, []);

  const computed = useMemo(() => {
    if (!savedName) return null;
    const result = calculateChaldean(savedName);
    const meaning = getChaldeanMeaning(result.finalNumber) ?? getChaldeanMeaning(1);
    const compound = compoundSense(result.totalSum);
    const verdict = getLuckVerdict(result.finalNumber);
    const pythSum = sumLetters(result.name, PYTHAGOREAN);
    const pythNum = pythSum > 0 ? reduce(pythSum, true) : 0;

    let harmony: {
      mulank: number;
      lifePath: number;
      mulankRel: 'friend' | 'neutral' | 'enemy';
      lpRel: 'friend' | 'neutral' | 'enemy';
      namePlanet: string;
      mulankPlanet: string;
      lpPlanet: string;
    } | null = null;
    if (savedDob) {
      const bn = birthNumbersFromText(savedDob);
      harmony = {
        mulank: bn.mulank,
        lifePath: bn.lifePath,
        mulankRel: relationOfNumbers(result.finalNumber, bn.mulank),
        lpRel: relationOfNumbers(result.finalNumber, bn.lifePath),
        namePlanet: planetNameOf(result.finalNumber)[locale],
        mulankPlanet: planetNameOf(bn.mulank)[locale],
        lpPlanet: planetNameOf(bn.lifePath)[locale],
      };
    }

    return { result, meaning, compound, verdict, pythNum, harmony };
  }, [savedName, savedDob, locale]);

  const altCalc = useMemo(() => {
    const clean = altSpelling.trim();
    if (!clean || !/[a-zA-Z]/.test(clean)) return null;
    const ch = calculateChaldean(clean);
    const pSum = sumLetters(clean, PYTHAGOREAN);
    const pNum = pSum > 0 ? reduce(pSum, true) : 0;
    const sense = compoundSense(ch.totalSum);
    const verdict = getLuckVerdict(ch.finalNumber);
    return { ch, pNum, sense, verdict };
  }, [altSpelling]);

  if (!ready) {
    return (
      <div className="ch-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>
          {isHi ? 'आपका परिणाम तैयार हो रहा है…' : 'Preparing your Chaldean reading…'}
        </p>
      </div>
    );
  }

  if (!computed || !computed.meaning) {
    return (
      <div className="ch-stage" style={{ padding: '40px 16px 72px' }}>
        <div className="ch-empty">
          <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}>
            <LotusFlourish size={32} />
          </span>
          <h1
            style={{
              fontFamily: 'var(--vc-font-serif)',
              fontSize: 34,
              fontWeight: 700,
              color: 'var(--vc-oxblood)',
              margin: '0 0 10px',
            }}
          >
            {isHi ? 'पहले अपना नाम दर्ज करें' : 'Enter Your Name First'}
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--vc-charcoal)', margin: '0 0 22px' }}>
            {isHi
              ? 'गोपनीयता के लिए आपका नाम केवल इसी टैब में सुरक्षित रहता है। नया विश्लेषण करने के लिए कैलकुलेटर पर वापस जाएँ।'
              : 'For privacy, your name stays only in this browser tab. Return to the calculator to run a fresh Chaldean reading.'}
          </p>
          <Link href="/tools/chaldean-numerology" className="ch-cta vc-cta-btn" style={{ textDecoration: 'none' }}>
            {isHi ? 'कैल्डियन कैलकुलेटर खोलें →' : 'Open Chaldean Calculator →'}
          </Link>
        </div>
      </div>
    );
  }

  const { result, meaning, compound, verdict } = computed;
  const numImg = `/images/dynamic/numbers/num-${result.finalNumber}.webp`;
  const toolUrl = isHi
    ? 'https://www.vastucart.in/hi/tools/chaldean-numerology'
    : 'https://www.vastucart.in/tools/chaldean-numerology';

  const verdictClass =
    verdict.verdict === 'very_lucky'
      ? 'ch-verdict-pill'
      : verdict.verdict === 'balanced'
      ? 'ch-verdict-pill is-balanced'
      : 'ch-verdict-pill is-check';

  return (
    <div className="ch-stage">
      {/* Full-Width Result Hero */}
      <section className="ch-hero">
        <img
          className="ch-hero-bg"
          src="/images/dynamic/tools/chaldean-numerology/hero-wide.webp"
          alt=""
          aria-hidden="true"
        />
        <div className="ch-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap ch-hero-in">
          <div className="ch-hero-copy">
            <nav className="vc-crumb ch-no-print" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools/chaldean-numerology">{isHi ? 'कैल्डियन नेम नंबर' : 'Chaldean Name Number'}</Link>
              <span aria-hidden="true">/</span>
              <span>{isHi ? 'परिणाम' : 'Result'}</span>
            </nav>

            <p className="ch-eye">{isHi ? 'अंकशास्त्र परिणाम' : 'Numerology Reading'}</p>
            <h1 className="ch-h1">{isHi ? 'आपका कैल्डियन नेम नंबर' : 'Your Chaldean Name Number'}</h1>
            <p className="ch-sub">
              {isHi
                ? 'आपके दर्ज नाम का पारंपरिक कैल्डियन 1–8 और संयुक्त संख्या विश्लेषण।'
                : 'A traditional Chaldean 1–8 and compound total reading of the name you entered.'}
            </p>
          </div>
        </div>
      </section>

      {/* Analysed Name Bar */}
      <div className="ch-dp-bar ch-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--vc-gold-aa)' }}>
            {isHi ? 'विश्लेषित नाम:' : 'Name analysed:'}
          </span>
          <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>
            {result.name}
          </strong>
        </div>
        <Link
          href="/tools/chaldean-numerology"
          style={{
            fontSize: 13.5,
            fontWeight: 700,
            color: 'var(--vc-oxblood)',
            textDecoration: 'none',
            borderBottom: '1.5px solid var(--vc-champagne)',
            paddingBottom: 2,
          }}
        >
          {isHi ? 'नाम बदलें / दूसरा नाम जाँचें →' : 'Edit name / Try another →'}
        </Link>
      </div>

      {/* Main Result Sanctuary Card */}
      <section className="ch-band" aria-labelledby="ch-res-title">
        <div className="ch-in ch-res-hero">
          <div className="ch-arch-stage">
            <div className="ch-arch-medallion">
              <img src={numImg} alt={String(result.finalNumber)} />
            </div>
            {result.isMasterNumber && (
              <span className="ch-tag" style={{ marginTop: 12 }}>
                {isHi ? 'मास्टर नंबर' : 'Master Number'}
              </span>
            )}
          </div>

          <div className="ch-vdiv" aria-hidden="true" />

          <div>
            <p
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--vc-gold-aa)',
                margin: '0 0 6px',
              }}
            >
              {isHi ? 'आपका नाम अंक स्वामी' : 'Your Name Number Is'}
            </p>
            <h2
              id="ch-res-title"
              style={{
                fontFamily: 'var(--vc-font-serif)',
                fontSize: 'clamp(34px, 3.8vw, 50px)',
                fontWeight: 700,
                lineHeight: 1.05,
                color: 'var(--vc-oxblood)',
                margin: 0,
              }}
            >
              {meaning.title[locale]}
            </h2>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
              <span className={verdictClass}>
                <LotusFlourish size={16} />
                <span>{verdict.label[locale]}</span>
              </span>
              <span className="ch-tag">
                {isHi ? `संयुक्त अंक: ${result.totalSum}` : `Compound total: ${result.totalSum}`}
              </span>
            </div>

            <p style={{ margin: '6px 0 0', fontSize: 15.5, lineHeight: 1.62, color: 'var(--vc-charcoal)', maxWidth: '66ch' }}>
              {meaning.overview[locale]}
            </p>

            {verdict.verdict === 'needs_correction' && (
              <p
                style={{
                  margin: '14px 0 0',
                  padding: '10px 16px',
                  borderRadius: 12,
                  background: '#efe2c8',
                  border: '1px solid rgba(176,141,87,0.58)',
                  fontSize: 13.5,
                  color: 'var(--vc-oxblood)',
                  display: 'inline-block',
                }}
              >
                {isHi
                  ? '4 और 8 कुछ लोगों के अनुकूल होते हैं और कुछ के नहीं। '
                  : '4 and 8 suit some people and not others. '}
                <Link href="/tools/name-correction" style={{ fontWeight: 700, color: 'var(--vc-oxblood)', textDecoration: 'underline' }}>
                  {isHi ? 'अपनी जन्म तिथि के साथ जाँचें →' : 'Check it with your birth date →'}
                </Link>
              </p>
            )}
          </div>
        </div>
      </section>

      {/* How Your Name Adds Up + Compound Number Meaning (10–52) */}
      <section className="ch-band" aria-labelledby="ch-math-h">
        <div className="ch-in">
          <div className="ch-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="ch-math-h">{isHi ? 'आपके नाम की गणना' : 'How Your Name Adds Up'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="ch-sec-sub">
            {isHi
              ? 'प्रत्येक अक्षर का कैल्डियन 1–8 मान जोड़कर संयुक्त योग और अंतिम अंक प्राप्त होता है।'
              : 'Each letter in your name is converted to its Chaldean 1–8 value, summed to your compound total, and then reduced.'}
          </p>

          <div className="ch-calc-strip">
            {result.letterBreakdown.map((item, idx) => (
              <span key={`${item.letter}-${idx}`} className="ch-ltile">
                <strong>{item.letter}</strong>
                <span>{item.value}</span>
              </span>
            ))}
            <span aria-hidden="true" style={{ fontSize: 20, fontWeight: 700, color: 'var(--vc-gold-aa)', padding: '0 4px' }}>→</span>
            <span className="ch-sum-box">
              <div style={{ fontSize: 10.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--vc-gold-aa)' }}>
                {isHi ? 'कुल योग' : 'Total'}
              </div>
              <div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 28, lineHeight: 1.05 }}>{result.totalSum}</div>
            </span>
            {result.reductionSteps.length > 1 && (
              <>
                <span aria-hidden="true" style={{ fontSize: 20, fontWeight: 700, color: 'var(--vc-gold-aa)', padding: '0 4px' }}>→</span>
                <span className="ch-sum-box ch-sum-box--dark">
                  <div style={{ fontSize: 10.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#e9d09c' }}>
                    {isHi ? 'अंतिम अंक' : 'Reduced'}
                  </div>
                  <div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 28, lineHeight: 1.05 }}>
                    {result.reductionSteps.join(' → ')}
                  </div>
                </span>
              </>
            )}
          </div>

          {compound && (
            <div className="ch-compound-bar">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="ch-seal" style={{ marginBottom: 0 }}>{result.totalSum}</span>
                <div>
                  <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 20, color: 'var(--vc-oxblood)', display: 'block', lineHeight: 1.15 }}>
                    {isHi ? `संयुक्त संख्या ${result.totalSum}` : `Compound Number ${result.totalSum}`}
                  </strong>
                  <span style={{ fontSize: 12, color: 'var(--vc-gold-aa)', fontWeight: 600 }}>
                    {isHi ? 'योग से पहले का मूल अर्थ' : 'Traditional sense before reduction'}
                  </span>
                </div>
              </div>
              <div className="ch-vdiv" style={{ minHeight: 44 }} aria-hidden="true" />
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.58, color: 'var(--vc-charcoal)' }}>
                {compound[locale]}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Understanding Your Number (Full-Height Left-Bleed Plate) */}
      <section className="ch-band ch-band--bleed" aria-labelledby="ch-under-h">
        <div className="ch-why">
          <img src="/images/dynamic/accents/diya-lotus.webp" alt="" loading="lazy" />
          <div className="ch-why-body">
            <h2
              id="ch-under-h"
              style={{
                fontFamily: 'var(--vc-font-serif)',
                fontSize: 'clamp(28px, 2.8vw, 38px)',
                fontWeight: 700,
                color: 'var(--vc-oxblood)',
                margin: 0,
              }}
            >
              {isHi ? 'अपना अंक गहराई से समझें' : 'Understanding Your Number'}
            </h2>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.62, color: 'var(--vc-charcoal)', maxWidth: '68ch' }}>
              {meaning.overview[locale]}
            </p>

            <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 20, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '8px 0 0' }}>
              {isHi ? 'मुख्य विशेषताएँ' : 'Key Characteristics'}
            </h3>
            <div className="ch-traits-row">
              {meaning.characteristics.map((char, idx) => (
                <span key={idx} className="ch-trait-pill">
                  <LotusFlourish size={14} />
                  <span>{char[locale]}</span>
                </span>
              ))}
            </div>

            <div className="ch-advice-box">
              <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 18, color: 'var(--vc-oxblood)', display: 'block', marginBottom: 4 }}>
                {isHi ? 'आपके लिए सुझाव' : 'Advice for You'}
              </strong>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.56, color: 'var(--vc-charcoal)' }}>
                {meaning.advice[locale]}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TS-GAP-021: Optional Birth-Date Harmony Check */}
      <section className="ch-band" aria-labelledby="ch-harmony-h">
        <div className="ch-in">
          <div className="ch-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="ch-harmony-h">{isHi ? 'जन्म तिथि से तालमेल (Name × DOB)' : 'Birth-Date Harmony Check'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          {computed.harmony ? (
            <div className="ch-harmony-grid">
              <div className="ch-harmony-card">
                <span className="ch-seal ch-seal--sm" style={{ width: 48, height: 48, fontSize: 18 }}>
                  {result.finalNumber}×{computed.harmony.mulank}
                </span>
                <div>
                  <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 20, color: 'var(--vc-oxblood)', display: 'block' }}>
                    {isHi ? 'मूलांक (Birth Day) से संबंध: ' : 'With Mulank (Birth Day): '}
                    {computed.harmony.mulankRel === 'friend'
                      ? (isHi ? 'मित्र (अनुकूल)' : 'Friendly')
                      : computed.harmony.mulankRel === 'neutral'
                      ? (isHi ? 'सम (संतुलित)' : 'Neutral')
                      : (isHi ? 'विरोधी (सावधानी)' : 'Challenging')}
                  </strong>
                  <span style={{ fontSize: 13.5, color: 'var(--vc-espresso)' }}>
                    {computed.harmony.namePlanet} ({result.finalNumber}) × {computed.harmony.mulankPlanet} ({computed.harmony.mulank})
                  </span>
                </div>
              </div>

              <div className="ch-harmony-card">
                <span className="ch-seal ch-seal--sm" style={{ width: 48, height: 48, fontSize: 18 }}>
                  {result.finalNumber}×{computed.harmony.lifePath}
                </span>
                <div>
                  <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 20, color: 'var(--vc-oxblood)', display: 'block' }}>
                    {isHi ? 'भाग्यांक (Life Path) से संबंध: ' : 'With Bhagyank (Life Path): '}
                    {computed.harmony.lpRel === 'friend'
                      ? (isHi ? 'मित्र (अनुकूल)' : 'Friendly')
                      : computed.harmony.lpRel === 'neutral'
                      ? (isHi ? 'सम (संतुलित)' : 'Neutral')
                      : (isHi ? 'विरोधी (सावधानी)' : 'Challenging')}
                  </strong>
                  <span style={{ fontSize: 13.5, color: 'var(--vc-espresso)' }}>
                    {computed.harmony.namePlanet} ({result.finalNumber}) × {computed.harmony.lpPlanet} ({computed.harmony.lifePath})
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14, padding: '18px 22px', borderRadius: 16, background: '#fcf8f0', border: '1.25px solid rgba(176,141,87,0.52)' }}>
              <p style={{ margin: 0, fontSize: 14.5, color: 'var(--vc-espresso)' }}>
                {isHi
                  ? 'यह जानने के लिए कि आपका नाम अंक आपके मूलांक व भाग्यांक का मित्र है या नहीं, वैकल्पिक जन्म तिथि जोड़ें।'
                  : 'Add your optional Date of Birth on the calculator form to check harmony with your Mulank & Bhagyank (especially important for 4 and 8).'}
              </p>
              <Link href="/tools/chaldean-numerology" className="ch-act-btn" style={{ minHeight: 40, padding: '6px 18px' }}>
                {isHi ? '+ जन्म तिथि जोड़ें →' : '+ Add Birth Date →'}
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* TS-GAP-022: Interactive 2-Spelling Comparison Strip */}
      <section className="ch-band ch-no-print" aria-labelledby="ch-cmp-h">
        <div className="ch-in">
          <div className="ch-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="ch-cmp-h">{isHi ? 'दूसरी वर्तनी की तुरंत तुलना करें' : 'Compare an Alternate Spelling'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="ch-sec-sub">
            {isHi
              ? 'एक अक्षर जोड़ने या बदलने से कैल्डियन और पाइथागोरियन अंक कैसे बदलते हैं, नीचे तुरंत देखें।'
              : 'Test how adding or changing a letter shifts both your Chaldean (1–8) compound total and Pythagorean (1–9) score.'}
          </p>

          <div style={{ maxWidth: 460, margin: '0 auto 14px' }}>
            <label htmlFor="ch-alt-spelling" style={{ display: 'block', fontSize: 12.5, fontWeight: 700, color: 'var(--vc-gold-aa)', marginBottom: 6, textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              {isHi ? 'वैकल्पिक वर्तनी लिखें' : 'Enter Alternate Spelling'}
            </label>
            <input
              id="ch-alt-spelling"
              type="text"
              className="ch-input"
              style={{ paddingLeft: 18, textAlign: 'center' }}
              value={altSpelling}
              onChange={(e) => setAltSpelling(e.target.value)}
              placeholder={isHi ? 'जैसे: Prashaant Kumar' : 'e.g. Prashaant Kumar'}
            />
          </div>

          <div className="ch-compare-grid">
            <div className="ch-compare-card">
              <span className="ch-tag">{isHi ? 'वर्तमान नाम' : 'Current Spelling'}</span>
              <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 24, color: 'var(--vc-oxblood)', margin: '8px 0 4px' }}>{result.name}</h3>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--vc-espresso)' }}>
                <strong>{isHi ? 'कैल्डियन: ' : 'Chaldean: '}</strong>{result.totalSum} → <strong>{result.finalNumber}</strong> ({verdict.label[locale]})
              </p>
              <p style={{ margin: '4px 0 0', fontSize: 14, color: 'var(--vc-espresso)' }}>
                <strong>{isHi ? 'पाइथागोरियन: ' : 'Pythagorean: '}</strong>{computed.pythNum}
              </p>
            </div>

            <div className="ch-compare-card" style={{ borderStyle: altCalc ? 'solid' : 'dashed' }}>
              <span className="ch-tag">{isHi ? 'वैकल्पिक वर्तनी' : 'Alternate Spelling'}</span>
              {altCalc ? (
                <>
                  <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 24, color: 'var(--vc-oxblood)', margin: '8px 0 4px' }}>{altCalc.ch.name}</h3>
                  <p style={{ margin: 0, fontSize: 14, color: 'var(--vc-espresso)' }}>
                    <strong>{isHi ? 'कैल्डियन: ' : 'Chaldean: '}</strong>{altCalc.ch.totalSum} → <strong>{altCalc.ch.finalNumber}</strong> ({altCalc.verdict.label[locale]})
                  </p>
                  <p style={{ margin: '4px 0 0', fontSize: 14, color: 'var(--vc-espresso)' }}>
                    <strong>{isHi ? 'पाइथागोरियन: ' : 'Pythagorean: '}</strong>{altCalc.pNum}
                  </p>
                  {altCalc.sense && (
                    <p style={{ margin: '8px 0 0', fontSize: 12.5, lineHeight: 1.48, color: 'var(--vc-charcoal)' }}>
                      {altCalc.sense[locale]}
                    </p>
                  )}
                </>
              ) : (
                <p style={{ margin: '14px 0 0', fontSize: 14, color: 'var(--vc-espresso)' }}>
                  {isHi ? 'तुलना देखने के लिए ऊपर कोई वैकल्पिक वर्तनी लिखें।' : 'Type an alternate spelling above to compare both scores instantly.'}
                </p>
              )}
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 16 }}>
            <Link href="/tools/name-correction" className="ch-why-link">
              {isHi ? 'विस्तृत नाम सुधार टूल खोलें (3+ विकल्प) →' : 'Open full Name Correction tool →'}
            </Link>
          </div>
        </div>
      </section>

      {/* Action Buttons */}
      <div className="ch-act-row ch-no-print">
        <button type="button" className="ch-act-btn" onClick={() => window.print()}>
          {isHi ? 'प्रिंट / PDF सहेजें' : 'Print / Save PDF'}
        </button>
        <Link href="/tools/name-correction" className="ch-act-btn">
          {isHi ? 'जन्म तिथि से मिलान करें' : 'Check Birth-Date Harmony'}
        </Link>
        <Link href="/tools/chaldean-numerology" className="ch-act-btn dark">
          {isHi ? 'दूसरा नाम जाँचें →' : 'Try Another Name →'}
        </Link>
      </div>

      {/* LOCKED Component 01: Share Result (Mode 2) */}
      <ShareToolOrResult
        mode="result"
        heading={isHi ? 'अपना परिणाम साझा करें' : 'Share Your Result'}
        subtitle={
          isHi
            ? `मेरा कैल्डियन नेम नंबर ${result.finalNumber} (संयुक्त ${result.totalSum} — ${meaning.title.hi}) है।`
            : `My Chaldean Name Number is ${result.finalNumber} (compound ${result.totalSum} — ${meaning.title.en}).`
        }
        cardEyebrow="VastuCart"
        cardTitle={isHi ? `कैल्डियन नेम नंबर ${result.finalNumber}` : `Chaldean Name Number ${result.finalNumber}`}
        cardSub={meaning.title[locale]}
        cardOgeeValue={String(result.finalNumber)}
        cardImageSrc="/images/dynamic/tools/chaldean-numerology/hero-wide.webp"
        shareUrl={toolUrl}
        shareText={
          isHi
            ? `मेरा कैल्डियन नेम नंबर ${result.finalNumber} (${meaning.title.hi}) निकला। आप भी अपना नाम निशुल्क जाँचें:`
            : `I discovered my Chaldean Name Number is ${result.finalNumber} (${meaning.title.en}, compound ${result.totalSum})! Check yours free:`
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

      {/* LOCKED Component 07: Continue Your Exploration */}
      <EcosystemPlacements slug="chaldean-numerology" locale={locale} context="chaldean-numerology" />
      <ContinueExploration
        heading={isHi ? 'अपना विश्लेषण आगे बढ़ाएँ' : 'Explore This Reading Further'}
        subtitle={
          isHi
            ? 'अपने नाम अंक की तुलना जन्म तिथि भाग्यांक, डेस्टिनी नंबर और नाम सुधार टूल से करें।'
            : 'Compare your Chaldean vibration with Name Correction, Life Path, Destiny Number, and Lucky Numbers.'
        }
        variant="four-up"
        items={[
          {
            id: 'name-correction',
            name: isHi ? 'नाम सुधार (Name Correction)' : 'Name Correction',
            description: isHi ? 'बेहतर सामंजस्य के लिए वर्तनी और जन्म तिथि का मिलान देखें।' : 'Explore thoughtful spelling adjustments aligned with your birth date.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: नाम + जन्म तिथि' : 'Input: Name + DOB',
            href: isHi ? '/hi/tools/name-correction' : '/tools/name-correction',
            imageSrc: '/images/dynamic/tools/name-correction/hero.webp',
          },
          {
            id: 'life-path-number',
            name: isHi ? 'भाग्यांक (Life Path)' : 'Life Path Number',
            description: isHi ? 'जन्म तिथि से अपना मुख्य जीवन उद्देश्य जानें।' : 'Discover your core life theme and long-term direction.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
            href: isHi ? '/hi/tools/life-path-number' : '/tools/life-path-number',
            imageSrc: '/images/dynamic/tools/life-path-number/hero.webp',
          },
          {
            id: 'destiny-number',
            name: isHi ? 'डेस्टिनी नंबर (Destiny)' : 'Destiny Number',
            description: isHi ? 'पाइथागोरियन 1–9 पद्धति से अपना नाम पढ़ें।' : 'Compare with the Pythagorean 1–9 full-birth-name reading.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: पूरा जन्म नाम' : 'Input: Full Birth Name',
            href: isHi ? '/hi/tools/destiny-number' : '/tools/destiny-number',
            imageSrc: '/images/dynamic/tools/destiny-number/hero.webp',
          },
          {
            id: 'lucky-number',
            name: isHi ? 'शुभ अंक (Lucky Number)' : 'Lucky Number',
            description: isHi ? 'अपनी जन्म तिथि के लिए सहायक अंक जानें।' : 'Find numbers that bring support and positive balance.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
            href: isHi ? '/hi/tools/lucky-number' : '/tools/lucky-number',
            imageSrc: '/images/dynamic/tools/lucky-number/hero.webp',
          },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      {/* LOCKED Component 09: Legal Disclaimer Banner */}
      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={
          isHi
            ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये गणनाएँ पारंपरिक अंकशास्त्र सिद्धांतों पर आधारित हैं और पेशेवर सलाह का विकल्प नहीं हैं। महत्वपूर्ण निर्णयों के लिए योग्य विशेषज्ञ से परामर्श लें।'
            : 'For educational and informational purposes only. These calculations are based on traditional numerology principles and should not replace professional advice. Consult qualified experts for important life decisions.'
        }
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
