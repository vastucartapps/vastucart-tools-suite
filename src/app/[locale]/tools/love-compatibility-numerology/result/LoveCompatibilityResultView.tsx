'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { analyzeLoveCompatibility } from '@/lib/numerology/love-compatibility';
import { loadToolInputs } from '@/lib/tools/result-session';
import {
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish, EcosystemPlacements } from '@/components/heritage';

function parseDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

interface SavedInputs { name1: string; dob1: string; name2: string; dob2: string; }
interface Props { locale: 'en' | 'hi'; }

export function LoveCompatibilityResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState<SavedInputs | null>(null);

  useEffect(() => {
    const stored = loadToolInputs<SavedInputs>('love-compatibility-numerology');
    if (stored?.dob1 && stored?.dob2 && /^\d{4}-\d{2}-\d{2}$/.test(stored.dob1) && /^\d{4}-\d{2}-\d{2}$/.test(stored.dob2)) {
      setSaved(stored);
    }
    setReady(true);
  }, []);

  const result = useMemo(() => {
    if (!saved) return null;
    return analyzeLoveCompatibility(saved.name1, parseDate(saved.dob1), saved.name2, parseDate(saved.dob2));
  }, [saved]);

  if (!ready) {
    return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'मिलान रिपोर्ट तैयार हो रही है…' : 'Preparing your compatibility reading…'}</p></div>;
  }

  if (!result || !saved) {
    return (
      <div className="b1-stage" style={{ padding: '40px 16px 72px' }}>
        <div className="b1-empty">
          <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span>
          <h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले दोनों साझेदारों का विवरण दर्ज करें' : 'There is no result here yet'}</h1>
          <p style={{ fontSize: 15, color: 'var(--vc-charcoal)', margin: '0 0 22px' }}>{isHi ? 'गोपनीयता के लिए नाम व तिथियाँ केवल इसी टैब में रहती हैं।' : 'Enter both birth dates on the calculator page to see your private compatibility report.'}</p>
          <Link href="/tools/love-compatibility-numerology" className="b1-cta">{isHi ? 'प्रेम अनुकूलता टूल खोलें →' : 'Open Compatibility Tool →'}</Link>
        </div>
      </div>
    );
  }

  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/love-compatibility-numerology' : 'https://www.vastucart.in/tools/love-compatibility-numerology';

  return (
    <div className="b1-stage">
      <section className="b1-hero b1-hero--rose">
        <img className="b1-hero-bg" src="/images/dynamic/tools/love-compatibility/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb">
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools/love-compatibility-numerology">{isHi ? 'प्रेम अनुकूलता' : 'Love Compatibility'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'परिणाम' : 'Result'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'संबंध अनुकूलता रिपोर्ट' : 'Compatibility Report'}</p>
            <h1 className="b1-h1">{result.partner1.name} &amp; {result.partner2.name}</h1>
            <p className="b1-sub">{result.verdict[locale]}</p>
          </div>
        </div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'कुल स्कोर:' : 'Score:'}</span>
          <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 20 }}>{result.points} / {result.outOf}</strong>
          <span style={{ opacity: 0.65 }}>·</span>
          <span>{isHi ? `संयुक्त संबंध अंक: ${result.combinedNumber}` : `Combined Number: ${result.combinedNumber}`}</span>
        </div>
        <Link href="/tools/love-compatibility-numerology">{isHi ? 'विवरण बदलें →' : 'Compare another pair →'}</Link>
      </div>

      {/* Main Partner Pairing & Combined Number */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-3col" style={{ alignItems: 'stretch' }}>
            <article className="b1-lux b1-lux--warm" style={{ textAlign: 'center' }}>
              <p className="b1-lux-eye">{result.partner1.name}</p>
              <div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 48, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '4px 0' }}>{result.partner1.lifePathNumber}</div>
              <div className="b1-pill-row" style={{ justifyContent: 'center' }}>
                <span className="b1-pill">{isHi ? `मूलांक ${result.partner1.mulank}` : `Birth Day ${result.partner1.mulank}`}</span>
                {result.partner1.destiny && <span className="b1-pill">{isHi ? `नामांक ${result.partner1.destiny}` : `Destiny ${result.partner1.destiny}`}</span>}
              </div>
            </article>

            <article className="b1-lux b1-lux--rose" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <p className="b1-lux-eye">{isHi ? 'अनुकूलता स्कोर' : 'Harmony Score'}</p>
              <div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 52, fontWeight: 700, color: '#ffe8df', lineHeight: 1.05 }}>{result.points} / {result.outOf}</div>
              <div className="b1-pill-row" style={{ justifyContent: 'center' }}>
                <span className="b1-pill">{isHi ? `संयुक्त अंक: ${result.combinedNumber}` : `Combined #${result.combinedNumber}`}</span>
              </div>
            </article>

            <article className="b1-lux b1-lux--warm" style={{ textAlign: 'center' }}>
              <p className="b1-lux-eye">{result.partner2.name}</p>
              <div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 48, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '4px 0' }}>{result.partner2.lifePathNumber}</div>
              <div className="b1-pill-row" style={{ justifyContent: 'center' }}>
                <span className="b1-pill">{isHi ? `मूलांक ${result.partner2.mulank}` : `Birth Day ${result.partner2.mulank}`}</span>
                {result.partner2.destiny && <span className="b1-pill">{isHi ? `नामांक ${result.partner2.destiny}` : `Destiny ${result.partner2.destiny}`}</span>}
              </div>
            </article>
          </div>

          {result.namesLeftOut && (
            <p className="b1-helper" style={{ textAlign: 'center', marginTop: 14 }}>
              {isHi
                ? 'नोट: पूर्ण 8-पॉइंट विश्लेषण (नामांक व स्वर अंक सहित) के लिए दोनों नाम अंग्रेजी अक्षरों (A–Z) में दर्ज करें।'
                : 'Note: Include both names in English letters (A–Z) to unlock the full 8-point reading across Name Destiny & Heart’s Desire.'}
            </p>
          )}
        </div>
      </section>

      {/* Combined Relationship Meaning */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-lux b1-lux--dark" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 22 }}>
            <div className="b1-arch" style={{ width: 132, margin: 0, flexShrink: 0 }}>
              <img src={`/images/dynamic/numbers/num-${result.combinedNumber}.webp`} alt={String(result.combinedNumber)} />
            </div>
            <div style={{ flex: '1 1 280px' }}>
              <p className="b1-lux-eye">{isHi ? 'साझा संबंध ऊर्जा' : 'Combined Relationship Vibration'}</p>
              <h2 className="b1-lux-title" style={{ fontSize: 'clamp(24px, 2.5vw, 32px)', marginBottom: 8 }}>{isHi ? `संयुक्त अंक ${result.combinedNumber}` : `Together You Form Number ${result.combinedNumber}`}</h2>
              <p className="b1-lux-text">{result.combinedMeaning[locale]}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Interactive Compatibility Areas w/ Progress Meters */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'अनुकूलता के 4 प्रमुख क्षेत्र' : 'Four Compatibility Areas'}</h2><span className="ln r" /></div>
          <div className="b1-2col">
            {result.areas.map((area, i) => (
              <article key={i} className={`b1-lux${area.points === 2 ? ' b1-lux--emerald' : area.points === 0 ? ' b1-lux--rose' : ''}`}>
                <div className="b1-lux-head" style={{ justifyContent: 'space-between' }}>
                  <div>
                    <p className="b1-lux-eye">{area.numbers[locale]}</p>
                    <h3 className="b1-lux-title">{area.area[locale]}</h3>
                  </div>
                  <span className="b1-tag b1-tag--gold">{area.points} / 2</span>
                </div>
                <div className="b1-bar-track" role="progressbar" aria-valuenow={area.points} aria-valuemin={0} aria-valuemax={2}>
                  <div className={`b1-bar-fill${area.points === 2 ? ' is-full' : ''}`} style={{ width: `${(area.points / 2) * 100}%` }} />
                </div>
                <p className="b1-lux-text">{area.description[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Strengths, Challenges & Advice */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'शक्तियाँ, सीख और सुझाव' : 'Strengths, Challenges & Guidance'}</h2><span className="ln r" /></div>
          <div className="b1-3col">
            <article className="b1-lux b1-lux--emerald">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--gold">♥</span><div><p className="b1-lux-eye">{isHi ? 'सहज शक्ति' : 'What Flows Naturally'}</p><h3 className="b1-lux-title">{isHi ? 'मज़बूत पक्ष' : 'Core Strengths'}</h3></div></div>
              <ul className="b1-chk">{result.strengths.map((s, i) => <li key={i}><span className="b1-chk-ico">✓</span><span>{s[locale]}</span></li>)}</ul>
            </article>
            <article className="b1-lux b1-lux--warm">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--terra">!</span><div><p className="b1-lux-eye">{isHi ? 'धैर्य के क्षेत्र' : 'Areas to Nurture'}</p><h3 className="b1-lux-title">{isHi ? 'चुनौतियाँ' : 'Watch Points'}</h3></div></div>
              <ul className="b1-chk">{result.challenges.map((c, i) => <li key={i}><span className="b1-chk-ico">•</span><span>{c[locale]}</span></li>)}</ul>
            </article>
            <article className="b1-lux b1-lux--rose">
              <div className="b1-lux-head"><span className="b1-jewel"><LotusFlourish size={18} /></span><div><p className="b1-lux-eye">{isHi ? 'व्यावहारिक मार्ग' : 'Relationship Advice'}</p><h3 className="b1-lux-title">{isHi ? 'बेहतर तालमेल' : 'How to Thrive'}</h3></div></div>
              <ul className="b1-chk">{result.advice.map((a, i) => <li key={i}><span className="b1-chk-ico">✓</span><span>{a[locale]}</span></li>)}</ul>
            </article>
          </div>
        </div>
      </section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/love-compatibility-numerology" className="b1-act-btn dark">{isHi ? 'दूसरी जोड़ी जाँचें →' : 'Compare Another Pair →'}</Link>
      </div>

      <ShareToolOrResult
        mode="result"
        heading={isHi ? 'अपना परिणाम साझा करें' : 'Share Your Compatibility'}
        subtitle={isHi ? 'केवल मुख्य स्कोर साझा होता है — आपके व्यक्तिगत नाम और जन्म तिथि कभी साझा नहीं होते।' : 'Shares only the headline score & tool link — never your personal names or birth dates.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'प्रेम अनुकूलता स्कोर' : 'Love Compatibility'}
        cardSub={`${result.points} / ${result.outOf} · Combined #${result.combinedNumber}`}
        cardOgeeValue={`${result.points}/${result.outOf}`}
        cardImageSrc="/images/dynamic/tools/love-compatibility/hero.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'अंकशास्त्र से अपनी प्रेम अनुकूलता निशुल्क जाँचें:' : 'Check your numerology love compatibility free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <EcosystemPlacements slug="love-compatibility-numerology" locale={locale} context="love-compatibility-numerology" />
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'}
        subtitle={isHi ? 'कुंडली मिलान, लाइफ पाथ नंबर, डेस्टिनी नंबर और शुभ रंग भी देखें।' : 'Explore Marriage Matching, Life Path, Destiny Number & Lucky Colour.'}
        variant="four-up"
        items={[
          { id: 'marriage-matching', name: isHi ? 'कुंडली मिलान' : 'Marriage Matching', description: isHi ? '36 गुण अष्टकूट व दोष जाँच।' : 'Full 36-guna Ashtakoot check.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/marriage-matching' : '/tools/marriage-matching', imageSrc: '/images/dynamic/tools/kundali/hero.webp' },
          { id: 'life-path-number', name: isHi ? 'लाइफ पाथ नंबर' : 'Life Path Number', description: isHi ? 'अपना मूलांक व भाग्यांक जानें।' : 'Discover Mulank & Bhagyank.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: DOB' : 'Input: Birth Date', href: isHi ? '/hi/tools/life-path-number' : '/tools/life-path-number', imageSrc: '/images/dynamic/tools/life-path-number/hero.webp' },
          { id: 'destiny-number', name: isHi ? 'डेस्टिनी नंबर' : 'Destiny Number', description: isHi ? 'नाम व स्वर से स्वभाव जानें।' : 'Read Expression & Soul Urge.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: पूरा नाम' : 'Input: Full Name', href: isHi ? '/hi/tools/destiny-number' : '/tools/destiny-number', imageSrc: '/images/dynamic/tools/destiny-number/hero.webp' },
          { id: 'lucky-color', name: isHi ? 'शुभ रंग' : 'Lucky Colour', description: isHi ? 'अपने संबंध के शुभ रंग।' : 'Planetary shades for harmony.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: DOB' : 'Input: Birth Date', href: isHi ? '/hi/tools/lucky-color' : '/tools/lucky-color', imageSrc: '/images/dynamic/tools/lucky-color/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये सुझाव पारंपरिक अंकशास्त्र सिद्धांतों पर आधारित हैं।' : 'For educational and informational purposes only. Based on traditional numerology principles.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
