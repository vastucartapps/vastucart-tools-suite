'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { calculateWealthPrediction } from '@/lib/numerology/wealth-predictor';
import { ratingLabel } from '@/components/tools/rating-panel';
import { loadToolInputs } from '@/lib/tools/result-session';
import { ShareToolOrResult, ContinueExploration, LegalDisclaimerBanner, LotusFlourish, EcosystemPlacements } from '@/components/heritage';

interface StoredDob { year: number; month: number; day: number; }
interface Props { locale: 'en' | 'hi'; }

export function WealthResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [dob, setDob] = useState<StoredDob | null>(null);

  useEffect(() => {
    const stored = loadToolInputs<StoredDob>('wealth-money-predictor');
    if (stored?.year && stored?.month && stored?.day) setDob(stored);
    setReady(true);
  }, []);

  const result = useMemo(() => {
    if (!dob) return null;
    return calculateWealthPrediction(new Date(dob.year, dob.month - 1, dob.day));
  }, [dob]);

  if (!ready) return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'धन खाका तैयार हो रहा है…' : 'Generating your wealth blueprint…'}</p></div>;
  if (!result || !dob) return <div className="b1-stage" style={{ padding: '40px 16px 72px' }}><div className="b1-empty"><span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span><h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले अपनी जन्म तिथि चुनें' : 'There is no result here yet'}</h1><Link href="/tools/wealth-money-predictor" className="b1-cta">{isHi ? 'धन भविष्यवाणी टूल खोलें →' : 'Open Wealth Predictor →'}</Link></div></div>;

  const pct = Math.round((result.rating.points / result.rating.outOf) * 100);
  const dobLabel = new Date(dob.year, dob.month - 1, dob.day).toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/wealth-money-predictor' : 'https://www.vastucart.in/tools/wealth-money-predictor';

  return (
    <div className="b1-stage">
      <section className="b1-hero b1-hero--emerald">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/wealth-money-predictor/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb"><Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span><Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span><Link href="/tools/wealth-money-predictor">{isHi ? 'धन भविष्यवाणी' : 'Wealth Predictor'}</Link><span aria-hidden="true">/</span><span>{isHi ? 'परिणाम' : 'Result'}</span></nav>
          <p className="b1-eye">{isHi ? `धन अंक ${result.wealthNumber} · भाग्यांक ${result.lifePathNumber}` : `Wealth Number ${result.wealthNumber} · Life Path ${result.lifePathNumber}`}</p>
          <h1 className="b1-h1">{isHi ? 'आपका समृद्धि और धन खाका' : 'Your Wealth Blueprint'}</h1>
          <p className="b1-sub">{result.overallPrediction[locale]}</p>
        </div></div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'जन्म तिथि:' : 'Birth Date:'}</span>
          <strong>{dobLabel} · {ratingLabel(result.rating.level, locale)} ({result.rating.points}/{result.rating.outOf})</strong>
        </div>
        <Link href="/tools/wealth-money-predictor">{isHi ? 'तिथि बदलें →' : 'Edit date →'}</Link>
      </div>

      <section className="b1-band"><div className="b1-in">
        <div className="b1-3col" style={{ marginBottom: 24 }}>
          <article className="b1-lux b1-lux--emerald" style={{ padding: 22, textAlign: 'center' }}>
            <p className="b1-lux-eye">{isHi ? 'धन अंक (Wealth)' : 'Wealth Number'}</p>
            <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 44, display: 'block', lineHeight: 1.05, margin: '6px 0' }}>{result.wealthNumber}</strong>
            <p className="b1-lux-text" style={{ fontSize: 13 }}>{isHi ? 'आर्थिक विस्तार ऊर्जा' : 'Financial expansion core'}</p>
          </article>
          <article className="b1-lux b1-lux--dark" style={{ padding: 22, textAlign: 'center' }}>
            <p className="b1-lux-eye">{isHi ? 'भाग्यांक (Life Path)' : 'Life Path Number'}</p>
            <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 44, display: 'block', lineHeight: 1.05, margin: '6px 0' }}>{result.lifePathNumber}</strong>
            <p className="b1-lux-text" style={{ fontSize: 13 }}>{result.isMasterNumber ? (isHi ? 'मास्टर अंक' : 'Master Number') : (isHi ? 'मूल जीवन मार्ग' : 'Core life trajectory')}</p>
          </article>
          <article className="b1-lux b1-lux--warm" style={{ padding: 22, textAlign: 'center' }}>
            <p className="b1-lux-eye">{isHi ? 'मूलांक / धन कर्म' : 'Money Karma (Mulank)'}</p>
            <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 44, display: 'block', lineHeight: 1.05, margin: '6px 0' }}>{result.moneyKarmaNumber}</strong>
            <p className="b1-lux-text" style={{ fontSize: 13 }}>{isHi ? 'स्वाभाविक धन व्यवहार' : 'Natural money instinct'}</p>
          </article>
        </div>

        <article className="b1-lux b1-lux--emerald" style={{ padding: 24, marginBottom: 22 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, marginBottom: 10 }}>
            <div>
              <p className="b1-lux-eye">{isHi ? 'वित्तीय व्यक्तित्व व स्कोर' : 'Financial Personality & Harmony'}</p>
              <h2 className="b1-lux-title" style={{ fontSize: 22 }}>{ratingLabel(result.rating.level, locale)} — {result.rating.points} / {result.rating.outOf}</h2>
            </div>
            <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22 }}>{pct}%</strong>
          </div>
          <div className="b1-bar" style={{ marginBottom: 12 }}><div className="b1-bar-fill is-full" style={{ width: `${pct}%` }} /></div>
          <p className="b1-lux-text">{result.financialPersonality[locale]}</p>
        </article>

        <div className="b1-2col">
          <article className="b1-lux b1-lux--dark">
            <div className="b1-wow-head">
              <span className="b1-jewel b1-jewel--gold" style={{ width: 42, height: 42, minWidth: 42 }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M20 6 9 17l-5-5" /></svg></span>
              <div><p className="b1-lux-eye" style={{ marginBottom: 2 }}>{isHi ? 'समृद्धि बल' : 'Core Drivers'}</p><h3>{isHi ? 'धन शक्तियाँ' : 'Wealth Strengths'}</h3></div>
            </div>
            <ul className="b1-wow-list">{result.wealthStrengths.map((x, i) => <li key={i}><span>{x[locale]}</span></li>)}</ul>
          </article>
          <article className="b1-lux b1-lux--rose">
            <div className="b1-wow-head">
              <span className="b1-jewel b1-jewel--terra" style={{ width: 42, height: 42, minWidth: 42 }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><path d="M12 3 2 20h20L12 3Z" /><line x1="12" y1="9" x2="12" y2="14" /></svg></span>
              <div><p className="b1-lux-eye" style={{ marginBottom: 2 }}>{isHi ? 'संतुलन रखें' : 'Watch For'}</p><h3>{isHi ? 'सावधानी व चुनौतियाँ' : 'Financial Challenges'}</h3></div>
            </div>
            <ul className="b1-wow-list b1-wow-list--warn">{result.financialChallenges.map((x, i) => <li key={i}><span>{x[locale]}</span></li>)}</ul>
          </article>
          <article className="b1-lux b1-lux--warm">
            <div className="b1-wow-head">
              <span className="b1-jewel b1-jewel--gold" style={{ width: 42, height: 42, minWidth: 42 }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg></span>
              <div><p className="b1-lux-eye" style={{ marginBottom: 2 }}>{isHi ? 'अनुकूल क्षेत्र' : 'Top Channels'}</p><h3>{isHi ? 'सर्वोत्तम आय स्रोत' : 'Best Income Sources'}</h3></div>
            </div>
            <ul className="b1-wow-list b1-wow-list--gold">{result.bestIncomeSources.map((x, i) => <li key={i}><span>{x[locale]}</span></li>)}</ul>
          </article>
          <article className="b1-lux b1-lux--slate">
            <div className="b1-wow-head">
              <span className="b1-jewel b1-jewel--gold" style={{ width: 42, height: 42, minWidth: 42 }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><circle cx="12" cy="12" r="9" /><path d="m9 12 2 2 4-4" /></svg></span>
              <div><p className="b1-lux-eye" style={{ marginBottom: 2 }}>{isHi ? 'दैनिक अभ्यास' : 'Long-Term Discipline'}</p><h3>{isHi ? 'आर्थिक आदतें' : 'Smart Money Habits'}</h3></div>
            </div>
            <ul className="b1-wow-list b1-wow-list--arrow">{result.moneyHabits.map((x, i) => <li key={i}><span>{x[locale]}</span></li>)}</ul>
          </article>
        </div>
      </div></section>

      <section className="b1-band"><div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'अनुकूल वर्ष, शुभ तत्व व उपाय' : 'Favorable Years, Lucky Elements & Remedies'}</h2><span className="ln r" /></div>
        <div className="b1-3col" style={{ marginBottom: 20 }}>
          {result.favorableYears.map((fy) => (
            <article key={fy.year} className="b1-lux b1-lux--emerald" style={{ padding: 20 }}>
              <p className="b1-lux-eye">{isHi ? 'समृद्धि वर्ष' : 'Prosperity Year'}</p>
              <h3 className="b1-lux-title" style={{ fontSize: 28, margin: '2px 0 6px' }}>{fy.year}</h3>
              <p className="b1-lux-text" style={{ fontSize: 13.5 }}>{fy.reason[locale]}</p>
            </article>
          ))}
        </div>
        <div className="b1-2col">
          <article className="b1-lux b1-lux--dark" style={{ padding: 22 }}>
            <p className="b1-lux-eye">{isHi ? 'धन के लिए शुभ तत्व' : 'Lucky Wealth Elements'}</p>
            <p className="b1-lux-text" style={{ marginBottom: 8 }}><strong>{isHi ? 'शुभ अंक: ' : 'Lucky Numbers: '}</strong>{result.luckyElements.numbers.join(', ')}</p>
            <p className="b1-lux-text" style={{ marginBottom: 8 }}><strong>{isHi ? 'शुभ दिन: ' : 'Lucky Days: '}</strong>{result.luckyElements.days.map((d) => d[locale]).join(', ')}</p>
            <p className="b1-lux-text"><strong>{isHi ? 'शुभ रंग: ' : 'Lucky Colors: '}</strong>{result.luckyElements.colors.map((c) => c[locale]).join(', ')}</p>
          </article>
          <article className="b1-lux b1-lux--warm">
            <div className="b1-wow-head">
              <span className="b1-jewel b1-jewel--gold" style={{ width: 42, height: 42, minWidth: 42 }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg></span>
              <div><p className="b1-lux-eye" style={{ marginBottom: 2 }}>{isHi ? 'व्यावहारिक कदम' : 'Simple Practices'}</p><h3>{isHi ? 'समृद्धि उपाय' : 'Practical Prosperity Remedies'}</h3></div>
            </div>
            <ul className="b1-wow-list b1-wow-list--gold">{result.remedies.map((r, i) => <li key={i}><span>{r[locale]}</span></li>)}</ul>
          </article>
        </div>
      </div></section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/wealth-money-predictor" className="b1-act-btn dark">{isHi ? 'दूसरी जन्म तिथि जाँचें →' : 'Check Another Date →'}</Link>
      </div>
      <ShareToolOrResult mode="result" heading={isHi ? 'यह टूल साझा करें' : 'Share This Tool'} subtitle={isHi ? 'केवल टूल लिंक साझा होता है — आपकी जन्म तिथि गोपनीय रहती है।' : 'Shares only the tool link — your birth date remains private.'} cardEyebrow="VastuCart" cardTitle={isHi ? 'धन भविष्यवाणी रिपोर्ट' : 'Wealth Blueprint'} cardSub={`${isHi ? 'धन अंक' : 'Wealth'} ${result.wealthNumber} · ${ratingLabel(result.rating.level, locale)}`} cardImageSrc="/images/dynamic/tools/wealth-money-predictor/hero.webp" shareUrl={toolUrl} shareText={isHi ? 'जन्म तिथि से अपना धन अंक व शुभ वर्ष निशुल्क जानें:' : 'Check your numerology Wealth Number & prosperity years free:'} labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }} />
      <EcosystemPlacements slug="wealth-money-predictor" locale={locale} context="wealth-money-predictor" />
      <ContinueExploration heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'} subtitle={isHi ? 'बैंक खाता अंक, भाग्योदय वर्ष, व्यवसाय नाम और राजयोग।' : 'Explore Bank Account Number, Bhagyodaya Year, Business Name & Raj Yoga.'} variant="four-up" items={[{ id: 'lucky-bank-account-number', name: isHi ? 'शुभ बैंक खाता अंक' : 'Bank Account Number', description: isHi ? 'खाते की धन अनुकूलता।' : 'Account harmony.', categoryLabel: isHi ? 'श्रेणी: अंक ज्योतिष' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: अंतिम अंक' : 'Input: Account Digits', href: isHi ? '/hi/tools/lucky-bank-account-number' : '/tools/lucky-bank-account-number', imageSrc: '/images/dynamic/tools/lucky-bank-account-number/hero.webp' }, { id: 'bhagyodaya-year', name: isHi ? 'भाग्योदय वर्ष' : 'Bhagyodaya Year', description: isHi ? 'भाग्य के शिखर वर्ष।' : 'Peak fortune years.', categoryLabel: isHi ? 'श्रेणी: अंक ज्योतिष' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Birth Date', href: isHi ? '/hi/tools/bhagyodaya-year' : '/tools/bhagyodaya-year', imageSrc: '/images/dynamic/tools/bhagyodaya/hero.webp' }, { id: 'business-name', name: isHi ? 'व्यवसाय नाम अंक' : 'Business Name', description: isHi ? 'कंपनी नाम की शक्ति।' : 'Brand vibration.', categoryLabel: isHi ? 'श्रेणी: अंक ज्योतिष' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: नाम व जन्म तिथि' : 'Input: Name & DOB', href: isHi ? '/hi/tools/business-name' : '/tools/business-name', imageSrc: '/images/dynamic/tools/business-name-numerology/hero.webp' }, { id: 'raj-yoga', name: isHi ? 'राजयोग कैलकुलेटर' : 'Raj Yoga', description: isHi ? 'कुंडली के धन योग।' : 'Kundli prosperity.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/raj-yoga' : '/tools/raj-yoga', imageSrc: '/images/dynamic/tools/raj-yoga/hero.webp' }]} exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'} allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'} allToolsHref={isHi ? '/hi/tools' : '/tools'} />
      <LegalDisclaimerBanner imageSrc="/images/dynamic/reusable/art/legal-scales.webp" heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'} body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। यह वित्तीय या निवेश सलाह नहीं है।' : 'For educational and informational purposes only. This is not financial or investment advice.'} linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'} linkHref={isHi ? '/hi/terms' : '/terms'} />
    </div>
  );
}
