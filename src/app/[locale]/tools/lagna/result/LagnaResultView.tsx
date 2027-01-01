'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { calculateFullChart, type BirthDetails } from '@/lib/astrology';
import { rashiChart } from '@/lib/astrology/divisional';
import { planetRole } from '@/lib/astrology/planet-role';
import { GRAHA_NAMES, SIGN_LORDS } from '@/lib/astrology/engine/rules';
import { getLagnaMeaning } from '@/lib/astrology/data/lagna-meanings';
import { zodiacImage } from '@/lib/astrology/dynamic-art';
import { NorthChart } from '@/components/tools/north-chart';
import { loadToolInputs } from '@/lib/tools/result-session';
import {
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish, EcosystemPlacements } from '@/components/heritage';

interface Props { locale: 'en' | 'hi'; }

export function LagnaResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [birth, setBirth] = useState<BirthDetails | null>(null);

  useEffect(() => {
    const stored = loadToolInputs<BirthDetails>('lagna');
    if (stored?.year && stored?.month && stored?.day) setBirth(stored);
    setReady(true);
  }, []);

  const data = useMemo(() => {
    if (!birth) return null;
    const chart = calculateFullChart(birth);
    const meaning = getLagnaMeaning(chart.lagna.sign.index);
    const lord = SIGN_LORDS[chart.lagna.sign.index];
    return { chart, meaning, lord, lordRole: planetRole(chart, lord) };
  }, [birth]);

  if (!ready) {
    return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'लग्न गणना हो रही है…' : 'Calculating your rising sign…'}</p></div>;
  }

  if (!data || !birth || !data.meaning) {
    return (
      <div className="b1-stage" style={{ padding: '40px 16px 72px' }}>
        <div className="b1-empty">
          <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span>
          <h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले अपना जन्म विवरण दर्ज करें' : 'There is no result here yet'}</h1>
          <p style={{ fontSize: 15, color: 'var(--vc-charcoal)', margin: '0 0 22px' }}>{isHi ? 'लग्न जानने के लिए जन्म तिथि, समय व स्थान भरें।' : 'Enter your exact birth date, time and place to find your rising sign.'}</p>
          <Link href="/tools/lagna" className="b1-cta">{isHi ? 'लग्न कैलकुलेटर खोलें →' : 'Open Lagna Tool →'}</Link>
        </div>
      </div>
    );
  }

  const { chart, meaning, lord, lordRole } = data;
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/lagna' : 'https://www.vastucart.in/tools/lagna';
  const nearCusp = chart.lagna.degree < 2 || chart.lagna.degree > 28;

  return (
    <div className="b1-stage">
      <section className="b1-hero b1-hero--slate">
        <img className="b1-hero-bg" src={zodiacImage(chart.lagna.sign.index)} alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb">
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools/lagna">{isHi ? 'लग्न' : 'Lagna'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'परिणाम' : 'Result'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'वैदिक लग्न विश्लेषण' : 'Vedic Ascendant Analysis'}</p>
            <h1 className="b1-h1">{isHi ? `${chart.lagna.sign.name.hi} लग्न` : `${chart.lagna.sign.name.en} Lagna`}</h1>
            <p className="b1-sub">{isHi ? `अंश ${chart.lagna.degree.toFixed(2)}° · स्वामी ${GRAHA_NAMES[lord].hi} · तत्व ${meaning.element.hi}` : `${chart.lagna.degree.toFixed(2)}° · Lord ${GRAHA_NAMES[lord].en} · Element ${meaning.element.en}`}</p>
          </div>
        </div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'अंश:' : 'Degree:'}</span>
          <strong>{chart.lagna.degree.toFixed(2)}°</strong>
          <span style={{ opacity: 0.65 }}>·</span>
          <span>{isHi ? 'स्वामी:' : 'Lord:'} {GRAHA_NAMES[lord][locale]}</span>
          <span style={{ opacity: 0.65 }}>·</span>
          <span>{meaning.element[locale]}</span>
        </div>
        <Link href="/tools/lagna">{isHi ? 'विवरण बदलें →' : 'Edit birth details →'}</Link>
      </div>

      {nearCusp && (
        <section className="b1-band">
          <div className="b1-in">
            <div className="b1-lux b1-lux--warm">
              <p className="b1-lux-eye">{isHi ? 'संधि सूचना' : 'Important Note — Sandhi'}</p>
              <p className="b1-lux-text" style={{ marginTop: 4 }}>
                {isHi ? 'आपका जन्म समय राशि परिवर्तन (संधि) के बहुत निकट है। कुछ मिनट का अंतर लग्न बदल सकता है।' : 'Your birth time sits near a sign boundary (Sandhi). Even a few minutes difference could shift your rising sign.'}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Lagna Chart + Lord Position */}
      <section className="b1-band">
        <div className="b1-in b1-2col" style={{ alignItems: 'center' }}>
          <div className="b1-lux" style={{ textAlign: 'center' }}>
            <NorthChart chart={rashiChart(chart)} title={isHi ? 'आपका लग्न चार्ट (D-1)' : 'Your Lagna Chart (D-1)'} locale={locale} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <article className="b1-lux b1-lux--dark">
              <div className="b1-lux-head">
                <img src={zodiacImage(chart.lagna.sign.index)} alt={chart.lagna.sign.name[locale]} style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover', border: '1.6px solid #dfbe83' }} />
                <div><p className="b1-lux-eye">{isHi ? 'लग्न स्वामी स्थिति' : 'Position of Lagna Lord'}</p><h3 className="b1-lux-title">{GRAHA_NAMES[lord][locale]}</h3></div>
              </div>
              <p className="b1-lux-text">{lordRole[locale]}</p>
            </article>
            <article className="b1-lux b1-lux--warm">
              <p className="b1-lux-eye">{isHi ? 'व्यक्तित्व सार' : 'Your Personality'}</p>
              <p className="b1-lux-text">{meaning.personality[locale]}</p>
            </article>
          </div>
        </div>
      </section>

      {/* Basic Info 5-up + Lucky Factors Oxblood Bar */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'मूल तत्व एवं शुभ कारक' : 'Basic Information & Lucky Factors'}</h2><span className="ln r" /></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 14 }}>
            {[
              { k: isHi ? 'तत्व' : 'Element', v: meaning.element[locale] },
              { k: isHi ? 'स्वभाव (Quality)' : 'Quality', v: meaning.quality[locale] },
              { k: isHi ? 'स्वामी ग्रह' : 'Ruling Planet', v: GRAHA_NAMES[lord][locale] },
              { k: isHi ? 'शरीर भाग' : 'Body Part', v: meaning.bodyPart[locale] },
              { k: isHi ? 'रत्न' : 'Gemstone', v: meaning.gemstone[locale] },
            ].map((row) => (
              <div key={row.k} className="b1-lux" style={{ padding: '16px 18px', textAlign: 'center' }}>
                <p className="b1-lux-eye">{row.k}</p>
                <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 19, color: 'var(--vc-oxblood)' }}>{row.v}</strong>
              </div>
            ))}
          </div>
          <div className="b1-lux b1-lux--dark" style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-around', gap: 14 }}>
            <div><p className="b1-lux-eye">{isHi ? 'शुभ रंग' : 'Lucky Colour'}</p><strong>{meaning.luckyColor[locale]}</strong></div>
            <div><p className="b1-lux-eye">{isHi ? 'शुभ दिन' : 'Lucky Day'}</p><strong>{meaning.luckyDay[locale]}</strong></div>
            <div><p className="b1-lux-eye">{isHi ? 'शुभ अंक' : 'Lucky Numbers'}</p><strong>{meaning.luckyNumber.join(', ')}</strong></div>
          </div>
        </div>
      </section>

      {/* Strengths, Weaknesses, Physical Traits, Careers */}
      <section className="b1-band">
        <div className="b1-in b1-2col">
          <article className="b1-lux b1-lux--emerald">
            <h3 className="b1-lux-title">{isHi ? 'आपकी शक्तियाँ' : 'Your Strengths'}</h3>
            <ul className="b1-chk">{meaning.strengths[locale].map((s, i) => <li key={i}><span className="b1-chk-ico">✓</span><span>{s}</span></li>)}</ul>
          </article>
          <article className="b1-lux b1-lux--rose">
            <h3 className="b1-lux-title">{isHi ? 'ध्यान देने योग्य क्षेत्र' : 'Your Watch Points'}</h3>
            <ul className="b1-chk">{meaning.weaknesses[locale].map((w, i) => <li key={i}><span className="b1-chk-ico">•</span><span>{w}</span></li>)}</ul>
          </article>
          <article className="b1-lux">
            <h3 className="b1-lux-title">{isHi ? 'शारीरिक लक्षण' : 'Physical Traits'}</h3>
            <ul className="b1-chk">{meaning.physicalTraits[locale].map((p, i) => <li key={i}><span className="b1-chk-ico">✓</span><span>{p}</span></li>)}</ul>
          </article>
          <article className="b1-lux b1-lux--warm">
            <h3 className="b1-lux-title">{isHi ? 'उपयुक्त करियर क्षेत्र' : 'Suitable Careers'}</h3>
            <div className="b1-pill-row">{meaning.career[locale].map((c, i) => <span key={i} className="b1-pill">{c}</span>)}</div>
            <p className="b1-lux-text">{meaning.relationships[locale]}</p>
          </article>
        </div>
      </section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/lagna" className="b1-act-btn dark">{isHi ? 'नई गणना करें →' : 'Calculate Again →'}</Link>
      </div>

      <ShareToolOrResult
        mode="result"
        heading={isHi ? 'अपना परिणाम साझा करें' : 'Share Your Result'}
        subtitle={isHi ? 'केवल मुख्य लग्न और टूल लिंक साझा होता है — आपके जन्म विवरण गोपनीय रहते हैं।' : 'Shares only your rising sign & tool link — birth details remain private.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? `${chart.lagna.sign.name.hi} लग्न` : `${chart.lagna.sign.name.en} Lagna`}
        cardSub={`${chart.lagna.degree.toFixed(2)}° · ${GRAHA_NAMES[lord][locale]}`}
        cardImageSrc={zodiacImage(chart.lagna.sign.index)}
        shareUrl={toolUrl}
        shareText={isHi ? 'अपनी वैदिक लग्न राशि और चार्ट निशुल्क जानें:' : 'Find your Vedic Lagna (Ascendant) & chart free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <EcosystemPlacements slug="lagna" locale={locale} context="lagna" />
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'}
        subtitle={isHi ? 'जन्म कुंडली, चंद्र राशि, नक्षत्र और रत्न सलाहकार भी देखें।' : 'Explore Kundli, Moon Sign, Nakshatra & Gemstone Recommender.'}
        variant="four-up"
        items={[
          { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'D-1, D-9, D-10 & dashas.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' },
          { id: 'moon-sign', name: isHi ? 'चंद्र राशि' : 'Moon Sign', description: isHi ? 'जन्म चंद्र राशि।' : 'Vedic Rashi & traits.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/moon-sign' : '/tools/moon-sign', imageSrc: '/images/dynamic/tools/moon-sign/hero.webp' },
          { id: 'nakshatra', name: isHi ? 'नक्षत्र' : 'Nakshatra', description: isHi ? 'जन्म नक्षत्र व पाद।' : 'Birth star & deity.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/nakshatra' : '/tools/nakshatra', imageSrc: '/images/dynamic/tools/nakshatra/hero.webp' },
          { id: 'gemstone-recommender', name: isHi ? 'रत्न सलाहकार' : 'Gemstone Recommender', description: isHi ? 'लग्न अनुसार शुभ रत्न।' : 'Ascendant stone guide.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/gemstone-recommender' : '/tools/gemstone-recommender', imageSrc: '/images/blog/gemstone-recommender/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये गणनाएँ पारंपरिक वैदिक ज्योतिष सिद्धांतों पर आधारित हैं।' : 'For educational and informational purposes only. Based on traditional Vedic astrology principles.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
