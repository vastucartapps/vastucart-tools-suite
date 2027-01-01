'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import type { BirthDetails } from '@/lib/astrology';
import { calculateGemstoneRecommendation, type StoneAdvice } from '@/lib/astrology/gemstone-recommender';
import { GRAHA_NAMES } from '@/lib/astrology/engine/rules';
import { loadToolInputs } from '@/lib/tools/result-session';
import {
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish, EcosystemPlacements } from '@/components/heritage';

const VERDICT_LABEL: Record<string, { en: string; hi: string }> = {
  good: { en: 'Favourable', hi: 'शुभ' },
  care: { en: 'Trial First', hi: 'परखकर पहनें' },
  neutral: { en: 'Not Needed', hi: 'आवश्यक नहीं' },
  avoid: { en: 'Avoid', hi: 'बचें' },
};

interface Props { locale: 'en' | 'hi'; }

function StoneCard({ advice, locale, variant }: { advice: StoneAdvice; locale: 'en' | 'hi'; variant: 'dark' | 'emerald' | 'warm' | 'rose' | 'slate' }) {
  const isHi = locale === 'hi';
  return (
    <article className={`b1-lux b1-lux--${variant}`}>
      <div className="b1-lux-head" style={{ justifyContent: 'space-between' }}>
        <div>
          <p className="b1-lux-eye">{GRAHA_NAMES[advice.planet][locale]}{advice.running ? ` · ${advice.running}` : ''}</p>
          <h3 className="b1-lux-title">{advice.stone.name[locale]}</h3>
        </div>
        <span className="b1-tag b1-tag--gold">{VERDICT_LABEL[advice.verdict][locale]}</span>
      </div>
      <p className="b1-lux-text">{advice.reason[locale]}</p>
      <p className="b1-lux-text" style={{ fontSize: 13.5, opacity: 0.9 }}>{isHi ? 'प्रभाव: ' : 'Worn for: '}{advice.stone.wornFor[locale]}</p>
    </article>
  );
}

