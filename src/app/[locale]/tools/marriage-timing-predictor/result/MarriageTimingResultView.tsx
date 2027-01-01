'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import type { BirthDetails } from '@/lib/astrology';
import { calculateMarriageTiming, formatAge, formatSpan } from '@/lib/astrology/marriage-timing';
import { GRAHA_NAMES } from '@/lib/astrology/engine/rules';
import { planetImage } from '@/lib/astrology/dynamic-art';
import { loadToolInputs } from '@/lib/tools/result-session';
import { ShareToolOrResult, ContinueExploration, LegalDisclaimerBanner, LotusFlourish, EcosystemPlacements } from '@/components/heritage';

interface Props { locale: 'en' | 'hi'; }

const TYPE_LABEL = {
  love: { en: 'Love Marriage Leaning', hi: 'प्रेम विवाह की ओर झुकाव' },
  arranged: { en: 'Arranged Marriage Leaning', hi: 'अरेंज्ड विवाह की ओर झुकाव' },
  mixed: { en: 'Mixed / Assisted Choice', hi: 'मिश्रित (प्रेम व परिवार सहमति)' },
  unclear: { en: 'Balanced Indications', hi: 'संतुलित संकेत' },
};

export function MarriageTimingResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [birth, setBirth] = useState<BirthDetails | null>(null);

  useEffect(() => {
    const stored = loadToolInputs<BirthDetails>('marriage-timing-predictor');
    if (stored?.year && stored?.month && stored?.day) setBirth(stored);
    setReady(true);
  }, []);

  const result = useMemo(() => (birth ? calculateMarriageTiming(birth) : null), [birth]);

  if (!ready) return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'विवाह अवधियाँ जाँची जा रही हैं…' : 'Calculating favorable marriage windows…'}</p></div>;
  if (!result || !birth) return <div className="b1-stage" style={{ padding: '40px 16px 72px' }}><div className="b1-empty"><span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span><h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले अपना जन्म विवरण दर्ज करें' : 'There is no result here yet'}</h1><Link href="/tools/marriage-timing-predictor" className="b1-cta">{isHi ? 'विवाह समय टूल खोलें →' : 'Open Marriage Timing →'}</Link></div></div>;

  const { best, marriageWindows, pastWindows, seventhHouse, venusAnalysis, marriageType, partnerIndications, delayFactors, summary, birthTimeSensitive } = result;
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/marriage-timing-predictor' : 'https://www.vastucart.in/tools/marriage-timing-predictor';

  return (
    <div className="b1-stage">
      <section className="b1-hero b1-hero--rose">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/marriage-timing-predictor/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb"><Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span><Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span><Link href="/tools/marriage-timing-predictor">{isHi ? 'विवाह समय' : 'Marriage Timing'}</Link><span aria-hidden="true">/</span><span>{isHi ? 'परिणाम' : 'Result'}</span></nav>
          <p className="b1-eye">{isHi ? 'सर्वोच्च अनुकूल अवधि' : 'Strongest Marriage Window'}</p>
          <h1 className="b1-h1">{formatSpan(best, locale)}</h1>
          <p className="b1-sub">{summary[locale]}</p>
        </div></div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'अनुमानित आयु:' : 'Window Age:'}</span>
          <strong>{isHi ? `आयु ${formatAge(best, 'hi')}` : `Age ${formatAge(best, 'en')}`} · {TYPE_LABEL[marriageType.type][locale]}</strong>
        </div>
        <Link href="/tools/marriage-timing-predictor">{isHi ? 'विवरण बदलें →' : 'Edit details →'}</Link>
      </div>

      {birthTimeSensitive && (
        <section className="b1-band"><div className="b1-in">
          <div className="b1-lux b1-lux--warm" style={{ padding: 18 }}>
            <p className="b1-lux-eye">{isHi ? 'समय संवेदनशीलता नोट' : 'Birth-Time Sensitivity'}</p>
            <p className="b1-lux-text">{isHi ? 'आपका जन्म समय लग्न संधि के 10 मिनट के भीतर है। कुछ मिनट के अंतर से सप्तम भाव और विवाह समय बदल सकता है।' : 'Your rising sign changes within 10 minutes of the given birth time — verify your exact birth minute for precise 7th-house timing.'}</p>
          </div>
        </div></section>
      )}

      <section className="b1-band"><div className="b1-in">
        <div className="b1-2col" style={{ marginBottom: 24 }}>
          <article className="b1-lux b1-lux--dark" style={{ display: 'flex', gap: 16, alignItems: 'center', padding: 22 }}>
            <img src={planetImage(seventhHouse.lord)} alt={GRAHA_NAMES[seventhHouse.lord].en} style={{ width: 68, height: 68, borderRadius: '50%', objectFit: 'cover', border: '2px solid #dfbe83', flexShrink: 0 }} />
            <div>
              <p className="b1-lux-eye">{isHi ? 'सप्तम भाव (विवाह भाव)' : '7th House & Lord'}</p>
              <h2 className="b1-lux-title" style={{ fontSize: 20, marginBottom: 4 }}>{seventhHouse.sign.name[locale]} · {GRAHA_NAMES[seventhHouse.lord][locale]}</h2>
              <p className="b1-lux-text" style={{ fontSize: 13.5 }}>{isHi ? `सप्तमेश ${seventhHouse.lordPosition.sign.name.hi} राशि के भाव ${seventhHouse.lordPosition.house} में स्थित।` : `Lord placed in ${seventhHouse.lordPosition.sign.name.en} (House ${seventhHouse.lordPosition.house}).`}</p>
            </div>
          </article>
          <article className="b1-lux b1-lux--rose" style={{ display: 'flex', gap: 16, alignItems: 'center', padding: 22 }}>
            <img src={planetImage('venus')} alt="Venus" style={{ width: 68, height: 68, borderRadius: '50%', objectFit: 'cover', border: '2px solid #dfbe83', flexShrink: 0 }} />
            <div>
              <p className="b1-lux-eye">{isHi ? 'शुक्र (विवाह कारक)' : 'Venus (Marriage Karaka)'}</p>
              <h2 className="b1-lux-title" style={{ fontSize: 20, marginBottom: 4 }}>{venusAnalysis.sign.name[locale]} · {isHi ? `भाव ${venusAnalysis.house}` : `House ${venusAnalysis.house}`}</h2>
              <p className="b1-lux-text" style={{ fontSize: 13.5 }}>{venusAnalysis.condition[locale]}</p>
            </div>
          </article>
        </div>

        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'आगामी अनुकूल विवाह अवधियाँ' : 'Upcoming Favorable Windows'}</h2><span className="ln r" /></div>
        <div className="b1-2col">
          {marriageWindows.slice(0, 6).map((w, i) => {
            const isBest = w === best;
            return (
              <article key={i} className={`b1-lux${isBest ? ' b1-lux--emerald' : i % 2 === 0 ? ' b1-lux--warm' : ' b1-lux--slate'}`} style={{ padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
                  <p className="b1-lux-eye">{isBest ? (isHi ? '★ सर्वोच्च अनुकूल अवधि' : '★ Strongest Window') : (isHi ? `अवधि ${i + 1}` : `Window ${i + 1}`)}</p>
                  <strong style={{ fontSize: 13 }}>{isHi ? `आयु ${formatAge(w, 'hi')}` : `Age ${formatAge(w, 'en')}`}</strong>
                </div>
                <h3 className="b1-lux-title" style={{ fontSize: 21, margin: '4px 0 6px' }}>{formatSpan(w, locale)}</h3>
                <p className="b1-lux-text" style={{ fontSize: 13.5 }}>{w.reason[locale]}</p>
              </article>
            );
          })}
        </div>

        {pastWindows.length > 0 && (
          <div style={{ marginTop: 22 }}>
            <p className="b1-lux-eye" style={{ color: 'var(--vc-oxblood)', marginBottom: 8 }}>{isHi ? 'पिछली अनुकूल अवधियाँ (सत्यापन हेतु)' : 'Past Windows (For Reference)'}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {pastWindows.slice(0, 4).map((w, i) => (
                <span key={i} style={{ padding: '8px 14px', borderRadius: 999, background: '#f5ebd8', border: '1px solid #d5bd91', fontSize: 13, color: '#3b2421' }}>
                  <strong>{formatSpan(w, locale)}</strong> · {isHi ? `आयु ${formatAge(w, 'hi')}` : `Age ${formatAge(w, 'en')}`}
                </span>
              ))}
            </div>
          </div>
        )}
      </div></section>

      <section className="b1-band"><div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'विवाह प्रकार, जीवनसाथी संकेत व उपाय' : 'Marriage Type, Partner & Remedies'}</h2><span className="ln r" /></div>
        <div className="b1-2col">
          <article className="b1-lux b1-lux--dark">
            <div className="b1-wow-head">
              <span className="b1-jewel b1-jewel--gold" style={{ width: 42, height: 42, minWidth: 42 }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z" /></svg></span>
              <div><p className="b1-lux-eye" style={{ marginBottom: 2 }}>{isHi ? 'विवाह स्वरूप' : 'Marriage Type'}</p><h3>{TYPE_LABEL[marriageType.type][locale]}</h3></div>
            </div>
            <ul className="b1-wow-list b1-wow-list--gold">
              {marriageType.love.map((x, i) => <li key={`l-${i}`}><span>{x[locale]}</span></li>)}
              {marriageType.arranged.map((x, i) => <li key={`a-${i}`}><span>{x[locale]}</span></li>)}
            </ul>
          </article>
          <article className="b1-lux b1-lux--emerald">
            <div className="b1-wow-head">
              <span className="b1-jewel b1-jewel--gold" style={{ width: 42, height: 42, minWidth: 42 }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><circle cx="12" cy="8" r="4" /><path d="M5 20c1.4-4 12.6-4 14 0" /></svg></span>
              <div><p className="b1-lux-eye" style={{ marginBottom: 2 }}>{isHi ? 'जीवनसाथी के संकेत' : 'Partner Indications'}</p><h3>{isHi ? 'स्वभाव व परिचय' : 'Traits & Background'}</h3></div>
            </div>
            <ul className="b1-wow-list">{partnerIndications.map((x, i) => <li key={i}><span>{x[locale]}</span></li>)}</ul>
          </article>
        </div>

        {delayFactors.length > 0 && (
          <div className="b1-2col" style={{ marginTop: 18 }}>
            {delayFactors.map((d, i) => (
              <article key={i} className={`b1-lux ${d.severity === 'severe' ? 'b1-lux--rose' : 'b1-lux--warm'}`} style={{ padding: 20 }}>
                <p className="b1-lux-eye">{d.severity.toUpperCase()} · {isHi ? 'विलंब संकेत' : 'Delay Factor'}</p>
                <p className="b1-lux-text" style={{ marginBottom: 6 }}><strong>{d.factor[locale]}</strong></p>
                <p className="b1-lux-text" style={{ fontSize: 13.5 }}><strong>{isHi ? 'उपाय: ' : 'Remedy: '}</strong>{d.remedy[locale]}</p>
              </article>
            ))}
          </div>
        )}
      </div></section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/marriage-timing-predictor" className="b1-act-btn dark">{isHi ? 'दूसरी जन्म तिथि जाँचें →' : 'Check Another Date →'}</Link>
      </div>
      <ShareToolOrResult mode="result" heading={isHi ? 'यह टूल साझा करें' : 'Share This Tool'} subtitle={isHi ? 'केवल टूल लिंक साझा होता है — जन्म विवरण गोपनीय रहते हैं।' : 'Shares only the tool link — birth details remain private.'} cardEyebrow="VastuCart" cardTitle={isHi ? 'विवाह समय भविष्यवाणी' : 'Marriage Timing'} cardSub={`${formatSpan(best, locale)}`} cardImageSrc="/images/dynamic/tools/marriage-timing-predictor/hero-wide.webp" shareUrl={toolUrl} shareText={isHi ? 'अपना विवाह समय निशुल्क जाँचें:' : 'Check your favorable Vedic marriage windows free:'} labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }} />
      <EcosystemPlacements slug="marriage-timing-predictor" locale={locale} context="marriage-timing-predictor" />
      <ContinueExploration heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'} subtitle={isHi ? 'कुंडली मिलान, मांगलिक दोष, महादशा और जन्म कुंडली।' : 'Explore Kundli Matching, Manglik Check, Mahadasha & Kundli.'} variant="four-up" items={[{ id: 'marriage-matching', name: isHi ? 'कुंडली मिलान' : 'Kundli Matching', description: isHi ? '36 गुण अष्टकूट।' : '36-guna match.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: दोनों का विवरण' : 'Input: Both Charts', href: isHi ? '/hi/tools/marriage-matching' : '/tools/marriage-matching', imageSrc: '/images/dynamic/tools/marriage-matching/hero-wide.webp' }, { id: 'manglik', name: isHi ? 'मांगलिक दोष' : 'Manglik Check', description: isHi ? 'त्रि-स्तरीय मंगल जाँच।' : '3-reference Mars.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/manglik' : '/tools/manglik', imageSrc: '/images/dynamic/tools/manglik-dosha/hero.webp' }, { id: 'mahadasha', name: isHi ? 'महादशा' : 'Mahadasha', description: isHi ? '120-वर्षीय दशा।' : 'Vimshottari periods.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/mahadasha' : '/tools/mahadasha', imageSrc: '/images/dynamic/tools/mahadasha/hero.webp' }, { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'Full birth chart.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' }]} exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'} allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'} allToolsHref={isHi ? '/hi/tools' : '/tools'} />
      <LegalDisclaimerBanner imageSrc="/images/dynamic/reusable/art/legal-scales.webp" heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'} body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।' : 'For educational and informational purposes only.'} linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'} linkHref={isHi ? '/hi/terms' : '/terms'} />
    </div>
  );
}
