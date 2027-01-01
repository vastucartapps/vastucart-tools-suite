'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { analyzeMobileNumber } from '@/lib/numerology/lucky-mobile';
import { digitsOf, planetNameOf } from '@/lib/numerology/core';
import { loadToolInputs } from '@/lib/tools/result-session';
import {
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish, EcosystemPlacements } from '@/components/heritage';

function maskPhone(num: string): string {
  if (num.length <= 4) return num;
  return `${'•'.repeat(num.length - 4)}${num.slice(-4)}`;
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

export function MobileResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState<{ mobileNumber: string; dateOfBirth?: string } | null>(null);
  const [showFull, setShowFull] = useState(false);
  const [compareInput, setCompareInput] = useState('');

  useEffect(() => {
    const stored = loadToolInputs<{ mobileNumber?: string; dateOfBirth?: string }>('lucky-mobile-number');
    const digits = digitsOf(stored?.mobileNumber || '');
    if (digits.length >= 10) {
      setSaved({
        mobileNumber: digits.slice(-10),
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
    return analyzeMobileNumber(saved.mobileNumber, parsedDob);
  }, [saved, parsedDob]);

  const compared = useMemo(() => {
    const digits = digitsOf(compareInput);
    if (digits.length < 10) return null;
    return analyzeMobileNumber(digits.slice(-10), parsedDob);
  }, [compareInput, parsedDob]);

  if (!ready) {
    return (
      <div className="lm-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>
          {isHi ? 'आपका मोबाइल नंबर विश्लेषण तैयार हो रहा है…' : 'Preparing your mobile number reading…'}
        </p>
      </div>
    );
  }

  if (!result || !saved) {
    return (
      <div className="lm-stage" style={{ padding: '40px 16px 72px' }}>
        <div className="lm-empty">
          <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}>
            <LotusFlourish size={32} />
          </span>
          <h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 34, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>
            {isHi ? 'पहले अपना मोबाइल नंबर दर्ज करें' : 'There is no result here yet'}
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--vc-charcoal)', margin: '0 0 22px' }}>
            {isHi
              ? 'गोपनीयता के लिए आपका नंबर केवल इसी टैब में रहता है। नया विश्लेषण देखने के लिए कैलकुलेटर खोलें।'
              : 'Enter your details on the tool page to see your lucky mobile number reading privately on this device.'}
          </p>
          <Link href="/tools/lucky-mobile-number" className="lm-cta vc-cta-btn" style={{ textDecoration: 'none' }}>
            {isHi ? 'मोबाइल नंबर कैलकुलेटर खोलें →' : 'Open Mobile Number Tool →'}
          </Link>
        </div>
      </div>
    );
  }

  const numImg = `/images/dynamic/numbers/num-${result.totalNumber}.webp`;
  const ruler = planetNameOf(result.totalNumber)[locale];
  const levelLabel = LEVEL_LABELS[result.level]?.[locale] ?? result.level;
  const ratingClass =
    result.level === 'average'
      ? 'lm-rating-pill is-average'
      : result.level === 'challenging'
      ? 'lm-rating-pill is-challenging'
      : 'lm-rating-pill';
  const toolUrl = isHi
    ? 'https://www.vastucart.in/hi/tools/lucky-mobile-number'
    : 'https://www.vastucart.in/tools/lucky-mobile-number';
  const displayNumber = showFull ? result.mobileNumber : maskPhone(result.mobileNumber);

  return (
    <div className="lm-stage">
      {/* Full-Width Result Hero */}
      <section className="lm-hero">
        <img className="lm-hero-bg" src="/images/dynamic/tools/lucky-mobile-number/hero.webp" alt="" aria-hidden="true" />
        <div className="lm-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap lm-hero-in">
          <div className="lm-hero-copy">
            <nav className="vc-crumb lm-no-print" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools/lucky-mobile-number">{isHi ? 'शुभ मोबाइल नंबर' : 'Lucky Mobile Number'}</Link>
              <span aria-hidden="true">/</span>
              <span>{isHi ? 'परिणाम' : 'Result'}</span>
            </nav>
            <p className="lm-eye">{isHi ? 'अंकशास्त्र परिणाम' : 'Mobile Numerology Reading'}</p>
            <h1 className="lm-h1">{isHi ? 'आपका मोबाइल नंबर विश्लेषण' : 'Your Mobile Number Result'}</h1>
            <p className="lm-sub">
              {isHi
                ? `${ruler} के प्रभाव और आपके 10-अंकों के योग पर आधारित विस्तृत विश्लेषण।`
                : `Your 10-digit vibration ruled by ${ruler}, masked for privacy by default.`}
            </p>
          </div>
        </div>
      </section>

      {/* Privacy-Masked Details Bar */}
      <div className="lm-dp-bar lm-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 12px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--vc-gold-aa)' }}>
            {isHi ? 'नंबर:' : 'Number:'}
          </span>
          <strong style={{ fontFamily: 'ui-monospace, monospace', fontSize: 17, letterSpacing: '0.08em', color: 'var(--vc-oxblood)' }}>
            {displayNumber}
          </strong>
          <button type="button" className="lm-mask-btn" onClick={() => setShowFull((v) => !v)}>
            {showFull ? (isHi ? 'छुपाएँ' : 'Hide') : (isHi ? 'दिखाएँ' : 'Show')}
          </button>
        </div>
        <Link href="/tools/lucky-mobile-number" style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--vc-oxblood)', textDecoration: 'none', borderBottom: '1.5px solid var(--vc-champagne)', paddingBottom: 2 }}>
          {isHi ? 'विवरण बदलें / नया नंबर जाँचें →' : 'Edit details / Check another →'}
        </Link>
      </div>

      {/* Sanctuary Result Card */}
      <section className="lm-band" aria-labelledby="lm-res-h">
        <div className="lm-in lm-res-hero">
          <div style={{ textAlign: 'center' }}>
            <div className="lm-arch-medallion">
              <img src={numImg} alt={String(result.totalNumber)} />
            </div>
            {result.isMasterNumber && (
              <span className="lm-tag" style={{ marginTop: 12 }}>
                {isHi ? 'मास्टर नंबर' : 'Master Number'}
              </span>
            )}
          </div>

          <div className="lm-vdiv" aria-hidden="true" />

          <div>
            <p style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--vc-gold-aa)', margin: '0 0 6px' }}>
              {isHi ? `आपका मोबाइल नंबर योग · स्वामी ${ruler}` : `Your Mobile Total · Ruled by ${ruler}`}
            </p>
            <h2 id="lm-res-h" style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 'clamp(34px, 3.8vw, 48px)', fontWeight: 700, lineHeight: 1.06, color: 'var(--vc-oxblood)', margin: '0 0 12px' }}>
              {isHi ? `अंक ${result.totalNumber}` : `Number ${result.totalNumber}`}
            </h2>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <span className={ratingClass}>
                <LotusFlourish size={15} />
                <span>{levelLabel}</span>
              </span>
              {result.rating && (
                <span className="lm-tag">
                  {isHi ? `स्कोर: ${result.rating.points} / ${result.rating.outOf}` : `Score: ${result.rating.points} / ${result.rating.outOf}`}
                </span>
              )}
              {!result.rating && (
                <Link href="/tools/lucky-mobile-number" className="lm-tag" style={{ textDecoration: 'none' }}>
                  {isHi ? '+ जन्म तिथि जोड़कर स्कोर देखें' : '+ Add birth date for score / 5'}
                </Link>
              )}
            </div>

            <p style={{ margin: '0 0 12px', fontSize: 15.5, lineHeight: 1.62, color: 'var(--vc-charcoal)', maxWidth: '66ch' }}>
              <strong>{isHi ? 'अंतिम निर्णय: ' : 'Final Verdict: '}</strong>
              {result.verdict[locale]}
            </p>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.56, color: 'var(--vc-espresso)', maxWidth: '66ch' }}>
              {result.numberMeaning[locale]}
            </p>

            {result.rating && result.rating.reasons.length > 0 && (
              <ul className="lm-chk-list" style={{ marginTop: 14 }}>
                {result.rating.reasons.map((r, idx) => (
                  <li key={idx}>
                    <span className="lm-chk-ico" aria-hidden="true">✓</span>
                    <span>{r[locale]}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* Calculation Breakdown */}
      <section className="lm-band" aria-labelledby="lm-calc-h">
        <div className="lm-in">
          <div className="lm-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="lm-calc-h">{isHi ? 'गणना का विवरण' : 'Calculation Breakdown'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="lm-sec-sub">
            {isHi ? 'अंतिम 10 अंकों का योग और चरणबद्ध घटाव:' : 'Last 10 digits summed step by step (toggle Show above to reveal all digits):'}
          </p>

          <div className="lm-digit-strip">
            {result.mobileNumber.split('').map((d, idx) => {
              const hidden = !showFull && idx < 6;
              return (
                <span key={idx} className="lm-dtile">
                  {hidden ? '•' : d}
                </span>
              );
            })}
            <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--vc-gold-aa)', padding: '0 4px' }}>→</span>
            <span className="lm-sum-box">
              <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'योग' : 'Sum'}</div>
              <div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 26, lineHeight: 1 }}>{result.digitSum}</div>
            </span>
            <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--vc-gold-aa)', padding: '0 4px' }}>→</span>
            <span className="lm-sum-box lm-sum-box--dark">
              <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#e9d09c' }}>{isHi ? 'अंतिम' : 'Total'}</div>
              <div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 26, lineHeight: 1 }}>
                {result.reductionSteps.join(' → ')}
              </div>
            </span>
          </div>
        </div>
      </section>

      {/* Positives, Challenges & Best Suited For (3-col) */}
      <section className="lm-band" aria-labelledby="lm-traits-h">
        <div className="lm-in">
          <div className="lm-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="lm-traits-h">{isHi ? 'प्रभाव, सावधानियाँ और उपयुक्तता' : 'Strengths, Cautions & Best Uses'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <div className="lm-3col">
            <article className="lm-lux-card">
              <div className="lm-lux-head">
                <span className="lm-jewel" aria-hidden="true"><LotusFlourish size={20} /></span>
                <div>
                  <p className="lm-lux-eye">{isHi ? 'अनुकूल प्रभाव' : 'Key Strengths'}</p>
                  <h3 className="lm-lux-title">{isHi ? 'सकारात्मक पहलू' : 'Positive Aspects'}</h3>
                </div>
              </div>
              <ul className="lm-chk-list">
                {result.positiveAspects.map((item, idx) => (
                  <li key={idx}>
                    <span className="lm-chk-ico" aria-hidden="true">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    </span>
                    <span>{item[locale]}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="lm-lux-card lm-lux-card--warm">
              <div className="lm-lux-head">
                <span className="lm-jewel lm-jewel--terra" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 2 20h20L12 3Z" /><line x1="12" y1="9" x2="12" y2="14" /><circle cx="12" cy="17" r="0.8" fill="currentColor" /></svg>
                </span>
                <div>
                  <p className="lm-lux-eye">{isHi ? 'संतुलन व ध्यान' : 'Mindful Balance'}</p>
                  <h3 className="lm-lux-title">{isHi ? 'ध्यान देने योग्य चुनौतियाँ' : 'Challenges to Note'}</h3>
                </div>
              </div>
              <ul className="lm-chk-list">
                {result.challenges.map((item, idx) => (
                  <li key={idx}><span className="lm-chk-ico" aria-hidden="true">!</span><span>{item[locale]}</span></li>
                ))}
              </ul>
            </article>

            <article className="lm-lux-card lm-lux-card--dark">
              <div className="lm-lux-head">
                <span className="lm-jewel lm-jewel--gold" aria-hidden="true">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><rect x="6" y="2" width="12" height="20" rx="2.5" /><circle cx="12" cy="18" r="1" fill="currentColor" stroke="none" /></svg>
                </span>
                <div>
                  <p className="lm-lux-eye">{isHi ? 'उपयुक्त भूमिका' : 'Ideal Purpose'}</p>
                  <h3 className="lm-lux-title">{isHi ? 'किसके लिए सर्वश्रेष्ठ' : 'Best Suited For'}</h3>
                </div>
              </div>
              <div className="lm-use-pills">
                {result.bestFor.map((item, idx) => (
                  <span key={idx} className="lm-use-pill">
                    <LotusFlourish size={12} />
                    <span>{item[locale]}</span>
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Compare With Another Number (Live Side-by-Side — T11 Spec + TS-GAP-029) */}
      <section className="lm-band lm-no-print" aria-labelledby="lm-cmp-h">
        <div className="lm-in">
          <div className="lm-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="lm-cmp-h">{isHi ? 'दूसरे नंबर से तुलना करें' : 'Compare With Another Number'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="lm-sec-sub">
            {isHi
              ? 'नया सिम चुन रहे हैं? दूसरा 10-अंकों का नंबर नीचे लिखकर दोनों की तुरंत तुलना करें।'
              : 'Choosing between two SIM options? Type a second 10-digit number below to compare totals, rulers, and compatibility side by side.'}
          </p>

          <div style={{ maxWidth: 420, margin: '0 auto 14px' }}>
            <label htmlFor="lm-cmp-input" style={{ display: 'block', fontSize: 12, fontWeight: 700, color: 'var(--vc-gold-aa)', marginBottom: 6, textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              {isHi ? 'दूसरा मोबाइल नंबर दर्ज करें' : 'Second Mobile Number (10+ digits)'}
            </label>
            <input
              id="lm-cmp-input"
              type="tel"
              inputMode="tel"
              maxLength={15}
              className="lm-input"
              style={{ paddingLeft: 18, textAlign: 'center' }}
              value={compareInput}
              onChange={(e) => setCompareInput(e.target.value)}
              placeholder={isHi ? 'जैसे: 9811223344' : 'e.g. 9811223344'}
            />
          </div>

          <div className="lm-compare-grid">
            <div className="lm-compare-card">
              <span className="lm-tag">{isHi ? 'वर्तमान नंबर' : 'Current Number'}</span>
              <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 24, color: 'var(--vc-oxblood)', margin: '8px 0 4px' }}>
                {maskPhone(result.mobileNumber)} → {isHi ? `अंक ${result.totalNumber}` : `Total ${result.totalNumber}`}
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--vc-espresso)' }}>
                <strong>{ruler}</strong> · {levelLabel}
                {result.rating ? ` (${result.rating.points}/${result.rating.outOf})` : ''}
              </p>
              <p style={{ margin: '8px 0 0', fontSize: 13.5, lineHeight: 1.48, color: 'var(--vc-charcoal)' }}>
                {result.verdict[locale]}
              </p>
            </div>

            <div className="lm-compare-card" style={{ borderStyle: compared ? 'solid' : 'dashed' }}>
              <span className="lm-tag">{isHi ? 'वैकल्पिक नंबर' : 'Option B'}</span>
              {compared ? (
                <>
                  <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 24, color: 'var(--vc-oxblood)', margin: '8px 0 4px' }}>
                    {maskPhone(compared.mobileNumber)} → {isHi ? `अंक ${compared.totalNumber}` : `Total ${compared.totalNumber}`}
                  </h3>
                  <p style={{ margin: 0, fontSize: 14, color: 'var(--vc-espresso)' }}>
                    <strong>{planetNameOf(compared.totalNumber)[locale]}</strong> · {LEVEL_LABELS[compared.level]?.[locale]}
                    {compared.rating ? ` (${compared.rating.points}/${compared.rating.outOf})` : ''}
                  </p>
                  <p style={{ margin: '8px 0 0', fontSize: 13.5, lineHeight: 1.48, color: 'var(--vc-charcoal)' }}>
                    {compared.verdict[locale]}
                  </p>
                </>
              ) : (
                <p style={{ margin: '14px 0 0', fontSize: 14, color: 'var(--vc-espresso)' }}>
                  {isHi
                    ? 'सीधी तुलना देखने के लिए ऊपर कम से कम 10 अंकों का दूसरा नंबर लिखें।'
                    : 'Enter at least 10 digits above to compare side by side.'}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Action Buttons */}
      <div className="lm-act-row lm-no-print">
        <button type="button" className="lm-act-btn" onClick={() => window.print()}>
          {isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}
        </button>
        <Link href="/tools/lucky-mobile-number" className="lm-act-btn dark">
          {isHi ? 'दूसरा नंबर जाँचें →' : 'Check Another Number →'}
        </Link>
      </div>

      {/* LOCKED Component 01: Share Result (Mode 2 — NEVER shares phone number!) */}
      <ShareToolOrResult
        mode="result"
        heading={isHi ? 'अपना परिणाम साझा करें' : 'Share Your Result'}
        subtitle={
          isHi
            ? `केवल कुल योग (${result.totalNumber} · ${ruler}) साझा होता है — आपका मोबाइल नंबर कभी साझा नहीं होता।`
            : `Shares only your headline total (${result.totalNumber} · ${ruler}) — never your private phone number.`
        }
        cardEyebrow="VastuCart"
        cardTitle={isHi ? `मोबाइल नंबर योग ${result.totalNumber}` : `Mobile Number Total ${result.totalNumber}`}
        cardSub={`${ruler} · ${levelLabel}`}
        cardOgeeValue={String(result.totalNumber)}
        cardImageSrc="/images/dynamic/tools/lucky-mobile-number/hero.webp"
        shareUrl={toolUrl}
        shareText={
          isHi
            ? `मेरे मोबाइल नंबर का अंकशास्त्र योग ${result.totalNumber} (${ruler}) निकला। आप भी निशुल्क जाँचें:`
            : `My mobile number numerology total is ${result.totalNumber} (${ruler})! Check yours free:`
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
      <EcosystemPlacements slug="lucky-mobile-number" locale={locale} context="lucky-mobile-number" />
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'}
        subtitle={
          isHi
            ? 'अपने मोबाइल नंबर के साथ वाहन नंबर, बैंक खाता और भाग्यांक भी जाँचें।'
            : 'Explore your vehicle plate, bank account total, Lucky Number, and Life Path together.'
        }
        variant="four-up"
        items={[
          {
            id: 'lucky-vehicle-number',
            name: isHi ? 'शुभ वाहन नंबर' : 'Lucky Vehicle Number',
            description: isHi ? 'अपनी गाड़ी के नंबर प्लेट का अंक और स्वामी ग्रह देखें।' : 'Check the numerology total and planetary ruler of any plate.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: वाहन नंबर' : 'Input: Plate Number',
            href: isHi ? '/hi/tools/lucky-vehicle-number' : '/tools/lucky-vehicle-number',
            imageSrc: '/images/dynamic/tools/vehicle/hero.webp',
          },
          {
            id: 'lucky-bank-account-number',
            name: isHi ? 'शुभ बैंक खाता नंबर' : 'Lucky Bank Account',
            description: isHi ? 'अपने खाता नंबर का वित्तीय अंक और जन्म तिथि तालमेल जानें।' : 'Review your account number total privately (last 4 digits shown).',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: खाता संख्या' : 'Input: Account Digits',
            href: isHi ? '/hi/tools/lucky-bank-account-number' : '/tools/lucky-bank-account-number',
            imageSrc: '/images/dynamic/tools/lucky-bank-account-number/hero.webp',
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
            description: isHi ? 'अपनी जन्म तिथि से मुख्य जीवन उद्देश्य और चरण पढ़ें।' : 'Read your core birth-date purpose alongside your phone number.',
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
            ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये गणनाएँ पारंपरिक अंकशास्त्र सिद्धांतों पर आधारित हैं और पेशेवर सलाह का विकल्प नहीं हैं। महत्वपूर्ण निर्णयों के लिए योग्य विशेषज्ञ से परामर्श लें।'
            : 'For educational and informational purposes only. These calculations are based on traditional numerology principles and should not replace professional advice. Consult qualified experts for important life decisions.'
        }
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
