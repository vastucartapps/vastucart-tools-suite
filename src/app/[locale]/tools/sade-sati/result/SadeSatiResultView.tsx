'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { calculateMoonSign, ZODIAC_SIGNS, type BirthDetails } from '@/lib/astrology';
import { analyseSadeSati, GENERAL_EFFECTS, PHASE_INFO, REMEDIES } from '@/lib/astrology/data/sadesati-data';
import { planetImage } from '@/lib/astrology/dynamic-art';
import { UnknownTimeNote } from '@/components/tools/birth-form';
import { loadToolInputs } from '@/lib/tools/result-session';
import { ShareToolOrResult, ContinueExploration, LegalDisclaimerBanner, LotusFlourish, EcosystemPlacements } from '@/components/heritage';

interface StoredBirth extends BirthDetails { __timeUnknown?: boolean; }
interface Props { locale: 'en' | 'hi'; }

export function SadeSatiResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [birth, setBirth] = useState<StoredBirth | null>(null);

  useEffect(() => {
    const stored = loadToolInputs<StoredBirth>('sade-sati');
    if (stored?.year && stored?.month && stored?.day) setBirth(stored);
    setReady(true);
  }, []);

  const data = useMemo(() => {
    if (!birth) return null;
    const moon = calculateMoonSign(birth);
    return { moon, analysis: analyseSadeSati(moon.sign.index) };
  }, [birth]);

  if (!ready) return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'शनि गोचर जाँचा जा रहा है…' : 'Calculating Saturn’s transit…'}</p></div>;
  if (!data || !birth) return <div className="b1-stage" style={{ padding: '40px 16px 72px' }}><div className="b1-empty"><span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span><h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले अपना जन्म विवरण दर्ज करें' : 'There is no result here yet'}</h1><Link href="/tools/sade-sati" className="b1-cta">{isHi ? 'साढ़े साती टूल खोलें →' : 'Open Sade Sati Tool →'}</Link></div></div>;

  const { moon, analysis } = data;
  const phase = PHASE_INFO[analysis.phase];
  const shownPeriod = analysis.current ?? analysis.next;
  const fmt = (d: Date) => d.toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', { month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/sade-sati' : 'https://www.vastucart.in/tools/sade-sati';

  return (
    <div className="b1-stage">
      <section className="b1-hero b1-hero--slate">
        <img className="b1-hero-bg" src="/images/dynamic/tools/sade-sati/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb"><Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span><Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span><Link href="/tools/sade-sati">{isHi ? 'साढ़े साती' : 'Sade Sati'}</Link><span aria-hidden="true">/</span><span>{isHi ? 'परिणाम' : 'Result'}</span></nav>
          <p className="b1-eye">{isHi ? `चंद्र राशि: ${moon.sign.name.hi}` : `Moon Sign: ${moon.sign.name.en}`}</p>
          <h1 className="b1-h1">{analysis.current ? phase.name[locale] : (isHi ? 'अभी साढ़े साती नहीं है' : 'Not in Sade Sati Right Now')}</h1>
          <p className="b1-sub">{isHi ? `शनि वर्तमान में ${ZODIAC_SIGNS[analysis.saturnSign].name.hi} राशि में गोचर कर रहे हैं।` : `Saturn is currently transiting ${ZODIAC_SIGNS[analysis.saturnSign].name.en}.`}</p>
        </div></div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{analysis.current ? (isHi ? 'सक्रिय अवधि:' : 'Current Cycle:') : (isHi ? 'अगला चक्र:' : 'Next Cycle:')}</span>
          <strong>{fmt(shownPeriod.start)} – {fmt(shownPeriod.end)}</strong>
        </div>
        <Link href="/tools/sade-sati">{isHi ? 'विवरण बदलें →' : 'Edit details →'}</Link>
      </div>

      {birth.__timeUnknown && <section className="b1-band"><div className="b1-in"><UnknownTimeNote birth={birth} reads="signs" locale={locale} /></div></section>}

      <section className="b1-band"><div className="b1-in">
        <div className={`b1-lux ${analysis.current ? 'b1-lux--slate' : 'b1-lux--emerald'}`} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 20 }}>
          <img src={planetImage('saturn')} alt="Saturn" style={{ width: 88, height: 88, borderRadius: '50%', objectFit: 'cover', border: '2px solid #dfbe83' }} />
          <div style={{ flex: '1 1 280px' }}>
            <p className="b1-lux-eye">{analysis.current ? (isHi ? 'वर्तमान चरण' : 'Active Phase') : (isHi ? 'आगामी चक्र' : 'Upcoming Cycle')}</p>
            <h2 className="b1-lux-title" style={{ marginBottom: 6 }}>{analysis.current ? phase.name[locale] : `${fmt(shownPeriod.start)} – ${fmt(shownPeriod.end)}`}</h2>
            <p className="b1-lux-text">{phase.description[locale]}</p>
          </div>
        </div>

        <div className="b1-sec-head" style={{ marginTop: 28 }}><span className="ln" /><h2>{isHi ? 'चरणवार शनि गोचर समयरेखा' : 'Phase-by-Phase Dates'}</h2><span className="ln r" /></div>
        <div className="b1-3col">
          {shownPeriod.stays.slice(0, 6).map((st, i) => (
            <article key={i} className={`b1-lux${st.phase === 'peak' ? ' b1-lux--dark' : st.phase === 'rising' ? ' b1-lux--slate' : ' b1-lux--warm'}`} style={{ padding: 20 }}>
              <p className="b1-lux-eye">{PHASE_INFO[st.phase].name[locale]}</p>
              <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 20, display: 'block', marginTop: 4 }}>{fmt(st.start)} – {fmt(st.end)}</strong>
            </article>
          ))}
        </div>

        {analysis.smallPanoti && (
          <div className="b1-lux b1-lux--warm" style={{ marginTop: 18 }}>
            <p className="b1-lux-eye">{isHi ? 'लघु ढैया (Small Panoti)' : 'Small Panoti Active'}</p>
            <h3 className="b1-lux-title">{analysis.smallPanoti.name[locale]}</h3>
            <p className="b1-lux-text">{analysis.smallPanoti.description[locale]}</p>
          </div>
        )}
      </div></section>

      <section className="b1-band"><div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'प्रभाव क्षेत्र व शनिवार उपाय' : 'Key Areas & Shani Remedies'}</h2><span className="ln r" /></div>
        <div className="b1-2col">
          {GENERAL_EFFECTS.slice(0, 4).map((e) => (
            <article key={e.id} className="b1-lux" style={{ padding: 18 }}>
              <p className="b1-lux-eye">{e.area[locale]}</p>
              <p className="b1-lux-text" style={{ marginTop: 4 }}>{e.effect[locale]}</p>
            </article>
          ))}
        </div>
        <div className="b1-2col" style={{ marginTop: 18 }}>
          {REMEDIES.slice(0, 4).map((r, i) => (
            <article key={r.id} className={`b1-lux${i % 2 === 0 ? ' b1-lux--slate' : ' b1-lux--emerald'}`} style={{ padding: 20 }}>
              <p className="b1-lux-eye">{r.type}</p>
              <h3 className="b1-lux-title" style={{ fontSize: 19 }}>{r.name[locale]}</h3>
              <p className="b1-lux-text">{r.description[locale]}</p>
            </article>
          ))}
        </div>
      </div></section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/sade-sati" className="b1-act-btn dark">{isHi ? 'दूसरी जन्म तिथि जाँचें →' : 'Check Another Date →'}</Link>
      </div>
      <ShareToolOrResult mode="result" heading={isHi ? 'यह टूल साझा करें' : 'Share This Tool'} subtitle={isHi ? 'केवल टूल लिंक साझा होता है — जन्म विवरण गोपनीय रहते हैं।' : 'Shares only the tool link — birth details remain private.'} cardEyebrow="VastuCart" cardTitle={analysis.current ? phase.name[locale] : 'Sade Sati Check'} cardSub={`${moon.sign.name[locale]} · ${fmt(shownPeriod.start)} – ${fmt(shownPeriod.end)}`} cardImageSrc="/images/dynamic/tools/sade-sati/hero.webp" shareUrl={toolUrl} shareText={isHi ? 'शनि साढ़े साती के चरण व तिथियाँ निशुल्क जानें:' : 'Check your Sade Sati phase & exact dates free:'} labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }} />
      <EcosystemPlacements slug="sade-sati" locale={locale} context="sade-sati" />
      <ContinueExploration heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'} subtitle={isHi ? 'महादशा, चंद्र राशि, जन्म कुंडली और काल सर्प दोष।' : 'Explore Mahadasha, Moon Sign, Kundli & Kaal Sarp Dosha.'} variant="four-up" items={[{ id: 'mahadasha', name: isHi ? 'महादशा' : 'Mahadasha', description: isHi ? '120-वर्षीय दशा क्रम।' : 'Vimshottari timeline.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/mahadasha' : '/tools/mahadasha', imageSrc: '/images/dynamic/tools/mahadasha/hero.webp' }, { id: 'moon-sign', name: isHi ? 'चंद्र राशि' : 'Moon Sign', description: isHi ? 'जन्म चंद्र राशि।' : 'Vedic Rashi.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/moon-sign' : '/tools/moon-sign', imageSrc: '/images/dynamic/tools/moon-sign/hero.webp' }, { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'Full birth chart.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' }, { id: 'kalsarp-dosha', name: isHi ? 'काल सर्प दोष' : 'Kaal Sarp Dosha', description: isHi ? 'अंश-सटीक जाँच।' : 'Degree-exact check.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kalsarp-dosha' : '/tools/kalsarp-dosha', imageSrc: '/images/dynamic/tools/kaal-sarp-dosha/hero.webp' }]} exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'} allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'} allToolsHref={isHi ? '/hi/tools' : '/tools'} />
      <LegalDisclaimerBanner imageSrc="/images/dynamic/reusable/art/legal-scales.webp" heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'} body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।' : 'For educational and informational purposes only.'} linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'} linkHref={isHi ? '/hi/terms' : '/terms'} />
    </div>
  );
}
