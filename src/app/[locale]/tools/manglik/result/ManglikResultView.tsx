'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { calculateFullChart, type BirthDetails } from '@/lib/astrology';
import { MANGLIK_TEXT, manglikOf } from '@/lib/astrology/manglik';
import { planetImage } from '@/lib/astrology/dynamic-art';
import { loadToolInputs } from '@/lib/tools/result-session';
import { ShareToolOrResult, ContinueExploration, LegalDisclaimerBanner, LotusFlourish, EcosystemPlacements } from '@/components/heritage';

const FROM_LABELS = {
  lagna: { en: 'From Ascendant (Lagna)', hi: 'लग्न से' },
  moon: { en: 'From Moon (Chandra)', hi: 'चंद्र से' },
  venus: { en: 'From Venus (Shukra)', hi: 'शुक्र से' },
};

interface Props { locale: 'en' | 'hi'; }

export function ManglikResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [birth, setBirth] = useState<BirthDetails | null>(null);

  useEffect(() => {
    const stored = loadToolInputs<BirthDetails>('manglik');
    if (stored?.year && stored?.month && stored?.day) setBirth(stored);
    setReady(true);
  }, []);

  const data = useMemo(() => {
    if (!birth) return null;
    const chart = calculateFullChart(birth);
    return { chart, manglik: manglikOf(chart) };
  }, [birth]);

  if (!ready) return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'मांगलिक जाँच हो रही है…' : 'Checking Mars placements…'}</p></div>;
  if (!data || !birth) return <div className="b1-stage" style={{ padding: '40px 16px 72px' }}><div className="b1-empty"><span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span><h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले अपना जन्म विवरण दर्ज करें' : 'There is no result here yet'}</h1><Link href="/tools/manglik" className="b1-cta">{isHi ? 'मांगलिक टूल खोलें →' : 'Open Manglik Check →'}</Link></div></div>;

  const { manglik } = data;
  const info = MANGLIK_TEXT[manglik.cancelled ? 'cancelled' : manglik.grade];
  const isClear = manglik.grade === 'none' || manglik.cancelled;
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/manglik' : 'https://www.vastucart.in/tools/manglik';

  return (
    <div className="b1-stage">
      <section className="b1-hero b1-hero--rose">
        <img className="b1-hero-bg" src="/images/dynamic/tools/manglik-dosha/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb"><Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span><Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span><Link href="/tools/manglik">{isHi ? 'मांगलिक' : 'Manglik'}</Link><span aria-hidden="true">/</span><span>{isHi ? 'परिणाम' : 'Result'}</span></nav>
          <p className="b1-eye">{isHi ? 'मांगलिक दोष विश्लेषण' : 'Manglik Assessment'}</p>
          <h1 className="b1-h1">{info.title[locale]}</h1>
          <p className="b1-sub">{info.text[locale]}</p>
        </div></div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'स्थिति:' : 'Status:'}</span>
          <strong>{info.title[locale]}</strong>
        </div>
        <Link href="/tools/manglik">{isHi ? 'विवरण बदलें →' : 'Edit birth details →'}</Link>
      </div>

      <section className="b1-band"><div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'लग्न, चंद्र और शुक्र से मंगल स्थिति' : 'Triple Reference Mars Matrix'}</h2><span className="ln r" /></div>
        <div className="b1-3col">
          {manglik.marks.map((m) => (
            <article key={m.from} className={`b1-lux${m.counts ? ' b1-lux--rose' : ' b1-lux--emerald'}`}>
              <div className="b1-lux-head" style={{ justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                  <img src={planetImage('mars')} alt="Mars" style={{ width: 42, height: 42, borderRadius: '50%', objectFit: 'cover', border: '1.5px solid #dfbe83' }} />
                  <div><p className="b1-lux-eye">{FROM_LABELS[m.from][locale]}</p><h3 className="b1-lux-title">{isHi ? `भाव ${m.house}` : `House ${m.house}`}</h3></div>
                </div>
                <span className="b1-tag b1-tag--gold">{m.counts ? (isHi ? 'गणना में' : 'Counts') : (isHi ? 'मुक्त' : 'Clear')}</span>
              </div>
            </article>
          ))}
        </div>

        {(manglik.cancellations.length > 0 || manglik.softenings.length > 0) && (
          <div className="b1-2col" style={{ marginTop: 18 }}>
            {manglik.cancellations.length > 0 && (
              <article className="b1-lux b1-lux--emerald">
                <h3 className="b1-lux-title">{isHi ? 'दोष भंग (Cancellations)' : 'Cancellations Found'}</h3>
                <ul className="b1-chk">{manglik.cancellations.map((c, i) => <li key={i}><span className="b1-chk-ico">✓</span><span>{c[locale]}</span></li>)}</ul>
              </article>
            )}
            {manglik.softenings.length > 0 && (
              <article className="b1-lux b1-lux--warm">
                <h3 className="b1-lux-title">{isHi ? 'प्रभाव कम करने वाले कारक' : 'Traditional Softenings'}</h3>
                <ul className="b1-chk">{manglik.softenings.map((s, i) => <li key={i}><span className="b1-chk-ico">•</span><span>{s[locale]}</span></li>)}</ul>
              </article>
            )}
          </div>
        )}

        <div className={`b1-lux ${isClear ? 'b1-lux--emerald' : 'b1-lux--dark'}`} style={{ marginTop: 18 }}>
          <p className="b1-lux-eye">{isHi ? 'अगला कदम' : 'Recommended Next Step'}</p>
          <p className="b1-lux-text">{isClear ? (isHi ? 'मांगलिक दृष्टिकोण से यह कुंडली सामान्यतः संतुलित है।' : 'From a Manglik standpoint, this chart shows no active impediment.') : (isHi ? 'मंगल शांति और हनुमान चालीसा पाठ पारंपरिक रूप से सहायक माने जाते हैं। विवाह से पहले दोनों कुंडलियों का एक साथ मिलान अवश्य करें।' : 'Compare both partners’ charts together in Marriage Matching before drawing conclusions — a one-step difference is traditionally acceptable.')}</p>
        </div>
      </div></section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/marriage-matching" className="b1-act-btn dark">{isHi ? 'कुंडली मिलान खोलें →' : 'Compare Both Charts →'}</Link>
      </div>
      <ShareToolOrResult mode="result" heading={isHi ? 'यह टूल साझा करें' : 'Share This Tool'} subtitle={isHi ? 'केवल टूल लिंक साझा होता है — आपके जन्म विवरण गोपनीय रहते हैं।' : 'Shares only the tool link — birth details remain private.'} cardEyebrow="VastuCart" cardTitle={info.title[locale]} cardSub={isHi ? 'मांगलिक दोष जाँच' : '3-Reference Manglik Check'} cardImageSrc="/images/dynamic/tools/manglik-dosha/hero.webp" shareUrl={toolUrl} shareText={isHi ? 'दोष भंग नियमों सहित मांगलिक दोष निशुल्क जाँचें:' : 'Check Manglik dosha with classical cancellations free:'} labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }} />
      <EcosystemPlacements slug="manglik" locale={locale} context="manglik" />
      <ContinueExploration heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'} subtitle={isHi ? 'काल सर्प, पितृ दोष, साढ़े साती और कुंडली मिलान।' : 'Explore Kaal Sarp, Pitra Dosha, Sade Sati & Marriage Matching.'} variant="four-up" items={[{ id: 'kalsarp-dosha', name: isHi ? 'काल सर्प दोष' : 'Kaal Sarp Dosha', description: isHi ? '12 प्रकार जाँच।' : 'Degree-exact check.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kalsarp-dosha' : '/tools/kalsarp-dosha', imageSrc: '/images/dynamic/tools/kaal-sarp-dosha/hero.webp' }, { id: 'pitra-dosha', name: isHi ? 'पितृ दोष' : 'Pitra Dosha', description: isHi ? 'कारण व उपाय।' : 'Signs & rites.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/pitra-dosha' : '/tools/pitra-dosha', imageSrc: '/images/blog/pitra-dosha/hero.webp' }, { id: 'sade-sati', name: isHi ? 'साढ़े साती' : 'Sade Sati', description: isHi ? 'शनि साढ़े साती।' : 'Saturn transit.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/sade-sati' : '/tools/sade-sati', imageSrc: '/images/dynamic/tools/sade-sati/hero.webp' }, { id: 'marriage-matching', name: isHi ? 'कुंडली मिलान' : 'Marriage Matching', description: isHi ? '36 गुण मिलान।' : '36-guna match.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: दोनों जन्म विवरण' : 'Input: Both Births', href: isHi ? '/hi/tools/marriage-matching' : '/tools/marriage-matching', imageSrc: '/images/dynamic/tools/kundali/hero.webp' }]} exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'} allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'} allToolsHref={isHi ? '/hi/tools' : '/tools'} />
      <LegalDisclaimerBanner imageSrc="/images/dynamic/reusable/art/legal-scales.webp" heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'} body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।' : 'For educational and informational purposes only.'} linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'} linkHref={isHi ? '/hi/terms' : '/terms'} />
    </div>
  );
}
