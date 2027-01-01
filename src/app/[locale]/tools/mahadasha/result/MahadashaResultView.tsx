'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import {
  calculateAntardashas,
  calculateFullChart,
  calculateMahadashas,
  getBalanceAtBirth,
  getCurrentMahadasha,
  VIMSHOTTARI_ORDER,
  type BirthDetails,
} from '@/lib/astrology';
import { birthInstant } from '@/lib/astrology/engine/periods';
import { GRAHA_NAMES } from '@/lib/astrology/engine/rules';
import { getMahadashaMeaning } from '@/lib/astrology/data/mahadasha-meanings';
import { planetImage } from '@/lib/astrology/dynamic-art';
import { loadToolInputs } from '@/lib/tools/result-session';
import { ShareToolOrResult, ContinueExploration, LegalDisclaimerBanner, LotusFlourish, EcosystemPlacements } from '@/components/heritage';

interface Props { locale: 'en' | 'hi'; }

export function MahadashaResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [birth, setBirth] = useState<BirthDetails | null>(null);
  const [openKey, setOpenKey] = useState<string | null>(null);

  useEffect(() => {
    const stored = loadToolInputs<BirthDetails>('mahadasha');
    if (stored?.year && stored?.month && stored?.day) setBirth(stored);
    setReady(true);
  }, []);

  const data = useMemo(() => {
    if (!birth) return null;
    const chart = calculateFullChart(birth);
    const moonLon = chart.moonSign.moonLongitude;
    const mahadashas = calculateMahadashas(moonLon, birthInstant(birth));
    const current = getCurrentMahadasha(mahadashas);
    const balance = getBalanceAtBirth(moonLon);
    return { chart, mahadashas, current, balance };
  }, [birth]);

  useEffect(() => {
    if (data?.current && !openKey) setOpenKey(`${data.current.planet}-${data.current.startDate.getTime()}`);
  }, [data, openKey]);

  if (!ready) return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'महादशा गणना हो रही है…' : 'Calculating your Vimshottari timeline…'}</p></div>;
  if (!data || !birth) return <div className="b1-stage" style={{ padding: '40px 16px 72px' }}><div className="b1-empty"><span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span><h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले अपना जन्म विवरण दर्ज करें' : 'There is no result here yet'}</h1><Link href="/tools/mahadasha" className="b1-cta">{isHi ? 'महादशा कैलकुलेटर खोलें →' : 'Open Mahadasha Tool →'}</Link></div></div>;

  const { chart, mahadashas, current, balance } = data;
  const meaning = current ? getMahadashaMeaning(current.planet) : null;
  const fmt = (d: Date) => d.toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/mahadasha' : 'https://www.vastucart.in/tools/mahadasha';

  return (
    <div className="b1-stage">
      <section className="b1-hero">
        <img className="b1-hero-bg" src="/images/dynamic/tools/mahadasha/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb"><Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span><Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span><Link href="/tools/mahadasha">{isHi ? 'महादशा' : 'Mahadasha'}</Link><span aria-hidden="true">/</span><span>{isHi ? 'परिणाम' : 'Result'}</span></nav>
          <p className="b1-eye">{isHi ? 'वर्तमान विंशोत्तरी दशा' : 'Current Planetary Period'}</p>
          <h1 className="b1-h1">{current ? `${GRAHA_NAMES[current.planet]?.[locale] ?? current.planet} ${isHi ? 'महादशा' : 'Mahadasha'}` : 'Vimshottari Mahadasha'}</h1>
          <p className="b1-sub">{current ? `${fmt(current.startDate)} – ${fmt(current.endDate)} · ${chart.moonSign.nakshatra.name[locale]}` : ''}</p>
        </div></div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'जन्म-शेष दशा:' : 'Birth Balance:'}</span>
          <strong>{GRAHA_NAMES[balance.planet.toLowerCase()]?.[locale] ?? balance.planet} · {balance.years}y {balance.months}m {balance.days}d</strong>
        </div>
        <Link href="/tools/mahadasha">{isHi ? 'विवरण बदलें →' : 'Edit birth details →'}</Link>
      </div>

      {meaning && current && (
        <section className="b1-band"><div className="b1-in">
          <div className="b1-lux b1-lux--dark" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 20 }}>
            <img src={planetImage(current.planet)} alt={GRAHA_NAMES[current.planet]?.[locale] ?? current.planet} style={{ width: 92, height: 92, borderRadius: '50%', objectFit: 'cover', border: '2px solid #dfbe83' }} />
            <div style={{ flex: '1 1 280px' }}>
              <p className="b1-lux-eye">{isHi ? 'मुख्य विषय' : 'Active Theme'}</p>
              <h2 className="b1-lux-title" style={{ marginBottom: 8 }}>{GRAHA_NAMES[current.planet]?.[locale]} ({meaning.duration} {isHi ? 'वर्ष' : 'Years'})</h2>
              <p className="b1-lux-text">{meaning.generalTheme[locale]}</p>
            </div>
          </div>
          <div className="b1-2col" style={{ marginTop: 18 }}>
            <article className="b1-lux b1-lux--emerald"><h3 className="b1-lux-title">{isHi ? 'सकारात्मक प्रभाव' : 'Positive Effects'}</h3><ul className="b1-chk">{meaning.positiveEffects[locale].map((x, i) => <li key={i}><span className="b1-chk-ico">✓</span><span>{x}</span></li>)}</ul></article>
            <article className="b1-lux b1-lux--rose"><h3 className="b1-lux-title">{isHi ? 'चुनौतियाँ व उपाय' : 'Challenges & Remedies'}</h3><ul className="b1-chk">{meaning.challenges[locale].map((x, i) => <li key={i}><span className="b1-chk-ico">•</span><span>{x}</span></li>)}</ul></article>
          </div>
        </div></section>
      )}

      <section className="b1-band"><div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'संपूर्ण 120-वर्षीय महादशा एवं अंतर्दशा' : 'Full 120-Year Timeline & Antardashas'}</h2><span className="ln r" /></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {mahadashas.slice(0, 9).map((m) => {
            const key = `${m.planet}-${m.startDate.getTime()}`;
            const isCurr = current?.startDate.getTime() === m.startDate.getTime();
            const isOpen = openKey === key;
            const subs = isOpen ? calculateAntardashas(m, VIMSHOTTARI_ORDER) : [];
            return (
              <article key={key} className={`b1-lux${isCurr ? ' b1-lux--dark' : ''}`} style={{ padding: 20 }}>
                <button type="button" onClick={() => setOpenKey(isOpen ? null : key)} style={{ width: '100%', background: 'none', border: 'none', padding: 0, textAlign: 'left', cursor: 'pointer', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, color: 'inherit' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <img src={planetImage(m.planet)} alt="" style={{ width: 42, height: 42, borderRadius: '50%', objectFit: 'cover', border: '1.5px solid #dfbe83' }} />
                    <div>
                      <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 21, display: 'block' }}>{GRAHA_NAMES[m.planet]?.[locale] ?? m.planet} {isHi ? 'महादशा' : 'Mahadasha'}</strong>
                      <span style={{ fontSize: 13.5, opacity: 0.88 }}>{fmt(m.startDate)} – {fmt(m.endDate)}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {isCurr && <span className="b1-tag b1-tag--gold">{isHi ? 'वर्तमान' : 'Active'}</span>}
                    <span className="b1-tag">{isOpen ? (isHi ? 'बंद करें ▴' : 'Hide ▴') : (isHi ? 'अंतर्दशा देखें ▾' : 'Antardashas ▾')}</span>
                  </div>
                </button>
                {isOpen && (
                  <div className="b1-3col" style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid rgba(223,190,131,0.3)' }}>
                    {subs.map((ad) => (
                      <div key={ad.planet} style={{ padding: '10px 12px', borderRadius: 12, background: isCurr ? 'rgba(255,248,232,0.08)' : 'rgba(239,226,200,0.45)', border: '1px solid rgba(223,190,131,0.36)' }}>
                        <strong style={{ fontSize: 14, display: 'block' }}>{GRAHA_NAMES[ad.planet]?.[locale] ?? ad.planet}</strong>
                        <span style={{ fontSize: 12.5, opacity: 0.85 }}>{fmt(ad.startDate)} – {fmt(ad.endDate)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div></section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/mahadasha" className="b1-act-btn dark">{isHi ? 'नई कुंडली जाँचें →' : 'Check Another Chart →'}</Link>
      </div>
      <ShareToolOrResult mode="result" heading={isHi ? 'यह टूल साझा करें' : 'Share This Tool'} subtitle={isHi ? 'केवल टूल लिंक साझा होता है — आपके जन्म विवरण गोपनीय रहते हैं।' : 'Shares only the tool link — birth details remain private.'} cardEyebrow="VastuCart" cardTitle={current ? `${GRAHA_NAMES[current.planet]?.[locale]} Mahadasha` : 'Mahadasha'} cardSub={current ? `${fmt(current.startDate)} – ${fmt(current.endDate)}` : ''} cardImageSrc="/images/dynamic/tools/mahadasha/hero.webp" shareUrl={toolUrl} shareText={isHi ? 'अपनी वर्तमान महादशा और अंतर्दशा निशुल्क जानें:' : 'Calculate your Vimshottari Mahadasha & Antardasha free:'} labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }} />
      <EcosystemPlacements slug="mahadasha" locale={locale} context="mahadasha" />
      <ContinueExploration heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'} subtitle={isHi ? 'जन्म कुंडली, साढ़े साती, करियर और रत्न सलाहकार भी देखें।' : 'Explore Kundli, Sade Sati, Career & Gemstone Recommender.'} variant="four-up" items={[{ id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'D-1, D-9, D-10.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' }, { id: 'sade-sati', name: isHi ? 'साढ़े साती' : 'Sade Sati', description: isHi ? 'शनि साढ़े साती।' : 'Saturn transit.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/sade-sati' : '/tools/sade-sati', imageSrc: '/images/dynamic/tools/sade-sati/hero.webp' }, { id: 'career-predictor', name: isHi ? 'करियर भविष्यवाणी' : 'Career Predictor', description: isHi ? 'करियर समय।' : 'Dasha timing.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/career-predictor' : '/tools/career-predictor', imageSrc: '/images/blog/career-predictor/hero.webp' }, { id: 'gemstone-recommender', name: isHi ? 'रत्न सलाहकार' : 'Gemstone', description: isHi ? 'लग्न शुभ रत्न।' : 'Vedic ratna.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/gemstone-recommender' : '/tools/gemstone-recommender', imageSrc: '/images/blog/gemstone-recommender/hero.webp' }]} exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'} allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'} allToolsHref={isHi ? '/hi/tools' : '/tools'} />
      <LegalDisclaimerBanner imageSrc="/images/dynamic/reusable/art/legal-scales.webp" heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'} body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।' : 'For educational and informational purposes only.'} linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'} linkHref={isHi ? '/hi/terms' : '/terms'} />
    </div>
  );
}
