'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { calculateFullChart, type BirthDetails } from '@/lib/astrology';
import { pitraOf } from '@/lib/astrology/doshas';
import { EFFECTS, PITRA_SIGNS, REMEDIES } from '@/lib/astrology/data/pitra-dosha-data';
import { PLANET_FULL_NAMES, RASHI_NAMES } from '@/lib/astrology/data/kundli-data';
import { ResultExplain } from '@/components/heritage/ResultExplain';
import { loadToolInputs } from '@/lib/tools/result-session';
import { ShareToolOrResult, ContinueExploration, LegalDisclaimerBanner, LotusFlourish, EcosystemPlacements } from '@/components/heritage';

interface Props { locale: 'en' | 'hi'; }

export function PitraDoshaResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [birth, setBirth] = useState<BirthDetails | null>(null);

  useEffect(() => {
    const stored = loadToolInputs<BirthDetails>('pitra-dosha');
    if (stored?.year && stored?.month && stored?.day) setBirth(stored);
    setReady(true);
  }, []);

  const res = useMemo(() => (birth ? pitraOf(calculateFullChart(birth)) : null), [birth]);

  if (!ready) return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'पितृ दोष जाँच हो रही है…' : 'Checking Sun & 9th house…'}</p></div>;
  if (!res || !birth) return <div className="b1-stage" style={{ padding: '40px 16px 72px' }}><div className="b1-empty"><span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span><h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले अपना जन्म विवरण दर्ज करें' : 'There is no result here yet'}</h1><Link href="/tools/pitra-dosha" className="b1-cta">{isHi ? 'पितृ दोष टूल खोलें →' : 'Open Pitra Dosha Tool →'}</Link></div></div>;

  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/pitra-dosha' : 'https://www.vastucart.in/tools/pitra-dosha';

  return (
    <div className="b1-stage">
      <section className="b1-hero">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/pitra-dosha/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb"><Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span><Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span><Link href="/tools/pitra-dosha">{isHi ? 'पितृ दोष' : 'Pitra Dosha'}</Link><span aria-hidden="true">/</span><span>{isHi ? 'परिणाम' : 'Result'}</span></nav>
          <p className="b1-eye">{isHi ? 'पितृ दोष विश्लेषण' : 'Ancestral Chart Reading'}</p>
          <h1 className="b1-h1">{res.present ? (isHi ? 'पितृ दोष के मुख्य संकेत उपस्थित' : 'Pitra Dosha Indicated') : (isHi ? 'पितृ दोष नहीं पाया गया' : 'No Pitra Dosha Found')}</h1>
          <p className="b1-sub">{res.present ? (isHi ? `स्तर: ${res.grade?.toUpperCase()} — मुख्य रूप से स्मरण और सम्मान के पारंपरिक उपाय।` : `Grade: ${res.grade?.toUpperCase()} — read classically as a call for remembrance & Shradh rites.`) : (isHi ? 'सूर्य और नवम भाव में कोई मुख्य पितृ दोष योग नहीं बन रहा है।' : 'None of the primary Sun or 9th-house afflictions are formed in your chart.')}</p>
        </div></div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'स्थिति:' : 'Status:'}</span>
          <strong>{res.present ? (isHi ? `उपस्थित (${res.grade})` : `Present (${res.grade})`) : (isHi ? 'अनुपस्थित' : 'Not Present')}</strong>
        </div>
        <Link href="/tools/pitra-dosha">{isHi ? 'विवरण बदलें →' : 'Edit birth details →'}</Link>
      </div>

      <section className="b1-band"><div className="b1-in">
        {(res.main.length > 0 || res.lesser.length > 0) ? (
          <div className="b1-2col">
            {res.main.map((s) => (
              <article key={s.id} className="b1-lux b1-lux--dark">
                <p className="b1-lux-eye">{isHi ? 'मुख्य संकेत' : 'Primary Sign'}</p>
                <h3 className="b1-lux-title">{s.name[locale]}</h3>
                <p className="b1-lux-text">{s.description[locale]}</p>
              </article>
            ))}
            {res.lesser.map((s) => (
              <article key={s.id} className="b1-lux b1-lux--warm">
                <p className="b1-lux-eye">{isHi ? 'सहायक संकेत' : 'Secondary Sign'}</p>
                <h3 className="b1-lux-title">{s.name[locale]}</h3>
                <p className="b1-lux-text">{s.description[locale]}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="b1-lux b1-lux--emerald" style={{ textAlign: 'center', padding: 30 }}>
            <h2 className="b1-lux-title">{isHi ? 'आपकी कुंडली में सूर्य और नवम भाव संतुलित हैं' : 'Your Sun & 9th House Are Clear of Primary Pitra Signs'}</h2>
          </div>
        )}

        {res.present && (
          <>
            <div className="b1-sec-head" style={{ marginTop: 28 }}><span className="ln" /><h2>{isHi ? 'प्रभावित क्षेत्र व श्राद्ध उपाय' : 'Life Areas & Shradh Remedies'}</h2><span className="ln r" /></div>
            <div className="b1-2col">
              {EFFECTS.slice(0, 4).map((e, i) => (
                <article key={i} className="b1-lux" style={{ padding: 18 }}>
                  <p className="b1-lux-eye">{e.area[locale]}</p>
                  <p className="b1-lux-text" style={{ marginTop: 4 }}>{e.effect[locale]}</p>
                </article>
              ))}
            </div>
            <div className="b1-2col" style={{ marginTop: 18 }}>
              {REMEDIES.slice(0, 4).map((r, i) => (
                <article key={i} className={`b1-lux${i % 2 === 0 ? ' b1-lux--emerald' : ' b1-lux--warm'}`} style={{ padding: 20 }}>
                  <p className="b1-lux-eye">{r.type}</p>
                  <h3 className="b1-lux-title" style={{ fontSize: 19 }}>{r.name[locale]}</h3>
                  <p className="b1-lux-text">{r.description[locale]}</p>
                </article>
              ))}
            </div>
          </>
        )}
      </div></section>

      <ResultExplain
        title={isHi ? 'हमने क्या जाँचा' : 'What We Checked'}
        rows={[
          { label: isHi ? 'सूर्य का भाव' : 'House of the Sun', value: String(res.sunHouse) },
          { label: isHi ? 'नवम भाव की राशि' : 'Sign of your 9th house', value: RASHI_NAMES[res.ninthSign][locale] },
          { label: isHi ? 'नवम भाव का स्वामी' : 'Lord of your 9th house', value: PLANET_FULL_NAMES[res.ninthLord][locale] },
          ...Object.values(PITRA_SIGNS).map((sign) => {
            const yes = [...res.main, ...res.lesser].some((s) => s.id === sign.id);
            return { label: sign.name[locale], value: yes ? (isHi ? 'है' : 'Found') : (isHi ? 'नहीं है' : 'Not found'), yes };
          }),
        ]}
        heading={isHi ? 'इस परिणाम का अर्थ' : 'What This Result Means'}
        paragraphs={isHi ? [
          'ज्योतिष में सूर्य पिता का और नवम भाव पिता, पूर्वजों तथा धर्म का स्थान है। इसलिए पितृ दोष की जाँच इन्हीं दोनों से होती है: क्या राहु, केतु या शनि इनके साथ हैं।',
          res.present ? 'आपकी कुंडली में कम से कम एक मुख्य संकेत है। परंपरा इसे पूर्वजों को याद करने का आग्रह मानती है, दंड नहीं। श्राद्ध, तर्पण, दान और बड़ों की सेवा इसके सामान्य उपाय हैं।' : 'आपकी कुंडली में कोई मुख्य संकेत नहीं है, इसलिए पितृ दोष का उपाय करने की ज़रूरत नहीं है। पूर्वजों का स्मरण फिर भी हर परिवार कर सकता है।',
          'पितृ दोष के नियम अलग-अलग परंपराओं में अलग हैं, इसलिए दूसरा ज्योतिषी कुछ और जोड़ सकता है। यह योग अकेले किसी घटना का कारण नहीं माना जाता। डर दिखाकर महँगी पूजा बेचने वालों से सावधान रहें।',
        ] : [
          'In Jyotish the Sun stands for the father, and the 9th house stands for the father, the ancestors and dharma. That is why this check looks at these two places, and asks whether Rahu, Ketu or Saturn is with them.',
          res.present ? 'Your chart has at least one of the main signs. Tradition reads it as a call to remember your ancestors, not as a punishment. The usual remedies are Shradh, Tarpan, giving to those in need and caring for elders.' : 'Your chart has none of the main signs, so you do not need a remedy for Pitra Dosha. Any family can still remember its ancestors.',
          'The rules for Pitra Dosha differ between traditions, so another astrologer may count something more. No single placement is read as the cause of an event. Be careful of anyone who uses fear to sell a costly ritual.',
        ]}
      />

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/pitra-dosha" className="b1-act-btn dark">{isHi ? 'दूसरी कुंडली जाँचें →' : 'Check Another Chart →'}</Link>
      </div>
      <ShareToolOrResult mode="result" heading={isHi ? 'यह टूल साझा करें' : 'Share This Tool'} subtitle={isHi ? 'केवल टूल लिंक साझा होता है — जन्म विवरण गोपनीय रहते हैं।' : 'Shares only the tool link — birth details remain private.'} cardEyebrow="VastuCart" cardTitle={res.present ? 'Pitra Dosha Check' : 'Clear Chart'} cardSub={isHi ? 'सूर्य व नवम भाव विश्लेषण' : 'Ancestral Chart Reading'} cardImageSrc="/images/dynamic/tools/pitra-dosha/hero-wide.webp" shareUrl={toolUrl} shareText={isHi ? 'पितृ दोष और पारंपरिक श्राद्ध उपाय निशुल्क जाँचें:' : 'Check Pitra Dosha & remembrance rites free:'} labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }} />
      <EcosystemPlacements slug="pitra-dosha" locale={locale} context="pitra-dosha" />
      <ContinueExploration heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'} subtitle={isHi ? 'काल सर्प, मांगलिक, साढ़े साती और जन्म कुंडली।' : 'Explore Kaal Sarp, Manglik, Sade Sati & Kundli.'} variant="four-up" items={[{ id: 'kalsarp-dosha', name: isHi ? 'काल सर्प दोष' : 'Kaal Sarp Dosha', description: isHi ? 'अंश-सटीक जाँच।' : 'Degree-exact check.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kalsarp-dosha' : '/tools/kalsarp-dosha', imageSrc: '/images/dynamic/tools/kaal-sarp-dosha/hero.webp' }, { id: 'manglik', name: isHi ? 'मांगलिक दोष' : 'Manglik Check', description: isHi ? 'दोष भंग सहित जाँच।' : 'With cancellations.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/manglik' : '/tools/manglik', imageSrc: '/images/dynamic/tools/manglik-dosha/hero.webp' }, { id: 'sade-sati', name: isHi ? 'साढ़े साती' : 'Sade Sati', description: isHi ? 'शनि साढ़े साती।' : 'Saturn transit.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/sade-sati' : '/tools/sade-sati', imageSrc: '/images/dynamic/tools/sade-sati/hero.webp' }, { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'Full birth chart.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' }]} exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'} allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'} allToolsHref={isHi ? '/hi/tools' : '/tools'} />
      <LegalDisclaimerBanner imageSrc="/images/dynamic/reusable/art/legal-scales.webp" heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'} />
    </div>
  );
}
