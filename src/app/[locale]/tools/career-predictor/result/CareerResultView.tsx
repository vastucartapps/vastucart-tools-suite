'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import type { BirthDetails } from '@/lib/astrology';
import { calculateCareerPrediction } from '@/lib/astrology/career-predictor';
import { GRAHA_NAMES } from '@/lib/astrology/engine/rules';
import { formatSpan } from '@/lib/astrology/marriage-timing';
import { loadToolInputs } from '@/lib/tools/result-session';
import {
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish, EcosystemPlacements } from '@/components/heritage';

const PATH_LABEL: Record<string, { en: string; hi: string }> = {
  job: { en: 'Salaried Job Favoured', hi: 'नौकरी अधिक अनुकूल' },
  business: { en: 'Business / Independent Favoured', hi: 'व्यापार / स्वतंत्र कार्य अनुकूल' },
  both: { en: 'Both Job & Business Supported', hi: 'नौकरी और व्यापार दोनों अनुकूल' },
  unclear: { en: 'Flexible Career Path', hi: 'मिश्रित करियर संकेत' },
};

const GOV_LABEL: Record<string, { en: string; hi: string }> = {
  strong: { en: 'Strong Signs', hi: 'प्रबल संकेत' },
  fair: { en: 'Moderate Signs', hi: 'मध्यम संकेत' },
  mild: { en: 'Mild Signs', hi: 'सामान्य संकेत' },
};

interface Props { locale: 'en' | 'hi'; }

