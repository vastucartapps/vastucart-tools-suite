'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { calculateMoonSign, type BirthDetails } from '@/lib/astrology';
import { getNakshatraMeaning } from '@/lib/astrology/data/nakshatra-meanings';
import { GRAHA_NAMES } from '@/lib/astrology/engine/rules';
import { nakshatraDeityImage, nakshatraImage, planetImage } from '@/lib/astrology/dynamic-art';
import { UnknownTimeNote } from '@/components/tools/birth-form';
import { loadToolInputs } from '@/lib/tools/result-session';
import {
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish, EcosystemPlacements } from '@/components/heritage';

interface StoredBirth extends BirthDetails { __timeUnknown?: boolean; }
interface Props { locale: 'en' | 'hi'; }

export function NakshatraResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [birth, setBirth] = useState<StoredBirth | null>(null);

  useEffect(() => {
    const stored = loadToolInputs<StoredBirth>('nakshatra');
    if (stored?.year && stored?.month && stored?.day) setBirth(stored);
    setReady(true);
  }, []);

  const data = useMemo(() => {
    if (!birth) return null;
    const moon = calculateMoonSign(birth);
    const meaning = getNakshatraMeaning(moon.nakshatra.index);
    return { moon, meaning };
  }, [birth]);

  if (!ready) {
    return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'नक्षत्र गणना हो रही है…' : 'Calculating your birth star…'}</p></div>;
  }

  if (!data || !birth || !data.meaning) {
    return (
      <div className="b1-stage" style={{ padding: '40px 16px 72px' }}>
        <div className="b1-empty">
          <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span>
          <h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले अपना जन्म विवरण दर्ज करें' : 'There is no result here yet'}</h1>
          <p style={{ fontSize: 15, color: 'var(--vc-charcoal)', margin: '0 0 22px' }}>{isHi ? 'अपना नक्षत्र और पाद जानने के लिए जन्म विवरण भरें।' : 'Enter your birth details to reveal your Vedic Nakshatra & deity.'}</p>
          <Link href="/tools/nakshatra" className="b1-cta">{isHi ? 'नक्षत्र टूल खोलें →' : 'Open Nakshatra Tool →'}</Link>
        </div>
      </div>
    );
  }

  const { moon, meaning } = data;
  const idx = moon.nakshatra.index;
  const lordKey = moon.nakshatra.lord.toLowerCase();
  const lordName = GRAHA_NAMES[lordKey]?.[locale] ?? moon.nakshatra.lord;
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/nakshatra' : 'https://www.vastucart.in/tools/nakshatra';

  return (
    <div className="b1-stage">
      <section className="b1-hero">
        <img className="b1-hero-bg" src="/images/dynamic/tools/nakshatra/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb">
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools/nakshatra">{isHi ? 'नक्षत्र' : 'Nakshatra'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'परिणाम' : 'Result'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'जन्म नक्षत्र विश्लेषण' : 'Nakshatra Birth Star Reading'}</p>
            <h1 className="b1-h1">{meaning.name.en} ({meaning.name.hi})</h1>
            <p className="b1-sub">{isHi ? `पाद ${moon.pada} / 4 · चंद्र राशि: ${moon.sign.name.hi} · स्वामी: ${lordName}` : `Pada ${moon.pada} of 4 · Moon Sign: ${moon.sign.name.en} · Lord: ${lordName}`}</p>
          </div>
        </div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'जन्म:' : 'Birth:'}</span>
          <strong>{`${birth.day}/${birth.month}/${birth.year}`}</strong>
          <span style={{ opacity: 0.65 }}>·</span>
          <span>{meaning.name[locale]} ({isHi ? `पाद ${moon.pada}` : `Pada ${moon.pada}`})</span>
        </div>
        <Link href="/tools/nakshatra">{isHi ? 'विवरण बदलें →' : 'Edit details →'}</Link>
      </div>

      {birth.__timeUnknown && (
        <section className="b1-band">
          <div className="b1-in"><UnknownTimeNote birth={birth} reads="stars" locale={locale} /></div>
        </section>
      )}

      {/* Main Nakshatra Sanctuary Card (real nakshatra artwork!) */}
      <section className="b1-band">
        <div className="b1-in b1-res-hero">
          <div style={{ textAlign: 'center' }}>
            <div className="b1-arch"><img src={nakshatraImage(idx)} alt={meaning.name[locale]} /></div>
          </div>
          <div className="b1-vdiv" aria-hidden="true" />
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
              <span className="b1-tag b1-tag--dark">{isHi ? `पाद ${moon.pada} / 4` : `Pada ${moon.pada} of 4`}</span>
              <span className="b1-tag b1-tag--gold">{moon.sign.name[locale]}</span>
              <span className="b1-tag">{meaning.element[locale]}</span>
            </div>
            <h2 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 'clamp(28px, 3vw, 40px)', color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{meaning.name.en} · {meaning.name.hi}</h2>
            <p style={{ margin: '0 0 14px', fontSize: 15.5, lineHeight: 1.62, color: 'var(--vc-charcoal)', maxWidth: '66ch' }}>{meaning.personality[locale]}</p>
            <div className="b1-pill-row">
              <span className="b1-pill">{isHi ? 'प्रतीक: ' : 'Symbol: '}{meaning.symbol[locale]}</span>
              <span className="b1-pill">{isHi ? 'गण: ' : 'Gana: '}{meaning.gana[locale]}</span>
              <span className="b1-pill">{isHi ? 'गुण: ' : 'Guna: '}{meaning.guna[locale]}</span>
              <span className="b1-pill">{isHi ? 'नाड़ी: ' : 'Nadi: '}{meaning.nadi[locale]}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3-up Lord, Deity & Pada Profile (real planet & deity portraits!) */}
      <section className="b1-band">
        <div className="b1-in b1-3col">
          <article className="b1-lux b1-lux--dark">
            <div className="b1-lux-head">
              <img src={planetImage(lordKey)} alt={lordName} style={{ width: 54, height: 54, borderRadius: '50%', objectFit: 'cover', border: '1.6px solid #dfbe83' }} />
              <div><p className="b1-lux-eye">{isHi ? 'नक्षत्र स्वामी' : 'Nakshatra Lord'}</p><h3 className="b1-lux-title">{lordName}</h3></div>
            </div>
            <p className="b1-lux-text">{isHi ? `विंशोत्तरी दशा की शुरुआत ${lordName} से होती है।` : `Your Vimshottari Mahadasha sequence begins with ${lordName}.`}</p>
          </article>

          <article className="b1-lux b1-lux--warm">
            <div className="b1-lux-head">
              <img src={nakshatraDeityImage(idx)} alt={meaning.deity[locale]} style={{ width: 54, height: 54, borderRadius: '50%', objectFit: 'cover', border: '1.6px solid #dfbe83' }} />
              <div><p className="b1-lux-eye">{isHi ? 'अधिष्ठात्री देवता' : 'Ruling Deity'}</p><h3 className="b1-lux-title" style={{ fontSize: 19 }}>{meaning.deity[locale]}</h3></div>
            </div>
            <p className="b1-lux-text">{isHi ? `योनि / पशु प्रतीक: ${meaning.animal.hi} · दिशा: ${meaning.direction.hi}` : `Animal symbol: ${meaning.animal.en} · Direction: ${meaning.direction.en}`}</p>
          </article>

          <article className="b1-lux b1-lux--emerald">
            <p className="b1-lux-eye">{isHi ? 'शुभ कारक' : 'Favourable Aspects'}</p>
            <h3 className="b1-lux-title">{isHi ? `पाद ${moon.pada} · ${moon.sign.name.hi}` : `Pada ${moon.pada} · ${moon.sign.name.en}`}</h3>
            <div className="b1-pill-row">
              <span className="b1-pill">{isHi ? 'अंक: ' : 'Numbers: '}{meaning.luckyNumbers.join(', ')}</span>
              {meaning.luckyColors.map((c, i) => <span key={i} className="b1-pill">{c[locale]}</span>)}
            </div>
            <p className="b1-lux-text" style={{ fontSize: 13.5 }}>{isHi ? 'शरीर भाग: ' : 'Body zone: '}{meaning.bodyPart[locale]}</p>
          </article>
        </div>
      </section>

      {/* Strengths, Challenges & Careers */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-2col">
            <article className="b1-lux b1-lux--emerald">
              <h3 className="b1-lux-title">{isHi ? 'प्रमुख विशेषताएँ' : 'Key Characteristics'}</h3>
              <ul className="b1-chk">{meaning.strengths[locale].map((s, i) => <li key={i}><span className="b1-chk-ico">✓</span><span>{s}</span></li>)}</ul>
            </article>
            <article className="b1-lux b1-lux--rose">
              <h3 className="b1-lux-title">{isHi ? 'संभावित चुनौतियाँ' : 'Possible Challenges'}</h3>
              <ul className="b1-chk">{meaning.weaknesses[locale].map((w, i) => <li key={i}><span className="b1-chk-ico">•</span><span>{w}</span></li>)}</ul>
            </article>
          </div>
          <article className="b1-lux" style={{ marginTop: 18 }}>
            <p className="b1-lux-eye">{isHi ? 'करियर एवं सामर्थ्य क्षेत्र' : 'Suitable Career Fields'}</p>
            <div className="b1-pill-row">{meaning.career[locale].map((c, i) => <span key={i} className="b1-pill">{c}</span>)}</div>
          </article>
        </div>
      </section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/nakshatra" className="b1-act-btn dark">{isHi ? 'नई गणना करें →' : 'Check Another Date →'}</Link>
      </div>

      <ShareToolOrResult
        mode="result"
        heading={isHi ? 'अपना परिणाम साझा करें' : 'Share Your Result'}
        subtitle={isHi ? 'केवल आपका जन्म नक्षत्र और टूल लिंक साझा होता है — आपके जन्म विवरण गोपनीय रहते हैं।' : 'Shares only your birth star & tool link — birth details remain private.'}
        cardEyebrow="VastuCart"
        cardTitle={meaning.name[locale]}
        cardSub={`Pada ${moon.pada} · ${moon.sign.name[locale]}`}
        cardImageSrc={nakshatraImage(idx)}
        shareUrl={toolUrl}
        shareText={isHi ? 'अपना जन्म नक्षत्र, देवता और पाद निशुल्क जानें:' : 'Find your Vedic Nakshatra (Birth Star), Deity & Pada free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <EcosystemPlacements slug="nakshatra" locale={locale} context="nakshatra" />
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'}
        subtitle={isHi ? 'चंद्र राशि, लग्न, जन्म कुंडली और शिशु नाम भी देखें।' : 'Explore Moon Sign, Lagna, Kundli & Baby Name.'}
        variant="four-up"
        items={[
          { id: 'moon-sign', name: isHi ? 'चंद्र राशि' : 'Moon Sign', description: isHi ? 'जन्म चंद्र राशि।' : 'Vedic Rashi & traits.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/moon-sign' : '/tools/moon-sign', imageSrc: '/images/dynamic/tools/moon-sign/hero.webp' },
          { id: 'lagna', name: isHi ? 'लग्न कैलकुलेटर' : 'Lagna', description: isHi ? 'उदय राशि व चार्ट।' : 'Rising sign & chart.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/lagna' : '/tools/lagna', imageSrc: '/images/dynamic/tools/lagna-ascendant/hero.webp' },
          { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'D-1, D-9 & dashas.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' },
          { id: 'child-name', name: isHi ? 'शिशु नाम' : 'Baby Name', description: isHi ? 'माता-पिता की जन्म तिथि से।' : 'Matched to both parents.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: माता-पिता DOB' : 'Input: Parents DOB', href: isHi ? '/hi/tools/child-name' : '/tools/child-name', imageSrc: '/images/dynamic/tools/baby-name-numerology/hero.webp' },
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
