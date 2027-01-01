'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { calculateLuckyColors, type ColorInfo } from '@/lib/numerology/lucky-color';
import { loadToolInputs } from '@/lib/tools/result-session';
import {
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish, EcosystemPlacements } from '@/components/heritage';
import { ColourContextPreview } from './ColourContextPreview';
import { downloadPaletteCardPng } from './palette-card-png';

function formatBirthDate(iso: string, locale: 'en' | 'hi'): string {
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return iso;
  const [y, m, d] = parts;
  return new Date(y, m - 1, d).toLocaleDateString(locale === 'hi' ? 'hi-IN' : 'en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function HexCopyChip({
  hex,
  copyKey,
  copiedKey,
  onCopy,
  isHi,
}: {
  hex: string;
  copyKey: string;
  copiedKey: string | null;
  onCopy: (hex: string, key: string) => void;
  isHi: boolean;
}) {
  const isCopied = copiedKey === copyKey;
  return (
    <button
      type="button"
      className="lc-hex-btn"
      onClick={() => onCopy(hex, copyKey)}
      aria-label={isHi ? `${hex} कॉपी करें` : `Copy colour code ${hex}`}
    >
      <span>{isCopied ? (isHi ? 'कॉपी!' : 'Copied!') : hex}</span>
      {!isCopied && (
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      )}
    </button>
  );
}

interface Props {
  locale: 'en' | 'hi';
}

