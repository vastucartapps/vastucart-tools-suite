'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import type { BirthDetails } from '@/lib/astrology';
import { buildKundli } from '@/lib/astrology/kundli-report';
import { planetImage, zodiacImage } from '@/lib/astrology/dynamic-art';
import {
  PLANET_FULL_NAMES,
  RASHI_NAMES,
  NAKSHATRA_NAMES,
  HOUSE_SIGNIFICATIONS,
  formatDegree,
} from '@/lib/astrology/data/kundli-data';
import { NorthChart } from '@/components/tools/north-chart';
import { SouthIndianChart } from '@/components/tools/south-chart';
import { loadToolInputs } from '@/lib/tools/result-session';
import {
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish, EcosystemPlacements } from '@/components/heritage';

interface Props { locale: 'en' | 'hi'; }

export function KundliResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [birth, setBirth] = useState<BirthDetails | null>(null);
  const [chartStyle, setChartStyle] = useState<'north' | 'south'>('north');
  const [selectedHouse, setSelectedHouse] = useState(1);

  useEffect(() => {
    const stored = loadToolInputs<BirthDetails>('kundli');
    if (stored?.year && stored?.month && stored?.day) setBirth(stored);
    setReady(true);
  }, []);

  const report = useMemo(() => (birth ? buildKundli(birth) : null), [birth]);

  if (!ready) {
    return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'जन्म कुंडली बन रही है…' : 'Casting your Vedic birth chart…'}</p></div>;
  }

  if (!report || !birth) {
    return (
      <div className="b1-stage" style={{ padding: '40px 16px 72px' }}>
        <div className="b1-empty">
          <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span>
          <h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले अपना जन्म विवरण दर्ज करें' : 'There is no chart here yet'}</h1>
          <p style={{ fontSize: 15, color: 'var(--vc-charcoal)', margin: '0 0 22px' }}>{isHi ? 'संपूर्ण कुंडली के लिए जन्म तिथि, समय व स्थान भरें।' : 'Enter your birth date, time and place to cast your complete Kundli.'}</p>
          <Link href="/tools/kundli" className="b1-cta">{isHi ? 'कुंडली कैलकुलेटर खोलें →' : 'Open Kundli Tool →'}</Link>
        </div>
      </div>
    );
  }

  const { chart, charts, doshas, yogas, mahadashas } = report;
  const lagnaIdx = chart.lagna.sign.index;
  const houseSignIdx = (lagnaIdx + selectedHouse - 1) % 12;
  const housePlanets = Object.entries(chart.planets).filter(([, p]) => p.house === selectedHouse);
  const currentMaha = chart.dasha.mahadasha;
  const currentAntar = chart.dasha.antardasha;
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/kundli' : 'https://www.vastucart.in/tools/kundli';
  const fmtDate = (d: Date) => d.toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });

  return (
    <div className="b1-stage">
      <section className="b1-hero">
        <img className="b1-hero-bg" src="/images/dynamic/tools/kundali/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb">
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools/kundli">{isHi ? 'जन्म कुंडली' : 'Kundli'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'परिणाम' : 'Result'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'संपूर्ण जन्म कुंडली' : 'Your Vedic Birth Chart'}</p>
            <h1 className="b1-h1">{isHi ? `${chart.lagna.sign.name.hi} लग्न कुंडली` : `${chart.lagna.sign.name.en} Lagna Kundli`}</h1>
            <p className="b1-sub">{isHi ? `चंद्र राशि: ${chart.moonSign.sign.name.hi} · नक्षत्र: ${chart.moonSign.nakshatra.name.hi} (पाद ${chart.moonSign.pada})` : `Moon Sign: ${chart.moonSign.sign.name.en} · Nakshatra: ${chart.moonSign.nakshatra.name.en} (Pada ${chart.moonSign.pada})`}</p>
          </div>
        </div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'जन्म:' : 'Birth:'}</span>
          <strong>{`${birth.day}/${birth.month}/${birth.year} · ${String(birth.hour).padStart(2, '0')}:${String(birth.minute).padStart(2, '0')}`}</strong>
          <span style={{ opacity: 0.65 }}>·</span>
          <span>{chart.lagna.sign.name[locale]} {isHi ? 'लग्न' : 'Asc'}</span>
        </div>
        <Link href="/tools/kundli">{isHi ? 'विवरण बदलें →' : 'Edit details →'}</Link>
      </div>

      {/* At a Glance: Interactive Chart + House Inspector + Current Dasha */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'जन्म चक्र और वर्तमान दशा' : 'At a Glance — Rashi Chart & Current Dasha'}</h2><span className="ln r" /></div>
          <div className="b1-tabs b1-no-print" style={{ justifyContent: 'center', marginBottom: 18 }}>
            <button type="button" className={`b1-tab${chartStyle === 'north' ? ' is-active' : ''}`} onClick={() => setChartStyle('north')}>{isHi ? 'उत्तर भारतीय (Ārya)' : 'North Indian (Diamond)'}</button>
            <button type="button" className={`b1-tab${chartStyle === 'south' ? ' is-active' : ''}`} onClick={() => setChartStyle('south')}>{isHi ? 'दक्षिण भारतीय (Drāviḍa)' : 'South Indian (Fixed)'}</button>
          </div>

          <div className="b1-2col" style={{ alignItems: 'start' }}>
            <div className="b1-lux" style={{ textAlign: 'center' }}>
              {chartStyle === 'north'
                ? <NorthChart chart={charts.rashi} title={isHi ? 'लग्न कुंडली (D-1)' : 'Lagna Chart (D-1)'} locale={locale} />
                : <SouthIndianChart chart={charts.rashi} title={isHi ? 'लग्न कुंडली (D-1)' : 'Lagna Chart (D-1)'} locale={locale} />}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <article className="b1-lux b1-lux--warm">
                <div className="b1-lux-head" style={{ justifyContent: 'space-between' }}>
                  <div>
                    <p className="b1-lux-eye">{isHi ? 'भाव विवरण (भाव चुनें)' : 'Interactive House Details'}</p>
                    <h3 className="b1-lux-title">{isHi ? `भाव ${selectedHouse} · ${RASHI_NAMES[houseSignIdx].hi}` : `House ${selectedHouse} · ${RASHI_NAMES[houseSignIdx].en}`}</h3>
                  </div>
                  <img src={zodiacImage(houseSignIdx)} alt={RASHI_NAMES[houseSignIdx][locale]} style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover', border: '1.5px solid #dfbe83' }} />
                </div>
                <div className="b1-chip-grid b1-no-print" style={{ marginTop: 12 }}>
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((h) => (
                    <button key={h} type="button" className={`b1-chip${selectedHouse === h ? ' is-active' : ''}`} style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => setSelectedHouse(h)}>{h}</button>
                  ))}
                </div>
                <p className="b1-lux-text">{HOUSE_SIGNIFICATIONS[selectedHouse - 1]?.[locale]}</p>
                <div className="b1-pill-row">
                  {housePlanets.length > 0
                    ? housePlanets.map(([pId]) => <span key={pId} className="b1-pill">{PLANET_FULL_NAMES[pId]?.[locale] ?? pId}</span>)
                    : <span className="b1-pill">{isHi ? 'कोई ग्रह स्थित नहीं' : 'No planet occupying'}</span>}
                </div>
              </article>

              <article className="b1-lux b1-lux--dark">
                <p className="b1-lux-eye">{isHi ? 'वर्तमान विंशोत्तरी दशा' : 'Current Planetary Period'}</p>
                <h3 className="b1-lux-title">{currentMaha ? `${PLANET_FULL_NAMES[currentMaha.planet]?.[locale] ?? currentMaha.planet} ${isHi ? 'महादशा' : 'Mahadasha'}` : '—'}</h3>
                {currentMaha && <p className="b1-lux-text" style={{ marginTop: 6 }}>{fmtDate(currentMaha.startDate)} – {fmtDate(currentMaha.endDate)}</p>}
                {currentAntar && (
                  <div className="b1-pill-row">
                    <span className="b1-pill">{isHi ? 'अंतर्दशा: ' : 'Antardasha: '}{PLANET_FULL_NAMES[currentAntar.planet]?.[locale] ?? currentAntar.planet}</span>
                    <span className="b1-pill">{fmtDate(currentAntar.startDate)} – {fmtDate(currentAntar.endDate)}</span>
                  </div>
                )}
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Planetary Positions Table */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'ग्रह स्थिति सारणी' : 'Planetary Positions'}</h2><span className="ln r" /></div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 620, fontSize: 14 }}>
              <thead>
                <tr style={{ background: 'linear-gradient(100deg, #2b0f13, #4a181e)', color: '#f8e5ba' }}>
                  {[isHi ? 'ग्रह' : 'Planet', isHi ? 'राशि' : 'Sign', isHi ? 'अंश' : 'Degree', isHi ? 'नक्षत्र' : 'Nakshatra', isHi ? 'पाद' : 'Pada', isHi ? 'भाव' : 'House'].map((h) => (
                    <th key={h} style={{ padding: '12px 14px', textAlign: 'left', fontWeight: 700 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Object.entries(chart.planets).map(([pid, p], i) => (
                  <tr key={pid} style={{ background: i % 2 === 0 ? '#fffaf0' : '#f4e8d2', borderBottom: '1px solid rgba(176,141,87,0.32)' }}>
                    <td style={{ padding: '10px 14px', fontWeight: 700, color: 'var(--vc-oxblood)', display: 'flex', alignItems: 'center', gap: 9 }}>
                      <img src={planetImage(pid)} alt="" style={{ width: 24, height: 24, borderRadius: '50%', objectFit: 'cover', border: '1px solid #dfbe83' }} />
                      <span>{PLANET_FULL_NAMES[pid]?.[locale] ?? pid}{p.retrograde ? ' (R)' : ''}</span>
                    </td>
                    <td style={{ padding: '10px 14px' }}>{RASHI_NAMES[p.sign.index]?.[locale]}</td>
                    <td style={{ padding: '10px 14px' }}>{formatDegree(p.longitude % 30)}</td>
                    <td style={{ padding: '10px 14px' }}>{NAKSHATRA_NAMES[p.nakshatra.index]?.[locale]}</td>
                    <td style={{ padding: '10px 14px' }}>{p.pada}</td>
                    <td style={{ padding: '10px 14px', fontWeight: 700 }}>{p.house}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Divisional Charts: D-9 Navamsha & D-10 Dashamsha */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'वर्ग कुंडलियाँ (नवमांश D-9 व दशमांश D-10)' : 'Divisional Charts — D-9 & D-10'}</h2><span className="ln r" /></div>
          <div className="b1-2col">
            <div className="b1-lux" style={{ textAlign: 'center' }}>
              <NorthChart chart={charts.navamsha} title={isHi ? 'नवमांश कुंडली (D-9)' : 'Navamsha Chart (D-9)'} locale={locale} />
            </div>
            <div className="b1-lux" style={{ textAlign: 'center' }}>
              <NorthChart chart={charts.dashamsha} title={isHi ? 'दशमांश कुंडली (D-10)' : 'Dashamsha Chart (D-10)'} locale={locale} />
            </div>
          </div>
        </div>
      </section>

      {/* Doshas & Yogas */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'प्रमुख दोष और योग विश्लेषण' : 'Doshas & Auspicious Yogas'}</h2><span className="ln r" /></div>
          <div className="b1-2col">
            {doshas.map((d) => (
              <article key={d.id} className={`b1-lux${d.present ? ' b1-lux--rose' : ' b1-lux--emerald'}`}>
                <div className="b1-lux-head" style={{ justifyContent: 'space-between' }}>
                  <div><p className="b1-lux-eye">{d.present ? (isHi ? 'उपस्थित' : 'Attention') : (isHi ? 'अनुकूल' : 'Clear')}</p><h3 className="b1-lux-title">{d.name[locale]}</h3></div>
                  <span className="b1-tag b1-tag--gold">{d.status[locale]}</span>
                </div>
                <p className="b1-lux-text">{d.detail[locale]}</p>
                <Link href={d.link} className="b1-act-btn b1-no-print" style={{ marginTop: 12, minHeight: 36, fontSize: 12.5 }}>{isHi ? 'विस्तार से जाँचें →' : 'Open full calculator →'}</Link>
              </article>
            ))}
          </div>
          {yogas.length > 0 && (
            <div className="b1-3col" style={{ marginTop: 18 }}>
              {yogas.slice(0, 6).map(({ yoga }, i) => (
                <article key={i} className="b1-lux b1-lux--warm" style={{ padding: 20 }}>
                  <p className="b1-lux-eye">{yoga.strength}</p>
                  <h3 className="b1-lux-title" style={{ fontSize: 19 }}>{yoga.name[locale]}</h3>
                  <p className="b1-lux-text" style={{ fontSize: 13.5 }}>{yoga.effects[locale]}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 120-Year Mahadasha Timeline */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? '120-वर्षीय महादशा समयरेखा' : '120-Year Mahadasha Timeline'}</h2><span className="ln r" /></div>
          <div className="b1-3col">
            {mahadashas.map((m, i) => {
              const isCurr = currentMaha?.planet === m.planet;
              return (
                <article key={`${m.planet}-${i}`} className={`b1-lux${isCurr ? ' b1-lux--dark' : ''}`} style={{ padding: 18 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                    <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 19, color: isCurr ? '#f8e5ba' : 'var(--vc-oxblood)' }}>{PLANET_FULL_NAMES[m.planet]?.[locale] ?? m.planet}</strong>
                    {isCurr && <span className="b1-tag b1-tag--gold">{isHi ? 'वर्तमान' : 'Current'}</span>}
                  </div>
                  <p style={{ margin: '6px 0 0', fontSize: 13, color: isCurr ? '#f2e4ca' : 'var(--vc-espresso)' }}>{fmtDate(m.startDate)} – {fmtDate(m.endDate)}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/kundli" className="b1-act-btn dark">{isHi ? 'नई कुंडली बनाएँ →' : 'Cast Another Kundli →'}</Link>
      </div>

      <ShareToolOrResult
        mode="result"
        heading={isHi ? 'यह टूल साझा करें' : 'Share This Tool'}
        subtitle={isHi ? 'केवल टूल लिंक साझा होता है — आपकी निजी जन्म कुंडली कभी साझा नहीं होती।' : 'Shares only the tool link — your birth chart remains strictly private.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? `${chart.lagna.sign.name.hi} लग्न कुंडली` : `${chart.lagna.sign.name.en} Lagna`}
        cardSub={`${chart.moonSign.sign.name[locale]} · ${chart.moonSign.nakshatra.name[locale]}`}
        cardImageSrc="/images/dynamic/tools/kundali/hero.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'निशुल्क जन्म कुंडली ऑनलाइन बनाएँ:' : 'Generate your free Vedic Janam Kundli online:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <EcosystemPlacements slug="kundli" locale={locale} context="kundli" />
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'}
        subtitle={isHi ? 'लग्न, चंद्र राशि, नक्षत्र और महादशा भी देखें।' : 'Explore Lagna, Moon Sign, Nakshatra & Mahadasha.'}
        variant="four-up"
        items={[
          { id: 'lagna', name: isHi ? 'लग्न कैलकुलेटर' : 'Lagna Calculator', description: isHi ? 'उदय राशि व अंश।' : 'Rising sign & lord.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/lagna' : '/tools/lagna', imageSrc: '/images/dynamic/tools/lagna-ascendant/hero.webp' },
          { id: 'moon-sign', name: isHi ? 'चंद्र राशि' : 'Moon Sign', description: isHi ? 'जन्म चंद्र राशि।' : 'Vedic Rashi & traits.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/moon-sign' : '/tools/moon-sign', imageSrc: '/images/dynamic/tools/moon-sign/hero.webp' },
          { id: 'nakshatra', name: isHi ? 'नक्षत्र' : 'Nakshatra', description: isHi ? 'जन्म नक्षत्र व पाद।' : 'Birth star & deity.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/nakshatra' : '/tools/nakshatra', imageSrc: '/images/dynamic/tools/nakshatra/hero.webp' },
          { id: 'mahadasha', name: isHi ? 'महादशा' : 'Mahadasha', description: isHi ? 'विंशोत्तरी दशा।' : 'Planetary periods.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/mahadasha' : '/tools/mahadasha', imageSrc: '/images/dynamic/tools/mahadasha/hero.webp' },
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
