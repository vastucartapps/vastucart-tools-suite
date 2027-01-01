'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { calculateFullChart, ZODIAC_SIGNS, type BirthDetails } from '@/lib/astrology';
import { matchMoons, type MatchLevel } from '@/lib/astrology/guna-milan';
import { manglikOf, manglikPair } from '@/lib/astrology/manglik';
import { longitudeOfQuarter, STARS } from '@/lib/astrology/engine/stars';
import { loadToolInputs } from '@/lib/tools/result-session';
import { ShareToolOrResult, ContinueExploration, LegalDisclaimerBanner, LotusFlourish, EcosystemPlacements } from '@/components/heritage';

interface StoredMatch {
  mode: 'birth' | 'name';
  groom?: BirthDetails;
  bride?: BirthDetails;
  groomSound?: number;
  brideSound?: number;
}
interface Props { locale: 'en' | 'hi'; }

const LEVEL_LABEL: Record<MatchLevel, { en: string; hi: string; card: string }> = {
  excellent: { en: 'Excellent Match', hi: 'उत्तम मिलान', card: 'b1-lux--emerald' },
  good: { en: 'Good Match', hi: 'अच्छा मिलान', card: 'b1-lux--emerald' },
  acceptable: { en: 'Acceptable Match', hi: 'स्वीकार्य मिलान', card: 'b1-lux--warm' },
  low: { en: 'Low by Points', hi: 'अंक कम हैं', card: 'b1-lux--rose' },
};

const DOSHA_TITLE = {
  nadi: { en: 'Nadi Dosha', hi: 'नाड़ी दोष' },
  bhakoot: { en: 'Bhakoot Dosha', hi: 'भकूट दोष' },
};

