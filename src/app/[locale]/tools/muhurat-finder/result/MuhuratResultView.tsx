'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { closedSeasons, findMuhurats } from '@/lib/astrology/engine/muhurat';
import { limbNames, weekdayOf, type Span } from '@/lib/astrology/engine/panchang';
import { getMuhuratRule, MUHURAT_RULES, SEASON_NAMES, type MuhuratType } from '@/lib/astrology/data/muhurat-rules';
import { getTithiDisplayName } from '@/lib/astrology/data/panchang-data';
import { INDIAN_CITIES as CITIES } from '@/lib/data/indian-cities';
import { loadToolInputs } from '@/lib/tools/result-session';
import {
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish, EcosystemPlacements } from '@/components/heritage';

const GRADE_LABEL: Record<string, { en: string; hi: string }> = {
  excellent: { en: 'Excellent', hi: 'उत्तम' },
  good: { en: 'Good', hi: 'शुभ' },
  average: { en: 'Acceptable', hi: 'सामान्य' },
};

const timeOf = (date: Date, lang: 'en' | 'hi') =>
  date.toLocaleTimeString(lang === 'hi' ? 'hi-IN' : 'en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' });

const dateOf = (date: Date, lang: 'en' | 'hi') =>
  date.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Kolkata' });

const spanOf = ({ start, end }: Span, lang: 'en' | 'hi') => `${timeOf(start, lang)} – ${timeOf(end, lang)}`;

interface SavedInputs { mode: 'specific' | 'today'; muhuratType: MuhuratType; cityId: string; days: number; }
interface Props { locale: 'en' | 'hi'; }

