'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { calculateFullChart, type BirthDetails } from '@/lib/astrology';
import { GRAHA_NAMES } from '@/lib/astrology/engine/rules';
import { monthYear } from '@/lib/astrology/engine/periods';
import { whenActive, yogakarakaOf, yogasOf, type YogaStrength } from '@/lib/astrology/yogas';
import { planetImage } from '@/lib/astrology/dynamic-art';
import { loadToolInputs } from '@/lib/tools/result-session';
import { ShareToolOrResult, ContinueExploration, LegalDisclaimerBanner, LotusFlourish, EcosystemPlacements } from '@/components/heritage';

interface Props { locale: 'en' | 'hi'; }

const STRENGTH_META: Record<YogaStrength, { en: string; hi: string; card: string }> = {
  strong: { en: 'Strong', hi: 'बलवान', card: 'b1-lux--emerald' },
  average: { en: 'Average', hi: 'मध्यम', card: 'b1-lux--warm' },
  weak: { en: 'Weak', hi: 'कमज़ोर', card: 'b1-lux--slate' },
};

export function RajYogaResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [birth, setBirth] = useState<BirthDetails | null>(null);
  const [filter, setFilter] = useState<'all' | YogaStrength>('all');

  useEffect(() => {
    const stored = loadToolInputs<BirthDetails>('raj-yoga');
    if (stored?.year && stored?.month && stored?.day) setBirth(stored);
    setReady(true);
  }, []);

  const data = useMemo(() => {
    if (!birth) return null;
    const chart = calculateFullChart(birth);
    const today = new Date();
    const yogas = yogasOf(chart)
      .filter((y) => y.category === 'raj')
      .map((yoga) => ({ yoga, when: whenActive(yoga, chart, birth, today) }));
    const yogakaraka = yogakarakaOf(chart);
    return { chart, yogas, yogakaraka };
  }, [birth]);

  if (!ready) return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'राजयोग जाँचे जा रहे हैं…' : 'Analyzing your Raj Yogas…'}</p></div>;
  if (!data || !birth) return <div className="b1-stage" style={{ padding: '40px 16px 72px' }}><div className="b1-empty"><span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span><h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले अपना जन्म विवरण दर्ज करें' : 'There is no result here yet'}</h1><Link href="/tools/raj-yoga" className="b1-cta">{isHi ? 'राजयोग टूल खोलें →' : 'Open Raj Yoga Tool →'}</Link></div></div>;

  const { chart, yogas, yogakaraka } = data;
  const strongCount = yogas.filter((x) => x.yoga.strength === 'strong').length;
  const shown = filter === 'all' ? yogas : yogas.filter((x) => x.yoga.strength === filter);
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/raj-yoga' : 'https://www.vastucart.in/tools/raj-yoga';

  return (
    <div className="b1-stage">
      <section className="b1-hero">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/raj-yoga/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb"><Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span><Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span><Link href="/tools/raj-yoga">{isHi ? 'राजयोग' : 'Raj Yoga'}</Link><span aria-hidden="true">/</span><span>{isHi ? 'परिणाम' : 'Result'}</span></nav>
          <p className="b1-eye">{isHi ? `${chart.lagna.sign.name.hi} लग्न · राजयोग विश्लेषण` : `${chart.lagna.sign.name.en} Lagna · Raj Yoga Report`}</p>
          <h1 className="b1-h1">{yogas.length > 0 ? (isHi ? `${yogas.length} राजयोग पाए गए` : `${yogas.length} Raj ${yogas.length === 1 ? 'Yoga' : 'Yogas'} Found`) : (isHi ? 'प्रमुख राजयोग अनुपस्थित' : 'No Classical Raj Yogas Formed')}</h1>
          <p className="b1-sub">{yogas.length > 0 ? (isHi ? `${strongCount} बलवान योग — ग्रह शक्ति व सक्रिय दशा समय सहित संपूर्ण विश्लेषण।` : `${strongCount} strong ${strongCount === 1 ? 'yoga' : 'yogas'} — graded by planetary dignity with upcoming Vimshottari activation windows.`) : (isHi ? 'राजयोग न होने पर भी मजबूत दशा व लग्न स्वामी से शानदार प्रगति संभव है।' : 'Steady progress still comes through strong dasha lords, karma, and supportive transits.')}</p>
        </div></div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'सारांश:' : 'Summary:'}</span>
          <strong>{yogas.length} {isHi ? 'योग' : 'Yogas'} · {strongCount} {isHi ? 'बलवान' : 'Strong'}{yogakaraka ? ` · ${isHi ? 'योगकारक' : 'Yogakaraka'}: ${GRAHA_NAMES[yogakaraka][locale]}` : ''}</strong>
        </div>
        <Link href="/tools/raj-yoga">{isHi ? 'विवरण बदलें →' : 'Edit details →'}</Link>
      </div>

      {yogakaraka && (
        <section className="b1-band"><div className="b1-in">
          <div className="b1-lux b1-lux--dark" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 20 }}>
            <img src={planetImage(yogakaraka)} alt={GRAHA_NAMES[yogakaraka].en} style={{ width: 84, height: 84, borderRadius: '50%', objectFit: 'cover', border: '2px solid #dfbe83' }} />
            <div style={{ flex: '1 1 260px' }}>
              <p className="b1-lux-eye">{isHi ? 'कुंडली का योगकारक ग्रह' : 'Chart Yogakaraka Planet'}</p>
              <h2 className="b1-lux-title" style={{ marginBottom: 6 }}>{GRAHA_NAMES[yogakaraka][locale]}</h2>
              <p className="b1-lux-text">{isHi ? `${chart.lagna.sign.name.hi} लग्न के लिए ${GRAHA_NAMES[yogakaraka].hi} केंद्र और त्रिकोण दोनों का स्वामी होकर सर्वाधिक शुभ फलदाता बनता है।` : `For ${chart.lagna.sign.name.en} ascendant, ${GRAHA_NAMES[yogakaraka].en} rules both a kendra (angular) and a trikona (trine) house — amplifying achievement whenever its dasha runs.`}</p>
            </div>
          </div>
        </div></section>
      )}

      <section className="b1-band"><div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'पाए गए राजयोग व सक्रिय समय' : 'Formed Raj Yogas & Active Timing'}</h2><span className="ln r" /></div>

        {yogas.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }} className="b1-no-print">
            {(['all', 'strong', 'average', 'weak'] as const).map((k) => {
              const count = k === 'all' ? yogas.length : yogas.filter((x) => x.yoga.strength === k).length;
              const active = filter === k;
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => setFilter(k)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 999,
                    border: active ? '1.5px solid #2b0f13' : '1px solid #d5bd91',
                    background: active ? 'linear-gradient(135deg, #2b0f13 0%, #4a181e 100%)' : '#fbf4e6',
                    color: active ? '#fdf6e8' : '#3a1a1d',
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {k === 'all' ? (isHi ? 'सभी' : 'All') : STRENGTH_META[k][locale]} ({count})
                </button>
              );
            })}
          </div>
        )}

        {shown.length > 0 ? (
          <div className="b1-2col">
            {shown.map(({ yoga, when }, i) => {
              const meta = STRENGTH_META[yoga.strength];
              const periodLabel = when && [when.mahadasha, when.antardasha].map((p) => GRAHA_NAMES[p][locale]).join(isHi ? ' – ' : ' / ');
              return (
                <article key={`${yoga.id}-${i}`} className={`b1-lux ${meta.card}`} style={{ padding: 22 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
                    <div>
                      <p className="b1-lux-eye">{meta[locale]} · {yoga.planets.map((p) => GRAHA_NAMES[p][locale]).join(' + ')}</p>
                      <h3 className="b1-lux-title" style={{ fontSize: 21, marginTop: 2 }}>{yoga.name[locale]}</h3>
                    </div>
                    <div style={{ display: 'flex', flexShrink: 0 }}>
                      {yoga.planets.slice(0, 3).map((p, pi) => (
                        <img key={p} src={planetImage(p)} alt={GRAHA_NAMES[p].en} style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover', border: '1.5px solid #dfbe83', marginLeft: pi === 0 ? 0 : -10 }} />
                      ))}
                    </div>
                  </div>
                  <p className="b1-lux-text" style={{ marginBottom: 8 }}><strong>{isHi ? 'कुंडली में: ' : 'In your chart: '}</strong>{yoga.found[locale]}</p>
                  <p className="b1-lux-text" style={{ marginBottom: 8 }}><strong>{isHi ? 'नियम: ' : 'Rule: '}</strong>{yoga.rule[locale]}</p>
                  <p className="b1-lux-text" style={{ marginBottom: 10 }}><strong>{isHi ? 'फल: ' : 'Effects: '}</strong>{yoga.effects[locale]}</p>
                  {when && (
                    <div style={{ marginTop: 10, padding: '10px 12px', borderRadius: 10, background: yoga.strength === 'average' ? 'rgba(43,15,19,0.08)' : 'rgba(248,229,186,0.14)', border: yoga.strength === 'average' ? '1px solid rgba(138,100,40,0.28)' : '1px solid rgba(223,190,131,0.35)', fontSize: 13 }}>
                      <strong>{when.now ? (isHi ? 'अभी सक्रिय: ' : 'Active Now: ') : (isHi ? 'अगला सक्रिय समय: ' : 'Next Active: ')}</strong>
                      {isHi ? `${monthYear(when.start, 'hi')} – ${monthYear(when.end, 'hi')} (${periodLabel})` : `${monthYear(when.start, 'en')} – ${monthYear(when.end, 'en')} (${periodLabel})`}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <div className="b1-lux b1-lux--warm" style={{ textAlign: 'center', padding: 28 }}>
            <h3 className="b1-lux-title">{yogas.length === 0 ? (isHi ? 'कोई शास्त्रीय राजयोग नहीं मिला' : 'No Classical Raj Yogas Detected') : (isHi ? 'इस शक्ति स्तर में कोई योग नहीं' : 'No Yogas Match This Filter')}</h3>
            <p className="b1-lux-text">{isHi ? 'सभी योग (चुनौतीपूर्ण व परिवर्तन योग सहित) देखने के लिए नीचे दिया गया टूल खोलें।' : 'Inspect challenging and Parivartan exchange yogas alongside Raj Yogas in our All Yogas Calculator.'}</p>
            <div style={{ marginTop: 16 }}><Link href="/tools/yoga-calculator" className="b1-cta">{isHi ? 'सभी योग देखें →' : 'View All Yogas →'}</Link></div>
          </div>
        )}
      </div></section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/raj-yoga" className="b1-act-btn dark">{isHi ? 'दूसरी कुंडली जाँचें →' : 'Check Another Chart →'}</Link>
      </div>
      <ShareToolOrResult mode="result" heading={isHi ? 'यह टूल साझा करें' : 'Share This Tool'} subtitle={isHi ? 'केवल टूल लिंक साझा होता है — जन्म विवरण गोपनीय रहते हैं।' : 'Shares only the tool link — birth details stay private on your device.'} cardEyebrow="VastuCart" cardTitle={isHi ? 'राजयोग कैलकुलेटर' : 'Raj Yoga Analysis'} cardSub={`${chart.lagna.sign.name[locale]} · ${yogas.length} ${isHi ? 'राजयोग' : 'Raj Yogas'}`} cardImageSrc="/images/dynamic/tools/raj-yoga/hero.webp" shareUrl={toolUrl} shareText={isHi ? 'अपनी कुंडली में राजयोग निशुल्क जाँचें:' : 'Check all Raj Yogas in your kundli free:'} labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }} />
      <EcosystemPlacements slug="raj-yoga" locale={locale} context="raj-yoga" />
      <ContinueExploration heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'} subtitle={isHi ? 'सभी योग, जन्म कुंडली, महादशा और करियर भविष्यवाणी।' : 'Explore All Yogas, Kundli, Mahadasha & Career Predictor.'} variant="four-up" items={[{ id: 'yoga-calculator', name: isHi ? 'सभी योग' : 'All Yogas Calculator', description: isHi ? 'शुभ, चुनौतीपूर्ण व परिवर्तन योग।' : 'Complete yoga scan.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/yoga-calculator' : '/tools/yoga-calculator', imageSrc: '/images/blog/parivartan-yoga/hero.webp' }, { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'D-1, D-9, D-10 & dashas.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' }, { id: 'mahadasha', name: isHi ? 'महादशा' : 'Mahadasha', description: isHi ? '120-वर्षीय समयरेखा।' : 'Vimshottari periods.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/mahadasha' : '/tools/mahadasha', imageSrc: '/images/dynamic/tools/mahadasha/hero.webp' }, { id: 'wealth-money-predictor', name: isHi ? 'धन भविष्यवाणी' : 'Wealth Predictor', description: isHi ? 'अंक ज्योतिष से आर्थिक योग।' : 'Numerology money timing.', categoryLabel: isHi ? 'श्रेणी: अंक ज्योतिष' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Birth Date', href: isHi ? '/hi/tools/wealth-money-predictor' : '/tools/wealth-money-predictor', imageSrc: '/images/dynamic/tools/wealth-money-predictor/hero.webp' }]} exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'} allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'} allToolsHref={isHi ? '/hi/tools' : '/tools'} />
      <LegalDisclaimerBanner imageSrc="/images/dynamic/reusable/art/legal-scales.webp" heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'} body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।' : 'For educational and informational purposes only.'} linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'} linkHref={isHi ? '/hi/terms' : '/terms'} />
    </div>
  );
}