export function MarriageMatchingResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [input, setInput] = useState<StoredMatch | null>(null);

  useEffect(() => {
    const stored = loadToolInputs<StoredMatch>('marriage-matching');
    if (stored?.mode === 'name' && stored.groomSound != null && stored.brideSound != null) setInput(stored);
    else if (stored?.mode === 'birth' && stored.groom?.year && stored.bride?.year) setInput(stored);
    setReady(true);
  }, []);

  const data = useMemo(() => {
    if (!input) return null;
    if (input.mode === 'name' && input.groomSound != null && input.brideSound != null) {
      const moonOf = (idx: number) => longitudeOfQuarter(Math.floor(idx / 4), idx % 4);
      return { match: matchMoons(moonOf(input.groomSound), moonOf(input.brideSound)), manglik: null };
    }
    if (input.groom && input.bride) {
      const gChart = calculateFullChart(input.groom);
      const bChart = calculateFullChart(input.bride);
      return {
        match: matchMoons(gChart.moonSign.moonLongitude, bChart.moonSign.moonLongitude),
        manglik: manglikPair(manglikOf(gChart), manglikOf(bChart)),
      };
    }
    return null;
  }, [input]);

  if (!ready) return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? '36 गुण मिलान हो रहा है…' : 'Calculating Ashtakoot Guna Milan…'}</p></div>;
  if (!data || !input) return <div className="b1-stage" style={{ padding: '40px 16px 72px' }}><div className="b1-empty"><span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span><h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले दोनों का विवरण दर्ज करें' : 'There is no result here yet'}</h1><Link href="/tools/marriage-matching" className="b1-cta">{isHi ? 'कुंडली मिलान खोलें →' : 'Open Kundli Matching →'}</Link></div></div>;

  const { match, manglik } = data;
  const lvl = LEVEL_LABEL[match.level];
  const pct = Math.round((match.total / 36) * 100);
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/marriage-matching' : 'https://www.vastucart.in/tools/marriage-matching';

  return (
    <div className="b1-stage">
      <section className="b1-hero b1-hero--rose">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/marriage-matching/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb"><Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span><Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span><Link href="/tools/marriage-matching">{isHi ? 'कुंडली मिलान' : 'Kundli Matching'}</Link><span aria-hidden="true">/</span><span>{isHi ? 'परिणाम' : 'Result'}</span></nav>
          <p className="b1-eye">{input.mode === 'name' ? (isHi ? 'नाम अक्षर आधारित मिलान' : 'Name-Sound Ashtakoot') : (isHi ? 'पूर्ण 36 गुण + मांगलिक' : 'Full Ashtakoot + Manglik')}</p>
          <h1 className="b1-h1">{match.total} / 36 — {lvl[locale]}</h1>
          <p className="b1-sub">{match.verdict[locale]}</p>
        </div></div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'कुल गुण:' : 'Guna Score:'}</span>
          <strong>{match.total} / 36 ({pct}%) · {lvl[locale]}</strong>
        </div>
        <Link href="/tools/marriage-matching">{isHi ? 'दूसरी जोड़ी जाँचें →' : 'Match another pair →'}</Link>
      </div>

      <section className="b1-band"><div className="b1-in">
        <div className="b1-2col" style={{ marginBottom: 22 }}>
          <article className="b1-lux b1-lux--dark" style={{ padding: 20 }}>
            <p className="b1-lux-eye">{isHi ? 'वर (Groom)' : 'Groom Moon Place'}</p>
            <h2 className="b1-lux-title" style={{ fontSize: 22, marginBottom: 6 }}>{ZODIAC_SIGNS[match.groom.sign].name[locale]}</h2>
            <p className="b1-lux-text">{STARS[match.groom.star].name[locale]} · {isHi ? `चरण ${match.groom.quarter + 1}` : `Pada ${match.groom.quarter + 1}`}</p>
          </article>
          <article className="b1-lux b1-lux--rose" style={{ padding: 20 }}>
            <p className="b1-lux-eye">{isHi ? 'वधू (Bride)' : 'Bride Moon Place'}</p>
            <h2 className="b1-lux-title" style={{ fontSize: 22, marginBottom: 6 }}>{ZODIAC_SIGNS[match.bride.sign].name[locale]}</h2>
            <p className="b1-lux-text">{STARS[match.bride.star].name[locale]} · {isHi ? `चरण ${match.bride.quarter + 1}` : `Pada ${match.bride.quarter + 1}`}</p>
          </article>
        </div>

        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'अष्टकूट विवरण (8 कूट · 36 गुण)' : 'Ashtakoot Breakdown (8 Kootas)'}</h2><span className="ln r" /></div>
        <div className="b1-2col">
          {match.kootas.map((k) => {
            const full = k.points === k.maxPoints;
            const low = k.points === 0;
            const ratio = k.maxPoints > 0 ? Math.round((k.points / k.maxPoints) * 100) : 0;
            return (
              <article key={k.id} className={`b1-lux${full ? ' b1-lux--emerald' : low ? ' b1-lux--rose' : ' b1-lux--warm'}`} style={{ padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, marginBottom: 8 }}>
                  <h3 className="b1-lux-title" style={{ fontSize: 19, margin: 0 }}>{k.name[locale]}</h3>
                  <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 20 }}>{k.points} / {k.maxPoints}</strong>
                </div>
                <div className="b1-bar" style={{ marginBottom: 10 }}>
                  <div className={`b1-bar-fill${full ? ' is-full' : ''}`} style={{ width: `${ratio}%` }} />
                </div>
                <p className="b1-lux-text" style={{ fontSize: 13.5, marginBottom: 6 }}>{k.about[locale]}</p>
                <p className="b1-lux-text" style={{ fontSize: 13, opacity: 0.9 }}>
                  <strong>{isHi ? 'वर: ' : 'Groom: '}</strong>{k.groom[locale]} · <strong>{isHi ? 'वधू: ' : 'Bride: '}</strong>{k.bride[locale]}
                </p>
              </article>
            );
          })}
        </div>
      </div></section>

      {(manglik || match.doshas.length > 0) && (
        <section className="b1-band"><div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'मांगलिक व दोष विश्लेषण' : 'Manglik Balance & Dosha Review'}</h2><span className="ln r" /></div>
          <div className="b1-2col">
            {manglik && (
              <article className={`b1-lux ${manglik.balanced ? 'b1-lux--emerald' : 'b1-lux--rose'}`} style={{ padding: 22 }}>
                <p className="b1-lux-eye">{manglik.balanced ? (isHi ? 'संतुलित स्थिति' : 'Balanced') : (isHi ? 'परामर्श योग्य' : 'Review Recommended')}</p>
                <h3 className="b1-lux-title" style={{ fontSize: 20 }}>{isHi ? 'युगल मांगलिक संतुलन' : 'Paired Manglik Check'}</h3>
                <p className="b1-lux-text">{manglik.text[locale]}</p>
              </article>
            )}
            {match.doshas.map((d) => (
              <article key={d.id} className={`b1-lux ${d.exceptions.length > 0 ? 'b1-lux--emerald' : 'b1-lux--rose'}`} style={{ padding: 22 }}>
                <p className="b1-lux-eye">{d.exceptions.length > 0 ? (isHi ? 'अपवाद लागू (परिहार)' : 'Exception Applies') : (isHi ? 'दोष उपस्थित' : 'Present')}</p>
                <h3 className="b1-lux-title" style={{ fontSize: 20 }}>{DOSHA_TITLE[d.id][locale]}</h3>
                {d.exceptions.length > 0 ? (
                  <ul className="b1-wow-list">{d.exceptions.map((ex, i) => <li key={i}><span>{ex[locale]}</span></li>)}</ul>
                ) : (
                  <p className="b1-lux-text">{isHi ? 'कोई शास्त्रीय अपवाद स्वतः लागू नहीं हुआ; समग्र कुंडली परामर्श उपयुक्त रहेगा।' : 'No automatic classical exception triggered; holistic review of Navamsha & 7th house is recommended.'}</p>
                )}
              </article>
            ))}
          </div>
        </div></section>
      )}

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/marriage-matching" className="b1-act-btn dark">{isHi ? 'दूसरी कुंडली मिलाएँ →' : 'Match Another Pair →'}</Link>
      </div>
      <ShareToolOrResult mode="result" heading={isHi ? 'यह टूल साझा करें' : 'Share This Tool'} subtitle={isHi ? 'केवल टूल लिंक साझा होता है — दोनों का जन्म विवरण गोपनीय रहता है।' : 'Shares only the tool link — both partners’ birth details remain strictly private.'} cardEyebrow="VastuCart" cardTitle={isHi ? 'कुंडली मिलान' : 'Kundli Matching'} cardSub={`${match.total} / 36 · ${lvl[locale]}`} cardImageSrc="/images/dynamic/tools/marriage-matching/hero-wide.webp" shareUrl={toolUrl} shareText={isHi ? '36 गुण कुंडली मिलान निशुल्क करें:' : 'Check 36-guna Kundli Matching free:'} labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }} />
      <EcosystemPlacements slug="marriage-matching" locale={locale} context="marriage-matching" />
      <ContinueExploration heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'} subtitle={isHi ? 'विवाह समय, मांगलिक दोष, जन्म कुंडली और प्रेम अंक मिलान।' : 'Explore Marriage Timing, Manglik Check, Kundli & Love Compatibility.'} variant="four-up" items={[{ id: 'marriage-timing-predictor', name: isHi ? 'विवाह समय' : 'Marriage Timing', description: isHi ? 'अनुकूल विवाह वर्ष।' : 'Dated windows.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/marriage-timing-predictor' : '/tools/marriage-timing-predictor', imageSrc: '/images/dynamic/tools/marriage-timing-predictor/hero-wide.webp' }, { id: 'manglik', name: isHi ? 'मांगलिक दोष' : 'Manglik Check', description: isHi ? 'त्रि-स्तरीय मंगल जाँच।' : '3-reference Mars check.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/manglik' : '/tools/manglik', imageSrc: '/images/dynamic/tools/manglik-dosha/hero.webp' }, { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'Full birth chart.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' }, { id: 'love-compatibility-numerology', name: isHi ? 'प्रेम अंक अनुकूलता' : 'Love Compatibility', description: isHi ? 'अंक ज्योतिष मिलान।' : 'Numerology match.', categoryLabel: isHi ? 'श्रेणी: अंक ज्योतिष' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: नाम व जन्म तिथि' : 'Input: Names & DOB', href: isHi ? '/hi/tools/love-compatibility-numerology' : '/tools/love-compatibility-numerology', imageSrc: '/images/dynamic/tools/love-compatibility/hero.webp' }]} exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'} allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'} allToolsHref={isHi ? '/hi/tools' : '/tools'} />
      <LegalDisclaimerBanner imageSrc="/images/dynamic/reusable/art/legal-scales.webp" heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'} body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।' : 'For educational and informational purposes only.'} linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'} linkHref={isHi ? '/hi/terms' : '/terms'} />
    </div>
  );
}