export function MuhuratResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState<SavedInputs | null>(null);

  useEffect(() => {
    const stored = loadToolInputs<SavedInputs>('muhurat-finder');
    if (stored?.cityId) setSaved(stored);
    setReady(true);
  }, []);

  const computed = useMemo(() => {
    if (!saved) return null;
    const city = CITIES.find((c) => c.id === saved.cityId) ?? CITIES[0];
    const place = { latitude: city.lat, longitude: city.lon, timezone: 5.5 };
    const now = new Date();
    const isToday = saved.mode === 'today';
    const days = isToday ? 1 : saved.days || 90;
    const types = isToday ? MUHURAT_RULES.map((r) => r.id) : [saved.muhuratType];
    return {
      city,
      days,
      isToday,
      groups: types.map((type) => ({ type, windows: findMuhurats(type, now, days, place) })).filter((g) => g.windows.length > 0),
      closed: isToday ? [] : closedSeasons(saved.muhuratType, now, days, place),
    };
  }, [saved]);

  if (!ready) {
    return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'शुभ मुहूर्त खोजे जा रहे हैं…' : 'Searching panchang windows…'}</p></div>;
  }

  if (!computed || !saved) {
    return (
      <div className="b1-stage" style={{ padding: '40px 16px 72px' }}>
        <div className="b1-empty">
          <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span>
          <h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले अवसर और शहर चुनें' : 'There is no search yet'}</h1>
          <p style={{ fontSize: 15, color: 'var(--vc-charcoal)', margin: '0 0 22px' }}>{isHi ? 'सटीक सूर्योदय आधारित शुभ मुहूर्त पाने के लिए टूल खोलें।' : 'Choose an occasion, city & window length on the Muhurat Finder.'}</p>
          <Link href="/tools/muhurat-finder" className="b1-cta">{isHi ? 'मुहूर्त खोजक खोलें →' : 'Open Muhurat Finder →'}</Link>
        </div>
      </div>
    );
  }

  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/muhurat-finder' : 'https://www.vastucart.in/tools/muhurat-finder';
  const totalWindows = computed.groups.reduce((s, g) => s + g.windows.length, 0);

  return (
    <div className="b1-stage">
      <section className="b1-hero">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/muhurat-finder/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb">
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools/muhurat-finder">{isHi ? 'मुहूर्त' : 'Muhurat'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'परिणाम' : 'Result'}</span>
            </nav>
            <p className="b1-eye">{computed.city.name[locale]} · IST</p>
            <h1 className="b1-h1">{computed.isToday ? (isHi ? 'आज के शुभ मुहूर्त' : 'Today’s Shubh Muhurats') : getMuhuratRule(saved.muhuratType).name[locale]}</h1>
            <p className="b1-sub">{isHi ? `${totalWindows} शुभ समय मिले (राहु काल, यमगंड और गुलिक काल हटाकर)।` : `${totalWindows} auspicious windows found across the next ${computed.days} days.`}</p>
          </div>
        </div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'शहर:' : 'City:'}</span>
          <strong>{computed.city.name[locale]}</strong>
          <span style={{ opacity: 0.65 }}>·</span>
          <span>{computed.isToday ? (isHi ? 'आज' : 'Today') : (isHi ? `अगले ${computed.days} दिन` : `Next ${computed.days} days`)}</span>
        </div>
        <Link href="/tools/muhurat-finder">{isHi ? 'नई खोज करें →' : 'Change search →'}</Link>
      </div>

      {computed.closed.length > 0 && (
        <section className="b1-band">
          <div className="b1-in">
            <div className="b1-lux b1-lux--warm">
              <p className="b1-lux-eye">{isHi ? 'वर्जित काल सूचना' : 'Closed Seasons Skipped'}</p>
              <p className="b1-lux-text" style={{ marginTop: 4 }}>{computed.closed.map((s) => SEASON_NAMES[s][locale]).join(' · ')}</p>
            </div>
          </div>
        </section>
      )}

      {computed.groups.map((grp) => (
        <section key={grp.type} className="b1-band">
          <div className="b1-in">
            <div className="b1-sec-head"><span className="ln" /><h2>{getMuhuratRule(grp.type).name[locale]}</h2><span className="ln r" /></div>
            <div className="b1-2col">
              {grp.windows.slice(0, 12).map((w, i) => {
                const names = limbNames(w.limbs);
                return (
                  <article key={i} className={`b1-lux${w.quality === 'excellent' ? ' b1-lux--emerald' : w.quality === 'good' ? '' : ' b1-lux--warm'}`}>
                    <div className="b1-lux-head" style={{ justifyContent: 'space-between' }}>
                      <div>
                        <p className="b1-lux-eye">{dateOf(w.start, locale)}</p>
                        <h3 className="b1-lux-title" style={{ fontSize: 20 }}>{spanOf(w, locale)}</h3>
                      </div>
                      <span className="b1-tag b1-tag--gold">{GRADE_LABEL[w.quality][locale]}</span>
                    </div>
                    <div className="b1-pill-row">
                      <span className="b1-pill">{getTithiDisplayName(w.limbs.tithi, locale)}</span>
                      <span className="b1-pill">{names.nakshatra.name[locale]}</span>
                      {w.hasAbhijit && <span className="b1-pill">{isHi ? 'अभिजीत सहित' : 'Includes Abhijit'}</span>}
                    </div>
                    <details className="b1-fold">
                      <summary>{isHi ? 'पंचांग विवरण व राहु काल ▾' : 'Panchang details & avoid times ▾'}</summary>
                      <p className="b1-lux-text" style={{ fontSize: 13.5 }}>
                        {weekdayOf(w.day).name[locale]} · {names.yoga.name[locale]} · {names.karana.name[locale]}
                      </p>
                      <p className="b1-lux-text" style={{ fontSize: 13 }}>
                        {isHi ? 'राहु काल: ' : 'Rahu Kaal: '}{spanOf(w.parts.rahuKaal, locale)} · {isHi ? 'यमगंड: ' : 'Yamaganda: '}{spanOf(w.parts.yamaganda, locale)}
                      </p>
                    </details>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      {totalWindows === 0 && (
        <section className="b1-band">
          <div className="b1-in">
            <div className="b1-lux b1-lux--dark" style={{ textAlign: 'center', padding: 32 }}>
              <h3 className="b1-lux-title">{isHi ? 'इस अवधि में कोई शुभ मुहूर्त नहीं मिला' : 'No windows found in this date range'}</h3>
              <p className="b1-lux-text">{isHi ? 'कृपया अवधि बढ़ाएँ (90 दिन या 1 वर्ष)।' : 'Try expanding the look-ahead range to 90 days or 1 year.'}</p>
            </div>
          </div>
        </section>
      )}

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/muhurat-finder" className="b1-act-btn dark">{isHi ? 'दूसरा अवसर खोजें →' : 'Search Another Occasion →'}</Link>
      </div>

      <ShareToolOrResult
        mode="result"
        heading={isHi ? 'यह मुहूर्त साझा करें' : 'Share With Family'}
        subtitle={isHi ? 'सटीक सूर्योदय आधारित शुभ समय परिवार व पुरोहित जी के साथ साझा करें।' : 'Share sunrise-based shubh muhurat lookup with family.'}
        cardEyebrow="VastuCart"
        cardTitle={computed.isToday ? (isHi ? 'आज के मुहूर्त' : 'Today’s Muhurats') : getMuhuratRule(saved.muhuratType).name[locale]}
        cardSub={`${computed.city.name[locale]} · ${totalWindows} windows`}
        cardImageSrc="/images/dynamic/tools/muhurat-finder/hero-wide.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'पंचांग आधारित शुभ मुहूर्त निशुल्क खोजें:' : 'Find sunrise-based shubh muhurat windows free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <EcosystemPlacements slug="muhurat-finder" locale={locale} context="muhurat-finder" />
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'}
        subtitle={isHi ? 'रूम सलाहकार, घर नंबर, शुभ वाहन और शुभ अंक भी देखें।' : 'Explore Room Advisor, House Number, Lucky Vehicle & Lucky Number.'}
        variant="four-up"
        items={[
          { id: 'room-advisor', name: isHi ? 'रूम सलाहकार' : 'Room Advisor', description: isHi ? 'गृह वास्तु सलाह।' : 'Room Vastu tips.', categoryLabel: isHi ? 'श्रेणी: वास्तु' : 'Category: Vastu', inputLabel: isHi ? 'इनपुट: कमरा + दिशा' : 'Input: Room + Zone', href: isHi ? '/hi/tools/room-advisor' : '/tools/room-advisor', imageSrc: '/images/dynamic/tools/room-advisor/hero-wide.webp' },
          { id: 'house-number', name: isHi ? 'घर नंबर वास्तु' : 'House Number', description: isHi ? 'फ्लैट नंबर अनुकूलता।' : 'Address harmony.', categoryLabel: isHi ? 'श्रेणी: वास्तु' : 'Category: Vastu', inputLabel: isHi ? 'इनपुट: पता' : 'Input: Address', href: isHi ? '/hi/tools/house-number' : '/tools/house-number', imageSrc: '/images/dynamic/tools/house-number/hero-wide.webp' },
          { id: 'lucky-vehicle-number', name: isHi ? 'शुभ वाहन संख्या' : 'Lucky Vehicle', description: isHi ? 'गाड़ी नंबर जाँच।' : 'Score vehicle plate.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: नंबर + DOB' : 'Input: Plate + DOB', href: isHi ? '/hi/tools/lucky-vehicle-number' : '/tools/lucky-vehicle-number', imageSrc: '/images/dynamic/tools/vehicle/hero.webp' },
          { id: 'lucky-number', name: isHi ? 'शुभ अंक' : 'Lucky Number', description: isHi ? 'व्यक्तिगत शुभ तिथियाँ।' : 'Personal lucky dates.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: DOB' : 'Input: Birth Date', href: isHi ? '/hi/tools/lucky-number' : '/tools/lucky-number', imageSrc: '/images/dynamic/tools/lucky-number/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। गणनाएँ पारंपरिक पंचांग नियमों पर आधारित हैं।' : 'For educational and informational purposes only. Timings follow traditional panchang electional rules.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
