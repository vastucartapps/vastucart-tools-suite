'use client';

import { EcosystemPlacements } from '@/components/heritage';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { calculateLifePath, getLifePathMeaning } from '@/lib/numerology/life-path';
import { getCelebritiesByLifePath } from '@/lib/data/celebrities';
import { reduce } from '@/lib/numerology/core';
import { toolCategoryPath } from '@/config/routes';
import { loadSharedBirthDate, loadToolInputs } from '@/lib/tools/result-session';
import { LotusFlourish } from '@/components/heritage/HeritageOrnaments';
import { ShareToolOrResult } from '@/components/heritage/ShareToolOrResult';
import { ContinueExploration } from '@/components/heritage/ContinueExploration';
import { LegalDisclaimerBanner } from '@/components/heritage/LegalDisclaimerBanner';
import type { LifePathStoredInputs } from '../LifePathToolForm';

const TOOL_SLUG = 'life-path-number';

const CAREER_IMAGES = [
  '/images/dynamic/life-areas/career.webp',
  '/images/dynamic/accents/sandstone-arch.webp',
  '/images/dynamic/life-areas/wealth.webp',
  '/images/dynamic/accents/temple-pavilion.webp',
  '/images/dynamic/accents/astrolabe-books.webp',
];

const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatReadableDate(iso: string, isHi: boolean): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return isHi ? `${d}/${m}/${y}` : `${String(d).padStart(2, '0')} ${MONTHS_EN[m - 1] ?? m} ${y}`;
}

function computeAge(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number);
  const now = new Date();
  let age = now.getFullYear() - y;
  if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) age -= 1;
  return Math.max(0, age);
}