export function CareerResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [birth, setBirth] = useState<BirthDetails | null>(null);
  const [tab, setTab] = useState<'job' | 'government' | 'change'>('job');

  useEffect(() => {
    const stored = loadToolInputs<BirthDetails>('career-predictor');
    if (stored?.year && stored?.month && stored?.day) setBirth(stored);
    setReady(true);
  }, []);

  const result = useMemo(() => (birth ? calculateCareerPrediction(birth) : null), [birth]);

  if (!ready) {
    return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'करियर कुंडली गणना हो रही है…' : 'Calculating your career chart…'}</p></div>;
  }

  if (!result || !birth) {
    return (
      <div className="b1-stage" style={{ padding: '40px 16px 72px' }}>
        <div className="b1-empty">
          <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span>
          <h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले अपना जन्म विवरण दर्ज करें' : 'There is no result here yet'}</h1>
          <p style={{ fontSize: 15, color: 'var(--vc-charcoal)', margin: '0 0 22px' }}>{isHi ? 'दशम भाव और दशा समयरेखा के लिए जन्म तिथि, समय व स्थान भरें।' : 'Enter your birth date, time and place to cast your career reading.'}</p>
          <Link href="/tools/career-predictor" className="b1-cta">{isHi ? 'करियर कैलकुलेटर खोलें →' : 'Open Career Predictor →'}</Link>
        </div>
      </div>
    );
  }

  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/career-predictor' : 'https://www.vastucart.in/tools/career-predictor';
  const activeTiming = result.timing[tab];

  return (
    <div className="b1-stage">
      <section className="b1-hero b1-hero--slate">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/career-predictor/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb">
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools/career-predictor">{isHi ? 'करियर' : 'Career'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'परिणाम' : 'Result'}</span>
            </nav>
            <p className="b1-eye">{PATH_LABEL[result.careerType.type][locale]}</p>
            <h1 className="b1-h1">{isHi ? `दशम भाव: ${result.tenthHouse.sign.name.hi}` : `10th House: ${result.tenthHouse.sign.name.en}`}</h1>
            <p className="b1-sub">{result.summary[locale]}</p>
          </div>
        </div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'दशम स्वामी:' : '10th Lord:'}</span>
          <strong>{GRAHA_NAMES[result.tenthHouse.lord][locale]}</strong>
          <span style={{ opacity: 0.65 }}>·</span>
          <span>{isHi ? `सरकारी सेवा: ${GOV_LABEL[result.government.level].hi}` : `Gov Service: ${GOV_LABEL[result.government.level].en}`}</span>
        </div>
        <Link href="/tools/career-predictor">{isHi ? 'विवरण बदलें →' : 'Edit birth details →'}</Link>
      </div>

      {/* Job vs Business + Gov Service */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'नौकरी बनाम व्यापार और सरकारी योग' : 'Job vs Business & Government Service'}</h2><span className="ln r" /></div>
          <div className="b1-3col">
            <article className="b1-lux b1-lux--slate">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--gold">I</span><div><p className="b1-lux-eye">{isHi ? 'नौकरी संकेत' : 'Employment Signals'}</p><h3 className="b1-lux-title">{isHi ? 'नौकरी के कारण' : 'Salaried Job'}</h3></div></div>
              <ul className="b1-chk">{(result.careerType.job.length ? result.careerType.job : [{ en: 'Moderate 6th/10th house link.', hi: 'सामान्य 6ठे/10वें भाव का संबंध।' }]).map((j, i) => <li key={i}><span className="b1-chk-ico">✓</span><span>{j[locale]}</span></li>)}</ul>
            </article>
            <article className="b1-lux b1-lux--emerald">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--gold">II</span><div><p className="b1-lux-eye">{isHi ? 'व्यापार संकेत' : 'Enterprise Signals'}</p><h3 className="b1-lux-title">{isHi ? 'व्यापार के कारण' : 'Own Business'}</h3></div></div>
              <ul className="b1-chk">{(result.careerType.business.length ? result.careerType.business : [{ en: 'Moderate independent indicators.', hi: 'सामान्य स्वतंत्र कार्य संकेत।' }]).map((b, i) => <li key={i}><span className="b1-chk-ico">✓</span><span>{b[locale]}</span></li>)}</ul>
            </article>
            <article className="b1-lux b1-lux--dark">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--terra">III</span><div><p className="b1-lux-eye">{isHi ? 'सरकारी सेवा' : 'Public Sector'}</p><h3 className="b1-lux-title">{GOV_LABEL[result.government.level][locale]}</h3></div></div>
              <ul className="b1-chk">{(result.government.signs.length ? result.government.signs : [{ en: 'Sun & 10th house give balanced private-sector pull.', hi: 'सूर्य व दशम भाव निजी क्षेत्र में अधिक अनुकूलता देते हैं।' }]).map((g, i) => <li key={i}><span className="b1-chk-ico">•</span><span>{g[locale]}</span></li>)}</ul>
            </article>
          </div>
        </div>
      </section>

      {/* Suited Fields */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'आपके अनुकूल करियर क्षेत्र' : 'Suited Career Fields'}</h2><span className="ln r" /></div>
          <div className="b1-2col">
            {result.fields.map((fg, i) => (
              <article key={fg.planet} className={`b1-lux${i === 0 ? ' b1-lux--emerald' : i === 1 ? ' b1-lux--warm' : ''}`}>
                <div className="b1-lux-head"><span className={`b1-jewel${i === 0 ? ' b1-jewel--gold' : ''}`}><LotusFlourish size={18} /></span><div><p className="b1-lux-eye">{GRAHA_NAMES[fg.planet][locale]}</p><h3 className="b1-lux-title">{fg.reason[locale]}</h3></div></div>
                <div className="b1-pill-row">{fg.fields.map((f, fi) => <span key={fi} className="b1-pill">{f[locale]}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Timing Windows */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'अगले 10 वर्षों के करियर समय' : 'Career Timing Windows'}</h2><span className="ln r" /></div>
          <div className="b1-tabs b1-no-print" style={{ justifyContent: 'center', marginBottom: 18 }}>
            {[
              { id: 'job', label: isHi ? 'नौकरी व वृद्धि' : 'Job & Growth' },
              { id: 'government', label: isHi ? 'सरकारी सेवा' : 'Government Exams' },
              { id: 'change', label: isHi ? 'बदलाव व स्थानांतरण' : 'Career Change' },
            ].map((item) => (
              <button key={item.id} type="button" className={`b1-tab${tab === item.id ? ' is-active' : ''}`} onClick={() => setTab(item.id as 'job' | 'government' | 'change')}>
                {item.label}
              </button>
            ))}
          </div>
          <div className="b1-2col">
            {activeTiming.periods.slice(0, 6).map((p, i) => (
              <article key={i} className={`b1-lux${activeTiming.best?.start.getTime() === p.start.getTime() ? ' b1-lux--dark' : ''}`}>
                <div className="b1-lux-head" style={{ justifyContent: 'space-between' }}>
                  <div><p className="b1-lux-eye">{GRAHA_NAMES[p.mahadasha][locale]} / {GRAHA_NAMES[p.antardasha][locale]}</p><h3 className="b1-lux-title" style={{ fontSize: 19 }}>{formatSpan(p, locale)}</h3></div>
                  {activeTiming.best?.start.getTime() === p.start.getTime() && <span className="b1-tag b1-tag--gold">{isHi ? 'सर्वश्रेष्ठ' : 'Strongest'}</span>}
                </div>
                <p className="b1-lux-text">{p.reason[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/career-predictor" className="b1-act-btn dark">{isHi ? 'नई कुंडली जाँचें →' : 'Check Another Chart →'}</Link>
      </div>

      <ShareToolOrResult
        mode="result"
        heading={isHi ? 'यह टूल साझा करें' : 'Share This Tool'}
        subtitle={isHi ? 'केवल टूल लिंक साझा होता है — आपके जन्म विवरण कभी साझा नहीं होते।' : 'Shares only the tool link — your birth details remain strictly private.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'करियर भविष्यवाणी' : 'Career Reading'}
        cardSub={PATH_LABEL[result.careerType.type][locale]}
        cardImageSrc="/images/dynamic/tools/career-predictor/hero-wide.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'जन्म कुंडली से करियर दिशा और दशा समय निशुल्क जानें:' : 'Check career prediction by date of birth & dasha timing free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <EcosystemPlacements slug="career-predictor" locale={locale} context="career-predictor" />
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'}
        subtitle={isHi ? 'भाग्योदय वर्ष, व्यापार नाम, महादशा और रत्न सलाहकार भी देखें।' : 'Explore Bhagyodaya Year, Business Name, Mahadasha & Gemstone Recommender.'}
        variant="four-up"
        items={[
          { id: 'bhagyodaya-year', name: isHi ? 'भाग्योदय वर्ष' : 'Bhagyodaya Year', description: isHi ? 'शुभ उत्कर्ष वर्ष।' : 'Planetary ripening ages.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: DOB' : 'Input: Birth Date', href: isHi ? '/hi/tools/bhagyodaya-year' : '/tools/bhagyodaya-year', imageSrc: '/images/dynamic/tools/bhagyodaya/hero.webp' },
          { id: 'business-name', name: isHi ? 'व्यापार नाम' : 'Business Name', description: isHi ? 'शुभ ब्रांड नाम।' : 'Lucky brand generator.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: DOB + उद्योग' : 'Input: DOB + Sector', href: isHi ? '/hi/tools/business-name' : '/tools/business-name', imageSrc: '/images/dynamic/tools/business-name-numerology/hero.webp' },
          { id: 'mahadasha', name: isHi ? 'महादशा' : 'Mahadasha', description: isHi ? 'विंशोत्तरी दशा क्रम।' : 'Full dasha timeline.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/mahadasha' : '/tools/mahadasha', imageSrc: '/images/dynamic/tools/mahadasha/hero.webp' },
          { id: 'gemstone-recommender', name: isHi ? 'रत्न सलाहकार' : 'Gemstone Calculator', description: isHi ? 'लग्न अनुसार शुभ रत्न।' : 'Vedic gemstone guide.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/gemstone-recommender' : '/tools/gemstone-recommender', imageSrc: '/images/blog/gemstone-recommender/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये गणनाएँ पारंपरिक वैदिक ज्योतिष सिद्धांतों पर आधारित हैं।' : 'For educational and informational purposes only. Based on traditional Vedic astrology principles.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
