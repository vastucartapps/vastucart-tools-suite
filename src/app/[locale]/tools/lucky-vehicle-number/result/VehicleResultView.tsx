'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { toolCategoryPath } from '@/config/routes';
import { analyzeVehicleNumber, type VehicleNumberResult } from '@/lib/numerology/lucky-vehicle';
import { CHALDEAN, digitsOf, lettersOf } from '@/lib/numerology/core';
import { clearToolInputs, loadToolInputs } from '@/lib/tools/result-session';
import type { VehicleToolStoredInputs } from '../VehicleToolForm';
import {
  CompatibilityRatingPanel,
  ContinueExploration,
  LegalDisclaimerBanner,
  ShareToolOrResult, EcosystemPlacements } from '@/components/heritage';

const TOOL_SLUG = 'lucky-vehicle-number';

function formatPlate(raw: string): string {
  const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
  return clean.replace(/^([A-Z]{2})(\d{2})([A-Z]{1,3})(\d{1,4})$/, '$1$2 $3 $4');
}

function getMedallionSrc(num: number): string {
  const available = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33];
  const n = available.includes(num) ? num : 1;
  return `/images/dynamic/numbers/num-${n}.webp`;
}

function levelLabel(level: string, isHi: boolean): string {
  const map: Record<string, { en: string; hi: string }> = {
    excellent: { en: 'Excellent', hi: 'उत्कृष्ट' },
    good: { en: 'Good', hi: 'अच्छा' },
    average: { en: 'Average', hi: 'सामान्य' },
    challenging: { en: 'Not a good fit', hi: 'उपयुक्त नहीं' },
    poor: { en: 'Not a good fit', hi: 'उपयुक्त नहीं' },
    bad: { en: 'Not a good fit', hi: 'उपयुक्त नहीं' },
  };
  const entry = map[level] ?? { en: level, hi: level };
  return isHi ? entry.hi : entry.en;
}

