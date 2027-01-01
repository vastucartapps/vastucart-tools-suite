'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { analyzeHouseNumber } from '@/lib/vastu/house-number';
import { loadToolInputs } from '@/lib/tools/result-session';
import {
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish, EcosystemPlacements } from '@/components/heritage';

function parseIso(iso: string) {
  const [year, month, day] = iso.split('-').map(Number);
  return { day, month, year };
}

interface Props { locale: 'en' | 'hi'; }

export function HouseNumberResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState<{ houseNumber: string; ownerDob?: string } | null>(null);
  const [compareInput, setCompareInput] = useState('');

  useEffect(() => {
    const stored = loadToolInputs<{ houseNumber?: string; ownerDob?: string }>('house-number');
    if (stored?.houseNumber) {
      setSaved({ houseNumber: stored.houseNumber, ownerDob: stored.ownerDob });
    }
    setReady(true);
  }, []);

  const result = useMemo(() => {
    if (!saved) return null;
    return analyzeHouseNumber({
      houseNumber: saved.houseNumber,
      ownerDob: saved.ownerDob && /^\d{4}-\d{2}-\d{2}$/.test(saved.ownerDob) ? parseIso(saved.ownerDob) : undefined,
    });
  }, [saved]);

  const comparison = useMemo(() => {
    if (!saved || !compareInput.trim() || !/[1-9a-zA-Z]/.test(compareInput)) return null;
    return analyzeHouseNumber({
      houseNumber: compareInput.trim(),
      ownerDob: saved.ownerDob && /^\d{4}-\d{2}-\d{2}$/.test(saved.ownerDob) ? parseIso(saved.ownerDob) : undefined,
    });
  }, [saved, compareInput]);

  if (!ready) {
    return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'वास्तु रिपोर्ट तैयार हो रही है…' : 'Preparing your house number report…'}</p></div>;
  }

  if (!result || !saved) {
    return (
      <div className="b1-stage" style={{ padding: '40px 16px 72px' }}>
        <div className="b1-empty">
          <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span>
          <h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले अपना घर नंबर दर्ज करें' : 'There is no result here yet'}</h1>
          <p style={{ fontSize: 15, color: 'var(--vc-charcoal)', margin: '0 0 22px' }}>{isHi ? 'गोपनीयता के लिए आपका पता केवल इसी टैब में रहता है।' : 'Enter your house or flat number to see its Vastu reading and remedies.'}</p>
          <Link href="/tools/house-number" className="b1-cta">{isHi ? 'घर नंबर टूल खोलें →' : 'Open House Number Tool →'}</Link>
        </div>
      </div>
    );
  }

  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/house-number' : 'https://www.vastucart.in/tools/house-number';
  const m = result.meaning;

  return (
    <div className="b1-stage">
      <section className="b1-hero b1-hero--slate">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/house-number/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb">
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools/house-number">{isHi ? 'घर संख्या' : 'House Number'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'परिणाम' : 'Result'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'मकान संख्या वास्तु रिपोर्ट' : 'Address Vastu Report'}</p>
            <h1 className="b1-h1">{result.originalNumber.toUpperCase()} → {result.reducedNumber}</h1>
            <p className="b1-sub">{m.planet[locale]} · {m.element[locale]} · {m.direction[locale]}</p>
          </div>
        </div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'पता:' : 'Address:'}</span>
          <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 20 }}>{result.originalNumber.toUpperCase()}</strong>
          {saved.ownerDob && <><span style={{ opacity: 0.65 }}>·</span><span>{isHi ? 'स्वामी DOB:' : 'Owner DOB:'} {saved.ownerDob}</span></>}
        </div>
        <Link href="/tools/house-number">{isHi ? 'दूसरा पता जाँचें →' : 'Edit address →'}</Link>
      </div>

      {/* Main Sanctuary Card */}
      <section className="b1-band">
        <div className="b1-in b1-res-hero">
          <div style={{ textAlign: 'center' }}>
            <div className="b1-arch"><img src={`/images/dynamic/numbers/num-${result.reducedNumber}.webp`} alt={String(result.reducedNumber)} /></div>
          </div>
          <div className="b1-vdiv" aria-hidden="true" />
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
              {result.rating && <span className="b1-tag b1-tag--dark">{isHi ? `स्कोर: ${result.rating.points} / ${result.rating.outOf}` : `Score: ${result.rating.points} / ${result.rating.outOf}`}</span>}
              <span className="b1-tag b1-tag--gold">{m.planet[locale]} · {m.element[locale]}</span>
              <span className="b1-tag">{isHi ? `शुभ दिशा: ${m.direction.hi}` : `Direction: ${m.direction.en}`}</span>
            </div>
            <h2 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 'clamp(26px, 2.8vw, 38px)', color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>
              {isHi ? `अंक ${result.reducedNumber} का वास्तु विश्लेषण` : `House Number ${result.reducedNumber} Reading`}
            </h2>
            <p style={{ margin: '0 0 12px', fontSize: 15.5, lineHeight: 1.62, color: 'var(--vc-charcoal)', maxWidth: '66ch' }}>{result.overallVerdict[locale]}</p>
            <div className="b1-pill-row">
              {m.keywords.map((k, i) => <span key={i} className="b1-pill">{k[locale]}</span>)}
            </div>
            {result.reductionSteps.length > 0 && (
              <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {result.reductionSteps.map((s, i) => (
                  <span key={i} style={{ fontSize: 12.5, fontWeight: 600, color: '#5b4432', padding: '4px 10px', borderRadius: 999, background: 'rgba(239,226,200,0.65)', border: '1px solid rgba(176,141,87,0.4)' }}>{s}</span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Luxury Detail Cards */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'उपयुक्तता, रंग और शुभ दिन' : 'Home Energy, Palette & Timing'}</h2><span className="ln r" /></div>
          <div className="b1-2col">
            <article className="b1-lux b1-lux--emerald">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--gold">✓</span><div><p className="b1-lux-eye">{isHi ? 'किसके लिए सर्वश्रेष्ठ' : 'Best Suited For'}</p><h3 className="b1-lux-title">{isHi ? 'अनुकूल परिवार व पेशे' : 'Ideal Residents'}</h3></div></div>
              <ul className="b1-chk">{m.bestFor.map((b, i) => <li key={i}><span className="b1-chk-ico">✓</span><span>{b[locale]}</span></li>)}</ul>
            </article>
            <article className="b1-lux b1-lux--warm">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--terra">!</span><div><p className="b1-lux-eye">{isHi ? 'ध्यान रखने योग्य' : 'Balance Areas'}</p><h3 className="b1-lux-title">{isHi ? 'सामान्य चुनौतियाँ' : 'Watch Points'}</h3></div></div>
              <ul className="b1-chk">{m.challenges.map((c, i) => <li key={i}><span className="b1-chk-ico">•</span><span>{c[locale]}</span></li>)}</ul>
            </article>
            <article className="b1-lux">
              <div className="b1-lux-head"><span className="b1-jewel"><LotusFlourish size={18} /></span><div><p className="b1-lux-eye">{isHi ? 'सजावट और रंग' : 'Harmonious Palette'}</p><h3 className="b1-lux-title">{isHi ? 'शुभ रंग और शुभ दिन' : 'Lucky Colours & Days'}</h3></div></div>
              <div className="b1-pill-row">{m.colors.map((c, i) => <span key={i} className="b1-pill">{c[locale]}</span>)}</div>
              <div className="b1-pill-row" style={{ marginTop: 10 }}>{result.luckyDays.map((d, i) => <span key={i} className="b1-pill">{d[locale]}</span>)}</div>
            </article>
            <article className="b1-lux b1-lux--slate">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--gold">ॐ</span><div><p className="b1-lux-eye">{result.remedies.length > 0 ? (isHi ? 'वास्तु उपाय' : 'Traditional Remedies') : (isHi ? 'ऊर्जा बढ़ाने के उपाय' : 'Energy Enhancements')}</p><h3 className="b1-lux-title">{result.remedies.length > 0 ? (isHi ? 'संतुलन के सरल कदम' : 'Balancing Your Entrance') : (isHi ? 'समृद्धि के सुझाव' : 'Amplifying Harmony')}</h3></div></div>
              <ul className="b1-chk">{(result.remedies.length > 0 ? result.remedies : result.enhancements).map((item, i) => <li key={i}><span className="b1-chk-ico">✓</span><span>{item[locale]}</span></li>)}</ul>
            </article>
          </div>
        </div>
      </section>

      {/* Live Compare Two Homes */}
      <section className="b1-band b1-no-print">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'दूसरे फ्लैट या घर से तुलना करें' : 'Compare With Another Home'}</h2><span className="ln r" /></div>
          <div style={{ maxWidth: 440, margin: '0 auto' }}>
            <input type="text" className="b1-input" style={{ textAlign: 'center' }} value={compareInput} onChange={(e) => setCompareInput(e.target.value)} placeholder={isHi ? 'जैसे: A-306 या 504' : 'e.g. A-306 or 504'} />
          </div>
          {comparison && (
            <div className="b1-2col" style={{ marginTop: 18 }}>
              <article className="b1-lux b1-lux--dark">
                <p className="b1-lux-eye">{isHi ? 'वर्तमान विकल्प' : 'Current Option'}</p>
                <h3 className="b1-lux-title">{result.originalNumber.toUpperCase()} → {result.reducedNumber}</h3>
                <p className="b1-lux-text">{m.planet[locale]} · {m.direction[locale]}{result.rating ? ` · ${result.rating.points} / ${result.rating.outOf}` : ''}</p>
              </article>
              <article className="b1-lux b1-lux--slate">
                <p className="b1-lux-eye">{isHi ? 'तुलना विकल्प' : 'Compared Option'}</p>
                <h3 className="b1-lux-title">{comparison.originalNumber.toUpperCase()} → {comparison.reducedNumber}</h3>
                <p className="b1-lux-text">{comparison.meaning.planet[locale]} · {comparison.meaning.direction[locale]}{comparison.rating ? ` · ${comparison.rating.points} / ${comparison.rating.outOf}` : ''}</p>
              </article>
            </div>
          )}
        </div>
      </section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/house-number" className="b1-act-btn dark">{isHi ? 'दूसरा घर जाँचें →' : 'Check Another Address →'}</Link>
      </div>

      <ShareToolOrResult
        mode="result"
        heading={isHi ? 'यह टूल साझा करें' : 'Share Your Reading'}
        subtitle={isHi ? 'केवल मुख्य अंक साझा होता है — आपका सटीक घर नंबर और जन्म तिथि कभी साझा नहीं होती।' : 'Shares only the headline number & tool link — never your exact street address.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? `मकान अंक ${result.reducedNumber}` : `House Number ${result.reducedNumber}`}
        cardSub={`${m.planet[locale]} · ${m.direction[locale]}`}
        cardOgeeValue={String(result.reducedNumber)}
        cardImageSrc="/images/dynamic/tools/house-number/hero-wide.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'अपने मकान या फ्लैट नंबर की वास्तु अनुकूलता और उपाय निशुल्क जाँचें:' : 'Check your house or flat number Vastu harmony & remedies free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <EcosystemPlacements slug="house-number" locale={locale} context="house-number" />
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'}
        subtitle={isHi ? 'रूम वास्तु सलाहकार, वाहन संख्या, लो शु ग्रिड और शुभ नंबर भी देखें।' : 'Explore Room Advisor, Lucky Vehicle, Lo Shu Grid & Lucky Number.'}
        variant="four-up"
        items={[
          { id: 'room-advisor', name: isHi ? 'रूम वास्तु सलाहकार' : 'Vastu Room Advisor', description: isHi ? 'हर कमरे की आदर्श दिशा जानें।' : 'Placement & colours for every room.', categoryLabel: isHi ? 'श्रेणी: वास्तु' : 'Category: Vastu', inputLabel: isHi ? 'इनपुट: कमरा + दिशा' : 'Input: Room + Facing', href: isHi ? '/hi/tools/room-advisor' : '/tools/room-advisor', imageSrc: '/images/blog/house-number/remedy.webp' },
          { id: 'lucky-vehicle-number', name: isHi ? 'शुभ वाहन संख्या' : 'Lucky Vehicle Number', description: isHi ? 'गाड़ी नंबर की अनुकूलता जाँचें।' : 'Score your vehicle registration plate.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: नंबर + DOB' : 'Input: Plate + DOB', href: isHi ? '/hi/tools/lucky-vehicle-number' : '/tools/lucky-vehicle-number', imageSrc: '/images/dynamic/tools/vehicle/hero.webp' },
          { id: 'lo-shu-grid', name: isHi ? 'लो शु ग्रिड' : 'Lo Shu Grid', description: isHi ? 'अनुपस्थित अंक व उपाय देखें।' : '3×3 birth matrix & remedies.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: DOB' : 'Input: Birth Date', href: isHi ? '/hi/tools/lo-shu-grid' : '/tools/lo-shu-grid', imageSrc: '/images/dynamic/tools/loshu/hero-board.webp' },
          { id: 'lucky-number', name: isHi ? 'शुभ अंक' : 'Lucky Number', description: isHi ? 'मूलांक, भाग्यांक और शुभ दिन।' : 'Personal lucky numbers & dates.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: DOB' : 'Input: Birth Date', href: isHi ? '/hi/tools/lucky-number' : '/tools/lucky-number', imageSrc: '/images/dynamic/tools/lucky-number/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये सुझाव पारंपरिक वास्तु व अंकशास्त्र सिद्धांतों पर आधारित हैं।' : 'For educational and informational purposes only. Based on traditional Vastu & numerology principles.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
