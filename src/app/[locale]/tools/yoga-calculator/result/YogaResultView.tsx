'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { calculateFullChart, type BirthDetails } from '@/lib/astrology';
import { GRAHA_NAMES } from '@/lib/astrology/engine/rules';
import { monthYear } from '@/lib/astrology/engine/periods';
import { whenActive, yogakarakaOf, yogasOf, type YogaStrength } from '@/lib/astrology/yogas';
import type { YogaCategory } from '@/lib/astrology/data/yoga-texts';
import { planetImage } from '@/lib/astrology/dynamic-art';
import { loadToolInputs } from '@/lib/tools/result-session';
import { ShareToolOrResult, ContinueExploration, LegalDisclaimerBanner, LotusFlourish, EcosystemPlacements } from '@/components/heritage';

interface Props { locale: 'en' | 'hi'; }

const CAT_META: Record<YogaCategory, { en: string; hi: string; card: string }> = {
  raj: { en: 'Beneficial (Raj)', hi: 'शुभ (राजयोग)', card: 'b1-lux--emerald' },
  challenging: { en: 'Challenging', hi: 'चुनौतीपूर्ण', card: 'b1-lux--rose' },
  exchange: { en: 'Exchange (Parivartan)', hi: 'परिवर्तन योग', card: 'b1-lux--slate' },
};

const STRENGTH_LABEL: Record<YogaStrength, { en: string; hi: string }> = {
  strong: { en: 'Strong', hi: 'बलवान' },
  average: { en: 'Average', hi: 'मध्यम' },
  weak: { en: 'Weak', hi: 'कमज़ोर' },
};