export function LuckyColorResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState<{ dateOfBirth: string; fullName: string } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const stored = loadToolInputs<{ dateOfBirth?: string; fullName?: string }>('lucky-color');
    const dob = stored?.dateOfBirth?.trim() || '';
    const name = stored?.fullName?.trim() || '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(dob) && name && /[a-zA-Z]/.test(name)) {
      setSaved({ dateOfBirth: dob, fullName: name });
    }
    setReady(true);
  }, []);

  const result = useMemo(() => {
    if (!saved) return null;
    return calculateLuckyColors(saved.dateOfBirth, saved.fullName);
  }, [saved]);

  const handleCopyHex = (hex: string, key: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1500);
  };

  if (!ready) {
    return (
      <div className="lc-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>
          {isHi ? 'आपका रंग पैलेट तैयार हो रहा है…' : 'Preparing your lucky colour reading…'}
        </p>
      </div>
    );
  }

  if (!result || !saved) {
    return (
      <div className="lc-stage" style={{ padding: '40px 16px 72px' }}>
        <div className="lc-empty">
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
            {isHi ? 'पहले अपनी जन्म तिथि और नाम दर्ज करें' : 'Enter Your Birth Details First'}
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--vc-charcoal)', margin: '0 0 22px' }}>
            {isHi
              ? 'गोपनीयता के लिए आपका विवरण केवल इसी टैब में रहता है। नया रंग विश्लेषण पाने के लिए कैलकुलेटर पर वापस जाएँ।'
              : 'For privacy, your birth date and name stay only in this browser tab. Return to the calculator to build your lucky colour palette.'}
          </p>
          <Link href="/tools/lucky-color" className="lc-cta vc-cta-btn" style={{ textDecoration: 'none' }}>
            {isHi ? 'शुभ रंग कैलकुलेटर खोलें →' : 'Open Lucky Colour Calculator →'}
          </Link>
        </div>
      </div>
    );
  }

  const toolUrl = isHi
    ? 'https://www.vastucart.in/hi/tools/lucky-color'
    : 'https://www.vastucart.in/tools/lucky-color';
  const currentYear = new Date().getFullYear();

  const lifeAreas: Array<{ key: string; title: string; subtitle: string; colors: ColorInfo[] }> = [
    {
      key: 'success',
      title: isHi ? 'सफलता और करियर' : 'Success & Career',
      subtitle: isHi ? 'महत्वपूर्ण बैठकें, साक्षात्कार और नेतृत्व' : 'Meetings, interviews & leadership',
      colors: result.colorsForSuccess,
    },
    {
      key: 'health',
      title: isHi ? 'स्वास्थ्य और ऊर्जा' : 'Health & Vitality',
      subtitle: isHi ? 'संतुलन, आराम और दैनिक स्फूर्ति' : 'Balance, calm & daily energy',
      colors: result.colorsForHealth,
    },
    {
      key: 'wealth',
      title: isHi ? 'धन और समृद्धि' : 'Wealth & Prosperity',
      subtitle: isHi ? 'वित्तीय निर्णय और व्यापारिक कार्य' : 'Financial decisions & ventures',
      colors: result.colorsForWealth,
    },
    {
      key: 'relationships',
      title: isHi ? 'प्रेम और संबंध' : 'Love & Relationships',
      subtitle: isHi ? 'सामंजस्य, संवाद और सौहार्द' : 'Harmony, warmth & connection',
      colors: result.colorsForRelationships,
    },
  ];

  const primaryListText = result.primaryLuckyColors.map((c) => c.name[locale]).join(', ');

  return (
    <div className="lc-stage">
      {/* Full-Width Result Hero */}
      <section className="lc-hero">
        <img
          className="lc-hero-bg"
          src="/images/dynamic/tools/lucky-color/hero.webp"
          alt=""
          aria-hidden="true"
        />
        <div className="lc-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap lc-hero-in">
          <div className="lc-hero-copy">
            <nav className="vc-crumb lc-no-print" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools/lucky-color">{isHi ? 'शुभ रंग' : 'Lucky Colour'}</Link>
              <span aria-hidden="true">/</span>
              <span>{isHi ? 'परिणाम' : 'Result'}</span>
            </nav>

            <p className="lc-eye">{isHi ? 'व्यक्तिगत रंग विश्लेषण' : 'Personal Colour Reading'}</p>
            <h1 className="lc-h1">{isHi ? 'आपके शुभ रंग' : 'Your Lucky Colours'}</h1>
            <p className="lc-sub">
              {isHi
                ? `${result.rulingPlanet.hi} के प्रभाव पर आधारित दैनिक जीवन, घर और कार्यस्थल का व्यक्तिगत रंग पैलेट।`
                : `A tailored Vedic colour guide ruled by ${result.rulingPlanet.en} for everyday wear, home spaces, and work.`}
            </p>
          </div>
        </div>
      </section>

      {/* Reading Prepared For Bar */}
      <div className="lc-dp-bar lc-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--vc-gold-aa)' }}>
            {isHi ? 'परिणाम तैयार:' : 'Reading prepared for:'}
          </span>
          <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 21, color: 'var(--vc-oxblood)' }}>
            {result.fullName}
          </strong>
          <span className="lc-dp-sep" style={{ color: 'var(--vc-champagne)' }} aria-hidden="true">·</span>
          <span style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--vc-espresso)' }}>
            {formatBirthDate(result.dateOfBirth, locale)}
          </span>
        </div>
        <Link
          href="/tools/lucky-color"
          style={{
            fontSize: 13.5,
            fontWeight: 700,
            color: 'var(--vc-oxblood)',
            textDecoration: 'none',
            borderBottom: '1.5px solid var(--vc-champagne)',
            paddingBottom: 2,
          }}
        >
          {isHi ? 'विवरण बदलें / पुनः जाँचें →' : 'Edit details / Try another →'}
        </Link>
      </div>

      {/* Your Core Numbers (4-up) */}
      <section className="lc-band" aria-labelledby="lc-nums-h">
        <div className="lc-in">
          <div className="lc-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="lc-nums-h">{isHi ? 'आपके मुख्य अंक' : 'Your Numbers'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="lc-sec-sub">
            {isHi
              ? 'आपका रंग पैलेट आपके मूलांक और शासक ग्रह से तय होता है, साथ ही भाग्यांक व नाम अंक इसे संतुलित करते हैं।'
              : 'Your colour profile is anchored by your Birth Day (Mulank) ruling planet, complemented by your Life Path and Name Number.'}
          </p>

          <div className="lc-nums-grid">
            <div className="lc-num-pill">
              <div>
                <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--vc-gold-aa)' }}>
                  {isHi ? 'मूलांक' : 'Birth Day'}
                </div>
                <div style={{ fontSize: 13, color: 'var(--vc-espresso)', marginTop: 2 }}>
                  {isHi ? 'प्राथमिक शासक अंक' : 'Primary ruler (Mulank)'}
                </div>
              </div>
              <span className="lc-seal">{result.birthDayNumber}</span>
            </div>

            <div className="lc-num-pill">
              <div>
                <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--vc-gold-aa)' }}>
                  {isHi ? 'भाग्यांक' : 'Life Path'}
                </div>
                <div style={{ fontSize: 13, color: 'var(--vc-espresso)', marginTop: 2 }}>
                  {isHi ? 'संपूर्ण जन्म तिथि' : 'Full date (Bhagyank)'}
                </div>
              </div>
              <span className="lc-seal">{result.lifePathNumber}</span>
            </div>

            <div className="lc-num-pill">
              <div>
                <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--vc-gold-aa)' }}>
                  {isHi ? 'नाम अंक' : 'Name Number'}
                </div>
                <div style={{ fontSize: 13, color: 'var(--vc-espresso)', marginTop: 2 }}>
                  {isHi ? 'पाइथागोरियन अभिव्यक्ति' : 'Expression number'}
                </div>
              </div>
              <span className="lc-seal">{result.nameNumber}</span>
            </div>

            <div className="lc-num-pill">
              <div>
                <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--vc-gold-aa)' }}>
                  {isHi ? 'शासक ग्रह' : 'Ruling Planet'}
                </div>
                <div style={{ fontSize: 13, color: 'var(--vc-espresso)', marginTop: 2 }}>
                  {isHi ? 'मुख्य रंग स्रोत' : 'Primary colour source'}
                </div>
              </div>
              <span className="lc-planet-pill">{result.rulingPlanet[locale]}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Lucky Colours */}
      <section className="lc-band" aria-labelledby="lc-primary-h">
        <div className="lc-in">
          <div className="lc-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="lc-primary-h">{isHi ? 'आपके प्राथमिक शुभ रंग' : 'Primary Lucky Colours'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="lc-sec-sub">
            {isHi
              ? 'महत्वपूर्ण अवसरों, वस्त्रों और नियमित उपयोग के लिए ये आपके सबसे सहायक रंग हैं। किसी भी हेक्स कोड पर क्लिक करके कॉपी करें।'
              : 'Your strongest everyday shades aligned with your ruling planet. Click any hex code to copy it for clothing, design, or decor.'}
          </p>

          <div className="lc-primary-grid">
            {result.primaryLuckyColors.map((color) => (
              <article key={color.name.en} className="lc-pcard">
                <div className="lc-pcard-top">
                  <div
                    className="lc-swatch-lg"
                    style={{ backgroundColor: color.hex }}
                    aria-hidden="true"
                  />
                  <div style={{ minWidth: 0, flex: '1 1 auto' }}>
                    <h3
                      style={{
                        fontFamily: 'var(--vc-font-serif)',
                        fontSize: 25,
                        fontWeight: 700,
                        color: 'var(--vc-oxblood)',
                        margin: '0 0 6px',
                        lineHeight: 1.1,
                      }}
                    >
                      {color.name[locale]}
                    </h3>
                    <HexCopyChip hex={color.hex} copyKey={`primary-${color.name.en}`} copiedKey={copiedKey} onCopy={handleCopyHex} isHi={isHi} />
                    <p style={{ margin: '10px 0 0', fontSize: 13.5, lineHeight: 1.5, color: 'var(--vc-charcoal)' }}>
                      {color.meaning[locale]}
                    </p>
                  </div>
                </div>

                <div className="lc-pcard-meta">
                  <div>
                    <strong style={{ color: 'var(--vc-oxblood)' }}>{isHi ? 'चक्र: ' : 'Chakra: '}</strong>
                    <span>{color.chakra[locale]}</span>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--vc-oxblood)' }}>{isHi ? 'उपयुक्त अवसर: ' : 'Best for: '}</strong>
                    <span>{color.occasions.map((o) => o[locale]).join(' · ')}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Secondary Supportive Colours */}
      <section className="lc-band" aria-labelledby="lc-secondary-h">
        <div className="lc-in">
          <div className="lc-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="lc-secondary-h">{isHi ? 'द्वितीयक सहायक रंग' : 'Secondary Supportive Colours'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="lc-sec-sub">
            {isHi
              ? 'अपने प्राथमिक रंगों के साथ संतुलन और विविधता लाने के लिए इन पूरक शेड्स का उपयोग करें।'
              : 'Complementary shades that blend smoothly with your primary palette to add balance and everyday variety.'}
          </p>

          <div className="lc-sec-grid">
            {result.secondaryLuckyColors.map((color) => (
              <div key={color.name.en} className="lc-sec-chip">
                <div className="lc-swatch-sm" style={{ backgroundColor: color.hex }} aria-hidden="true" />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 19, fontWeight: 700, color: 'var(--vc-oxblood)', lineHeight: 1.15 }}>
                    {color.name[locale]}
                  </div>
                  <div style={{ marginTop: 4 }}>
                    <HexCopyChip hex={color.hex} copyKey={`secondary-${color.name.en}`} copiedKey={copiedKey} onCopy={handleCopyHex} isHi={isHi} />
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--vc-espresso)', marginTop: 4 }}>{color.chakra[locale]}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Colours for Life Areas (4-up) */}
      <section className="lc-band" aria-labelledby="lc-life-h">
        <div className="lc-in">
          <div className="lc-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="lc-life-h">{isHi ? 'जीवन के 4 क्षेत्रों के रंग' : 'Colours for Life Areas'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="lc-sec-sub">
            {isHi
              ? 'अपने लक्ष्य के अनुसार वस्त्र, एक्सेसरी या डेस्क सामग्री में इन रंगों को प्राथमिकता दें।'
              : 'Choose shades tailored to your current focus — work milestones, wellness, finances, or relationships.'}
          </p>

          <div className="lc-life-grid">
            {lifeAreas.map((area) => (
              <article key={area.key} className="lc-life-card">
                <div>
                  <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 21, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '0 0 3px', lineHeight: 1.15 }}>
                    {area.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 12.5, color: 'var(--vc-espresso)' }}>{area.subtitle}</p>
                </div>
                <div className="lc-dot-row" style={{ marginTop: 6 }}>
                  {area.colors.map((c) => {
                    const k = `life-${area.key}-${c.name.en}`;
                    return (
                      <button
                        key={k}
                        type="button"
                        className="lc-dot-item"
                        onClick={() => handleCopyHex(c.hex, k)}
                        style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                        title={isHi ? `${c.name.hi} (${c.hex}) कॉपी करें` : `Copy ${c.name.en} (${c.hex})`}
                      >
                        <span className="lc-dot" style={{ backgroundColor: c.hex }} aria-hidden="true" />
                        <span>{copiedKey === k ? (isHi ? 'कॉपी!' : 'Copied') : c.name[locale]}</span>
                      </button>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Your Week Ahead (7-Day Grid) */}
      <section className="lc-band" aria-labelledby="lc-week-h">
        <div className="lc-in">
          <div className="lc-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="lc-week-h">{isHi ? 'आपका साप्ताहिक रंग चक्र' : 'Your Week Ahead'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="lc-sec-sub">
            {isHi
              ? 'सुनहरे बॉर्डर वाले दिन आपके मूलांक के मित्र ग्रह से जुड़े हैं और विशेष रूप से अनुकूल माने जाते हैं।'
              : 'Days highlighted in warm gold align with planets friendly to your Birth Day number and are especially supportive.'}
          </p>

          <div className="lc-week-grid">
            {result.weekdayColors.map((item) => (
              <div key={item.day.en} className={`lc-day-card${item.isAuspicious ? ' is-lucky' : ''}`}>
                <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 17, color: 'var(--vc-oxblood)' }}>
                  {item.day[locale]}
                </strong>
                <span
                  className="lc-dot"
                  style={{ width: 42, height: 42, backgroundColor: item.color.hex }}
                  aria-hidden="true"
                />
                <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--vc-charcoal)' }}>
                  {item.color.name[locale]}
                </span>
                <HexCopyChip hex={item.color.hex} copyKey={`week-${item.day.en}`} copiedKey={copiedKey} onCopy={handleCopyHex} isHi={isHi} />
                {item.isAuspicious && (
                  <span className="lc-lucky-tag">{isHi ? 'अत्यंत शुभ' : 'Auspicious'}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal Colour Guide (6 Vedic Seasons in Balanced 3x2 Grid) */}
      <section className="lc-band" aria-labelledby="lc-season-h">
        <div className="lc-in">
          <div className="lc-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="lc-season-h">{isHi ? 'षड्ऋतु रंग मार्गदर्शिका' : 'Seasonal Colour Guide'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="lc-sec-sub">
            {isHi
              ? 'भारतीय परंपरा की छह ऋतुओं (वसंत से शिशिर) के अनुरूप संतुलित रंग संयोजन।'
              : 'Balanced shades aligned with the six traditional Vedic seasons from Vasant (Spring) through Shishir (Winter).'}
          </p>

          <div className="lc-season-grid">
            {result.seasonalColors.map((season) => (
              <article key={season.season.en} className="lc-life-card">
                <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 20, fontWeight: 700, color: 'var(--vc-oxblood)', margin: 0 }}>
                  {season.season[locale]}
                </h3>
                <div className="lc-dot-row" style={{ marginTop: 4 }}>
                  {season.colors.map((c) => {
                    const k = `season-${season.season.en}-${c.name.en}`;
                    return (
                      <button
                        key={k}
                        type="button"
                        className="lc-dot-item"
                        onClick={() => handleCopyHex(c.hex, k)}
                        style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                      >
                        <span className="lc-dot" style={{ backgroundColor: c.hex }} aria-hidden="true" />
                        <span>{copiedKey === k ? (isHi ? 'कॉपी!' : 'Copied') : c.name[locale]}</span>
                      </button>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Home Decor & Workwear + Power Colour & Colours to Use Sparingly */}
      <section className="lc-band" aria-labelledby="lc-spaces-h">
        <div className="lc-in">
          <div className="lc-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="lc-spaces-h">{isHi ? 'घर, कार्यस्थल और वार्षिक पावर रंग' : 'Home, Workwear & Power Colour'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>

          <div className="lc-split2" style={{ marginBottom: 18 }}>
            <article className="lc-life-card">
              <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, fontWeight: 700, color: 'var(--vc-oxblood)', margin: 0 }}>
                {isHi ? 'घर की सजावट (Home Decor)' : 'Home Decor Palette'}
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--vc-espresso)' }}>
                {isHi
                  ? 'दीवारें, पर्दे, कुशन और शांत कार्य कक्ष के लिए सहायक रंग।'
                  : 'Supportive shades for textiles, accents, cushions, and calm interiors.'}
              </p>
              <div className="lc-sec-grid lc-sec-grid--2x2" style={{ marginTop: 6 }}>
                {result.homeDecorColors.map((c, idx) => (
                  <div key={`home-${c.name.en}-${idx}`} className="lc-sec-chip">
                    <span className="lc-swatch-sm" style={{ backgroundColor: c.hex }} aria-hidden="true" />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--vc-oxblood)' }}>{c.name[locale]}</div>
                      <HexCopyChip hex={c.hex} copyKey={`home-${idx}-${c.name.en}`} copiedKey={copiedKey} onCopy={handleCopyHex} isHi={isHi} />
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="lc-life-card">
              <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, fontWeight: 700, color: 'var(--vc-oxblood)', margin: 0 }}>
                {isHi ? 'प्रोफेशनल पहनावा (Workwear)' : 'Professional Attire'}
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--vc-espresso)' }}>
                {isHi
                  ? 'प्रस्तुति, मीटिंग और कार्यालय के लिए संतुलित व गरिमामय विकल्प।'
                  : 'Measured, office-ready shades filtered to exclude colours to use sparingly.'}
              </p>
              <div className="lc-sec-grid lc-sec-grid--2x2" style={{ marginTop: 6 }}>
                {result.workwearColors.map((c, idx) => (
                  <div key={`work-${c.name.en}-${idx}`} className="lc-sec-chip">
                    <span className="lc-swatch-sm" style={{ backgroundColor: c.hex }} aria-hidden="true" />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--vc-oxblood)' }}>{c.name[locale]}</div>
                      <HexCopyChip hex={c.hex} copyKey={`work-${idx}-${c.name.en}`} copiedKey={copiedKey} onCopy={handleCopyHex} isHi={isHi} />
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <div className="lc-split2">
            {/* Power Colour Feature Card (Oxblood) */}
            <div className="lc-power-card">
              <div
                style={{
                  width: 86,
                  height: 86,
                  flex: '0 0 auto',
                  borderRadius: '50%',
                  backgroundColor: result.currentYearColor.hex,
                  border: '2.5px solid #dfbe83',
                  boxShadow: '0 0 0 5px rgba(223, 190, 131, 0.22), 0 10px 24px rgba(0,0,0,0.34)',
                }}
                aria-hidden="true"
              />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#f0d7a0' }}>
                  {isHi ? `${currentYear} का पावर रंग` : `${currentYear} Power Colour`}
                </div>
                <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 30, fontWeight: 700, color: '#fdf6e8', margin: '4px 0 6px', lineHeight: 1.08 }}>
                  {result.currentYearColor.name[locale]}
                </h3>
                <HexCopyChip hex={result.currentYearColor.hex} copyKey="power-year" copiedKey={copiedKey} onCopy={handleCopyHex} isHi={isHi} />
                <p style={{ margin: '10px 0 0', fontSize: 13.5, lineHeight: 1.5, color: '#f1e3c9' }}>
                  {result.currentYearColor.meaning[locale]}
                </p>
              </div>
            </div>

            {/* Colours to Use Sparingly */}
            <div className="lc-avoid-card">
              <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '0 0 6px' }}>
                {isHi ? 'कम उपयोग करने योग्य रंग' : 'Colours to Use Sparingly'}
              </h3>
              <p style={{ margin: '0 0 14px', fontSize: 13.5, lineHeight: 1.5, color: 'var(--vc-espresso)' }}>
                {isHi
                  ? 'ये रंग वर्जित नहीं हैं — बस मुख्य वस्त्रों या बड़ी दीवारों में इन्हें अपने शुभ रंगों के साथ संतुलित रखें।'
                  : 'These shades are not forbidden — simply balance them gently with your primary palette rather than wearing them head-to-toe for key occasions.'}
              </p>
              <div className="lc-dot-row" style={{ gap: 14 }}>
                {result.colorsToAvoid.map((c) => {
                  const k = `avoid-${c.name.en}`;
                  return (
                    <button
                      key={k}
                      type="button"
                      className="lc-dot-item"
                      onClick={() => handleCopyHex(c.hex, k)}
                      style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                    >
                      <span className="lc-dot" style={{ width: 38, height: 38, backgroundColor: c.hex }} aria-hidden="true" />
                      <span style={{ fontWeight: 700, color: 'var(--vc-oxblood)' }}>
                        {copiedKey === k ? (isHi ? 'कॉपी!' : 'Copied') : c.name[locale]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Live Context Preview (TS-GAP-025) */}
      <ColourContextPreview
        locale={locale}
        primaryColors={result.primaryLuckyColors}
        secondaryColors={result.secondaryLuckyColors}
        powerColor={result.currentYearColor}
        fullName={result.fullName}
        rulingPlanet={result.rulingPlanet[locale]}
      />

      {/* Personal Colour Guidance */}
      <section className="lc-band lc-band--bleed" aria-labelledby="lc-guide-h">
        <div className="lc-why">
          <img src="/images/dynamic/accents/diya-lotus.webp" alt="" loading="lazy" />
          <div className="lc-why-body">
            <h2
              id="lc-guide-h"
              style={{
                fontFamily: 'var(--vc-font-serif)',
                fontSize: 'clamp(28px, 2.8vw, 38px)',
                fontWeight: 700,
                color: 'var(--vc-oxblood)',
                margin: 0,
              }}
            >
              {isHi ? 'आपके लिए व्यक्तिगत रंग मार्गदर्शन' : 'Personal Colour Guidance'}
            </h2>
            <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.66, color: 'var(--vc-charcoal)', maxWidth: '66ch' }}>
              {result.personalGuidance[locale]}
            </p>
          </div>
        </div>
      </section>

      {/* Action Buttons */}
      <div className="lc-act-row lc-no-print">
        <button
          type="button"
          className="lc-act-btn dark"
          onClick={() => downloadPaletteCardPng(result, locale)}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          <span>{isHi ? 'रंग कार्ड डाउनलोड करें (PNG)' : 'Download Palette Card (PNG)'}</span>
        </button>
        <button type="button" className="lc-act-btn" onClick={() => window.print()}>
          {isHi ? 'प्रिंट / PDF सहेजें' : 'Print / Save PDF'}
        </button>
        <Link href="/tools/lucky-color" className="lc-act-btn">
          {isHi ? 'दूसरी जन्म तिथि जाँचें →' : 'Try Another Date →'}
        </Link>
      </div>

      {/* LOCKED Component 01: Share Result (Mode 2 — hero photo, zero double numeral) */}
      <ShareToolOrResult
        mode="result"
        heading={isHi ? 'अपना परिणाम साझा करें' : 'Share Your Result'}
        subtitle={
          isHi
            ? `मेरे मुख्य शुभ रंग (${result.rulingPlanet.hi}): ${primaryListText}।`
            : `My primary lucky colours ruled by ${result.rulingPlanet.en}: ${primaryListText}.`
        }
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'मेरे शुभ रंग' : 'My Lucky Colours'}
        cardSub={primaryListText}
        cardOgeeValue={String(result.birthDayNumber)}
        cardImageSrc="/images/dynamic/tools/lucky-color/hero.webp"
        shareUrl={toolUrl}
        shareText={
          isHi
            ? `मेरी जन्म तिथि के अनुसार मेरे शुभ रंग (${result.rulingPlanet.hi}) हैं: ${primaryListText}। आप भी जानें:`
            : `My lucky colours by date of birth (${result.rulingPlanet.en}) are ${primaryListText}! Find yours free:`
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
      <EcosystemPlacements slug="lucky-color" locale={locale} context="lucky-color" />
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore This Reading Further'}
        subtitle={
          isHi
            ? 'अपने शुभ रंगों को शुभ अंक, भाग्यांक और डेस्टिनी नंबर रीडिंग के साथ जोड़कर देखें।'
            : 'Pair your lucky colour palette with Lucky Number, Life Path, Destiny Number, and Chaldean Name readings.'
        }
        variant="four-up"
        items={[
          {
            id: 'lucky-number',
            name: isHi ? 'शुभ अंक (Lucky Number)' : 'Lucky Number',
            description: isHi ? 'अपनी जन्म तिथि के लिए अनुकूल और सहायक अंक जानें।' : 'Discover supportive numbers aligned with your birth-date planets.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
            href: isHi ? '/hi/tools/lucky-number' : '/tools/lucky-number',
            imageSrc: '/images/dynamic/tools/lucky-number/hero.webp',
          },
          {
            id: 'life-path-number',
            name: isHi ? 'भाग्यांक (Life Path)' : 'Life Path Number',
            description: isHi ? 'जन्म तिथि से अपना मूल जीवन उद्देश्य और चरण पढ़ें।' : 'Read your birth-date core purpose and long-term themes.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
            href: isHi ? '/hi/tools/life-path-number' : '/tools/life-path-number',
            imageSrc: '/images/dynamic/tools/life-path-number/hero.webp',
          },
          {
            id: 'destiny-number',
            name: isHi ? 'डेस्टिनी नंबर (Destiny)' : 'Destiny Number',
            description: isHi ? 'अपने पूरे जन्म नाम से प्रतिभाएँ और करियर दिशा जानें।' : 'Uncover talents and career alignment from your full birth name.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: पूरा जन्म नाम' : 'Input: Full Birth Name',
            href: isHi ? '/hi/tools/destiny-number' : '/tools/destiny-number',
            imageSrc: '/images/dynamic/tools/destiny-number/hero.webp',
          },
          {
            id: 'chaldean-numerology',
            name: isHi ? 'कैल्डियन नेम नंबर' : 'Chaldean Name Number',
            description: isHi ? 'पारंपरिक 1–8 विधि से अपने नाम का संयुक्त अंक जानें।' : 'Check your compound total (10–52) in the Chaldean system.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: पूरा नाम' : 'Input: Full Name',
            href: isHi ? '/hi/tools/chaldean-numerology' : '/tools/chaldean-numerology',
            imageSrc: '/images/dynamic/tools/chaldean-name-number/hero.webp',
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