export default function VehicleResultView({ locale }: { locale: 'en' | 'hi' }) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [stored, setStored] = useState<VehicleToolStoredInputs | null>(null);
  const [compareInput, setCompareInput] = useState('');
  const [extraPlates, setExtraPlates] = useState<string[]>([]);
  const [compareError, setCompareError] = useState<string | null>(null);

  useEffect(() => {
    setStored(loadToolInputs<VehicleToolStoredInputs>(TOOL_SLUG));
    setReady(true);
  }, []);

  const parsedBirthDate = useMemo(() => {
    if (!stored?.includeBirthDate || !stored.birthDateIso) return undefined;
    const [y, m, d] = stored.birthDateIso.split('-').map(Number);
    return y && m && d ? new Date(y, m - 1, d) : undefined;
  }, [stored]);

  const result: VehicleNumberResult | null = useMemo(() => {
    if (!stored?.vehicleNumber) return null;
    try {
      return analyzeVehicleNumber(stored.vehicleNumber, parsedBirthDate);
    } catch {
      return null;
    }
  }, [stored, parsedBirthDate]);

  const tokenBreakdown = useMemo(() => {
    if (!result) return [];
    return [...result.vehicleNumber.toUpperCase().replace(/[^A-Z0-9]/g, '')].map((ch) => ({
      ch,
      val: /[A-Z]/.test(ch) ? (CHALDEAN[ch] ?? 0) : Number(ch),
    }));
  }, [result]);

  const comparedResults = useMemo(() => {
    return extraPlates
      .map((plate) => {
        try {
          return analyzeVehicleNumber(plate, parsedBirthDate);
        } catch {
          return null;
        }
      })
      .filter((r): r is VehicleNumberResult => Boolean(r));
  }, [extraPlates, parsedBirthDate]);

  const handleAddCompare = (e: React.FormEvent) => {
    e.preventDefault();
    setCompareError(null);
    const clean = compareInput.toUpperCase().trim();
    const digits = digitsOf(clean);
    if (!/[1-9]/.test(digits) || (lettersOf(clean) + digits).length < 4) {
      setCompareError(
        isHi ? 'कृपया एक वैध वाहन नंबर दर्ज करें (जैसे DL01AB4321)' : 'Please enter a valid plate to compare (e.g., DL01AB4321)'
      );
      return;
    }
    if (extraPlates.length >= 2) return;
    if (extraPlates.includes(clean) || clean === result?.vehicleNumber) return;
    setExtraPlates((prev) => [...prev, clean]);
    setCompareInput('');
  };

  const handleCheckAnother = () => {
    clearToolInputs(TOOL_SLUG);
  };

  const handlePrintPdf = () => {
    if (typeof window !== 'undefined') window.print();
  };

  const toolUrl = isHi
    ? 'https://www.vastucart.in/hi/tools/lucky-vehicle-number'
    : 'https://www.vastucart.in/tools/lucky-vehicle-number';

  if (!ready) {
    return (
      <section className="ts-section">
        <div className="ts-wrap">
          <p style={{ textAlign: 'center', color: 'var(--vc-stone-muted)' }}>
            {isHi ? 'आपका परिणाम तैयार किया जा रहा है…' : 'Preparing your reading…'}
          </p>
        </div>
      </section>
    );
  }

  // Empty state (A5: Opened without details — zero error tone, zero products!)
  if (!result) {
    return (
      <section className="ts-section">
        <div className="ts-wrap">
          <div className="veh-empty">
            <h1 className="ts-h2" style={{ marginBottom: 12 }}>
              {isHi ? 'अभी कोई परिणाम उपलब्ध नहीं है' : 'There is no result here yet'}
            </h1>
            <p style={{ margin: '0 0 22px', fontSize: 15, lineHeight: 1.6, color: 'var(--vc-stone-muted)' }}>
              {isHi
                ? 'अपना वाहन नंबर परिणाम देखने के लिए कृपया अपना विवरण दर्ज करें।'
                : 'Enter your vehicle number details to see your personalised reading.'}
            </p>
            <Link href="/tools/lucky-vehicle-number" className="ts-btn-oxblood">
              {isHi ? 'वाहन नंबर दर्ज करें →' : 'Enter Vehicle Number →'}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const reasons = [
    {
      badge: String(result.totalNumber),
      text: isHi
        ? `वाहन अंक ${result.totalNumber} — स्वामी ग्रह ${result.rulingPlanet.hi}`
        : `Vehicle number ${result.totalNumber} — ruling planet ${result.rulingPlanet.en}`,
    },
    ...(result.rating?.reasons ?? []).map((r) => ({
      badge: '✦',
      text: isHi ? r.hi : r.en,
    })),
  ];

  const shareHeadline = isHi
    ? `मेरा वाहन अंक ${result.totalNumber} (${result.rulingPlanet.hi}) है। अपना वाहन नंबर जाँचें:`
    : `My vehicle number reduces to ${result.totalNumber} (${result.rulingPlanet.en}). Check yours:`;

  return (
    <>
      {/* Full-Bleed Luxury Sedan Hero */}
      <div className="veh-hero">
        <img className="veh-hero-bg" src="/images/dynamic/tools/vehicle/hero.webp" alt="" aria-hidden="true" />
        <div className="veh-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap">
          <div className="veh-hero-inner">
            <nav className="veh-breadcrumb veh-no-print" aria-label="Breadcrumb">
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link>
              <span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('numerology')}>
                {isHi ? 'अंकशास्त्र' : 'Numerology'}
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools/lucky-vehicle-number">
                {isHi ? 'शुभ वाहन नंबर' : 'Lucky Vehicle Number'}
              </Link>
              <span aria-hidden="true">/</span>
              <span>{isHi ? 'आपका परिणाम' : 'Your Result'}</span>
            </nav>
            <div className="veh-kicker">{isHi ? 'अंकशास्त्र पठन' : 'Numerology Reading'}</div>
            <h1 className="veh-title">
              {isHi ? 'आपका शुभ वाहन नंबर विश्लेषण' : 'Your Lucky Vehicle Number Reading'}
            </h1>
            <p className="veh-subtitle">
              {isHi
                ? 'आपकी नंबर प्लेट की परंपरागत अंकशास्त्रीय गणना, स्वामी ग्रह और व्यावहारिक मार्गदर्शन।'
                : 'A personalised numerology interpretation of your vehicle number, its influence and alignment.'}
            </p>
          </div>
        </div>
      </div>

      {/* Details Strip */}
      <div className="veh-trust-strip veh-no-print">
        <div className="ts-wrap">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 22 }}>
              <span className="veh-trust-item" style={{ borderLeft: 0, padding: 0 }}>
                {isHi ? 'वाहन नंबर:' : 'Vehicle:'}{' '}
                <strong style={{ color: '#fff8ea' }}>{result.vehicleNumber}</strong>
              </span>
              {stored?.fullName && (
                <span className="veh-trust-item" style={{ paddingLeft: 18 }}>
                  {isHi ? 'स्वामी:' : 'Owner:'}{' '}
                  <strong style={{ color: '#fff8ea' }}>{stored.fullName}</strong>
                </span>
              )}
              {stored?.birthDateIso && (
                <span className="veh-trust-item" style={{ paddingLeft: 18 }}>
                  {isHi ? 'जन्म तिथि शामिल:' : 'Birth date included:'}{' '}
                  <strong style={{ color: '#fff8ea' }}>{stored.birthDateIso}</strong>
                </span>
              )}
            </div>
            <Link
              href="/tools/lucky-vehicle-number"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 16px',
                borderRadius: 999,
                border: '1px solid rgba(215,189,145,0.65)',
                color: '#f6e7c6',
                fontSize: 13,
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              {isHi ? 'विवरण बदलें' : 'Edit details'}
            </Link>
          </div>
        </div>
      </div>

      {/* Main Result Summary (Rule V: visual + answer first!) */}
      <section className="ts-section ts-section--tight">
        <div className="ts-wrap">
          <div className="veh-result-summary">
            <div>
              <p className="ts-eyebrow">{isHi ? 'आपकी नंबर प्लेट' : 'Your Registration Plate'}</p>
              <div className="veh-ind-plate veh-ind-plate--lg" style={{ marginBottom: 14 }}>
                <div className="veh-ind-band" aria-hidden="true">
                  <span className="veh-ind-band-dot" />
                  <span>IND</span>
                </div>
                <div className="veh-ind-digits">{formatPlate(result.vehicleNumber)}</div>
              </div>
              <span className="veh-planet-pill">
                ✦ {isHi ? 'स्वामी ग्रह:' : 'Ruling Planet:'}{' '}
                {isHi ? result.rulingPlanet.hi : result.rulingPlanet.en}
              </span>
            </div>

            <div className="veh-medallion-wrap">
              <img
                src={getMedallionSrc(result.totalNumber)}
                alt={isHi ? `अंक ${result.totalNumber}` : `Core Number ${result.totalNumber}`}
                width={152}
                height={152}
                className="veh-medallion-img"
              />
              <span style={{ marginTop: 8, fontSize: 12.5, fontWeight: 700, color: 'var(--vc-gold-aa)' }}>
                {result.isMasterNumber
                  ? (isHi ? 'मास्टर नंबर' : 'Master Number')
                  : (isHi ? 'मुख्य वाहन अंक' : 'Core Number')}
              </span>
            </div>

            <div>
              <p className="ts-eyebrow">{isHi ? 'अंकशास्त्रीय स्तर' : 'Traditional Alignment'}</p>
              <h2 className="ts-h2" style={{ marginBottom: 8 }}>
                {levelLabel(result.level, isHi)}
                {result.rating ? ` — ${result.rating.points} of ${result.rating.outOf}` : ''}
              </h2>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: 'var(--vc-charcoal)' }}>
                {isHi ? result.verdict.hi : result.verdict.en}
              </p>
              {!parsedBirthDate && (
                <p style={{ margin: '10px 0 0', fontSize: 13.5, color: 'var(--vc-gold-aa)', fontWeight: 600 }}>
                  {isHi
                    ? 'व्यक्तिगत अनुकूलता देखने के लिए अपनी जन्म तिथि जोड़ें।'
                    : 'Add your birth date to see whether it suits you personally.'}
                </p>
              )}
            </div>
          </div>

          <div className="veh-action-strip veh-no-print">
            <Link href="/tools/lucky-vehicle-number" className="ts-btn-ghost">
              {isHi ? 'विवरण संपादित करें' : 'Edit details'}
            </Link>
            <Link href="/tools/lucky-vehicle-number" className="ts-btn-ghost" onClick={handleCheckAnother}>
              {isHi ? 'दूसरा नंबर जाँचें' : 'Check another'}
            </Link>
            <button type="button" className="ts-btn-oxblood" onClick={handlePrintPdf}>
              {isHi ? 'PDF डाउनलोड करें' : 'Download as PDF'}
            </button>
          </div>
        </div>
      </section>

      {/* Horizontal Letter & Digit Reduction (Best of Variant 2!) */}
      <section className="ts-section ts-section--tight">
        <div className="ts-wrap">
          <div className="ts-card">
            <h2 className="ts-h3" style={{ marginBottom: 6 }}>
              {isHi ? 'आपका अंक कैसे निकाला गया' : 'How your number was calculated'}
            </h2>
            <p style={{ margin: '0 0 14px', fontSize: 14, color: 'var(--vc-stone-muted)' }}>
              {isHi
                ? 'प्रत्येक अक्षर और अंक का मान जोड़कर एकल अंक (या मास्टर नंबर) तक घटाया गया।'
                : 'Each letter and digit is converted to its numerical value, summed, and reduced.'}
            </p>
            <div className="veh-live-tiles">
              {tokenBreakdown.map((t, i) => (
                <div key={`${t.ch}-${i}`} className="veh-tile">
                  {t.ch}
                  <span>{t.val}</span>
                </div>
              ))}
              <span style={{ fontWeight: 700, color: 'var(--vc-oxblood)', padding: '0 8px' }}>→</span>
              <span className="veh-tile-total">
                {result.reductionSteps.join(' → ')}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Compatibility Rating Panel (S11 Real Points — Never %) */}
      <CompatibilityRatingPanel
        heading={isHi ? 'आपकी अनुकूलता रेटिंग' : 'Your Compatibility Rating'}
        level={levelLabel(result.level, isHi)}
        points={result.rating?.points}
        total={result.rating?.outOf}
        pointsLabel={
          result.rating
            ? isHi
              ? `${result.rating.outOf} में से ${result.rating.points}`
              : `${result.rating.points} of ${result.rating.outOf}`
            : undefined
        }
        reasons={reasons}
        noDobPrompt={
          !parsedBirthDate
            ? isHi
              ? 'व्यक्तिगत रेटिंग के लिए जन्म तिथि जोड़ें।'
              : 'Add your birth date to see whether it suits you.'
            : undefined
        }
        footerNote={isHi ? 'हर अंक 1 से शुरू होता है।' : 'Every number starts with 1.'}
      />

      {/* Meaning + Positive Attributes */}
      <section className="ts-section ts-section--tight">
        <div className="ts-wrap">
          <div className="veh-form-grid">
            <div className="ts-card">
              <h2 className="ts-h3" style={{ marginBottom: 10 }}>
                {isHi ? `अंक ${result.totalNumber} का अर्थ` : `Number ${result.totalNumber} Meaning`}
              </h2>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: 'var(--vc-charcoal)' }}>
                {isHi ? result.numberMeaning.hi : result.numberMeaning.en}
              </p>
            </div>
            <div className="ts-card">
              <h2 className="ts-h3" style={{ marginBottom: 10 }}>
                {isHi ? 'सकारात्मक गुण' : 'Positive Attributes'}
              </h2>
              <ul className="b1-wow-list">
                {result.positiveAttributes.map((item) => (
                  <li key={item.en}><span>{isHi ? item.hi : item.en}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Best Vehicle Types (3-card row) */}
      <section className="ts-section ts-section--tight">
        <div className="ts-wrap">
          <div className="ts-head-center">
            <h2 className="ts-h2">
              {isHi ? 'इस अंक के लिए उपयुक्त वाहन प्रकार' : 'Best Vehicle Types for This Number'}
            </h2>
          </div>
          <div className="veh-three-grid">
            {result.bestVehicleTypes.slice(0, 3).map((vt, i) => {
              const photos = [
                '/images/dynamic/tools/vehicle/family.webp',
                '/images/dynamic/tools/vehicle/personal.webp',
                '/images/dynamic/tools/vehicle/business.webp',
              ];
              return (
                <div key={vt.en} className="veh-type-card" style={{ padding: 0, overflow: 'hidden' }}>
                  <img
                    src={photos[i % photos.length]}
                    alt=""
                    width={400}
                    height={223}
                    style={{ width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'cover', display: 'block' }}
                    loading="lazy"
                  />
                  <div style={{ padding: 18 }}>
                    <span className="ts-faq-idx" style={{ marginBottom: 8 }}>
                      0{i + 1}
                    </span>
                    <h3 className="ts-h3">{isHi ? vt.hi : vt.en}</h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Safe Driving Tips (Ordinary road safety — NEVER predicts accidents!) */}
      <section className="ts-section ts-section--tight">
        <div className="ts-wrap">
          <div className="ts-card">
            <div className="ts-head-center" style={{ marginBottom: 18 }}>
              <h2 className="ts-h2">
                {isHi ? 'नंबर कोई भी हो, सुरक्षित चलाएँ' : 'Safe Driving, Whatever the Number'}
              </h2>
              <p className="ts-lead">
                {isHi
                  ? 'यह केवल सामान्य सड़क सुरक्षा है — किसी भी अंक से दुर्घटना या सुरक्षा की भविष्यवाणी नहीं की जाती।'
                  : 'Ordinary road safety always matters most. No number predicts accidents or guarantees safety.'}
              </p>
            </div>
            <div className="veh-four-grid">
              {result.safetyTips.slice(0, 4).map((tip, i) => (
                <div key={tip.en} className="veh-safety-card">
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--vc-gold-aa)', marginBottom: 4 }}>
                    0{i + 1}
                  </div>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: 'var(--vc-charcoal)' }}>
                    {isHi ? tip.hi : tip.en}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Compare up to 3 plates (09-tools-suite.md T13 Show-it!) */}
      <section className="ts-section ts-section--tight veh-no-print">
        <div className="ts-wrap">
          <div className="ts-card">
            <h2 className="ts-h3" style={{ marginBottom: 6 }}>
              {isHi ? 'अधिकतम 3 नंबर प्लेटों की तुलना करें' : 'Compare up to 3 Number Plates'}
            </h2>
            <p style={{ margin: '0 0 14px', fontSize: 14, color: 'var(--vc-stone-muted)' }}>
              {isHi
                ? 'नया वाहन नंबर चुनते समय विकल्पों को साथ-साथ देखें।'
                : 'Picking between plates? Add up to two more to compare side by side.'}
            </p>
            {extraPlates.length < 2 && (
              <form onSubmit={handleAddCompare} className="veh-compare-form">
                <input
                  type="text"
                  className="veh-compare-input"
                  value={compareInput}
                  maxLength={15}
                  placeholder="DL01AB4321"
                  aria-label={isHi ? 'तुलना के लिए वाहन नंबर' : 'Vehicle plate to compare'}
                  onChange={(e) => setCompareInput(e.target.value.toUpperCase())}
                />
                <button type="submit" className="veh-compare-btn">
                  {isHi ? '+ तुलना में जोड़ें' : '+ Add to Compare'}
                </button>
              </form>
            )}
            {compareError && <div className="veh-error">{compareError}</div>}

            <div className="veh-compare-grid">
              {[result, ...comparedResults].map((r, idx) => (
                <div key={r.vehicleNumber} className="veh-safety-card" style={{ borderColor: idx === 0 ? 'var(--vc-oxblood)' : undefined }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <strong style={{ fontFamily: 'ui-monospace, monospace', fontSize: 15, color: 'var(--vc-oxblood)' }}>
                      {r.vehicleNumber}
                    </strong>
                    {idx > 0 && (
                      <button
                        type="button"
                        onClick={() => setExtraPlates((p) => p.filter((x) => x !== r.vehicleNumber))}
                        style={{ border: 0, background: 'transparent', cursor: 'pointer', color: 'var(--vc-stone-muted)', fontSize: 16 }}
                        aria-label="Remove"
                      >
                        ×
                      </button>
                    )}
                  </div>
                  <div style={{ fontSize: 14, color: 'var(--vc-charcoal)' }}>
                    <strong>{isHi ? 'अंक:' : 'Core:'}</strong> {r.totalNumber} ·{' '}
                    {isHi ? r.rulingPlanet.hi : r.rulingPlanet.en}
                  </div>
                  <div style={{ fontSize: 13.5, color: 'var(--vc-gold-aa)', fontWeight: 600, marginTop: 4 }}>
                    {levelLabel(r.level, isHi)}
                    {r.rating ? ` (${r.rating.points} of ${r.rating.outOf})` : ''}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final Verdict Oxblood Band (Best of Variant 2!) */}
      <section className="ts-section ts-section--tight">
        <div className="ts-wrap">
          <div className="veh-verdict-band">
            <h2 className="ts-h2" style={{ color: 'var(--vc-antique-gold)', fontSize: 28 }}>
              {isHi ? 'अंतिम निष्कर्ष' : 'Final Verdict'}
            </h2>
            <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'var(--vc-cream)' }}>
              {isHi ? result.verdict.hi : result.verdict.en}
            </p>
          </div>
        </div>
      </section>

      {/* Reusable Share (Mode 2: Result, headline only — never leaks DOB!) */}
      <div className="veh-no-print">
        <ShareToolOrResult
          mode="result"
          heading={isHi ? 'यह परिणाम साझा करें' : 'Share your result'}
          subtitle={
            isHi
              ? 'साझा लिंक हमेशा टूल पेज पर जाता है — आपकी व्यक्तिगत जानकारी कभी साझा नहीं होती।'
              : 'Shared links always open the tool page — your birth date is never included.'
          }
          cardEyebrow={isHi ? 'वाहन अंक' : 'Vehicle Number'}
          cardTitle={isHi ? `आपका मुख्य अंक ${result.totalNumber} है` : `Your Core Number is ${result.totalNumber}`}
          cardSub={isHi ? result.rulingPlanet.hi : result.rulingPlanet.en}
          cardImageSrc="/images/dynamic/accents/temple-pavilion.webp"
          shareUrl={toolUrl}
          shareText={shareHeadline}
          labels={{
            copy: isHi ? 'लिंक कॉपी करें' : 'Copy link',
            copied: isHi ? 'कॉपी हो गया' : 'Copied!',
            whatsapp: 'WhatsApp',
            facebook: 'Facebook',
            pinterest: 'Pinterest',
            email: isHi ? 'ईमेल' : 'Email',
            nativeShare: isHi ? 'साझा करें' : 'Share',
          }}
        />
      </div>

      {/* Continue Your Exploration */}
      <div className="veh-no-print">
        <EcosystemPlacements slug="lucky-vehicle-number" locale={locale} context="lucky-vehicle-number" />
        <ContinueExploration
          heading={isHi ? 'अन्य टूल्स देखें' : 'Continue Your Exploration'}
          subtitle={
            isHi
              ? 'ये चुनिंदा टूल्स आपके वाहन नंबर विश्लेषण को और गहरा करते हैं।'
              : 'These carefully selected tools complement your vehicle number reading.'
          }
          variant="four-up"
          items={[
            {
              id: 'lo-shu',
              name: isHi ? 'लो शू ग्रिड' : 'Lo Shu Grid',
              description: isHi ? 'अपनी जन्म तिथि के अंकों का संतुलन और छूटे हुए अंक जानें।' : 'Discover repeating and missing numbers in your birth date.',
              categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
              inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
              imageSrc: '/images/dynamic/tools/loshu/hero-board.webp',
              href: isHi ? '/hi/tools/lo-shu-grid' : '/tools/lo-shu-grid',
            },
            {
              id: 'mobile',
              name: isHi ? 'शुभ मोबाइल नंबर' : 'Lucky Mobile Number',
              description: isHi ? 'अपने मोबाइल नंबर का योग और अनुकूलता जाँचें।' : 'See what your mobile digits add up to and how they align.',
              categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
              inputLabel: isHi ? 'इनपुट: मोबाइल नंबर' : 'Input: Mobile Number',
              imageSrc: '/images/dynamic/tools/lucky-mobile-number/hero.webp',
              href: isHi ? '/hi/tools/lucky-mobile-number' : '/tools/lucky-mobile-number',
            },
            {
              id: 'house',
              name: isHi ? 'मकान नंबर जाँच' : 'House Number Check',
              description: isHi ? 'अपने घर या फ्लैट नंबर की वास्तु और अंक ऊर्जा समझें।' : 'Read the numerology and Vastu harmony of your home number.',
              categoryLabel: isHi ? 'श्रेणी: वास्तु' : 'Category: Vastu',
              inputLabel: isHi ? 'इनपुट: मकान नंबर' : 'Input: House Number',
              imageSrc: '/images/dynamic/reusable/related/vastu-compass.webp',
              href: isHi ? '/hi/tools/house-number' : '/tools/house-number',
            },
            {
              id: 'color',
              name: isHi ? 'नाम अंकशास्त्र' : 'Chaldean Name Number',
              description: isHi ? 'अपने नाम का अंकशास्त्रीय मान और जीवन पर प्रभाव जानें।' : 'Explore the numerical value of your name and life path.',
              categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
              inputLabel: isHi ? 'इनपुट: पूरा नाम' : 'Input: Full Name',
              imageSrc: '/images/dynamic/tools/chaldean-name-number/hero.webp',
              href: isHi ? '/hi/tools/chaldean-numerology' : '/tools/chaldean-numerology',
            },
          ]}
          exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
          allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
          allToolsHref={isHi ? '/hi/tools' : '/tools'}
        />
      </div>

      {/* Legal Disclaimer (S10 Verbatim) */}
      <LegalDisclaimerBanner
        heading={isHi ? 'इस विश्लेषण पर एक टिप्पणी' : 'A Note on This Reading'}
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        body={
          isHi
            ? 'केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए। ये गणनाएँ प्राचीन वैदिक परंपराओं पर आधारित हैं और पेशेवर सलाह का विकल्प नहीं हैं। महत्वपूर्ण जीवन निर्णयों के लिए योग्य विशेषज्ञों से परामर्श लें।'
            : 'For educational and informational purposes only. These calculations are based on ancient Vedic traditions and should not replace professional advice. Consult qualified experts for important life decisions.'
        }
      />
    </>
  );
}
