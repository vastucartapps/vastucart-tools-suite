'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { calculateBhagyodaya } from '@/lib/numerology/bhagyodaya';
import { loadToolInputs } from '@/lib/tools/result-session';
import {
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish, EcosystemPlacements } from '@/components/heritage';

interface Props { locale: 'en' | 'hi'; }

export function BhagyodayaResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState<{ dateOfBirth: string; fullName?: string } | null>(null);

  useEffect(() => {
    const stored = loadToolInputs<{ dateOfBirth?: string; fullName?: string }>('bhagyodaya-year');
    if (stored?.dateOfBirth && /^\d{4}-\d{2}-\d{2}$/.test(stored.dateOfBirth)) {
      setSaved({ dateOfBirth: stored.dateOfBirth, fullName: stored.fullName });
    }
    setReady(true);
  }, []);

  const result = useMemo(() => {
    if (!saved) return null;
    const [year, month, day] = saved.dateOfBirth.split('-').map(Number);
    return calculateBhagyodaya(day, month, year, saved.fullName);
  }, [saved]);

  if (!ready) {
    return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'भाग्योदय गणना तैयार हो रही है…' : 'Calculating your fortune timeline…'}</p></div>;
  }

  if (!result || !saved) {
    return (
      <div className="b1-stage" style={{ padding: '40px 16px 72px' }}>
        <div className="b1-empty">
          <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span>
          <h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले अपनी जन्म तिथि दर्ज करें' : 'There is no result here yet'}</h1>
          <p style={{ fontSize: 15, color: 'var(--vc-charcoal)', margin: '0 0 22px' }}>{isHi ? 'गोपनीयता के लिए आपका विवरण केवल इसी टैब में रहता है।' : 'Enter your birth date to reveal your Bhagyodaya years and life pinnacles.'}</p>
          <Link href="/tools/bhagyodaya-year" className="b1-cta">{isHi ? 'भाग्योदय कैलकुलेटर खोलें →' : 'Open Bhagyodaya Tool →'}</Link>
        </div>
      </div>
    );
  }

  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/bhagyodaya-year' : 'https://www.vastucart.in/tools/bhagyodaya-year';

  return (
    <div className="b1-stage">
      <section className="b1-hero">
        <img className="b1-hero-bg" src="/images/dynamic/tools/bhagyodaya/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb">
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools/bhagyodaya-year">{isHi ? 'भाग्योदय' : 'Bhagyodaya'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'परिणाम' : 'Result'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'आपकी भाग्योदय समयरेखा' : 'Fortune Timing Dossier'}</p>
            <h1 className="b1-h1">{isHi ? `अगला बड़ा उत्कर्ष: ${result.nextRise.year}` : `Next Rise: ${result.nextRise.year} (Age ${result.nextRise.age})`}</h1>
            <p className="b1-sub">{result.nextRise.reason[locale]}</p>
          </div>
        </div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'जन्म तिथि:' : 'DOB:'}</span>
          <strong>{saved.dateOfBirth}</strong>
          <span style={{ opacity: 0.65 }}>·</span>
          <span>{isHi ? `वर्तमान आयु: ${result.currentAge}` : `Age ${result.currentAge}`}</span>
          {saved.fullName && <><span style={{ opacity: 0.65 }}>·</span><span>{saved.fullName}</span></>}
        </div>
        <Link href="/tools/bhagyodaya-year">{isHi ? 'तिथि बदलें →' : 'Edit details →'}</Link>
      </div>

      {/* Core Numbers + Next Rise */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'मुख्य अंक और वर्तमान वर्ष' : 'Core Numbers & Present Cycle'}</h2><span className="ln r" /></div>
          <div className="b1-4col">
            <div className="b1-lux" style={{ textAlign: 'center' }}><p className="b1-lux-eye">{isHi ? 'मूलांक' : 'Birth Day'}</p><div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 42, fontWeight: 700, color: 'var(--vc-oxblood)' }}>{result.birthDayNumber}</div></div>
            <div className="b1-lux b1-lux--warm" style={{ textAlign: 'center' }}><p className="b1-lux-eye">{isHi ? 'भाग्यांक' : 'Life Path'}</p><div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 42, fontWeight: 700, color: 'var(--vc-oxblood)' }}>{result.lifePathNumber}</div></div>
            <div className="b1-lux b1-lux--dark" style={{ textAlign: 'center' }}><p className="b1-lux-eye">{isHi ? 'व्यक्तिगत वर्ष' : 'Personal Year'}</p><div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 42, fontWeight: 700, color: '#f8e5ba' }}>{result.currentYearNumber}</div></div>
            <div className="b1-lux b1-lux--emerald" style={{ textAlign: 'center' }}><p className="b1-lux-eye">{result.destinyNumber ? (isHi ? 'डेस्टिनी नंबर' : 'Destiny Number') : (isHi ? 'वर्तमान चरण' : 'Current Phase')}</p><div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: result.destinyNumber ? 42 : 22, fontWeight: 700, color: '#f8e5ba', marginTop: result.destinyNumber ? 0 : 10 }}>{result.destinyNumber ?? result.currentLifePhase.name[locale]}</div></div>
          </div>

          <div className="b1-lux b1-lux--dark" style={{ marginTop: 18 }}>
            <p className="b1-lux-eye">{isHi ? `वर्तमान चरण (${result.currentLifePhase.ageRange})` : `Current Life Phase · ${result.currentLifePhase.ageRange}`}</p>
            <h3 className="b1-lux-title" style={{ marginTop: 4 }}>{result.currentLifePhase.name[locale]}</h3>
            <p className="b1-lux-text">{result.currentYearFortune[locale]}</p>
            <ul className="b1-chk">{result.currentYearTips.map((tip, i) => <li key={i}><span className="b1-chk-ico">✓</span><span>{tip[locale]}</span></li>)}</ul>
          </div>
        </div>
      </section>

      {/* Ripening Ages & Fortune Years */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'प्रमुख भाग्योदय एवं शुभ वर्ष' : 'Ripening Ages & Fortune Years'}</h2><span className="ln r" /></div>
          <div className="b1-2col">
            {result.ripenings.map((r, i) => (
              <article key={i} className={`b1-lux${i === 0 ? ' b1-lux--emerald' : ' b1-lux--warm'}`}>
                <div className="b1-lux-head" style={{ justifyContent: 'space-between' }}>
                  <div><p className="b1-lux-eye">{r.typeName[locale]}</p><h3 className="b1-lux-title">{isHi ? `${r.year} (आयु ${r.age})` : `${r.year} · Age ${r.age}`}</h3></div>
                  <span className="b1-tag b1-tag--gold">{r.age < result.currentAge ? (isHi ? 'पूर्ण' : 'Past') : r.age === result.currentAge ? (isHi ? 'अभी' : 'Current') : (isHi ? 'आगामी' : 'Upcoming')}</span>
                </div>
                <p className="b1-lux-text">{r.reason[locale]}</p>
              </article>
            ))}
          </div>

          <div className="b1-3col" style={{ marginTop: 18 }}>
            {result.fortuneYears.slice(0, 9).map((fy, i) => (
              <article key={`${fy.year}-${i}`} className="b1-lux" style={{ padding: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{fy.year}</strong>
                  <span className="b1-tag">{isHi ? `आयु ${fy.age}` : `Age ${fy.age}`}</span>
                </div>
                <p style={{ margin: '6px 0 0', fontSize: 12.5, fontWeight: 700, color: 'var(--vc-gold-aa)' }}>{fy.typeName[locale]}</p>
                <p style={{ margin: '6px 0 0', fontSize: 13.5, lineHeight: 1.45, color: 'var(--vc-charcoal)' }}>{fy.reason[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pinnacles & Challenges */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'चार जीवन शिखर और चुनौतियाँ' : 'Life Pinnacles & Challenges'}</h2><span className="ln r" /></div>
          <div className="b1-2col">
            {result.pinnacles.map((p) => (
              <article key={p.number} className={`b1-lux${p.isCurrent ? ' b1-lux--dark' : ''}`}>
                <div className="b1-lux-head" style={{ justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span className={`b1-seal${p.isCurrent ? ' b1-jewel--gold' : ''}`} style={p.isCurrent ? { background: 'linear-gradient(180deg, #fae8c0, #d8b26e)', color: '#2b0d10' } : undefined}>{p.pinnacleNumber}</span>
                    <div><p className="b1-lux-eye">{isHi ? `शिखर ${p.number} · आयु ${p.ageStart}–${p.ageEnd}` : `Pinnacle ${p.number} · Age ${p.ageStart}–${p.ageEnd}`}</p><h3 className="b1-lux-title">{p.theme[locale]}</h3></div>
                  </div>
                  {p.isCurrent && <span className="b1-tag b1-tag--gold">{isHi ? 'सक्रिय' : 'Active'}</span>}
                </div>
                <p className="b1-lux-text">{p.opportunities[locale]}</p>
              </article>
            ))}
          </div>

          <div className="b1-2col" style={{ marginTop: 18 }}>
            {result.challenges.map((c) => (
              <article key={c.number} className={`b1-lux${c.isCurrent ? ' b1-lux--slate' : ' b1-lux--warm'}`}>
                <div className="b1-lux-head" style={{ justifyContent: 'space-between' }}>
                  <div><p className="b1-lux-eye">{isHi ? `चुनौती ${c.number} · आयु ${c.ageStart}–${c.ageEnd}` : `Challenge ${c.number} · Age ${c.ageStart}–${c.ageEnd}`}</p><h3 className="b1-lux-title">{c.lesson[locale]}</h3></div>
                  <span className="b1-tag b1-tag--gold">#{c.challengeNumber}</span>
                </div>
                <p className="b1-lux-text">{c.howToOvercome[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/bhagyodaya-year" className="b1-act-btn dark">{isHi ? 'नई जन्म तिथि जाँचें →' : 'Check Another Date →'}</Link>
      </div>

      <ShareToolOrResult
        mode="result"
        heading={isHi ? 'यह टूल साझा करें' : 'Share Your Reading'}
        subtitle={isHi ? 'केवल मुख्य वर्ष और टूल लिंक साझा होता है — आपकी जन्म तिथि सुरक्षित रहती है।' : 'Shares only the tool link & headline year — your birth date stays private.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'भाग्योदय वर्ष' : 'Next Bhagyodaya Year'}
        cardSub={`${result.nextRise.year} · Age ${result.nextRise.age}`}
        cardOgeeValue={String(result.nextRise.year).slice(-2)}
        cardImageSrc="/images/dynamic/tools/bhagyodaya/hero.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'अपना भाग्योदय वर्ष निशुल्क जानें:' : 'Find your Bhagyodaya fortune year free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <EcosystemPlacements slug="bhagyodaya-year" locale={locale} context="bhagyodaya-year" />
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'}
        subtitle={isHi ? 'करियर भविष्यवाणी, महादशा, शुभ अंक और लाइफ पाथ भी देखें।' : 'Explore Career Predictor, Mahadasha, Lucky Number & Life Path.'}
        variant="four-up"
        items={[
          { id: 'career-predictor', name: isHi ? 'करियर भविष्यवाणी' : 'Career Predictor', description: isHi ? 'करियर दिशा व समय।' : 'Job vs business & career timing.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/career-predictor' : '/tools/career-predictor', imageSrc: '/images/blog/career-predictor/hero.webp' },
          { id: 'mahadasha', name: isHi ? 'महादशा कैलकुलेटर' : 'Mahadasha', description: isHi ? 'ग्रह दशा चक्र।' : 'Vimshottari planetary periods.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/mahadasha' : '/tools/mahadasha', imageSrc: '/images/dynamic/tools/mahadasha/hero.webp' },
          { id: 'lucky-number', name: isHi ? 'शुभ अंक' : 'Lucky Number', description: isHi ? 'व्यक्तिगत शुभ तिथियाँ।' : 'Personal year & 1–31 dates.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: DOB' : 'Input: Birth Date', href: isHi ? '/hi/tools/lucky-number' : '/tools/lucky-number', imageSrc: '/images/dynamic/tools/lucky-number/hero.webp' },
          { id: 'life-path-number', name: isHi ? 'लाइफ पाथ' : 'Life Path Number', description: isHi ? 'मूलांक व भाग्यांक।' : 'Mulank & Bhagyank reading.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: DOB' : 'Input: Birth Date', href: isHi ? '/hi/tools/life-path-number' : '/tools/life-path-number', imageSrc: '/images/dynamic/tools/life-path-number/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये गणनाएँ पारंपरिक अंकशास्त्र सिद्धांतों पर आधारित हैं।' : 'For educational and informational purposes only. Based on traditional numerology principles.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
