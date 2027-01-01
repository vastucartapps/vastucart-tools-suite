'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import {
  calculateLuckyNumbers,
  getNumberCompatibility,
  getNumberMeaning,
} from '@/lib/numerology/lucky-number';
import { digitsOf, reduce } from '@/lib/numerology/core';
import { getCelebritiesByMulank } from '@/lib/data/celebrities';
import { loadToolInputs } from '@/lib/tools/result-session';
import {
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish, EcosystemPlacements } from '@/components/heritage';
import { downloadLuckyNumbersCardPng } from './lucky-card-png';

function formatDob(iso: string, locale: 'en' | 'hi'): string {
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return iso;
  const [y, m, d] = parts;
  return new Date(y, m - 1, d).toLocaleDateString(locale === 'hi' ? 'hi-IN' : 'en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

interface Props {
  locale: 'en' | 'hi';
}

export function LuckyNumberResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [dobIso, setDobIso] = useState<string | null>(null);
  const [showAllDates, setShowAllDates] = useState(false);
  const [checkInput, setCheckInput] = useState('');

  useEffect(() => {
    const stored = loadToolInputs<{ dateOfBirth?: string }>('lucky-number');
    if (stored?.dateOfBirth && /^\d{4}-\d{2}-\d{2}$/.test(stored.dateOfBirth)) {
      setDobIso(stored.dateOfBirth);
    }
    setReady(true);
  }, []);

  const computed = useMemo(() => {
    if (!dobIso) return null;
    const [y, m, d] = dobIso.split('-').map(Number);
    const result = calculateLuckyNumbers(d, m, y);
    const celebs = getCelebritiesByMulank(result.birthDayNumber);
    return { result, celebs, formattedDob: formatDob(dobIso, locale) };
  }, [dobIso, locale]);

  // Live "Check another number or date" (09-tools-suite.md T5 item 8)
  const checked = useMemo(() => {
    if (!computed) return null;
    const raw = checkInput.trim();
    if (!raw) return null;
    const digits = digitsOf(raw);
    if (!digits) return { error: true as const };
    const sum = [...digits].reduce((s, ch) => s + Number(ch), 0);
    if (sum <= 0) return { error: true as const };
    const num = reduce(sum);
    const compat = getNumberCompatibility(computed.result.lifePathNumber, num);
    return { error: false as const, raw, sum, num, compat };
  }, [checkInput, computed]);

  if (!ready) {
    return (
      <div className="ln-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>
          {isHi ? 'आपके शुभ अंक निकाले जा रहे हैं…' : 'Preparing your lucky numbers…'}
        </p>
      </div>
    );
  }

  if (!computed) {
    return (
      <div className="ln-stage" style={{ padding: '40px 16px 72px' }}>
        <div className="ln-empty">
          <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}>
            <LotusFlourish size={32} />
          </span>
          <h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 34, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>
            {isHi ? 'पहले अपनी जन्म तिथि चुनें' : 'There is no result here yet'}
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--vc-charcoal)', margin: '0 0 22px' }}>
            {isHi
              ? 'गोपनीयता के लिए आपकी जन्म तिथि केवल इसी टैब में रहती है। अपना शुभ अंक विश्लेषण पाने के लिए कैलकुलेटर खोलें।'
              : 'Enter your birth date on the tool page to view your personal lucky numbers privately on this device.'}
          </p>
          <Link href="/tools/lucky-number" className="ln-cta vc-cta-btn" style={{ textDecoration: 'none' }}>
            {isHi ? 'शुभ अंक कैलकुलेटर खोलें →' : 'Open Lucky Number Tool →'}
          </Link>
        </div>
      </div>
    );
  }

  const { result, celebs, formattedDob } = computed;
  const luckyDateSet = new Set(result.luckyDates);
  const primaryDateSet = new Set(
    Array.from({ length: 31 }, (_, i) => i + 1).filter((d) =>
      result.primaryLuckyNumbers.includes(reduce(d))
    )
  );
  const visibleDateList = showAllDates ? result.luckyDates : result.luckyDates.slice(0, 8);
  const hiddenCount = Math.max(0, result.luckyDates.length - 8);
  const toolUrl = isHi
    ? 'https://www.vastucart.in/hi/tools/lucky-number'
    : 'https://www.vastucart.in/tools/lucky-number';
  const currentYear = new Date().getFullYear();

  return (
    <div className="ln-stage">
      {/* Full-Width Result Hero */}
      <section className="ln-hero">
        <img className="ln-hero-bg" src="/images/dynamic/tools/lucky-number/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="ln-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap ln-hero-in">
          <div className="ln-hero-copy">
            <nav className="vc-crumb ln-no-print" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools/lucky-number">{isHi ? 'शुभ अंक' : 'Lucky Number'}</Link>
              <span aria-hidden="true">/</span>
              <span>{isHi ? 'परिणाम' : 'Result'}</span>
            </nav>
            <p className="ln-eye">{isHi ? 'व्यक्तिगत अंकशास्त्र परिणाम' : 'Personal Lucky Numbers'}</p>
            <h1 className="ln-h1">{isHi ? 'आपके शुभ अंक' : 'Your Lucky Numbers'}</h1>
            <p className="ln-sub">
              {isHi
                ? `${result.rulingPlanet.hi} के प्रभाव पर आधारित आपके मुख्य अंक, 1–31 शुभ तारीख कैलेंडर, दिन, महीने और पर्सनल ईयर चक्र।`
                : `Ruled by ${result.rulingPlanet.en} — your core lucky digits, 1–31 calendar dates, auspicious days, months, and Personal Year guide.`}
            </p>
          </div>
        </div>
      </section>

      {/* Reading Prepared For Bar */}
      <div className="ln-dp-bar ln-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 12px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--vc-gold-aa)' }}>
            {isHi ? 'जन्म तिथि:' : 'Date of Birth:'}
          </span>
          <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 20, color: 'var(--vc-oxblood)' }}>
            {formattedDob}
          </strong>
        </div>
        <Link href="/tools/lucky-number" style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--vc-oxblood)', textDecoration: 'none', borderBottom: '1.5px solid var(--vc-champagne)', paddingBottom: 2 }}>
          {isHi ? 'तिथि बदलें / दूसरी जांच करें →' : 'Edit date / Try another →'}
        </Link>
      </div>

      {/* 1. Primary Lucky Numbers (Mughal Arch Medallions) */}
      <section className="ln-band" aria-labelledby="ln-prim-h">
        <div className="ln-in">
          <div className="ln-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="ln-prim-h">{isHi ? 'आपके प्राथमिक शुभ अंक' : 'Your Primary Lucky Numbers'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="ln-sec-sub">
            {isHi
              ? 'ये आपके मूलांक (जन्म दिन) और भाग्यांक (पूरी जन्म तिथि) से बने सबसे शक्तिशाली अंक हैं।'
              : 'Your two foundational power numbers derived from your Birth Day (Mulank) and Life Path (Bhagyank).'}
          </p>

          <div className="ln-primary-grid">
            {result.primaryLuckyNumbers.map((num) => {
              const m = getNumberMeaning(num);
              return (
                <article key={num} className="ln-primary-card">
                  <div className="ln-arch">
                    <img src={`/images/dynamic/numbers/num-${num}.webp`} alt={String(num)} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <span className="ln-tag">
                      {m ? `${m.planet[locale]} · ${m.element[locale]}` : `${isHi ? 'अंक' : 'Number'} ${num}`}
                    </span>
                    <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 30, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '8px 0 6px', lineHeight: 1.08 }}>
                      {isHi ? `शुभ अंक ${num}` : `Lucky Number ${num}`}
                    </h3>
                    {m && (
                      <p style={{ margin: 0, fontSize: 14, lineHeight: 1.54, color: 'var(--vc-charcoal)' }}>
                        {m.significance[locale]}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Your Core Numbers (4-up) */}
      <section className="ln-band" aria-labelledby="ln-core-h">
        <div className="ln-in">
          <div className="ln-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="ln-core-h">{isHi ? 'आपके मुख्य अंक' : 'Your Core Numbers'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <div className="ln-4col">
            <div className="ln-core-card">
              <div>
                <div className="ln-prof-lbl">{isHi ? 'भाग्यांक' : 'Life Path'}</div>
                <div style={{ fontSize: 12.5, color: 'var(--vc-espresso)' }}>{isHi ? 'संपूर्ण जन्म तिथि' : 'Full birth date'}</div>
              </div>
              <span className="ln-seal">{result.lifePathNumber}</span>
            </div>
            <div className="ln-core-card">
              <div>
                <div className="ln-prof-lbl">{isHi ? 'मूलांक' : 'Birth Day'}</div>
                <div style={{ fontSize: 12.5, color: 'var(--vc-espresso)' }}>{isHi ? 'जन्म दिन अंक' : 'Mulank vibration'}</div>
              </div>
              <span className="ln-seal">{result.birthDayNumber}</span>
            </div>
            <div className="ln-core-card">
              <div>
                <div className="ln-prof-lbl">{isHi ? `पर्सनल ईयर ${currentYear}` : `Personal Year ${currentYear}`}</div>
                <div style={{ fontSize: 12.5, color: 'var(--vc-espresso)' }}>{isHi ? 'इस वर्ष की ऊर्जा' : 'Active yearly cycle'}</div>
              </div>
              <span className="ln-seal">{result.personalYearNumber}</span>
            </div>
            <div className="ln-core-card">
              <div>
                <div className="ln-prof-lbl">{isHi ? 'पर्सनल मंथ' : 'Personal Month'}</div>
                <div style={{ fontSize: 12.5, color: 'var(--vc-espresso)' }}>{isHi ? 'इस माह की ऊर्जा' : 'Current monthly cycle'}</div>
              </div>
              <span className="ln-seal">{result.personalMonthNumber}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Secondary Lucky Numbers + 4. Cosmic Profile */}
      <section className="ln-band" aria-labelledby="ln-prof-h">
        <div className="ln-in">
          {result.secondaryLuckyNumbers.length > 0 && (
            <div style={{ marginBottom: 28 }}>
              <div className="ln-sec-head">
                <span className="ln" aria-hidden="true" />
                <h2>{isHi ? 'द्वितीयक सहायक अंक' : 'Secondary Lucky Numbers'}</h2>
                <span className="ln r" aria-hidden="true" />
              </div>
              <div className="ln-sec-grid">
                {result.secondaryLuckyNumbers.map((num) => {
                  const m = getNumberMeaning(num);
                  return (
                    <div key={num} className="ln-sec-chip">
                      <span className="ln-seal">{num}</span>
                      <div>
                        <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 20, color: 'var(--vc-oxblood)', display: 'block', lineHeight: 1.15 }}>
                          {m ? m.planet[locale] : `${isHi ? 'अंक' : 'Number'} ${num}`}
                        </strong>
                        <span style={{ fontSize: 12.5, color: 'var(--vc-espresso)' }}>
                          {m ? m.element[locale] : ''}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="ln-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="ln-prof-h">{isHi ? 'आपका ग्रहीय प्रोफ़ाइल' : 'Your Cosmic Profile'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <div className="ln-profile-grid">
            <div className="ln-prof-card">
              <div className="ln-prof-lbl">{isHi ? 'शासक ग्रह' : 'Ruling Planet'}</div>
              <div className="ln-prof-val">{result.rulingPlanet[locale]}</div>
            </div>
            <div className="ln-prof-card">
              <div className="ln-prof-lbl">{isHi ? 'तत्व' : 'Element'}</div>
              <div className="ln-prof-val">{result.luckyElement[locale]}</div>
            </div>
            <div className="ln-prof-card">
              <div className="ln-prof-lbl">{isHi ? 'शुभ दिशा' : 'Direction'}</div>
              <div className="ln-prof-val">{result.luckyDirection[locale]}</div>
            </div>
            <div className="ln-prof-card">
              <div className="ln-prof-lbl">{isHi ? 'पारंपरिक रत्न' : 'Gemstone'}</div>
              <div className="ln-prof-val">{result.luckyGemstone[locale]}</div>
            </div>
            <div className="ln-prof-card">
              <div className="ln-prof-lbl">{isHi ? 'शुभ धातु' : 'Metal'}</div>
              <div className="ln-prof-val">{result.luckyMetal[locale]}</div>
            </div>
            <div className="ln-prof-card">
              <div className="ln-prof-lbl">{isHi ? 'मित्र ग्रह' : 'Friendly Planets'}</div>
              <div className="ln-prof-val" style={{ fontSize: 19 }}>
                {result.friendlyPlanets.map((p) => p[locale]).join(' · ')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive 1–31 Lucky Dates Calendar + Days, Months & 6. Time Slots */}
      <section className="ln-band" aria-labelledby="ln-cal-h">
        <div className="ln-in">
          <div className="ln-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="ln-cal-h">{isHi ? 'माह की शुभ तिथियाँ (1–31 कैलेंडर)' : 'Lucky Dates Calendar (1–31)'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="ln-sec-sub">
            {isHi
              ? 'गहरे महरून दिन आपके प्राथमिक शुभ अंक से, और सुनहरे दिन सहायक अंक से जुड़े हैं।'
              : 'Deep oxblood dates match your primary lucky numbers; warm gold dates match your supportive secondary numbers.'}
          </p>

          <div className="ln-cal-grid" role="list" aria-label={isHi ? '1 से 31 शुभ तारीख कैलेंडर' : 'Lucky dates of the month'}>
            {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
              const isPrim = primaryDateSet.has(day);
              const isLck = luckyDateSet.has(day);
              return (
                <div
                  key={day}
                  role="listitem"
                  className={`ln-day-cell${isPrim ? ' is-primary' : isLck ? ' is-lucky' : ''}`}
                  aria-label={`${day}${isPrim ? (isHi ? ' — प्राथमिक शुभ' : ' — primary lucky') : isLck ? (isHi ? ' — शुभ' : ' — lucky') : ''}`}
                >
                  <span>{day}</span>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 18 }}>
            {visibleDateList.map((d) => (
              <span key={d} className={`ln-pill${primaryDateSet.has(d) ? ' ln-pill--dark' : ''}`}>{d}</span>
            ))}
            {hiddenCount > 0 && !showAllDates && (
              <button type="button" className="ln-pill" style={{ cursor: 'pointer', background: '#fcf8f0' }} onClick={() => setShowAllDates(true)}>
                {isHi ? `+${hiddenCount} और देखें` : `+${hiddenCount} more`}
              </button>
            )}
          </div>

          <div className="ln-3col" style={{ marginTop: 24 }}>
            <div className="ln-prof-card">
              <div className="ln-prof-lbl">{isHi ? 'शुभ दिन (सप्ताह)' : 'Lucky Days of Week'}</div>
              <div className="ln-chip-row">
                {result.luckyDaysOfWeek.map((d) => (
                  <span key={d.en} className="ln-pill ln-pill--dark">{d[locale]}</span>
                ))}
              </div>
            </div>
            <div className="ln-prof-card">
              <div className="ln-prof-lbl">{isHi ? 'शुभ महीने' : 'Lucky Months'}</div>
              <div className="ln-chip-row">
                {result.luckyMonths.map((m) => (
                  <span key={m.month} className="ln-pill">{m.name[locale]}</span>
                ))}
              </div>
            </div>
            <div className="ln-prof-card">
              <div className="ln-prof-lbl">{isHi ? 'अनुकूल समय स्लॉट' : 'Auspicious Time Slots'}</div>
              <div className="ln-chip-row">
                {result.luckyTimeSlots.map((slot) => (
                  <span key={slot.en} className="ln-pill">{slot[locale]}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Personal Year & Personal Month */}
      <section className="ln-band" aria-labelledby="ln-yr-h">
        <div className="ln-in ln-2col">
          <div className="ln-year-card">
            <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#f0d7a0' }}>
              {isHi ? `${currentYear} · आपका पर्सनल ईयर` : `${currentYear} · Your Personal Year`}
            </div>
            <h2 id="ln-yr-h" style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 36, fontWeight: 700, color: '#fdf6e8', margin: '6px 0 10px' }}>
              {isHi ? `वर्ष अंक ${result.personalYearNumber}` : `Year Number ${result.personalYearNumber}`}
            </h2>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: '#f1e3c9' }}>
              {result.currentYearFocus[locale]}
            </p>
          </div>

          <div className="ln-prof-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '26px 28px' }}>
            <div className="ln-prof-lbl">{isHi ? 'इस माह का चक्र (Personal Month)' : 'This Month (Personal Month)'}</div>
            <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 34, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '6px 0 10px' }}>
              {isHi ? `माह अंक ${result.personalMonthNumber}` : `Month Number ${result.personalMonthNumber}`}
            </h3>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: 'var(--vc-charcoal)' }}>
              {result.currentMonthFocus[locale]}
            </p>
          </div>
        </div>
      </section>

      {/* 8. Interactive Check Another Number or Date (T5 Spec Item 8) */}
      <section className="ln-band ln-no-print" aria-labelledby="ln-chk-h">
        <div className="ln-in">
          <div className="ln-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="ln-chk-h">{isHi ? 'कोई भी संख्या या तारीख जाँचें' : 'Check Another Number or Date'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="ln-sec-sub">
            {isHi
              ? 'कोई भी अंक (1–9), घर/वाहन/फ़ोन नंबर या तारीख दर्ज करें और तुरंत देखें कि वह आपके भाग्यांक के साथ अनुकूल है या नहीं।'
              : 'Type any digit (1–9), multi-digit number, or date to see immediately whether it is Harmonious, Neutral, or Challenging for you.'}
          </p>
          <div style={{ maxWidth: 460, margin: '0 auto' }}>
            <input
              type="text"
              className="ln-checker-input"
              value={checkInput}
              onChange={(e) => setCheckInput(e.target.value)}
              placeholder={isHi ? 'जैसे: 7, 108, या 24/08/2027' : 'e.g. 7, 108, or 24/08/2027'}
              aria-label={isHi ? 'जांचने के लिए संख्या या तारीख' : 'Number or date to check'}
            />
            {checked && checked.error && (
              <p className="ln-error" style={{ textAlign: 'center', marginTop: 10 }}>
                {isHi ? 'कृपया कोई मान्य संख्या या तारीख दर्ज करें।' : 'Please enter a number or a date.'}
              </p>
            )}
            {checked && !checked.error && (
              <div className="ln-verdict-box" aria-live="polite">
                <span className={`ln-pill${checked.compat.status === 'harmonious' ? ' ln-pill--dark' : ''}`}>
                  {checked.compat.status === 'harmonious'
                    ? (isHi ? 'अनुकूल (Harmonious)' : 'Harmonious')
                    : checked.compat.status === 'challenging'
                    ? (isHi ? 'चुनौतीपूर्ण (Challenging)' : 'Challenging')
                    : (isHi ? 'संतुलित (Neutral)' : 'Neutral')}
                </span>
                <p style={{ margin: '10px 0 4px', fontFamily: 'var(--vc-font-serif)', fontSize: 22, fontWeight: 700, color: 'var(--vc-oxblood)' }}>
                  {checked.raw} → {isHi ? `अंक ${checked.num}` : `Reduces to ${checked.num}`}
                </p>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.54, color: 'var(--vc-charcoal)' }}>
                  {checked.compat.description[locale]}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 9. Numbers to Use Sparingly + 10. Famous People with Same Birth Day */}
      <section className="ln-band" aria-labelledby="ln-avoid-h">
        <div className="ln-in">
          <div className="ln-avoid-card">
            <h2 id="ln-avoid-h" style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 26, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '0 0 8px' }}>
              {isHi ? 'सावधानी से उपयोग करने योग्य अंक' : 'Numbers to Avoid or Use Sparingly'}
            </h2>
            <p style={{ margin: '0 0 12px', fontSize: 14, color: 'var(--vc-espresso)' }}>
              {isHi
                ? `ये अंक आपके स्वामी ग्रह के विरोधी ग्रहों (${result.enemyPlanets.map((p) => p[locale]).join(', ')}) से जुड़े हैं। इनसे डरने की आवश्यकता नहीं है — बस बड़े निर्णयों में इन्हें अपनी प्राथमिकता न बनाएं।`
                : `Associated with planets in tension with your ruler (${result.enemyPlanets.map((p) => p[locale]).join(', ')}). Never fear these numbers — simply prefer your primary picks when you have a free choice.`}
            </p>
            {result.avoidNumbers.length > 0 ? (
              <div className="ln-chip-row">
                {result.avoidNumbers.map((n) => {
                  const m = getNumberMeaning(n);
                  return (
                    <span key={n} className="ln-pill" style={{ background: '#fcf8f0' }}>
                      {n}{m ? ` · ${m.planet[locale]}` : ''}
                    </span>
                  );
                })}
              </div>
            ) : (
              <p style={{ margin: 0, fontSize: 14, color: 'var(--vc-oxblood)', fontWeight: 600 }}>
                {isHi ? 'आपकी जन्म तिथि में कोई विशेष विरोधी अंक नहीं है।' : 'No strong conflicting digits appear for your combination.'}
              </p>
            )}
          </div>

          {celebs.length > 0 && (
            <div style={{ marginTop: 24 }}>
              <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 24, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '0 0 12px', textAlign: 'center' }}>
                {isHi ? `मूलांक ${result.birthDayNumber} वाले प्रसिद्ध व्यक्ति` : `Famous People with Birth Day Number ${result.birthDayNumber}`}
              </h3>
              <div className="ln-fam-grid">
                {celebs.slice(0, 4).map((c) => (
                  <div key={c.name} className="ln-fam-item">
                    <span className="ln-seal" style={{ width: 38, height: 38, minWidth: 38, fontSize: 15 }}>
                      {result.birthDayNumber}
                    </span>
                    <div>
                      <strong style={{ display: 'block', fontSize: 14.5, color: 'var(--vc-oxblood)' }}>
                        {isHi ? c.nameHi : c.name}
                      </strong>
                      <span style={{ fontSize: 12, fontStyle: 'italic', color: '#6e5a49' }}>
                        {isHi ? c.professionHi : c.profession}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Action Buttons (incl. 1080×1350 PNG Card!) */}
      <div className="ln-act-row ln-no-print">
        <button
          type="button"
          className="ln-act-btn dark"
          onClick={() => downloadLuckyNumbersCardPng(result, formattedDob, locale)}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          <span>{isHi ? 'शुभ अंक कार्ड डाउनलोड करें (PNG)' : 'Download Lucky Numbers Card (PNG)'}</span>
        </button>
        <button type="button" className="ln-act-btn" onClick={() => window.print()}>
          {isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}
        </button>
        <Link href="/tools/lucky-number" className="ln-act-btn">
          {isHi ? 'दूसरी जन्म तिथि जाँचें →' : 'Try Another Date →'}
        </Link>
      </div>

      {/* LOCKED Component 01: Share Result (Mode 2) */}
      <ShareToolOrResult
        mode="result"
        heading={isHi ? 'अपना परिणाम साझा करें' : 'Share Your Result'}
        subtitle={
          isHi
            ? `मेरे प्राथमिक शुभ अंक: ${result.primaryLuckyNumbers.join(' और ')} (${result.rulingPlanet.hi})।`
            : `My primary lucky numbers are ${result.primaryLuckyNumbers.join(' & ')} (${result.rulingPlanet.en}).`
        }
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'मेरे शुभ अंक' : 'My Lucky Numbers'}
        cardSub={`${result.rulingPlanet[locale]} · ${result.luckyDaysOfWeek.map((d) => d[locale]).join(', ')}`}
        cardOgeeValue={String(result.birthDayNumber)}
        cardImageSrc="/images/dynamic/tools/lucky-number/hero-wide.webp"
        shareUrl={toolUrl}
        shareText={
          isHi
            ? `मेरी जन्म तिथि के अनुसार मेरे प्राथमिक शुभ अंक ${result.primaryLuckyNumbers.join(' व ')} (${result.rulingPlanet.hi}) हैं। आप भी जानें:`
            : `My lucky numbers by date of birth are ${result.primaryLuckyNumbers.join(' & ')} (${result.rulingPlanet.en})! Find yours free:`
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
      <EcosystemPlacements slug="lucky-number" locale={locale} context="lucky-number" />
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'}
        subtitle={
          isHi
            ? 'अपने शुभ अंकों को भाग्यांक, शुभ रंग, मोबाइल नंबर और लो शू ग्रिड के साथ जोड़कर देखें।'
            : 'Pair your lucky numbers with Life Path, Lucky Colour, Lucky Mobile Number, and Lo Shu Grid.'
        }
        variant="four-up"
        items={[
          {
            id: 'life-path-number',
            name: isHi ? 'भाग्यांक (Life Path)' : 'Life Path Number',
            description: isHi ? 'जन्म तिथि से अपना मुख्य जीवन उद्देश्य और चरण पढ़ें।' : 'Read your core birth-date purpose and long-term themes.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
            href: isHi ? '/hi/tools/life-path-number' : '/tools/life-path-number',
            imageSrc: '/images/dynamic/tools/life-path-number/hero.webp',
          },
          {
            id: 'lucky-color',
            name: isHi ? 'शुभ रंग (Lucky Colour)' : 'Lucky Colour',
            description: isHi ? 'वस्त्र, घर और कार्यस्थल के लिए व्यक्तिगत शुभ रंग पैलेट।' : 'Discover primary shades, 7-day picks & live outfit/room previews.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि + नाम' : 'Input: DOB + Name',
            href: isHi ? '/hi/tools/lucky-color' : '/tools/lucky-color',
            imageSrc: '/images/dynamic/tools/lucky-color/hero.webp',
          },
          {
            id: 'lucky-mobile-number',
            name: isHi ? 'शुभ मोबाइल नंबर' : 'Lucky Mobile Number',
            description: isHi ? 'अपने 10-अंकों के मोबाइल नंबर की जन्म तिथि से अनुकूलता।' : 'Check your 10-digit mobile total and compare two SIM options.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: मोबाइल नंबर' : 'Input: Phone Digits',
            href: isHi ? '/hi/tools/lucky-mobile-number' : '/tools/lucky-mobile-number',
            imageSrc: '/images/dynamic/tools/lucky-mobile-number/hero.webp',
          },
          {
            id: 'lo-shu-grid',
            name: isHi ? 'लो शू ग्रिड (Lo Shu)' : 'Lo Shu Grid',
            description: isHi ? 'अपनी जन्म तिथि का 3×3 चार्ट, तीर और उपाय देखें।' : 'Explore your 3×3 birth-date grid, arrows & missing-number guide.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
            href: isHi ? '/hi/tools/lo-shu-grid' : '/tools/lo-shu-grid',
            imageSrc: '/images/dynamic/tools/loshu/hero-board.webp',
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
            ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये गणनाएँ पारंपरिक अंकशास्त्र सिद्धांतों पर आधारित हैं और पेशेवर सलाह का विकल्प नहीं हैं।'
            : 'For educational and informational purposes only. These calculations are based on traditional numerology principles and should not replace professional advice.'
        }
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