export function GemstoneResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [birth, setBirth] = useState<BirthDetails | null>(null);

  useEffect(() => {
    const stored = loadToolInputs<BirthDetails>('gemstone-recommender');
    if (stored?.year && stored?.month && stored?.day) setBirth(stored);
    setReady(true);
  }, []);

  const result = useMemo(() => (birth ? calculateGemstoneRecommendation(birth) : null), [birth]);

  if (!ready) {
    return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'रत्न गणना तैयार हो रही है…' : 'Calculating your gemstone recommendation…'}</p></div>;
  }

  if (!result || !birth) {
    return (
      <div className="b1-stage" style={{ padding: '40px 16px 72px' }}>
        <div className="b1-empty">
          <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span>
          <h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले अपना जन्म विवरण दर्ज करें' : 'There is no result here yet'}</h1>
          <p style={{ fontSize: 15, color: 'var(--vc-charcoal)', margin: '0 0 22px' }}>{isHi ? 'लग्न आधारित सटीक रत्न जानने के लिए जन्म तिथि, समय व स्थान भरें।' : 'Enter your birth details on the tool page to see your Vedic gemstone report.'}</p>
          <Link href="/tools/gemstone-recommender" className="b1-cta">{isHi ? 'रत्न सलाहकार खोलें →' : 'Open Gemstone Recommender →'}</Link>
        </div>
      </div>
    );
  }

  const p = result.primary;
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/gemstone-recommender' : 'https://www.vastucart.in/tools/gemstone-recommender';

  return (
    <div className="b1-stage">
      <section className="b1-hero">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/gemstone-recommender/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb">
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools/gemstone-recommender">{isHi ? 'रत्न सलाहकार' : 'Gemstones'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'परिणाम' : 'Result'}</span>
            </nav>
            <p className="b1-eye">{isHi ? `लग्न: ${result.ascendant.sign.name.hi}` : `Ascendant: ${result.ascendant.sign.name.en}`}</p>
            <h1 className="b1-h1">{p.stone.name[locale]}</h1>
            <p className="b1-sub">{p.reason[locale]}</p>
          </div>
        </div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'प्रमुख रत्न:' : 'Primary:'}</span>
          <strong>{p.stone.name[locale]}</strong>
          <span style={{ opacity: 0.65 }}>·</span>
          <span>{isHi ? `चंद्र राशि: ${result.moonSign.sign.name.hi}` : `Moon Sign: ${result.moonSign.sign.name.en}`}</span>
        </div>
        <Link href="/tools/gemstone-recommender">{isHi ? 'विवरण बदलें →' : 'Edit birth details →'}</Link>
      </div>

      {/* Primary Wearing Protocol */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'मुख्य रत्न धारण विधि' : 'Primary Wearing Protocol'}</h2><span className="ln r" /></div>
          <div className="b1-3col">
            <div className="b1-lux b1-lux--dark"><p className="b1-lux-eye">{isHi ? 'वजन' : 'Recommended Weight'}</p><h3 className="b1-lux-title">{p.stone.weight[locale]}</h3></div>
            <div className="b1-lux b1-lux--warm"><p className="b1-lux-eye">{isHi ? 'धातु और उंगली' : 'Metal & Finger'}</p><h3 className="b1-lux-title">{p.stone.metal[locale]} · {p.stone.finger[locale]}</h3></div>
            <div className="b1-lux b1-lux--emerald"><p className="b1-lux-eye">{isHi ? 'शुभ वार व मंत्र' : 'Weekday & Mantra'}</p><h3 className="b1-lux-title">{p.stone.day[locale]}</h3><p className="b1-lux-text">{p.stone.mantra[locale]}</p></div>
          </div>

          <div className="b1-2col" style={{ marginTop: 18 }}>
            <article className="b1-lux">
              <p className="b1-lux-eye">{isHi ? 'उपरत्न विकल्प' : 'Natural Substitutes'}</p>
              <h3 className="b1-lux-title">{p.stone.substitutes[locale]}</h3>
              <p className="b1-lux-text">{p.stone.care[locale]}</p>
            </article>
            <article className="b1-lux b1-lux--slate">
              <p className="b1-lux-eye">{isHi ? 'आगामी शुक्ल पक्ष धारण दिन' : 'Upcoming Wearing Mornings'}</p>
              <ul className="b1-chk">
                {result.wearingDays.map((wd, i) => (
                  <li key={i}>
                    <span className="b1-chk-ico">✓</span>
                    <span>
                      <strong>{`${wd.day.day}/${wd.day.month}/${wd.day.year}`}</strong> · {wd.from.toLocaleTimeString(isHi ? 'hi-IN' : 'en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' })} – {wd.to.toLocaleTimeString(isHi ? 'hi-IN' : 'en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' })}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Supporting & Avoid Lists */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'सहायक और बचने योग्य रत्न' : 'Supporting Stones & Avoid List'}</h2><span className="ln r" /></div>
          <div className="b1-2col">
            {result.others.map((s) => <StoneCard key={s.planet} advice={s} locale={locale} variant={s.verdict === 'care' ? 'warm' : 'emerald'} />)}
            {result.avoid.map((s) => <StoneCard key={s.planet} advice={s} locale={locale} variant="rose" />)}
          </div>
        </div>
      </section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/gemstone-recommender" className="b1-act-btn dark">{isHi ? 'दूसरी कुंडली जाँचें →' : 'Check Another Chart →'}</Link>
      </div>

      <ShareToolOrResult
        mode="result"
        heading={isHi ? 'यह टूल साझा करें' : 'Share This Tool'}
        subtitle={isHi ? 'केवल टूल लिंक साझा होता है — आपके जन्म विवरण कभी साझा नहीं होते।' : 'Shares only the tool link — your birth details stay strictly private.'}
        cardEyebrow="VastuCart"
        cardTitle={p.stone.name[locale]}
        cardSub={`${result.ascendant.sign.name[locale]} · ${p.stone.day[locale]}`}
        cardImageSrc="/images/dynamic/tools/gemstone-recommender/hero-wide.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'लग्न अनुसार अपना शुभ रत्न, वजन व मंत्र निशुल्क जानें:' : 'Find your lucky Vedic gemstone & wearing days free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <EcosystemPlacements slug="gemstone-recommender" locale={locale} context="gemstone-recommender" />
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'}
        subtitle={isHi ? 'जन्म कुंडली, लग्न, महादशा और शुभ रंग भी देखें।' : 'Explore Kundli, Lagna, Mahadasha & Lucky Colour.'}
        variant="four-up"
        items={[
          { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'Complete birth chart.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' },
          { id: 'lagna', name: isHi ? 'लग्न कैलकुलेटर' : 'Lagna Calculator', description: isHi ? 'उदय राशि व स्वामी।' : 'Rising sign & lord.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/lagna' : '/tools/lagna', imageSrc: '/images/dynamic/tools/lagna-ascendant/hero.webp' },
          { id: 'mahadasha', name: isHi ? 'महादशा' : 'Mahadasha', description: isHi ? 'दशा क्रम।' : 'Planetary periods.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/mahadasha' : '/tools/mahadasha', imageSrc: '/images/dynamic/tools/mahadasha/hero.webp' },
          { id: 'lucky-color', name: isHi ? 'शुभ रंग' : 'Lucky Colour', description: isHi ? 'ग्रह अनुसार रंग।' : 'Daily lucky palette.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: DOB' : 'Input: Birth Date', href: isHi ? '/hi/tools/lucky-color' : '/tools/lucky-color', imageSrc: '/images/dynamic/tools/lucky-color/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। प्रमाणित लैब रिपोर्ट वाले रत्न ही खरीदें।' : 'For educational and informational purposes only. Verify natural stones with a certified lab report.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