export function YogaResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [birth, setBirth] = useState<BirthDetails | null>(null);
  const [tab, setTab] = useState<'all' | YogaCategory>('all');

  useEffect(() => {
    const stored = loadToolInputs<BirthDetails>('yoga-calculator');
    if (stored?.year && stored?.month && stored?.day) setBirth(stored);
    setReady(true);
  }, []);

  const data = useMemo(() => {
    if (!birth) return null;
    const chart = calculateFullChart(birth);
    const today = new Date();
    const yogas = yogasOf(chart).map((yoga) => ({ yoga, when: whenActive(yoga, chart, birth, today) }));
    const yogakaraka = yogakarakaOf(chart);
    return { chart, yogas, yogakaraka };
  }, [birth]);

  if (!ready) return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'सभी योग खोजे जा रहे हैं…' : 'Scanning your chart for yogas…'}</p></div>;
  if (!data || !birth) return <div className="b1-stage" style={{ padding: '40px 16px 72px' }}><div className="b1-empty"><span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span><h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले अपना जन्म विवरण दर्ज करें' : 'There is no result here yet'}</h1><Link href="/tools/yoga-calculator" className="b1-cta">{isHi ? 'योग कैलकुलेटर खोलें →' : 'Open Yoga Calculator →'}</Link></div></div>;

  const { chart, yogas, yogakaraka } = data;
  const counts = {
    raj: yogas.filter((x) => x.yoga.category === 'raj').length,
    challenging: yogas.filter((x) => x.yoga.category === 'challenging').length,
    exchange: yogas.filter((x) => x.yoga.category === 'exchange').length,
  };
  const shown = tab === 'all' ? yogas : yogas.filter((x) => x.yoga.category === tab);
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/yoga-calculator' : 'https://www.vastucart.in/tools/yoga-calculator';

  return (
    <div className="b1-stage">
      <section className="b1-hero b1-hero--slate">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/yoga-calculator/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb"><Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span><Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span><Link href="/tools/yoga-calculator">{isHi ? 'सभी योग' : 'All Yogas'}</Link><span aria-hidden="true">/</span><span>{isHi ? 'परिणाम' : 'Result'}</span></nav>
          <p className="b1-eye">{isHi ? `${chart.lagna.sign.name.hi} लग्न · संपूर्ण योग विश्लेषण` : `${chart.lagna.sign.name.en} Lagna · Complete Yoga Scan`}</p>
          <h1 className="b1-h1">{isHi ? `कुल ${yogas.length} शास्त्रीय योग पाए गए` : `${yogas.length} Classical Yogas Found`}</h1>
          <p className="b1-sub">{isHi ? `${counts.raj} राजयोग · ${counts.challenging} चुनौतीपूर्ण · ${counts.exchange} परिवर्तन योग।` : `${counts.raj} Raj · ${counts.challenging} Challenging · ${counts.exchange} Parivartan Exchange.`}</p>
        </div></div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'सारांश:' : 'Summary:'}</span>
          <strong>{counts.raj} {isHi ? 'राज' : 'Raj'} · {counts.challenging} {isHi ? 'चुनौतीपूर्ण' : 'Challenging'} · {counts.exchange} {isHi ? 'परिवर्तन' : 'Exchange'}</strong>
        </div>
        <Link href="/tools/yoga-calculator">{isHi ? 'विवरण बदलें →' : 'Edit details →'}</Link>
      </div>

      {yogakaraka && (
        <section className="b1-band"><div className="b1-in">
          <div className="b1-lux b1-lux--dark" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 20 }}>
            <img src={planetImage(yogakaraka)} alt={GRAHA_NAMES[yogakaraka].en} style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', border: '2px solid #dfbe83' }} />
            <div style={{ flex: '1 1 260px' }}>
              <p className="b1-lux-eye">{isHi ? 'योगकारक ग्रह' : 'Chart Yogakaraka Planet'}</p>
              <h2 className="b1-lux-title" style={{ marginBottom: 4 }}>{GRAHA_NAMES[yogakaraka][locale]}</h2>
              <p className="b1-lux-text">{isHi ? `${chart.lagna.sign.name.hi} लग्न में केंद्र व त्रिकोण दोनों का स्वामी।` : `Rules both a kendra and a trikona house for ${chart.lagna.sign.name.en} ascendant.`}</p>
            </div>
          </div>
        </div></section>
      )}

      <section className="b1-band"><div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'श्रेणी अनुसार सभी योग' : 'All Yogas by Category'}</h2><span className="ln r" /></div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }} className="b1-no-print">
          {(['all', 'raj', 'challenging', 'exchange'] as const).map((k) => {
            const count = k === 'all' ? yogas.length : counts[k];
            const active = tab === k;
            return (
              <button
                key={k}
                type="button"
                onClick={() => setTab(k)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 999,
                  border: active ? '1.5px solid #141d26' : '1px solid #d5bd91',
                  background: active ? 'linear-gradient(135deg, #141d26 0%, #233443 100%)' : '#fbf4e6',
                  color: active ? '#fdf6e8' : '#2a2220',
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {k === 'all' ? (isHi ? 'सभी' : 'All') : CAT_META[k][locale]} ({count})
              </button>
            );
          })}
        </div>

        <div className="b1-2col">
          {shown.map(({ yoga, when }, i) => {
            const meta = CAT_META[yoga.category];
            const periodLabel = when && [when.mahadasha, when.antardasha].map((p) => GRAHA_NAMES[p][locale]).join(isHi ? ' – ' : ' / ');
            return (
              <article key={`${yoga.id}-${i}`} className={`b1-lux ${meta.card}`} style={{ padding: 22 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 10 }}>
                  <div>
                    <p className="b1-lux-eye">{meta[locale]} · {STRENGTH_LABEL[yoga.strength][locale]}</p>
                    <h3 className="b1-lux-title" style={{ fontSize: 20, marginTop: 2 }}>{yoga.name[locale]}</h3>
                  </div>
                  <div style={{ display: 'flex', flexShrink: 0 }}>
                    {yoga.planets.slice(0, 3).map((p, pi) => (
                      <img key={p} src={planetImage(p)} alt={GRAHA_NAMES[p].en} style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover', border: '1.5px solid #dfbe83', marginLeft: pi === 0 ? 0 : -10 }} />
                    ))}
                  </div>
                </div>
                <p className="b1-lux-text" style={{ marginBottom: 8 }}><strong>{isHi ? 'कुंडली में: ' : 'In your chart: '}</strong>{yoga.found[locale]}</p>
                <p className="b1-lux-text" style={{ marginBottom: 8 }}><strong>{isHi ? 'नियम: ' : 'Rule: '}</strong>{yoga.rule[locale]}</p>
                <p className="b1-lux-text" style={{ marginBottom: 8 }}><strong>{isHi ? 'फल: ' : 'Effects: '}</strong>{yoga.effects[locale]}</p>
                {when && (
                  <div style={{ marginTop: 10, padding: '9px 12px', borderRadius: 10, background: 'rgba(248,229,186,0.14)', border: '1px solid rgba(223,190,131,0.35)', fontSize: 13 }}>
                    <strong>{when.now ? (isHi ? 'अभी सक्रिय: ' : 'Active Now: ') : (isHi ? 'अगला समय: ' : 'Next Active: ')}</strong>
                    {isHi ? `${monthYear(when.start, 'hi')} – ${monthYear(when.end, 'hi')} (${periodLabel})` : `${monthYear(when.start, 'en')} – ${monthYear(when.end, 'en')} (${periodLabel})`}
                  </div>
                )}
                {yoga.remedies && (
                  <div style={{ marginTop: 10, padding: '9px 12px', borderRadius: 10, background: 'rgba(0,0,0,0.18)', border: '1px solid rgba(223,190,131,0.28)', fontSize: 13 }}>
                    <strong>{isHi ? 'उपाय: ' : 'Remedy: '}</strong>{yoga.remedies[locale]}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div></section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/yoga-calculator" className="b1-act-btn dark">{isHi ? 'दूसरी कुंडली जाँचें →' : 'Check Another Chart →'}</Link>
      </div>
      <ShareToolOrResult mode="result" heading={isHi ? 'यह टूल साझा करें' : 'Share This Tool'} subtitle={isHi ? 'केवल टूल लिंक साझा होता है — जन्म विवरण गोपनीय रहते हैं।' : 'Shares only the tool link — birth details remain private.'} cardEyebrow="VastuCart" cardTitle={isHi ? 'सभी योग रिपोर्ट' : 'All Yogas Scan'} cardSub={`${chart.lagna.sign.name[locale]} · ${yogas.length} ${isHi ? 'योग' : 'Yogas'}`} cardImageSrc="/images/dynamic/tools/yoga-calculator/hero-wide.webp" shareUrl={toolUrl} shareText={isHi ? 'अपनी कुंडली के सभी योग निशुल्क जाँचें:' : 'Scan all yogas in your kundli free:'} labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }} />
      <EcosystemPlacements slug="yoga-calculator" locale={locale} context="yoga-calculator" />
      <ContinueExploration heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'} subtitle={isHi ? 'राजयोग, जन्म कुंडली, महादशा और काल सर्प दोष।' : 'Explore Raj Yoga, Kundli, Mahadasha & Kaal Sarp Dosha.'} variant="four-up" items={[{ id: 'raj-yoga', name: isHi ? 'राजयोग कैलकुलेटर' : 'Raj Yoga', description: isHi ? 'केवल शुभ राजयोग।' : 'Dedicated Raj scan.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/raj-yoga' : '/tools/raj-yoga', imageSrc: '/images/dynamic/tools/raj-yoga/hero.webp' }, { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'Full birth chart.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' }, { id: 'mahadasha', name: isHi ? 'महादशा' : 'Mahadasha', description: isHi ? '120-वर्षीय दशा।' : 'Vimshottari periods.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/mahadasha' : '/tools/mahadasha', imageSrc: '/images/dynamic/tools/mahadasha/hero.webp' }, { id: 'kalsarp-dosha', name: isHi ? 'काल सर्प दोष' : 'Kaal Sarp Dosha', description: isHi ? 'अंश-सटीक जाँच।' : 'Degree-exact check.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kalsarp-dosha' : '/tools/kalsarp-dosha', imageSrc: '/images/dynamic/tools/kaal-sarp-dosha/hero.webp' }]} exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'} allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'} allToolsHref={isHi ? '/hi/tools' : '/tools'} />
      <LegalDisclaimerBanner imageSrc="/images/dynamic/reusable/art/legal-scales.webp" heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'} body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।' : 'For educational and informational purposes only.'} linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'} linkHref={isHi ? '/hi/terms' : '/terms'} />
    </div>
  );
}