export default function LifePathResultView({ locale }: { locale: 'en' | 'hi' }) {
  const isHi = locale === 'hi';
  const [dobIso, setDobIso] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = loadToolInputs<LifePathStoredInputs>(TOOL_SLUG);
    setDobIso(saved?.birthDateIso ?? loadSharedBirthDate());
    setReady(true);
  }, []);

  const computed = useMemo(() => {
    if (!dobIso) return null;
    const [y, m, d] = dobIso.split('-').map(Number);
    if (!y || !m || !d) return null;
    const result = calculateLifePath(d, m, y);
    const meaning = getLifePathMeaning(result.lifePathNumber) ?? getLifePathMeaning(4)!;
    const celebs = getCelebritiesByLifePath(result.lifePathNumber);
    const mulank = reduce(d);
    const age = computeAge(dobIso);
    const phase = age <= 28 ? 'youth' : age <= 56 ? 'adult' : 'mature';
    return { day: d, month: m, year: y, result, meaning, celebs, mulank, age, phase };
  }, [dobIso]);

  const toolUrl = isHi
    ? 'https://www.vastucart.in/hi/tools/life-path-number'
    : 'https://www.vastucart.in/tools/life-path-number';

  if (!ready) {
    return (
      <div className="lp-stage" style={{ minHeight: '60vh', padding: '64px 20px', textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>
          {isHi ? 'आपका परिणाम तैयार हो रहा है…' : 'Preparing your reading…'}
        </p>
      </div>
    );
  }

  if (!computed) {
    return (
      <div className="lp-stage" style={{ padding: '32px 16px 64px' }}>
        <div className="lp-empty">
          <h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>
            {isHi ? 'पहले अपनी जन्म तिथि चुनें' : 'Select your birth date first'}
          </h1>
          <p style={{ fontSize: 15, color: 'var(--vc-espresso)', lineHeight: 1.55, margin: '0 0 22px' }}>
            {isHi
              ? 'गोपनीयता के लिए आपकी जन्म तिथि केवल आपके ब्राउज़र में सहेजी जाती है, URL में नहीं।'
              : 'For privacy, your birth date is kept only in your browser session — never in the URL.'}
          </p>
          <Link href="/tools/life-path-number" className="lp-cta" style={{ textDecoration: 'none' }}>
            {isHi ? 'भाग्यांक कैलकुलेटर खोलें →' : 'Open Life Path Calculator →'}
          </Link>
        </div>
      </div>
    );
  }

  const { day, month, year, result, meaning, celebs, mulank, age, phase } = computed;
  const lpNum = result.lifePathNumber;
  const title = meaning.title[locale];
  const activeCelebs = celebs.length > 0
    ? celebs.slice(0, 3).map((c) => ({
        name: isHi ? c.nameHi : c.name,
        profession: isHi ? c.professionHi : c.profession,
      }))
    : meaning.celebrities.slice(0, 3);

  return (
    <div className="lp-stage">
      {/* Full-Bleed Heritage Noir Hero */}
      <section className="lp-hero">
        <img className="lp-hero-bg" src="/images/dynamic/tools/life-path-number/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="lp-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap">
          <div className="lp-hero-in">
            <nav className="vc-crumb lp-no-print" aria-label="Breadcrumb">
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link>
              <span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('numerology')}>{isHi ? 'अंकशास्त्र' : 'Numerology'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools/life-path-number">{isHi ? 'भाग्यांक' : 'Life Path Number'}</Link>
              <span aria-hidden="true">/</span>
              <span>{isHi ? 'आपका पठन' : 'Your Reading'}</span>
            </nav>
            <div className="lp-kicker">{isHi ? 'अंकशास्त्र पठन' : 'Numerology Reading'}</div>
            <h1 className="lp-h1">{isHi ? 'आपका भाग्यांक' : 'Your Path Number'}</h1>
            <p className="lp-sub">
              {isHi
                ? 'आपकी जन्म तिथि पर आधारित संपूर्ण भाग्यांक विश्लेषण — अर्थ, शक्तियाँ, जीवन चरण और व्यावहारिक मार्गदर्शन।'
                : 'A complete numerology reading based on your date of birth, with meaning, strengths, life phases and practical guidance.'}
            </p>
          </div>
        </div>
      </section>

      {/* Jewelry-Grade Brushed-Gold Coin Trust Strip */}
      <div className="vc-trust-strip lp-no-print">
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
              <span>{isHi ? 'पारंपरिक विधि' : 'Traditional method'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Details Analysed Bar */}
      <div className="ts-wrap lp-no-print">
        <div className="lp-dp-bar">
          <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 20, color: 'var(--vc-oxblood)' }}>
            {isHi ? 'विश्लेषित विवरण' : 'Details Analysed'}
          </strong>
          <span className="lp-dp-sep" aria-hidden="true" />
          <span>
            {isHi ? 'जन्म तिथि:' : 'Date of Birth:'}{' '}
            <strong>{formatReadableDate(dobIso!, isHi)}</strong>
          </span>
          <Link href="/tools/life-path-number" className="lp-edit-pill">
            ✎ {isHi ? 'विवरण बदलें' : 'Edit Details'}
          </Link>
        </div>
      </div>

      {/* Hero Reading Card (Ogee Sculptural Seal + Mulank) */}
      <section className="lp-band">
        <div className="ts-wrap">
          <div className="lp-res-hero-card">
            <img className="lp-res-card-bg" src="/images/dynamic/accents/astrolabe-books.webp" alt="" aria-hidden="true" />
            <div className="lp-hero-num-row">
              <div className="lp-ogee-4">
                <svg viewBox="0 0 160 140" aria-hidden="true">
                  <defs>
                    <linearGradient id="lpOgeeRes" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6b2227" />
                      <stop offset="100%" stopColor="#241012" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M80 6 C94 18, 108 21, 124 21 C141 21, 149 36, 151 53 C153 62, 155 68, 157 72 C155 76, 153 82, 151 91 C149 108, 141 123, 124 123 C108 123, 94 126, 80 136 C66 126, 52 123, 36 123 C19 123, 11 108, 9 91 C7 82, 5 76, 3 72 C5 68, 7 62, 9 53 C11 36, 19 21, 36 21 C52 21, 66 18, 80 6 Z"
                    fill="url(#lpOgeeRes)"
                    stroke="#dfbe83"
                    strokeWidth="2.8"
                  />
                  <path d="M52 104c10 7 18 10 28 10s18-3 28-10" fill="none" stroke="#dfbe83" strokeWidth="1.6" strokeLinecap="round" />
                  <circle cx="80" cy="114" r="2.2" fill="#dfbe83" />
                </svg>
                <strong>{lpNum}</strong>
              </div>
              <div>
                <span className="lp-gold-tag">
                  {result.isMasterNumber
                    ? isHi ? 'मास्टर भाग्यांक' : 'Master Life Path Number'
                    : isHi ? 'आपका भाग्यांक' : 'Your Life Path Number'}
                </span>
                <h2 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 44, lineHeight: 1.02, color: 'var(--vc-oxblood)', margin: '2px 0 8px' }}>
                  {title}
                </h2>
                <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.52, color: 'var(--vc-charcoal)' }}>
                  {isHi
                    ? `संपूर्ण जन्म तिथि ${formatReadableDate(dobIso!, true)} के पारंपरिक अंकशास्त्र योग से प्राप्त।`
                    : `Derived from the complete date of birth (${formatReadableDate(dobIso!, false)}) using traditional reduction.`}
                </p>
              </div>
            </div>
            <div className="lp-vdiv" aria-hidden="true" />
            <div style={{ textAlign: 'center' }}>
              <span className="lp-gold-tag">{isHi ? 'आपका मूलांक' : 'Your Mulank (Birth Number)'}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 8, textAlign: 'left' }}>
                <span className="lp-seal" style={{ width: 62, height: 62, fontSize: 28 }}>{mulank}</span>
                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.48, color: 'var(--vc-charcoal)' }}>
                  {isHi
                    ? `केवल जन्म दिन (${day} → ${mulank}) से प्राप्त प्राकृतिक स्वभाव अंक।`
                    : `Derived from your birth day alone (${day} → ${mulank}), reflecting natural personality traits.`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What this means */}
      <section className="lp-band lp-band--rule">
        <div className="ts-wrap lp-meaning-split">
          <div className="lp-left-head">
            <h2>{isHi ? 'इसका अर्थ क्या है' : 'What this means'}</h2>
            <span className="lp-lotus-rule" aria-hidden="true"><LotusFlourish size={22} /></span>
          </div>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: 'var(--vc-charcoal)' }}>
            {meaning.overview[locale]}
          </p>
        </div>
      </section>

      {/* How your number was formed */}
      <section className="lp-band lp-band--rule">
        <div className="ts-wrap">
          <div className="lp-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2>{isHi ? 'आपका अंक कैसे बना' : 'How your number was formed'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <div className="lp-eq-flow">
            <div className="lp-eq-box">
              <small>{isHi ? 'दिन' : 'Day'}</small>
              <strong>{String(day).padStart(2, '0')}</strong>
              <span>{result.calculationSteps.day.steps.join(' → ')}</span>
            </div>
            <span className="lp-eq-op" aria-hidden="true">+</span>
            <div className="lp-eq-box">
              <small>{isHi ? 'माह' : 'Month'}</small>
              <strong>{String(month).padStart(2, '0')}</strong>
              <span>{result.calculationSteps.month.steps.join(' → ')}</span>
            </div>
            <span className="lp-eq-op" aria-hidden="true">+</span>
            <div className="lp-eq-box">
              <small>{isHi ? 'वर्ष' : 'Year'}</small>
              <strong>{year}</strong>
              <span>{result.calculationSteps.year.steps.join(' → ')}</span>
            </div>
            <span className="lp-eq-op" aria-hidden="true">→</span>
            <div className="lp-eq-box is-total">
              <small>{isHi ? 'कुल' : 'Total'}</small>
              <span style={{ display: 'block', fontSize: 13.5, fontWeight: 600, margin: '4px 0' }}>
                {result.dayNumber} + {result.monthNumber} + {result.yearNumber} = {result.calculationSteps.final.sum}
              </span>
              <strong>
                {result.calculationSteps.final.steps.slice(-1)[0]} = <span className="lp-mini-4">{lpNum}</span>
              </strong>
            </div>
          </div>
        </div>
      </section>

      {/* Life Phases Timeline */}
      {meaning.lifePhases && (
        <section className="lp-band lp-band--rule">
          <div className="ts-wrap">
            <div className="lp-sec-head">
              <span className="ln" aria-hidden="true" />
              <h2>{isHi ? 'आपके जीवन के चरण' : 'Your Life Phases'}</h2>
              <span className="ln r" aria-hidden="true" />
            </div>
            <div className="lp-phases-3">
              {(['youth', 'adult', 'mature'] as const).map((key) => {
                const isNow = phase === key;
                const heading =
                  key === 'youth'
                    ? isHi ? 'युवावस्था' : 'Youth Phase'
                    : key === 'adult'
                      ? isHi ? 'प्रमुख वर्ष' : 'Prime Years'
                      : isHi ? 'ज्ञान वर्ष' : 'Wisdom Years';
                const range =
                  key === 'youth' ? (isHi ? '0 – 28 वर्ष' : '0 – 28 years')
                    : key === 'adult' ? (isHi ? '29 – 56 वर्ष' : '29 – 56 years')
                      : (isHi ? '57+ वर्ष' : '57+ years');
                const copy = meaning.lifePhases![key][locale]
                  .replace(/^Early years \(0-28\): /i, '')
                  .replace(/^Prime years \(29-56\): /i, '')
                  .replace(/^Wisdom years \(57\+\): /i, '')
                  .replace(/^प्रारंभिक वर्ष \(0-28\): /i, '')
                  .replace(/^प्रमुख वर्ष \(29-56\): /i, '')
                  .replace(/^ज्ञान वर्ष \(57\+\): /i, '');
                return (
                  <div key={key} className={`lp-phase${isNow ? ' is-now' : ''}`}>
                    <span className="lp-phase-ico" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        {key === 'youth' && <path d="M12 22V10M12 10C12 6 8 4 5 5c0 4 3 6 7 5ZM12 12c0-4 4-6 7-5 0 4-3 6-7 5Z" />}
                        {key === 'adult' && <path d="m3 18 6-9 4 5 3-4 5 8Z" />}
                        {key === 'mature' && <path d="M12 22v-8M12 14c-4 0-7-2-7-6 3 0 6 1 7 4 1-3 4-4 7-4 0 4-3 6-7 6Z" />}
                      </svg>
                    </span>
                    <h3>{heading}</h3>
                    <p style={{ margin: 0, fontSize: 13, lineHeight: 1.48, color: isNow ? 'rgba(248,243,234,0.92)' : 'var(--vc-espresso)' }}>
                      <strong>{range}</strong><br />{copy}
                    </p>
                    {isNow && (
                      <span className="lp-now-pill">
                        {isHi ? `आप यहाँ हैं: आयु ${age}` : `You are here: Age ${age}`}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Strengths / Balanced Stones / Challenges */}
      <section className="lp-band lp-band--rule">
        <div className="ts-wrap">
          <div className="lp-str-frame">
            <div>
              <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 25, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>
                {isHi ? 'आपकी शक्तियाँ' : 'Your Strengths'}
              </h3>
              <ul className="lp-chk-list">
                {meaning.positiveTraits.map((tr) => (
                  <li key={tr.en}><span className="lp-chk-ico" aria-hidden="true">✓</span>{tr[locale]}</li>
                ))}
              </ul>
            </div>
            <div className="lp-str-mid">
              <img src="/images/dynamic/life-areas/health.webp" alt="" loading="lazy" />
            </div>
            <div>
              <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 25, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>
                {isHi ? 'आपकी चुनौतियाँ' : 'Your Challenges'}
              </h3>
              <ul className="lp-chk-list">
                {meaning.negativeTraits.map((tr) => (
                  <li key={tr.en}><span className="lp-chk-ico" aria-hidden="true">⚑</span>{tr[locale]}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Suitable Careers + Compatible With */}
      <section className="lp-band lp-band--rule">
        <div className="ts-wrap lp-cc-grid">
          <div className="lp-panel">
            <h3 className="lp-panel-h">{isHi ? 'उपयुक्त करियर क्षेत्र' : 'Suitable Career Paths'}</h3>
            <div className="lp-careers-5">
              {meaning.careers.slice(0, 5).map((career, i) => (
                <div key={career.en} className="lp-career-tile">
                  <img src={CAREER_IMAGES[i % CAREER_IMAGES.length]} alt="" loading="lazy" />
                  <span>{career[locale]}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lp-panel">
            <h3 className="lp-panel-h">{isHi ? 'अनुकूल अंक' : 'Compatible With'}</h3>
            <p style={{ margin: '-6px 0 12px', fontSize: 12.5, color: '#6e5a49' }}>
              {isHi ? `भाग्यांक ${lpNum} के साथ सहज तालमेल वाले अंक:` : `Numbers that naturally complement Life Path ${lpNum}:`}
            </p>
            <div className="lp-compat-3">
              {meaning.compatibleNumbers.map((cn) => (
                <Link key={cn} href={`/tools/life-path-number/${cn}`} className="lp-compat-tile">
                  <div className="lp-gold-med">{cn}</div>
                  <span>{isHi ? `अंक ${cn} पढ़ें` : `View #${cn}`}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Love & Relationships + Career & Money */}
      {(meaning.loveRelationships || meaning.moneyWork) && (
        <section className="lp-band lp-band--rule">
          <div className="ts-wrap lp-split2">
            {meaning.loveRelationships && (
              <div className="lp-media-card">
                <img src="/images/dynamic/life-areas/love.webp" alt="" loading="lazy" />
                <div>
                  <h3>{isHi ? 'प्रेम और रिश्ते' : 'Love & Relationships'}</h3>
                  <p>{meaning.loveRelationships[locale]}</p>
                </div>
              </div>
            )}
            {meaning.moneyWork && (
              <div className="lp-media-card">
                <img src="/images/dynamic/life-areas/wealth.webp" alt="" loading="lazy" />
                <div>
                  <h3>{isHi ? 'करियर और धन' : 'Career & Money'}</h3>
                  <p>{meaning.moneyWork[locale]}</p>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Famous People + Action Bar + Explore Number X in Detail */}
      <section className="lp-band lp-band--rule">
        <div className="ts-wrap">
          <div className="lp-fam-bar">
            <div className="lp-left-head">
              <h2 style={{ fontSize: 24 }}>{isHi ? 'इस अंक से जुड़े प्रसिद्ध लोग' : 'Famous People with This Number'}</h2>
              <span style={{ fontSize: 11, fontStyle: 'italic', color: '#6e5a49' }}>
                {isHi ? 'केवल उदाहरणात्मक।' : 'Illustrative examples only.'}
              </span>
            </div>
            <div className="lp-fam-3">
              {activeCelebs.map((c) => (
                <div key={c.name} className="lp-fam-item">
                  <span className="lp-fam-ico" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                      <circle cx="12" cy="8" r="4" /><path d="M5 20a7 7 0 0 1 14 0" />
                    </svg>
                  </span>
                  <div>
                    <strong>{c.name}</strong>
                    <span>{c.profession}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lp-act-4 lp-no-print">
            <Link href="/tools/life-path-number" className="lp-act-btn">✎ {isHi ? 'विवरण बदलें' : 'Edit Details'}</Link>
            <Link href="/tools/life-path-number" className="lp-act-btn dark">↻ {isHi ? 'अन्य तिथि जाँचें' : 'Check Another Number'}</Link>
            <a href="#lp-result-share" className="lp-act-btn">{isHi ? 'परिणाम साझा करें' : 'Share Result'}</a>
            <button type="button" className="lp-act-btn" onClick={() => window.print()}>
              {isHi ? 'PDF डाउनलोड' : 'Download PDF'}
            </button>
          </div>

          <div className="lp-guide-strip lp-no-print">
            <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 24, color: 'var(--vc-oxblood)' }}>
              {isHi ? `भाग्यांक ${lpNum} को विस्तार से जानें` : `Explore Number ${lpNum} in Detail`}
            </strong>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--vc-espresso)' }}>
              {isHi
                ? `भाग्यांक ${lpNum} (${title}) के गुण, करियर, रिश्ते और व्यावहारिक सुझावों की पूरी गाइड पढ़ें।`
                : `Read the complete guide to Life Path Number ${lpNum} (${title}), including traits, career, relationships and tips.`}
            </p>
            <Link href={`/tools/life-path-number/${lpNum}`} className="lp-act-btn dark">
              {isHi ? 'गाइड पढ़ें →' : 'Read the Guide →'}
            </Link>
          </div>
        </div>
      </section>

      {/* LOCKED Component 01: Share Result (Option A Mode 2 — NEVER includes DOB!) */}
      <div id="lp-result-share" className="lp-no-print">
        <ShareToolOrResult
          mode="result"
          heading={isHi ? 'अपना पठन साझा करें' : 'Share your reading'}
          subtitle={
            isHi
              ? 'केवल मुख्य भाग्यांक साझा होता है — आपकी जन्म तिथि कभी साझा नहीं होती।'
              : 'Shares your headline Life Path Number only — never your birth date.'
          }
          cardEyebrow="VastuCart"
          cardTitle={isHi ? `भाग्यांक ${lpNum} · ${title}` : `Life Path Number ${lpNum} · ${title}`}
          cardSub={isHi ? 'अंकशास्त्र पठन' : 'Life Path Number Reading'}
          cardOgeeValue={String(lpNum)}
          cardImageSrc="/images/dynamic/tools/life-path-number/hero-wide.webp"
          shareUrl={toolUrl}
          shareText={
            isHi
              ? `मेरा भाग्यांक ${lpNum} (${title}) निकला। आप भी अपना जानें:`
              : `My Life Path Number is ${lpNum} — ${title}. Calculate yours free on VastuCart:`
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
      <div className="lp-no-print">
        <EcosystemPlacements slug="life-path-number" locale={locale} context="life-path-number" />
        <ContinueExploration
          heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'}
          subtitle={
            isHi
              ? 'ये चुने हुए टूल्स आपके भाग्यांक विश्लेषण को और पूर्ण बनाते हैं।'
              : 'These carefully selected tools complement your Life Path Number reading.'
          }
          variant="four-up"
          items={[
            {
              id: 'lo-shu-grid',
              name: isHi ? 'लो शू ग्रिड' : 'Lo Shu Grid',
              description: isHi
                ? 'जन्म तिथि के अंक पैटर्न और जीवन क्षेत्रों पर उनका प्रभाव समझें।'
                : 'Understand the unique number patterns in your birth date and how they influence life areas.',
              categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
              inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
              imageSrc: '/images/dynamic/tools/loshu/hero-board.webp',
              href: isHi ? '/hi/tools/lo-shu-grid' : '/tools/lo-shu-grid',
            },
            {
              id: 'lucky-vehicle-number',
              name: isHi ? 'शुभ वाहन नंबर' : 'Lucky Vehicle Number',
              description: isHi
                ? 'किसी भी भारतीय वाहन नंबर प्लेट का अंकशास्त्र अर्थ जानें।'
                : 'Check the numerology meaning and ruling planet of any Indian vehicle registration plate.',
              categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
              inputLabel: isHi ? 'इनपुट: वाहन नंबर' : 'Input: Plate Number',
              imageSrc: '/images/dynamic/tools/vehicle/hero.webp',
              href: isHi ? '/hi/tools/lucky-vehicle-number' : '/tools/lucky-vehicle-number',
            },
            {
              id: 'house-number',
              name: isHi ? 'मकान नंबर जांच' : 'House Number Check',
              description: isHi
                ? 'अपने घर के नंबर का वास्तु और अंकशास्त्र संतुलन समझें।'
                : 'Check the Vastu and numerology harmony of your address.',
              categoryLabel: isHi ? 'श्रेणी: वास्तु' : 'Category: Vastu',
              inputLabel: isHi ? 'इनपुट: मकान नंबर' : 'Input: House Number',
              imageSrc: '/images/dynamic/reusable/related/vastu-compass.webp',
              href: isHi ? '/hi/tools/house-number' : '/tools/house-number',
            },
            {
              id: 'chaldean-numerology',
              name: isHi ? 'कैल्डियन नाम अंक' : 'Chaldean Name Number',
              description: isHi
                ? 'अपने नाम का संख्यात्मक मान और जीवन मार्ग से संबंध जानें।'
                : 'Explore the numerical value of your name and its alignment with your Life Path.',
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
