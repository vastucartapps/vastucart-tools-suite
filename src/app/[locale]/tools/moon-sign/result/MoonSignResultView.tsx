'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { calculateMoonSign, ZODIAC_SIGNS, type BirthDetails } from '@/lib/astrology';
import { GRAHA_NAMES, type Graha } from '@/lib/astrology/engine/rules';
import { getMoonSignMeaning } from '@/lib/astrology/data/moon-sign-meanings';
import { zodiacImage } from '@/lib/astrology/dynamic-art';
import { UnknownTimeNote } from '@/components/tools/birth-form';
import { loadToolInputs } from '@/lib/tools/result-session';
import {
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish, EcosystemPlacements } from '@/components/heritage';

const ELEMENT_NAMES = {
  fire: { en: 'Fire (Agni)', hi: 'अग्नि' },
  earth: { en: 'Earth (Prithvi)', hi: 'पृथ्वी' },
  air: { en: 'Air (Vayu)', hi: 'वायु' },
  water: { en: 'Water (Jal)', hi: 'जल' },
};

interface StoredBirth extends BirthDetails { __timeUnknown?: boolean; }
interface Props { locale: 'en' | 'hi'; }

export function MoonSignResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [birth, setBirth] = useState<StoredBirth | null>(null);

  useEffect(() => {
    const stored = loadToolInputs<StoredBirth>('moon-sign');
    if (stored?.year && stored?.month && stored?.day) setBirth(stored);
    setReady(true);
  }, []);

  const data = useMemo(() => {
    if (!birth) return null;
    const res = calculateMoonSign(birth);
    const meaning = getMoonSignMeaning(res.sign.index);
    return { res, meaning };
  }, [birth]);

  if (!ready) {
    return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'चंद्र राशि गणना हो रही है…' : 'Calculating your Moon Sign…'}</p></div>;
  }

  if (!data || !birth || !data.meaning) {
    return (
      <div className="b1-stage" style={{ padding: '40px 16px 72px' }}>
        <div className="b1-empty">
          <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span>
          <h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले अपना जन्म विवरण दर्ज करें' : 'There is no result here yet'}</h1>
          <p style={{ fontSize: 15, color: 'var(--vc-charcoal)', margin: '0 0 22px' }}>{isHi ? 'चंद्र राशि जानने के लिए जन्म विवरण भरें।' : 'Enter your birth date and place to discover your Vedic Moon Sign.'}</p>
          <Link href="/tools/moon-sign" className="b1-cta">{isHi ? 'चंद्र राशि टूल खोलें →' : 'Open Moon Sign Tool →'}</Link>
        </div>
      </div>
    );
  }

  const { res, meaning } = data;
  const lordKey = meaning.rulingPlanet.toLowerCase() as Graha;
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/moon-sign' : 'https://www.vastucart.in/tools/moon-sign';

  return (
    <div className="b1-stage">
      <section className="b1-hero b1-hero--slate">
        <img className="b1-hero-bg" src="/images/dynamic/tools/moon-sign/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb">
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools/moon-sign">{isHi ? 'चंद्र राशि' : 'Moon Sign'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'परिणाम' : 'Result'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'वैदिक चंद्र राशि विश्लेषण' : 'Vedic Moon Sign Analysis'}</p>
            <h1 className="b1-h1">{isHi ? `${res.sign.name.hi} राशि` : `${res.sign.name.en} Moon Sign`}</h1>
            <p className="b1-sub">{isHi ? `${res.nakshatra.name.hi} नक्षत्र (पाद ${res.pada}) · ${res.degreeInSign.toFixed(2)}°` : `${res.nakshatra.name.en} Nakshatra (Pada ${res.pada}) · ${res.degreeInSign.toFixed(2)}°`}</p>
          </div>
        </div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'जन्म:' : 'Birth:'}</span>
          <strong>{`${birth.day}/${birth.month}/${birth.year}`}</strong>
          <span style={{ opacity: 0.65 }}>·</span>
          <span>{res.sign.name[locale]} · {res.nakshatra.name[locale]}</span>
        </div>
        <Link href="/tools/moon-sign">{isHi ? 'विवरण बदलें →' : 'Edit details →'}</Link>
      </div>

      {birth.__timeUnknown && (
        <section className="b1-band">
          <div className="b1-in"><UnknownTimeNote birth={birth} reads="signs" locale={locale} /></div>
        </section>
      )}

      {/* Moon Sign Sanctuary Card */}
      <section className="b1-band">
        <div className="b1-in b1-res-hero">
          <div style={{ textAlign: 'center' }}>
            <div className="b1-arch"><img src={zodiacImage(res.sign.index)} alt={res.sign.name[locale]} /></div>
          </div>
          <div className="b1-vdiv" aria-hidden="true" />
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
              <span className="b1-tag b1-tag--dark">{res.nakshatra.name[locale]} · {isHi ? `पाद ${res.pada}` : `Pada ${res.pada}`}</span>
              <span className="b1-tag b1-tag--gold">{ELEMENT_NAMES[meaning.element][locale]}</span>
              <span className="b1-tag">{GRAHA_NAMES[lordKey]?.[locale] ?? meaning.rulingPlanet}</span>
            </div>
            <h2 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 'clamp(28px, 3vw, 40px)', color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{res.sign.name.en} ({res.sign.name.hi})</h2>
            <p style={{ margin: '0 0 10px', fontSize: 15.5, lineHeight: 1.62, color: 'var(--vc-charcoal)', maxWidth: '66ch' }}>{meaning.overview[locale]}</p>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'var(--vc-espresso)', maxWidth: '66ch' }}>{meaning.personality[locale]}</p>
          </div>
        </div>
      </section>

      {/* Positive / Challenges / Emotional / Relationships / Career */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-2col">
            <article className="b1-lux b1-lux--emerald">
              <h3 className="b1-lux-title">{isHi ? 'सकारात्मक गुण' : 'Positive Traits'}</h3>
              <ul className="b1-chk">{meaning.positiveTraits.map((pt, i) => <li key={i}><span className="b1-chk-ico">✓</span><span>{pt[locale]}</span></li>)}</ul>
            </article>
            <article className="b1-lux b1-lux--rose">
              <h3 className="b1-lux-title">{isHi ? 'चुनौतियाँ' : 'Challenges'}</h3>
              <ul className="b1-chk">{meaning.negativeTraits.map((nt, i) => <li key={i}><span className="b1-chk-ico">•</span><span>{nt[locale]}</span></li>)}</ul>
            </article>
          </div>

          <div className="b1-3col" style={{ marginTop: 18 }}>
            <article className="b1-lux"><h3 className="b1-lux-title" style={{ fontSize: 20 }}>{isHi ? 'भावनात्मक स्वभाव' : 'Emotional Nature'}</h3><p className="b1-lux-text">{meaning.emotionalNature[locale]}</p></article>
            <article className="b1-lux b1-lux--warm"><h3 className="b1-lux-title" style={{ fontSize: 20 }}>{isHi ? 'संबंध और प्रेम' : 'Relationships'}</h3><p className="b1-lux-text">{meaning.relationships[locale]}</p></article>
            <article className="b1-lux b1-lux--slate"><h3 className="b1-lux-title" style={{ fontSize: 20 }}>{isHi ? 'करियर शक्तियाँ' : 'Career Strengths'}</h3><div className="b1-pill-row">{meaning.careerStrengths.map((cs, i) => <span key={i} className="b1-pill">{cs[locale]}</span>)}</div></article>
          </div>
        </div>
      </section>

      {/* Lucky Factors + Spiritual Guidance + Compatible Signs */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-2col">
            <article className="b1-lux b1-lux--dark">
              <p className="b1-lux-eye">{isHi ? 'शुभ कारक' : 'Lucky Factors'}</p>
              <div className="b1-pill-row">
                <span className="b1-pill">{isHi ? 'रंग: ' : 'Colour: '}{meaning.luckyColor[locale]}</span>
                <span className="b1-pill">{isHi ? 'अंक: ' : 'Number: '}{meaning.luckyNumber}</span>
                <span className="b1-pill">{isHi ? 'दिन: ' : 'Day: '}{meaning.luckyDay[locale]}</span>
              </div>
              <p className="b1-lux-text" style={{ marginTop: 14 }}><strong>{isHi ? 'आराध्य देवता: ' : 'Ruling Deity: '}</strong>{meaning.rulingDeity[locale]}</p>
              <p className="b1-lux-text" style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 20, color: '#f8e5ba' }}>{meaning.mantra[locale]}</p>
            </article>

            <article className="b1-lux">
              <p className="b1-lux-eye">{isHi ? 'अनुकूल चंद्र राशियाँ' : 'Compatible Moon Signs'}</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10, marginTop: 12 }}>
                {meaning.compatibleSigns.map((idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 12, background: '#fffdf8', border: '1px solid rgba(176,141,87,0.45)' }}>
                    <img src={zodiacImage(idx)} alt={ZODIAC_SIGNS[idx].name[locale]} style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover', border: '1px solid #dfbe83' }} />
                    <strong style={{ fontSize: 13.5, color: 'var(--vc-oxblood)' }}>{ZODIAC_SIGNS[idx].name[locale]}</strong>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/moon-sign" className="b1-act-btn dark">{isHi ? 'नई गणना करें →' : 'Check Another Date →'}</Link>
      </div>

      <ShareToolOrResult
        mode="result"
        heading={isHi ? 'अपना परिणाम साझा करें' : 'Share Your Result'}
        subtitle={isHi ? 'केवल आपकी चंद्र राशि और टूल लिंक साझा होता है — आपके जन्म विवरण गोपनीय रहते हैं।' : 'Shares only your Moon Sign & tool link — birth details remain private.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? `${res.sign.name.hi} राशि` : `${res.sign.name.en} Rashi`}
        cardSub={`${res.nakshatra.name[locale]} · Pada ${res.pada}`}
        cardImageSrc={zodiacImage(res.sign.index)}
        shareUrl={toolUrl}
        shareText={isHi ? 'अपनी वैदिक चंद्र राशि और नक्षत्र निशुल्क जानें:' : 'Find your Vedic Moon Sign (Rashi) & Nakshatra free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <EcosystemPlacements slug="moon-sign" locale={locale} context="moon-sign" />
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'}
        subtitle={isHi ? 'नक्षत्र, लग्न, जन्म कुंडली और साढ़े साती भी देखें।' : 'Explore Nakshatra, Lagna, Kundli & Sade Sati.'}
        variant="four-up"
        items={[
          { id: 'nakshatra', name: isHi ? 'नक्षत्र कैलकुलेटर' : 'Nakshatra', description: isHi ? 'जन्म नक्षत्र व देवता।' : 'Birth star & deity.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/nakshatra' : '/tools/nakshatra', imageSrc: '/images/dynamic/tools/nakshatra/hero.webp' },
          { id: 'lagna', name: isHi ? 'लग्न कैलकुलेटर' : 'Lagna', description: isHi ? 'उदय राशि व चार्ट।' : 'Rising sign & chart.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/lagna' : '/tools/lagna', imageSrc: '/images/dynamic/tools/lagna-ascendant/hero.webp' },
          { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'D-1, D-9 & dashas.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' },
          { id: 'sade-sati', name: isHi ? 'साढ़े साती' : 'Sade Sati', description: isHi ? 'शनि साढ़े साती चरण।' : 'Saturn transit phase.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/sade-sati' : '/tools/sade-sati', imageSrc: '/images/dynamic/tools/sade-sati/hero.webp' },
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
