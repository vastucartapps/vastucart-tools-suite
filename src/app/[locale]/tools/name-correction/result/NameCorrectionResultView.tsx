'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { calculateNameCorrection } from '@/lib/numerology/name-correction';
import { loadToolInputs } from '@/lib/tools/result-session';
import {
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish, EcosystemPlacements } from '@/components/heritage';

const OP_LABELS: Record<string, { en: string; hi: string }> = {
  double: { en: 'Double Letter', hi: 'अक्षर दोगुना करें' },
  add: { en: 'Add Letter', hi: 'अक्षर जोड़ें' },
  remove: { en: 'Remove Letter', hi: 'अक्षर हटाएँ' },
};

interface Props { locale: 'en' | 'hi'; }

export function NameCorrectionResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState<{ fullName: string; dateOfBirth: string } | null>(null);
  const [testName, setTestName] = useState('');

  useEffect(() => {
    const stored = loadToolInputs<{ fullName?: string; dateOfBirth?: string }>('name-correction');
    if (stored?.fullName && stored?.dateOfBirth && /^\d{4}-\d{2}-\d{2}$/.test(stored.dateOfBirth)) {
      setSaved({ fullName: stored.fullName, dateOfBirth: stored.dateOfBirth });
    }
    setReady(true);
  }, []);

  const result = useMemo(() => {
    if (!saved) return null;
    return calculateNameCorrection(saved.fullName, saved.dateOfBirth);
  }, [saved]);

  const quickTest = useMemo(() => {
    if (!saved || !testName.trim() || !/[a-zA-Z]/.test(testName)) return null;
    return calculateNameCorrection(testName.trim(), saved.dateOfBirth);
  }, [testName, saved]);

  if (!ready) {
    return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'विश्लेषण तैयार हो रहा है…' : 'Preparing your name analysis…'}</p></div>;
  }

  if (!result || !saved) {
    return (
      <div className="b1-stage" style={{ padding: '40px 16px 72px' }}>
        <div className="b1-empty">
          <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span>
          <h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले अपना नाम और जन्म तिथि दर्ज करें' : 'There is no result here yet'}</h1>
          <p style={{ fontSize: 15, color: 'var(--vc-charcoal)', margin: '0 0 22px' }}>{isHi ? 'गोपनीयता के लिए आपका नाम केवल इसी टैब में रहता है।' : 'Enter your name and birth date on the tool page to see your private analysis.'}</p>
          <Link href="/tools/name-correction" className="b1-cta">{isHi ? 'नाम सुधार कैलकुलेटर खोलें →' : 'Open Name Correction Tool →'}</Link>
        </div>
      </div>
    );
  }

  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/name-correction' : 'https://www.vastucart.in/tools/name-correction';

  return (
    <div className="b1-stage">
      <section className="b1-hero">
        <img className="b1-hero-bg" src="/images/dynamic/tools/name-correction/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb">
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools/name-correction">{isHi ? 'नाम सुधार' : 'Name Correction'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'परिणाम' : 'Result'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'नाम सुधार विश्लेषण' : 'Name Harmony Report'}</p>
            <h1 className="b1-h1">&ldquo;{result.originalName}&rdquo;</h1>
            <p className="b1-sub">{isHi ? `${result.planet.hi} के प्रभाव और आपकी जन्म तिथि के साथ स्कोर ${result.rating.points} / ${result.rating.outOf}।` : `Ruled by ${result.planet.en} · Current harmony score ${result.rating.points} / ${result.rating.outOf}.`}</p>
          </div>
        </div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'विश्लेषित नाम:' : 'Analysed:'}</span>
          <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 20 }}>{result.originalName}</strong>
          <span style={{ opacity: 0.7 }}>·</span>
          <span style={{ fontWeight: 600 }}>{saved.dateOfBirth}</span>
        </div>
        <Link href="/tools/name-correction">{isHi ? 'नाम या तिथि बदलें →' : 'Edit details →'}</Link>
      </div>

      {/* Main Rating Sanctuary */}
      <section className="b1-band">
        <div className="b1-in b1-res-hero">
          <div style={{ textAlign: 'center' }}>
            <div className="b1-arch"><img src={`/images/dynamic/numbers/num-${result.pythagoreanNumber}.webp`} alt={String(result.pythagoreanNumber)} /></div>
          </div>
          <div className="b1-vdiv" aria-hidden="true" />
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
              <span className="b1-tag b1-tag--dark">{isHi ? `स्कोर: ${result.rating.points} / ${result.rating.outOf}` : `Score: ${result.rating.points} / ${result.rating.outOf}`}</span>
              <span className="b1-tag b1-tag--gold">{result.planet[locale]}</span>
            </div>
            <h2 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 'clamp(28px, 3.2vw, 42px)', color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>
              {result.rating.level === 'excellent' ? (isHi ? 'उत्कृष्ट सामंजस्य' : 'Excellent Harmony') : result.rating.level === 'good' ? (isHi ? 'अच्छा सामंजस्य' : 'Good Harmony') : result.rating.level === 'average' ? (isHi ? 'संतुलित / मध्यम' : 'Balanced / Average') : (isHi ? 'सुधार की संभावना' : 'Worth Refining')}
            </h2>
            <p style={{ margin: '0 0 12px', fontSize: 15.5, lineHeight: 1.6, color: 'var(--vc-charcoal)', maxWidth: '66ch' }}>{result.guidance[locale]}</p>
            <div className="b1-pill-row">
              {result.traits.map((tr, i) => <span key={i} className="b1-pill"><LotusFlourish size={12} />{tr[locale]}</span>)}
            </div>
            <ul className="b1-chk">
              {result.rating.reasons.map((r, i) => <li key={i}><span className="b1-chk-ico">✓</span><span>{r[locale]}</span></li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* 6 Core Numbers + Target Numbers */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'आपके 6 मुख्य अंक' : 'Your 6 Core Numbers'}</h2><span className="ln r" /></div>
          <div className="b1-6col">
            {[
              { k: isHi ? 'भाग्यांक' : 'Life Path', v: result.lifePathNumber },
              { k: isHi ? 'मूलांक' : 'Birth Day', v: result.birthDayNumber },
              { k: isHi ? 'पाइथागोरियन' : 'Pythagorean', v: result.pythagoreanNumber },
              { k: isHi ? 'कैल्डियन' : 'Chaldean', v: result.chaldeanNumber },
              { k: isHi ? 'सोल अर्ज' : 'Soul Urge', v: result.soulUrge },
              { k: isHi ? 'पर्सनैलिटी' : 'Personality', v: result.personality },
            ].map((item, i) => (
              <div key={item.k} className={`b1-lux${i === 2 ? ' b1-lux--dark' : i === 3 ? ' b1-lux--warm' : ''}`} style={{ textAlign: 'center', padding: '18px 14px' }}>
                <p className="b1-lux-eye">{item.k}</p>
                <div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 36, fontWeight: 700, color: i === 2 ? '#f8e5ba' : 'var(--vc-oxblood)', marginTop: 4 }}>{item.v}</div>
              </div>
            ))}
          </div>
          <div className="b1-lux b1-lux--emerald" style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <p className="b1-lux-eye">{isHi ? 'आपकी जन्म तिथि के लिए श्रेष्ठ लक्ष्य अंक' : 'Best Target Numbers for Your Birth Date'}</p>
              <h3 className="b1-lux-title">{isHi ? 'इन अंकों वाला नाम सबसे अधिक सहायक है' : 'Ideal Totals That Harmonise Best With You'}</h3>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              {result.targetNumbers.map((n) => <span key={n} className="b1-seal" style={{ background: 'linear-gradient(180deg, #fae8c0, #d8b26e)', color: '#2b0d10', borderColor: '#fff3d6' }}>{n}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* Fine-Tune Your Spelling Suggestions */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'वर्तनी सुधार के सुझाव' : 'Fine-Tune Your Spelling'}</h2><span className="ln r" /></div>
          {result.changes.length === 0 ? (
            <div className="b1-lux b1-lux--emerald" style={{ textAlign: 'center', padding: 30 }}>
              <h3 className="b1-lux-title">{isHi ? 'आपके नाम में उत्कृष्ट सामंजस्य है! किसी बदलाव की आवश्यकता नहीं।' : 'Your name has excellent numerological harmony! No corrections needed.'}</h3>
            </div>
          ) : (
            <div className="b1-2col">
              {result.changes.map((ch, idx) => (
                <article key={`${ch.spelling}-${idx}`} className={`b1-lux${idx === 0 ? ' b1-lux--emerald' : ''}`}>
                  <div className="b1-lux-head">
                    <span className={`b1-jewel${idx === 0 ? ' b1-jewel--gold' : ''}`}>{ch.toNumber}</span>
                    <div style={{ minWidth: 0 }}>
                      <p className="b1-lux-eye">{OP_LABELS[ch.operation]?.[locale]} &ldquo;{ch.letter}&rdquo;</p>
                      <h3 className="b1-lux-title">{result.originalName} → {ch.spelling}</h3>
                    </div>
                  </div>
                  <div className="b1-pill-row">
                    <span className="b1-pill">{isHi ? `अंक: ${ch.fromNumber} → ${ch.toNumber}` : `Number: ${ch.fromNumber} → ${ch.toNumber}`}</span>
                    <span className="b1-pill">{isHi ? `स्कोर: ${ch.from.points}/5 → ${ch.to.points}/5` : `Now ${ch.to.points}/5 (was ${ch.from.points}/5)`}</span>
                  </div>
                  <details className="b1-fold">
                    <summary>{isHi ? 'यह बेहतर स्कोर क्यों देता है ▾' : 'Why it scores higher ▾'}</summary>
                    <ul className="b1-chk" style={{ marginTop: 8 }}>
                      {ch.to.reasons.map((r, ri) => <li key={ri}><span className="b1-chk-ico">✓</span><span>{r[locale]}</span></li>)}
                    </ul>
                  </details>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Quick Name Test */}
      <section className="b1-band b1-no-print">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'कोई भी दूसरी वर्तनी तुरंत जाँचें' : 'Quick Name Test'}</h2><span className="ln r" /></div>
          <div style={{ maxWidth: 460, margin: '0 auto' }}>
            <input type="text" className="b1-input" style={{ textAlign: 'center' }} value={testName} onChange={(e) => setTestName(e.target.value)} placeholder={isHi ? 'जैसे: Raahul Sharma' : 'e.g. Raahul Sharma'} />
          </div>
          {quickTest && (
            <div className="b1-lux b1-lux--dark" style={{ maxWidth: 680, margin: '18px auto 0', textAlign: 'center' }}>
              <p className="b1-lux-eye">{isHi ? 'लाइव परिणाम' : 'Live Comparison'}</p>
              <h3 className="b1-lux-title" style={{ fontSize: 28 }}>{quickTest.originalName}</h3>
              <div className="b1-pill-row" style={{ justifyContent: 'center' }}>
                <span className="b1-pill">{isHi ? `पाइथागोरियन: ${quickTest.pythagoreanNumber}` : `Pythagorean: ${quickTest.pythagoreanNumber}`}</span>
                <span className="b1-pill">{isHi ? `कैल्डियन: ${quickTest.chaldeanNumber}` : `Chaldean: ${quickTest.chaldeanNumber}`}</span>
                <span className="b1-pill">{isHi ? `स्कोर: ${quickTest.rating.points} / ${quickTest.rating.outOf}` : `Score: ${quickTest.rating.points} / ${quickTest.rating.outOf}`}</span>
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/name-correction" className="b1-act-btn dark">{isHi ? 'दूसरा नाम जाँचें →' : 'Analyze Another Name →'}</Link>
      </div>

      <ShareToolOrResult
        mode="result"
        heading={isHi ? 'अपना परिणाम साझा करें' : 'Share Your Result'}
        subtitle={isHi ? 'केवल मुख्य स्कोर साझा होता है — आपका व्यक्तिगत नाम कभी साझा नहीं होता।' : 'Shares only your headline score — never your personal name.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'नाम सुधार विश्लेषण' : 'Name Harmony Score'}
        cardSub={`${result.rating.points} / ${result.rating.outOf} · ${result.planet[locale]}`}
        cardOgeeValue={String(result.pythagoreanNumber)}
        cardImageSrc="/images/dynamic/tools/name-correction/hero-wide.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'अपने नाम की जन्म तिथि अनुकूलता और वर्तनी सुझाव निशुल्क जाँचें:' : 'Check your name numerology score & spelling suggestions free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <EcosystemPlacements slug="name-correction" locale={locale} context="name-correction" />
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'}
        subtitle={isHi ? 'कैल्डियन, व्यापार नाम और डेस्टिनी नंबर भी देखें।' : 'Explore Chaldean Name Number, Business Name, Destiny Number & Child Name.'}
        variant="four-up"
        items={[
          { id: 'chaldean-numerology', name: isHi ? 'कैल्डियन नेम नंबर' : 'Chaldean Name Number', description: isHi ? 'संयुक्त अंक (10–52) पढ़ें।' : 'Read compound numbers 10–52 in Chaldean 1–8.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: पूरा नाम' : 'Input: Full Name', href: isHi ? '/hi/tools/chaldean-numerology' : '/tools/chaldean-numerology', imageSrc: '/images/dynamic/tools/chaldean-name-number/hero.webp' },
          { id: 'business-name', name: isHi ? 'बिज़नेस नेम' : 'Business Name', description: isHi ? 'शुभ ब्रांड नाम बनाएँ या जाँचें।' : 'Generate or validate lucky business names.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: DOB + Industry', href: isHi ? '/hi/tools/business-name' : '/tools/business-name', imageSrc: '/images/dynamic/tools/business-name-numerology/hero.webp' },
          { id: 'destiny-number', name: isHi ? 'डेस्टिनी नंबर' : 'Destiny Number', description: isHi ? 'पाइथागोरियन प्रतिभाएँ और लक्ष्य।' : 'Explore talents, Soul Urge & career alignment.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: जन्म नाम' : 'Input: Birth Name', href: isHi ? '/hi/tools/destiny-number' : '/tools/destiny-number', imageSrc: '/images/dynamic/tools/destiny-number/hero.webp' },
          { id: 'child-name', name: isHi ? 'शिशु नाम अंकशास्त्र' : 'Child Name', description: isHi ? 'माता-पिता की जन्म तिथि से शुभ नाम।' : 'Find baby names matching both parents.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: माता-पिता DOB' : 'Input: Parents DOB', href: isHi ? '/hi/tools/child-name' : '/tools/child-name', imageSrc: '/images/dynamic/tools/baby-name-numerology/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये गणनाएँ पारंपरिक अंकशास्त्र सिद्धांतों पर आधारित हैं।' : 'For educational and informational purposes only. Based on traditional numerology principles — not legal or professional advice.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
