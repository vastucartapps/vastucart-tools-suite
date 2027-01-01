'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { analyzeBankAccountNumber } from '@/lib/numerology/lucky-bank-account';
import { digitsOf } from '@/lib/numerology/core';
import { loadToolInputs } from '@/lib/tools/result-session';
import {
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish, EcosystemPlacements } from '@/components/heritage';

function last4Only(num: string): string {
  const tail = num.slice(-4);
  const maskedLen = Math.max(4, num.length - 4);
  return `${'•'.repeat(Math.min(8, maskedLen))}${tail}`;
}

const LEVEL_LABELS: Record<string, { en: string; hi: string }> = {
  excellent: { en: 'Excellent Match', hi: 'उत्कृष्ट अनुकूलता' },
  good: { en: 'Good / Supportive', hi: 'अच्छा / सहायक' },
  average: { en: 'Average / Mixed', hi: 'सामान्य / मिला-जुला' },
  challenging: { en: 'Needs Attention', hi: 'ध्यान देने योग्य' },
};

interface Props {
  locale: 'en' | 'hi';
}

export function BankResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState<{ accountDigits: string; dateOfBirth?: string } | null>(null);
  const [compareInput, setCompareInput] = useState('');

  useEffect(() => {
    const stored = loadToolInputs<{ accountDigits?: string; dateOfBirth?: string }>('lucky-bank-account-number');
    const digits = digitsOf(stored?.accountDigits || '');
    if (digits.length >= 5) {
      setSaved({
        accountDigits: digits,
        dateOfBirth: stored?.dateOfBirth && /^\d{4}-\d{2}-\d{2}$/.test(stored.dateOfBirth) ? stored.dateOfBirth : undefined,
      });
    }
    setReady(true);
  }, []);

  const parsedDob = useMemo(() => {
    if (!saved?.dateOfBirth) return undefined;
    const [y, m, d] = saved.dateOfBirth.split('-').map(Number);
    return new Date(y, m - 1, d);
  }, [saved?.dateOfBirth]);

  const result = useMemo(() => {
    if (!saved) return null;
    return analyzeBankAccountNumber(saved.accountDigits, parsedDob);
  }, [saved, parsedDob]);

  const compared = useMemo(() => {
    const digits = digitsOf(compareInput);
    if (digits.length < 5 || digits.length > 20) return null;
    return analyzeBankAccountNumber(digits, parsedDob);
  }, [compareInput, parsedDob]);

  if (!ready) {
    return (
      <div className="ba-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>
          {isHi ? 'आपका खाता विश्लेषण तैयार हो रहा है…' : 'Preparing your bank account reading…'}
        </p>
      </div>
    );
  }

  if (!result || !saved) {
    return (
      <div className="ba-stage" style={{ padding: '40px 16px 72px' }}>
        <div className="ba-empty">
          <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}>
            <LotusFlourish size={32} />
          </span>
          <h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 34, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>
            {isHi ? 'पहले अपनी खाता संख्या दर्ज करें' : 'There is no result here yet'}
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--vc-charcoal)', margin: '0 0 22px' }}>
            {isHi
              ? 'गोपनीयता के लिए आपका खाता नंबर केवल इसी टैब में रहता है। नया विश्लेषण देखने के लिए कैलकुलेटर खोलें।'
              : 'Enter your details on the tool page to view your reading privately. Only the last 4 digits are ever shown.'}
          </p>
          <Link href="/tools/lucky-bank-account-number" className="ba-cta vc-cta-btn" style={{ textDecoration: 'none' }}>
            {isHi ? 'खाता नंबर कैलकुलेटर खोलें →' : 'Open Bank Account Tool →'}
          </Link>
        </div>
      </div>
    );
  }

  const numImg = `/images/dynamic/numbers/num-${result.totalNumber}.webp`;
  const levelLabel = LEVEL_LABELS[result.level]?.[locale] ?? result.level;
  const ratingClass =
    result.level === 'average'
      ? 'ba-rating-pill is-average'
      : result.level === 'challenging'
      ? 'ba-rating-pill is-challenging'
      : 'ba-rating-pill';
  const toolUrl = isHi
    ? 'https://www.vastucart.in/hi/tools/lucky-bank-account-number'
    : 'https://www.vastucart.in/tools/lucky-bank-account-number';
  const maskedDisplay = last4Only(result.accountNumber);

  return (
    <div className="ba-stage">
      {/* Full-Width Result Hero */}
      <section className="ba-hero">
        <img className="ba-hero-bg" src="/images/dynamic/tools/lucky-bank-account-number/hero.webp" alt="" aria-hidden="true" />
        <div className="ba-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap ba-hero-in">
          <div className="ba-hero-copy">
            <nav className="vc-crumb ba-no-print" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools/lucky-bank-account-number">{isHi ? 'शुभ बैंक खाता नंबर' : 'Lucky Bank Account'}</Link>
              <span aria-hidden="true">/</span>
              <span>{isHi ? 'परिणाम' : 'Result'}</span>
            </nav>
            <p className="ba-eye">{isHi ? 'गोपनीय वित्तीय अंकशास्त्र' : 'Private Financial Reading'}</p>
            <h1 className="ba-h1">{isHi ? 'आपका बैंक खाता नंबर परिणाम' : 'Your Account Number Result'}</h1>
            <p className="ba-sub">
              {isHi
                ? `${result.rulingPlanet.hi} के प्रभाव पर आधारित — आपकी सुरक्षा के लिए केवल अंतिम 4 अंक दिखाए गए हैं।`
                : `Ruled by ${result.rulingPlanet.en} — only the last 4 digits are ever displayed on screen or in print/PDF.`}
            </p>
          </div>
        </div>
      </section>

      {/* Privacy-Masked Details Bar (ALWAYS last 4 digits only!) */}
      <div className="ba-dp-bar">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 12px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--vc-gold-aa)' }}>
            {isHi ? 'खाता (अंतिम 4 अंक):' : 'Account (last 4 digits):'}
          </span>
          <strong style={{ fontFamily: 'ui-monospace, monospace', fontSize: 17, letterSpacing: '0.08em', color: 'var(--vc-oxblood)' }}>
            {maskedDisplay}
          </strong>
        </div>
        <Link href="/tools/lucky-bank-account-number" className="ba-no-print" style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--vc-oxblood)', textDecoration: 'none', borderBottom: '1.5px solid var(--vc-champagne)', paddingBottom: 2 }}>
          {isHi ? 'विवरण बदलें / नया खाता जाँचें →' : 'Edit details / Check another →'}
        </Link>
      </div>

      {/* Sanctuary Result Card */}
      <section className="ba-band" aria-labelledby="ba-res-h">
        <div className="ba-in ba-res-hero">
          <div style={{ textAlign: 'center' }}>
            <div className="ba-arch-medallion">
              <img src={numImg} alt={String(result.totalNumber)} />
            </div>
            {result.isMasterNumber && (
              <span className="ba-tag" style={{ marginTop: 12 }}>
                {isHi ? 'मास्टर नंबर' : 'Master Number'}
              </span>
            )}
          </div>

          <div className="ba-vdiv" aria-hidden="true" />

          <div>
            <p style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--vc-gold-aa)', margin: '0 0 6px' }}>
              {isHi ? `खाता योग · शासक ग्रह ${result.rulingPlanet.hi}` : `Account Total · Ruled by ${result.rulingPlanet.en}`}
            </p>
            <h2 id="ba-res-h" style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 'clamp(34px, 3.8vw, 48px)', fontWeight: 700, lineHeight: 1.06, color: 'var(--vc-oxblood)', margin: '0 0 12px' }}>
              {isHi ? `अंक ${result.totalNumber}` : `Number ${result.totalNumber}`}
            </h2>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <span className={ratingClass}>
                <LotusFlourish size={15} />
                <span>{levelLabel}</span>
              </span>
              {result.rating && (
                <span className="ba-tag">
                  {isHi ? `स्कोर: ${result.rating.points} / ${result.rating.outOf}` : `Score: ${result.rating.points} / ${result.rating.outOf}`}
                </span>
              )}
              {!result.rating && (
                <Link href="/tools/lucky-bank-account-number" className="ba-tag ba-no-print" style={{ textDecoration: 'none' }}>
                  {isHi ? '+ जन्म तिथि जोड़कर स्कोर देखें' : '+ Add birth date for score / 5'}
                </Link>
              )}
            </div>

            <p style={{ margin: '0 0 12px', fontSize: 15.5, lineHeight: 1.62, color: 'var(--vc-charcoal)', maxWidth: '66ch' }}>
              <strong>{isHi ? 'अंतिम निर्णय: ' : 'Final Verdict: '}</strong>
              {result.verdict[locale]}
            </p>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.56, color: 'var(--vc-espresso)', maxWidth: '66ch' }}>
              {result.financialMeaning[locale]}
            </p>

            {result.rating && result.rating.reasons.length > 0 && (
              <ul className="ba-chk-list" style={{ marginTop: 14 }}>
                {result.rating.reasons.map((r, idx) => (
                  <li key={idx}>
                    <span className="ba-chk-ico" aria-hidden="true">✓</span>
                    <span>{r[locale]}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* Masked Calculation Breakdown */}
      <section className="ba-band" aria-labelledby="ba-calc-h">
        <div className="ba-in">
          <div className="ba-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="ba-calc-h">{isHi ? 'गणना का विवरण (गोपनीय)' : 'Calculation Breakdown'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="ba-sec-sub">
            {isHi
              ? `आपके सभी ${result.accountNumber.length} अंकों का योग निकाला गया है; सुरक्षा हेतु केवल अंतिम 4 अंक दिखते हैं।`
              : `Calculated from all ${result.accountNumber.length} digits entered; masked to the last 4 digits for your privacy.`}
          </p>
          <div className="ba-digit-strip">
            <span className="ba-sum-box" style={{ fontFamily: 'ui-monospace, monospace', letterSpacing: '0.08em' }}>
              <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'inherit' }}>{isHi ? 'खाता' : 'Masked'}</div>
              <div style={{ fontSize: 20, marginTop: 2 }}>{maskedDisplay}</div>
            </span>
            <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--vc-gold-aa)', padding: '0 4px' }}>→</span>
            <span className="ba-sum-box">
              <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'कुल योग' : 'Digit Sum'}</div>
              <div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 26, lineHeight: 1 }}>{result.digitSum}</div>
            </span>
            <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--vc-gold-aa)', padding: '0 4px' }}>→</span>
            <span className="ba-sum-box ba-sum-box--dark">
              <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#e9d09c' }}>{isHi ? 'अंतिम अंक' : 'Reduced'}</div>
              <div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 26, lineHeight: 1 }}>
                {result.reductionSteps.join(' → ')}
              </div>
            </span>
          </div>
        </div>
      </section>

      {/* Wealth Attractions & Financial Cautions + Best Uses & Recommendations */}
      <section className="ba-band" aria-labelledby="ba-detail-h">
        <div className="ba-in">
          <div className="ba-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="ba-detail-h">{isHi ? 'वित्तीय संकेत, उपयोग और सुझाव' : 'Wealth Attractions, Cautions & Best Uses'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>

          <div className="ba-2col" style={{ marginBottom: 18 }}>
            <article className="ba-lux-card">
              <div className="ba-lux-head">
                <span className="ba-jewel" aria-hidden="true">
                  <LotusFlourish size={22} />
                </span>
                <div>
                  <p className="ba-lux-eye">{isHi ? 'अनुकूल प्रवाह' : 'Positive Flow'}</p>
                  <h3 className="ba-lux-title">{isHi ? 'धन आकर्षण (Wealth Attractions)' : 'Wealth Attractions'}</h3>
                </div>
              </div>
              <ul className="ba-chk-list">
                {result.wealthAttractions.map((item, idx) => (
                  <li key={idx}>
                    <span className="ba-chk-ico" aria-hidden="true">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    </span>
                    <span>{item[locale]}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="ba-lux-card ba-lux-card--warm">
              <div className="ba-lux-head">
                <span className="ba-jewel ba-jewel--terra" aria-hidden="true">
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 2 20h20L12 3Z" /><line x1="12" y1="9" x2="12" y2="14" /><circle cx="12" cy="17" r="0.8" fill="currentColor" /></svg>
                </span>
                <div>
                  <p className="ba-lux-eye">{isHi ? 'संतुलन और ध्यान' : 'Mindful Balance'}</p>
                  <h3 className="ba-lux-title">{isHi ? 'वित्तीय सावधानियाँ' : 'Financial Cautions'}</h3>
                </div>
              </div>
              <ul className="ba-chk-list">
                {result.financialCautions.map((item, idx) => (
                  <li key={idx}>
                    <span className="ba-chk-ico" aria-hidden="true">!</span>
                    <span>{item[locale]}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div className="ba-2col">
            <article className="ba-lux-card">
              <div className="ba-lux-head">
                <span className="ba-jewel ba-jewel--gold" aria-hidden="true">
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10 12 4l9 6" /><path d="M5 10v8M9 10v8M15 10v8M19 10v8M3 18h18" /></svg>
                </span>
                <div>
                  <p className="ba-lux-eye">{isHi ? 'उपयुक्त भूमिका' : 'Ideal Purpose'}</p>
                  <h3 className="ba-lux-title">{isHi ? 'सर्वोत्तम उपयोग' : 'Best Uses for This Account'}</h3>
                </div>
              </div>
              <div className="ba-use-pills">
                {result.bestUses.map((item, idx) => (
                  <span key={idx} className="ba-use-pill">
                    <LotusFlourish size={13} />
                    <span>{item[locale]}</span>
                  </span>
                ))}
              </div>
            </article>

            <article className="ba-lux-card ba-lux-card--dark">
              <div className="ba-lux-head">
                <span className="ba-jewel ba-jewel--gold" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="m10 8 5 4-5 4" /></svg>
                </span>
                <div>
                  <p className="ba-lux-eye">{isHi ? 'व्यावहारिक कदम' : 'Practical Next Steps'}</p>
                  <h3 className="ba-lux-title">{isHi ? 'व्यावहारिक सुझाव' : 'Recommendations'}</h3>
                </div>
              </div>
              <ul className="ba-chk-list">
                {result.recommendations.map((item, idx) => (
                  <li key={idx}>
                    <span className="ba-chk-ico" aria-hidden="true">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                    </span>
                    <span>{item[locale]}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Live Side-by-Side 2-Account Comparison (TS-GAP-033 — Masked!) */}
      <section className="ba-band ba-no-print" aria-labelledby="ba-cmp-h">
        <div className="ba-in">
          <div className="ba-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="ba-cmp-h">{isHi ? 'दो खाता नंबरों की तुलना करें' : 'Compare With Another Account Option'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="ba-sec-sub">
            {isHi
              ? 'नया खाता खोलते समय बैंक ने विकल्प दिए हैं? दूसरा नंबर नीचे लिखें — दोनों केवल अंतिम 4 अंकों में तुलना होंगे।'
              : 'Offered a choice of new account numbers? Enter a second option (5–20 digits) below to compare masked results side by side.'}
          </p>

          <div style={{ maxWidth: 420, margin: '0 auto 14px' }}>
            <label htmlFor="ba-cmp-input" style={{ display: 'block', fontSize: 12, fontWeight: 700, color: 'var(--vc-gold-aa)', marginBottom: 6, textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              {isHi ? 'दूसरा खाता नंबर (5–20 अंक)' : 'Option B Account Number (5–20 digits)'}
            </label>
            <input
              id="ba-cmp-input"
              type="text"
              inputMode="numeric"
              maxLength={28}
              className="ba-input"
              style={{ paddingLeft: 18, textAlign: 'center' }}
              value={compareInput}
              onChange={(e) => setCompareInput(e.target.value)}
              placeholder={isHi ? 'जैसे: 9876 5432 1098' : 'e.g. 9876 5432 1098'}
              autoComplete="off"
            />
          </div>

          <div className="ba-2col">
            <div className="ba-compare-card">
              <span className="ba-tag">{isHi ? 'वर्तमान खाता' : 'Current Option'}</span>
              <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)', margin: '8px 0 4px' }}>
                {maskedDisplay} → {isHi ? `अंक ${result.totalNumber}` : `Total ${result.totalNumber}`}
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--vc-espresso)' }}>
                <strong>{result.rulingPlanet[locale]}</strong> · {levelLabel}
                {result.rating ? ` (${result.rating.points}/${result.rating.outOf})` : ''}
              </p>
              <p style={{ margin: '8px 0 0', fontSize: 13.5, lineHeight: 1.48, color: 'var(--vc-charcoal)' }}>
                {result.verdict[locale]}
              </p>
            </div>

            <div className="ba-compare-card" style={{ borderStyle: compared ? 'solid' : 'dashed' }}>
              <span className="ba-tag">{isHi ? 'वैकल्पिक खाता' : 'Option B'}</span>
              {compared ? (
                <>
                  <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)', margin: '8px 0 4px' }}>
                    {last4Only(compared.accountNumber)} → {isHi ? `अंक ${compared.totalNumber}` : `Total ${compared.totalNumber}`}
                  </h3>
                  <p style={{ margin: 0, fontSize: 14, color: 'var(--vc-espresso)' }}>
                    <strong>{compared.rulingPlanet[locale]}</strong> · {LEVEL_LABELS[compared.level]?.[locale]}
                    {compared.rating ? ` (${compared.rating.points}/${compared.rating.outOf})` : ''}
                  </p>
                  <p style={{ margin: '8px 0 0', fontSize: 13.5, lineHeight: 1.48, color: 'var(--vc-charcoal)' }}>
                    {compared.verdict[locale]}
                  </p>
                </>
              ) : (
                <p style={{ margin: '14px 0 0', fontSize: 14, color: 'var(--vc-espresso)' }}>
                  {isHi
                    ? 'तुलना देखने के लिए ऊपर 5 से 20 अंकों का दूसरा खाता नंबर लिखें।'
                    : 'Enter 5–20 digits above to compare side by side.'}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Action Buttons */}
      <div className="ba-act-row ba-no-print">
        <button type="button" className="ba-act-btn" onClick={() => window.print()}>
          {isHi ? 'प्रिंट / गोपनीय PDF सहेजें' : 'Download / Print Masked PDF'}
        </button>
        <Link href="/tools/lucky-bank-account-number" className="ba-act-btn dark">
          {isHi ? 'दूसरा खाता जाँचें →' : 'Check Another Account →'}
        </Link>
      </div>

      {/* LOCKED Component 01: Share Result (Mode 2 — NEVER shares account digits!) */}
      <ShareToolOrResult
        mode="result"
        heading={isHi ? 'अपना परिणाम साझा करें' : 'Share Your Result'}
        subtitle={
          isHi
            ? `केवल कुल योग (${result.totalNumber} · ${result.rulingPlanet.hi}) साझा होता है — आपकी खाता संख्या कभी साझा नहीं होती।`
            : `Shares only your headline total (${result.totalNumber} · ${result.rulingPlanet.en}) — never your account digits.`
        }
        cardEyebrow="VastuCart"
        cardTitle={isHi ? `बैंक खाता योग ${result.totalNumber}` : `Account Total ${result.totalNumber}`}
        cardSub={`${result.rulingPlanet[locale]} · ${levelLabel}`}
        cardOgeeValue={String(result.totalNumber)}
        cardImageSrc="/images/dynamic/tools/lucky-bank-account-number/hero.webp"
        shareUrl={toolUrl}
        shareText={
          isHi
            ? `मेरे बैंक खाता नंबर का अंकशास्त्र योग ${result.totalNumber} (${result.rulingPlanet.hi}) निकला। निशुल्क और गोपनीय जांच करें:`
            : `My bank account number numerology total is ${result.totalNumber} (${result.rulingPlanet.en})! Check yours privately:`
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
      <EcosystemPlacements slug="lucky-bank-account-number" locale={locale} context="lucky-bank-account-number" />
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'}
        subtitle={
          isHi
            ? 'अपने बैंक खाता अंक के साथ मोबाइल नंबर, वाहन नंबर और शुभ अंक भी जाँचें।'
            : 'Explore your mobile number, vehicle plate, Lucky Number, and Life Path together.'
        }
        variant="four-up"
        items={[
          {
            id: 'lucky-mobile-number',
            name: isHi ? 'शुभ मोबाइल नंबर' : 'Lucky Mobile Number',
            description: isHi ? '10-अंकों के मोबाइल नंबर का योग और दो नंबरों की तुलना।' : 'Check your 10-digit mobile total and compare two SIM choices.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: मोबाइल नंबर' : 'Input: Phone Digits',
            href: isHi ? '/hi/tools/lucky-mobile-number' : '/tools/lucky-mobile-number',
            imageSrc: '/images/dynamic/tools/lucky-mobile-number/hero.webp',
          },
          {
            id: 'lucky-vehicle-number',
            name: isHi ? 'शुभ वाहन नंबर' : 'Lucky Vehicle Number',
            description: isHi ? 'किसी भी वाहन नंबर प्लेट का स्वामी ग्रह और अंक जानें।' : 'Check the numerology total and planetary ruler of any plate.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: वाहन नंबर' : 'Input: Plate Number',
            href: isHi ? '/hi/tools/lucky-vehicle-number' : '/tools/lucky-vehicle-number',
            imageSrc: '/images/dynamic/tools/vehicle/hero.webp',
          },
          {
            id: 'lucky-number',
            name: isHi ? 'शुभ अंक (Lucky Number)' : 'Lucky Number',
            description: isHi ? 'अपनी जन्म तिथि के सबसे सहायक अंक जानें।' : 'Find your personal supportive numbers from your birth date.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
            href: isHi ? '/hi/tools/lucky-number' : '/tools/lucky-number',
            imageSrc: '/images/dynamic/tools/lucky-number/hero.webp',
          },
          {
            id: 'life-path-number',
            name: isHi ? 'भाग्यांक (Life Path)' : 'Life Path Number',
            description: isHi ? 'अपनी जन्म तिथि से मुख्य जीवन उद्देश्य और चरण पढ़ें।' : 'Read your core birth-date purpose alongside your finances.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
            href: isHi ? '/hi/tools/life-path-number' : '/tools/life-path-number',
            imageSrc: '/images/dynamic/tools/life-path-number/hero.webp',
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
            ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये गणनाएँ पारंपरिक अंकशास्त्र सिद्धांतों पर आधारित हैं और पेशेवर वित्तीय सलाह का विकल्प नहीं हैं।'
            : 'For educational and informational purposes only. These calculations are based on traditional numerology principles and should not replace professional financial advice.'
        }
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
