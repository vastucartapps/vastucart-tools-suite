'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { calculateFullChart, type BirthDetails } from '@/lib/astrology';
import { kalsarpOf } from '@/lib/astrology/doshas';
import { REMEDIES } from '@/lib/astrology/data/kalsarp-data';
import { GRAHA_NAMES } from '@/lib/astrology/engine/rules';
import { loadToolInputs } from '@/lib/tools/result-session';
import { ShareToolOrResult, ContinueExploration, LegalDisclaimerBanner, LotusFlourish, EcosystemPlacements } from '@/components/heritage';

interface Props { locale: 'en' | 'hi'; }

export function KalsarpResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [birth, setBirth] = useState<BirthDetails | null>(null);

  useEffect(() => {
    const stored = loadToolInputs<BirthDetails>('kalsarp-dosha');
    if (stored?.year && stored?.month && stored?.day) setBirth(stored);
    setReady(true);
  }, []);

  const res = useMemo(() => (birth ? kalsarpOf(calculateFullChart(birth)) : null), [birth]);

  if (!ready) return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'काल सर्प जाँच हो रही है…' : 'Checking Rahu–Ketu axis…'}</p></div>;
  if (!res || !birth) return <div className="b1-stage" style={{ padding: '40px 16px 72px' }}><div className="b1-empty"><span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span><h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले अपना जन्म विवरण दर्ज करें' : 'There is no result here yet'}</h1><Link href="/tools/kalsarp-dosha" className="b1-cta">{isHi ? 'काल सर्प टूल खोलें →' : 'Open Kaal Sarp Tool →'}</Link></div></div>;

  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/kalsarp-dosha' : 'https://www.vastucart.in/tools/kalsarp-dosha';

  return (
    <div className="b1-stage">
      <section className="b1-hero b1-hero--slate">
        <img className="b1-hero-bg" src="/images/dynamic/tools/kaal-sarp-dosha/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb"><Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span><Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span><Link href="/tools/kalsarp-dosha">{isHi ? 'काल सर्प' : 'Kaal Sarp'}</Link><span aria-hidden="true">/</span><span>{isHi ? 'परिणाम' : 'Result'}</span></nav>
          <p className="b1-eye">{isHi ? 'अंश-आधारित काल सर्प विश्लेषण' : 'Rahu–Ketu Axis Analysis'}</p>
          <h1 className="b1-h1">{res.present && res.type ? res.type.name[locale] : (isHi ? 'पूर्ण काल सर्प दोष नहीं है' : 'No Full Kaal Sarp Dosha')}</h1>
          <p className="b1-sub">{res.present && res.type ? res.type.effects[locale] : (isHi ? 'ग्रह राहु–केतु रेखा के दोनों ओर स्थित हैं — इसलिए पूर्ण काल सर्प योग नहीं बनता।' : 'Planets lie on both sides of the Rahu–Ketu axis — so full Kaal Sarp Dosha is NOT formed.')}</p>
        </div></div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'स्थिति:' : 'Status:'}</span>
          <strong>{res.present ? `${res.grade?.toUpperCase()} · ${res.type?.name[locale]}` : (isHi ? 'अनुपस्थित / मुक्त' : 'Not Formed')}</strong>
        </div>
        <Link href="/tools/kalsarp-dosha">{isHi ? 'विवरण बदलें →' : 'Edit birth details →'}</Link>
      </div>

      <section className="b1-band"><div className="b1-in">
        <div className={`b1-lux ${res.present ? 'b1-lux--slate' : 'b1-lux--emerald'}`}>
          <p className="b1-lux-eye">{res.present ? (isHi ? 'उपस्थित विवरण' : 'Axis Summary') : (isHi ? 'बाहर स्थित ग्रह' : 'Planets Breaking the Axis')}</p>
          <h2 className="b1-lux-title">{res.present && res.type ? `${res.type.name[locale]} (${isHi ? 'भाव' : 'Houses'} ${res.type.rahuHouse} / ${res.type.ketuHouse})` : (isHi ? 'ये ग्रह काल सर्प योग को तोड़ते हैं' : 'These Planets Stand Outside the Axis')}</h2>
          {res.present ? (
            <p className="b1-lux-text">{res.jupiterHelps ? (isHi ? 'शुभ समाचार: गुरु का राहु/केतु से संबंध इस योग की तीव्रता को कम करता है।' : 'Positive factor: Jupiter touches the Rahu–Ketu axis, reducing classical intensity by one grade.') : res.type?.effects[locale]}</p>
          ) : (
            <div className="b1-pill-row">{res.outside.map((p) => <span key={p} className="b1-pill">{GRAHA_NAMES[p]?.[locale] ?? p}</span>)}</div>
          )}
        </div>

        {res.present && (
          <div className="b1-2col" style={{ marginTop: 18 }}>
            {REMEDIES.slice(0, 4).map((r, i) => (
              <article key={i} className={`b1-lux${i % 2 === 0 ? '' : ' b1-lux--warm'}`}>
                <p className="b1-lux-eye">{r.type}</p>
                <h3 className="b1-lux-title" style={{ fontSize: 19 }}>{r.name[locale]}</h3>
                <p className="b1-lux-text">{r.description[locale]}</p>
              </article>
            ))}
          </div>
        )}
      </div></section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/kalsarp-dosha" className="b1-act-btn dark">{isHi ? 'दूसरी कुंडली जाँचें →' : 'Check Another Chart →'}</Link>
      </div>
      <ShareToolOrResult mode="result" heading={isHi ? 'यह टूल साझा करें' : 'Share This Tool'} subtitle={isHi ? 'केवल टूल लिंक साझा होता है — जन्म विवरण गोपनीय रहते हैं।' : 'Shares only the tool link — birth details remain private.'} cardEyebrow="VastuCart" cardTitle={res.present && res.type ? res.type.name[locale] : 'No Kaal Sarp'} cardSub={isHi ? 'अंश-आधारित जाँच' : 'Degree-Exact Check'} cardImageSrc="/images/dynamic/tools/kaal-sarp-dosha/hero.webp" shareUrl={toolUrl} shareText={isHi ? 'अंश-सटीक काल सर्प दोष निशुल्क जाँचें:' : 'Check Kaal Sarp Dosha accurately by degree free:'} labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }} />
      <EcosystemPlacements slug="kalsarp-dosha" locale={locale} context="kalsarp-dosha" />
      <ContinueExploration heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'} subtitle={isHi ? 'मांगलिक, पितृ दोष, साढ़े साती और जन्म कुंडली।' : 'Explore Manglik, Pitra Dosha, Sade Sati & Kundli.'} variant="four-up" items={[{ id: 'manglik', name: isHi ? 'मांगलिक दोष' : 'Manglik Check', description: isHi ? 'दोष भंग सहित जाँच।' : 'With cancellations.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/manglik' : '/tools/manglik', imageSrc: '/images/dynamic/tools/manglik-dosha/hero.webp' }, { id: 'pitra-dosha', name: isHi ? 'पितृ दोष' : 'Pitra Dosha', description: isHi ? 'कारण व उपाय।' : 'Signs & rites.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/pitra-dosha' : '/tools/pitra-dosha', imageSrc: '/images/blog/pitra-dosha/hero.webp' }, { id: 'sade-sati', name: isHi ? 'साढ़े साती' : 'Sade Sati', description: isHi ? 'शनि साढ़े साती।' : 'Saturn transit.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/sade-sati' : '/tools/sade-sati', imageSrc: '/images/dynamic/tools/sade-sati/hero.webp' }, { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'Full birth chart.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' }]} exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'} allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'} allToolsHref={isHi ? '/hi/tools' : '/tools'} />
      <LegalDisclaimerBanner imageSrc="/images/dynamic/reusable/art/legal-scales.webp" heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'} body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।' : 'For educational and informational purposes only.'} linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'} linkHref={isHi ? '/hi/terms' : '/terms'} />
    </div>
  );
}
