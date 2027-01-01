'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { getRoomVastuAdvice, type Direction, type RoomType } from '@/lib/vastu/room-advisor';
import { loadToolInputs } from '@/lib/tools/result-session';
import {
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish, EcosystemPlacements } from '@/components/heritage';

const STATUS_LABELS: Record<string, { en: string; hi: string }> = {
  ideal: { en: 'Ideal Placement', hi: 'आदर्श स्थान' },
  good: { en: 'Good Placement', hi: 'शुभ स्थान' },
  acceptable: { en: 'Acceptable — Minor Adjustments', hi: 'स्वीकार्य — हल्के उपाय' },
  avoid: { en: 'Needs Vastu Remedies', hi: 'वास्तु उपाय आवश्यक' },
};

interface Props { locale: 'en' | 'hi'; }

export function RoomAdvisorResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState<{ roomType: RoomType; currentDirection: Direction } | null>(null);

  useEffect(() => {
    const stored = loadToolInputs<{ roomType?: RoomType; currentDirection?: Direction }>('room-advisor');
    if (stored?.roomType && stored?.currentDirection) {
      setSaved({ roomType: stored.roomType, currentDirection: stored.currentDirection });
    }
    setReady(true);
  }, []);

  const result = useMemo(() => (saved ? getRoomVastuAdvice(saved) : null), [saved]);

  if (!ready) {
    return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'वास्तु रिपोर्ट तैयार हो रही है…' : 'Preparing your room Vastu report…'}</p></div>;
  }

  if (!result || !saved) {
    return (
      <div className="b1-stage" style={{ padding: '40px 16px 72px' }}>
        <div className="b1-empty">
          <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span>
          <h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले कमरा और दिशा चुनें' : 'There is no result here yet'}</h1>
          <p style={{ fontSize: 15, color: 'var(--vc-charcoal)', margin: '0 0 22px' }}>{isHi ? 'किसी भी कमरे के रंग, प्लेसमेंट और उपाय देखने के लिए टूल खोलें।' : 'Choose a room type and direction on the advisor page to see your report.'}</p>
          <Link href="/tools/room-advisor" className="b1-cta">{isHi ? 'रूम सलाहकार खोलें →' : 'Open Room Advisor →'}</Link>
        </div>
      </div>
    );
  }

  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/room-advisor' : 'https://www.vastucart.in/tools/room-advisor';

  return (
    <div className="b1-stage">
      <section className="b1-hero b1-hero--emerald">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/room-advisor/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb">
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools/room-advisor">{isHi ? 'रूम सलाहकार' : 'Room Advisor'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'परिणाम' : 'Result'}</span>
            </nav>
            <p className="b1-eye">{STATUS_LABELS[result.currentSuitability][locale]}</p>
            <h1 className="b1-h1">{result.roomName[locale]} · {result.currentDirectionName[locale]}</h1>
            <p className="b1-sub">{result.currentSuitabilityReason[locale]}</p>
          </div>
        </div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'चयन:' : 'Selected:'}</span>
          <strong>{result.roomName[locale]}</strong>
          <span style={{ opacity: 0.65 }}>·</span>
          <span>{result.currentDirectionName[locale]}</span>
        </div>
        <Link href="/tools/room-advisor">{isHi ? 'दूसरा कमरा जाँचें →' : 'Check another room →'}</Link>
      </div>

      {/* Ideal vs Avoid Directions */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'दिशा उपयुक्तता और रंग पैलेट' : 'Directions & Colour Palette'}</h2><span className="ln r" /></div>
          <div className="b1-2col">
            <article className="b1-lux b1-lux--emerald">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--gold">✓</span><div><p className="b1-lux-eye">{isHi ? 'श्रेष्ठ दिशाएँ' : 'Recommended Zones'}</p><h3 className="b1-lux-title">{isHi ? 'आदर्श दिशाएँ' : 'Ideal Directions'}</h3></div></div>
              <ul className="b1-chk">{result.idealDirections.map((d, i) => <li key={i}><span className="b1-chk-ico">✓</span><span><strong>{d.directionName[locale]}</strong> — {d.reason[locale]}</span></li>)}</ul>
            </article>
            <article className="b1-lux b1-lux--rose">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--terra">!</span><div><p className="b1-lux-eye">{isHi ? 'सावधानी क्षेत्र' : 'Zones to Balance'}</p><h3 className="b1-lux-title">{isHi ? 'बचने योग्य दिशाएँ' : 'Avoid Directions'}</h3></div></div>
              <ul className="b1-chk">{result.avoidDirections.map((d, i) => <li key={i}><span className="b1-chk-ico">•</span><span><strong>{d.directionName[locale]}</strong> — {d.reason[locale]}</span></li>)}</ul>
            </article>
          </div>

          <div className="b1-2col" style={{ marginTop: 18 }}>
            <article className="b1-lux">
              <p className="b1-lux-eye">{isHi ? 'दीवार और सजावट' : 'Recommended Wall Shades'}</p>
              <h3 className="b1-lux-title" style={{ marginBottom: 12 }}>{isHi ? 'शुभ रंग' : 'Harmonious Colours'}</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {result.colors.recommended.map((c, i) => (
                  <div key={i} className="b1-pill" style={{ padding: '7px 13px' }}>
                    <span style={{ width: 16, height: 16, borderRadius: '50%', background: c.hexCode, border: '1px solid rgba(0,0,0,0.22)', display: 'inline-block' }} />
                    <span>{c.color[locale]}</span>
                  </div>
                ))}
              </div>
            </article>
            <article className="b1-lux b1-lux--warm">
              <p className="b1-lux-eye">{isHi ? 'कम प्रयोग करें' : 'Use Sparingly'}</p>
              <h3 className="b1-lux-title" style={{ marginBottom: 12 }}>{isHi ? 'बचने योग्य रंग' : 'Colours to Avoid'}</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {result.colors.avoid.map((c, i) => (
                  <div key={i} className="b1-pill" style={{ padding: '7px 13px' }}>
                    <span style={{ width: 16, height: 16, borderRadius: '50%', background: c.hexCode, border: '1px solid rgba(0,0,0,0.22)', display: 'inline-block' }} />
                    <span>{c.color[locale]}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Furniture Placement & Remedies */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'फर्नीचर प्लेसमेंट और सरल उपाय' : 'Placement Rules & Remedies'}</h2><span className="ln r" /></div>
          <div className="b1-3col">
            {result.placementTips.map((tip, i) => (
              <article key={i} className="b1-lux">
                <p className="b1-lux-eye">{tip.item[locale]}</p>
                <h3 className="b1-lux-title" style={{ fontSize: 19, marginBottom: 8 }}>{tip.placement[locale]}</h3>
                <p className="b1-lux-text" style={{ marginTop: 0 }}>{tip.reason[locale]}</p>
              </article>
            ))}
          </div>

          {result.remedies.length > 0 && (
            <div className="b1-lux b1-lux--slate" style={{ marginTop: 18 }}>
              <p className="b1-lux-eye">{isHi ? 'बिना तोड़-फोड़ वाले उपाय' : 'Priority Remedies'}</p>
              <h3 className="b1-lux-title">{isHi ? 'संतुलन के व्यावहारिक कदम' : 'Simple Non-Structural Corrections'}</h3>
              <ul className="b1-chk">{result.remedies.map((rem, i) => <li key={i}><span className="b1-chk-ico">✓</span><span><strong>{rem.issue[locale]}:</strong> {rem.remedy[locale]}</span></li>)}</ul>
            </div>
          )}

          <div className="b1-2col" style={{ marginTop: 18 }}>
            <article className="b1-lux b1-lux--emerald">
              <h3 className="b1-lux-title">{isHi ? 'क्या करें (Do’s)' : 'Do’s'}</h3>
              <ul className="b1-chk">{result.dosList.map((d, i) => <li key={i}><span className="b1-chk-ico">✓</span><span>{d[locale]}</span></li>)}</ul>
            </article>
            <article className="b1-lux b1-lux--dark">
              <h3 className="b1-lux-title">{isHi ? 'क्या न करें (Don’ts)' : 'Don’ts'}</h3>
              <ul className="b1-chk">{result.dontsList.map((d, i) => <li key={i}><span className="b1-chk-ico">•</span><span>{d[locale]}</span></li>)}</ul>
            </article>
          </div>
        </div>
      </section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/room-advisor" className="b1-act-btn dark">{isHi ? 'दूसरा कमरा जाँचें →' : 'Check Another Room →'}</Link>
      </div>

      <ShareToolOrResult
        mode="result"
        heading={isHi ? 'यह गाइड साझा करें' : 'Share This Guide'}
        subtitle={isHi ? 'हर कमरे की वास्तु दिशा और रंग सलाह परिवार के साथ साझा करें।' : 'Share Vastu placement & paint guidance with family or architects.'}
        cardEyebrow="VastuCart"
        cardTitle={result.roomName[locale]}
        cardSub={`${result.currentDirectionName[locale]} · ${STATUS_LABELS[result.currentSuitability][locale]}`}
        cardImageSrc="/images/dynamic/tools/room-advisor/hero-wide.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'हर कमरे की वास्तु दिशा और रंग उपाय निशुल्क देखें:' : 'Check room-by-room Vastu directions, colours & remedies free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <EcosystemPlacements slug="room-advisor" locale={locale} context="room-advisor" />
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'}
        subtitle={isHi ? 'घर नंबर, शुभ मुहूर्त, शुभ रंग और लो शु ग्रिड भी देखें।' : 'Explore House Number, Muhurat Finder, Lucky Colour & Lo Shu Grid.'}
        variant="four-up"
        items={[
          { id: 'house-number', name: isHi ? 'घर नंबर वास्तु' : 'House Number', description: isHi ? 'पते की अनुकूलता।' : 'Address harmony & remedies.', categoryLabel: isHi ? 'श्रेणी: वास्तु' : 'Category: Vastu', inputLabel: isHi ? 'इनपुट: पता' : 'Input: Address', href: isHi ? '/hi/tools/house-number' : '/tools/house-number', imageSrc: '/images/dynamic/tools/house-number/hero-wide.webp' },
          { id: 'muhurat-finder', name: isHi ? 'शुभ मुहूर्त' : 'Muhurat Finder', description: isHi ? 'गृह प्रवेश मुहूर्त।' : 'Auspicious timing windows.', categoryLabel: isHi ? 'श्रेणी: मुहूर्त' : 'Category: Muhurat', inputLabel: isHi ? 'इनपुट: अवसर + शहर' : 'Input: Occasion + City', href: isHi ? '/hi/tools/muhurat-finder' : '/tools/muhurat-finder', imageSrc: '/images/dynamic/tools/muhurat-finder/hero-wide.webp' },
          { id: 'lucky-color', name: isHi ? 'शुभ रंग' : 'Lucky Colour', description: isHi ? 'ग्रह अनुसार रंग।' : 'Planetary palette.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: DOB' : 'Input: Birth Date', href: isHi ? '/hi/tools/lucky-color' : '/tools/lucky-color', imageSrc: '/images/dynamic/tools/lucky-color/hero.webp' },
          { id: 'lo-shu-grid', name: isHi ? 'लो शु ग्रिड' : 'Lo Shu Grid', description: isHi ? '3×3 जन्म मैट्रिक्स।' : '3×3 birth matrix.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: DOB' : 'Input: Birth Date', href: isHi ? '/hi/tools/lo-shu-grid' : '/tools/lo-shu-grid', imageSrc: '/images/dynamic/tools/loshu/hero-board.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये सुझाव पारंपरिक वास्तु शास्त्र सिद्धांतों पर आधारित हैं।' : 'For educational and informational purposes only. Based on traditional Vastu Shastra principles.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
