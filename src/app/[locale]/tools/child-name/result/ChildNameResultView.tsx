'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { AVAILABLE_QUALITIES, calculateChildNameSuggestions } from '@/lib/numerology/childName';
import { loadToolInputs } from '@/lib/tools/result-session';
import {
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish, EcosystemPlacements } from '@/components/heritage';

interface SavedInputs {
  fatherDob: string;
  motherDob: string;
  childGender: 'male' | 'female' | 'any';
  desiredQualities: string[];
  preferredStartingLetter?: string;
}

function parseIso(iso: string) {
  const [year, month, day] = iso.split('-').map(Number);
  return { day, month, year };
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

interface Props { locale: 'en' | 'hi'; }

export function ChildNameResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState<SavedInputs | null>(null);
  const [genderFilter, setGenderFilter] = useState<'male' | 'female' | 'any'>('any');
  const [letterFilter, setLetterFilter] = useState('');
  const [qualityFilter, setQualityFilter] = useState<string[]>([]);
  const [shortlist, setShortlist] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const stored = loadToolInputs<SavedInputs>('child-name');
    if (stored?.fatherDob && stored?.motherDob && /^\d{4}-\d{2}-\d{2}$/.test(stored.fatherDob) && /^\d{4}-\d{2}-\d{2}$/.test(stored.motherDob)) {
      setSaved(stored);
      setGenderFilter(stored.childGender || 'any');
      setLetterFilter(stored.preferredStartingLetter || '');
      setQualityFilter(stored.desiredQualities || []);
    }
    setReady(true);
  }, []);

  const result = useMemo(() => {
    if (!saved) return null;
    return calculateChildNameSuggestions({
      father: parseIso(saved.fatherDob),
      mother: parseIso(saved.motherDob),
      childGender: genderFilter,
      desiredQualities: qualityFilter,
      preferredStartingLetter: letterFilter || undefined,
    });
  }, [saved, genderFilter, qualityFilter, letterFilter]);

  const toggleFav = (name: string) => {
    setShortlist((prev) => (prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]));
  };

  const toggleQuality = (q: string) => {
    setQualityFilter((prev) => (prev.includes(q) ? prev.filter((x) => x !== q) : [...prev, q]));
  };

  const copyShortlist = async () => {
    if (!shortlist.length) return;
    try {
      await navigator.clipboard.writeText(shortlist.join(', '));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* ignore */ }
  };

  if (!ready) {
    return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'शुभ नाम तैयार हो रहे हैं…' : 'Preparing baby name suggestions…'}</p></div>;
  }

  if (!result || !saved) {
    return (
      <div className="b1-stage" style={{ padding: '40px 16px 72px' }}>
        <div className="b1-empty">
          <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span>
          <h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले माता-पिता की जन्म तिथि दर्ज करें' : 'There is no result here yet'}</h1>
          <p style={{ fontSize: 15, color: 'var(--vc-charcoal)', margin: '0 0 22px' }}>{isHi ? 'गोपनीयता के लिए परिवार की तिथियाँ केवल इसी टैब में रहती हैं।' : 'Enter both parents’ birth dates on the tool page to see tailored suggestions.'}</p>
          <Link href="/tools/child-name" className="b1-cta">{isHi ? 'शिशु नाम टूल खोलें →' : 'Open Baby Name Tool →'}</Link>
        </div>
      </div>
    );
  }

  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/child-name' : 'https://www.vastucart.in/tools/child-name';

  return (
    <div className="b1-stage">
      <section className="b1-hero">
        <img className="b1-hero-bg" src="/images/dynamic/tools/baby-name-numerology/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb">
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools/child-name">{isHi ? 'शिशु नाम' : 'Child Name'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'परिणाम' : 'Result'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'परिवार अंकशास्त्र रिपोर्ट' : 'Family Harmony Report'}</p>
            <h1 className="b1-h1">{isHi ? 'आपके शुभ शिशु नाम' : 'Lucky Baby Names'}</h1>
            <p className="b1-sub">{result.guidance[locale]}</p>
          </div>
        </div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'पिता:' : 'Father:'}</span>
          <strong>{saved.fatherDob} (LP {result.fatherLifePath})</strong>
          <span style={{ opacity: 0.65 }}>·</span>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'माता:' : 'Mother:'}</span>
          <strong>{saved.motherDob} (LP {result.motherLifePath})</strong>
        </div>
        <Link href="/tools/child-name">{isHi ? 'तिथियाँ बदलें →' : 'Edit dates →'}</Link>
      </div>

      {/* Parent Profile & Ideal Letters */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'माता-पिता अंक और आदर्श अक्षर' : 'Parents’ Harmony & Ideal Letters'}</h2><span className="ln r" /></div>
          <div className="b1-4col">
            <div className="b1-lux" style={{ textAlign: 'center' }}><p className="b1-lux-eye">{isHi ? 'पिता का भाग्यांक' : 'Father Life Path'}</p><div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 40, fontWeight: 700, color: 'var(--vc-oxblood)' }}>{result.fatherLifePath}</div></div>
            <div className="b1-lux b1-lux--warm" style={{ textAlign: 'center' }}><p className="b1-lux-eye">{isHi ? 'माता का भाग्यांक' : 'Mother Life Path'}</p><div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 40, fontWeight: 700, color: 'var(--vc-oxblood)' }}>{result.motherLifePath}</div></div>
            <div className="b1-lux b1-lux--dark" style={{ textAlign: 'center' }}><p className="b1-lux-eye">{isHi ? 'संयुक्त सामंजस्य अंक' : 'Combined Number'}</p><div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 40, fontWeight: 700, color: '#f8e5ba' }}>{result.combinedNumber}</div></div>
            <div className="b1-lux b1-lux--emerald" style={{ textAlign: 'center' }}>
              <p className="b1-lux-eye">{isHi ? 'श्रेष्ठ नामांक' : 'Ideal Name Totals'}</p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
                {result.idealNumbers.map((n) => <span key={n} className="b1-seal" style={{ width: 38, height: 38, minWidth: 38, fontSize: 16, background: 'linear-gradient(180deg, #fae8c0, #d8b26e)', color: '#2b0d10' }}>{n}</span>)}
              </div>
            </div>
          </div>

          <div className="b1-lux" style={{ marginTop: 18 }}>
            <p className="b1-lux-eye">{isHi ? 'सबसे अनुकूल शुरुआती अक्षर' : 'Auspicious Starting Letters'}</p>
            <div className="b1-pill-row">
              {result.recommendedLetters.map((l) => (
                <button
                  key={l}
                  type="button"
                  className={`b1-chip${letterFilter === l ? ' is-active' : ''}`}
                  onClick={() => setLetterFilter(letterFilter === l ? '' : l)}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Live Filters + Suggestions */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'सुझाए गए शुभ नाम' : 'Suggested Baby Names'}</h2><span className="ln r" /></div>

          <div className="b1-subbox b1-no-print" style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div className="b1-tabs">
                {[
                  { v: 'any', label: isHi ? 'दोनों' : 'Any' },
                  { v: 'male', label: isHi ? 'बालक' : 'Boy' },
                  { v: 'female', label: isHi ? 'बालिका' : 'Girl' },
                ].map((g) => (
                  <button key={g.v} type="button" className={`b1-tab${genderFilter === g.v ? ' is-active' : ''}`} onClick={() => setGenderFilter(g.v as 'male' | 'female' | 'any')}>
                    {g.label}
                  </button>
                ))}
              </div>
              <select className="b1-select" style={{ maxWidth: 220, minHeight: 42, fontSize: 14 }} value={letterFilter} onChange={(e) => setLetterFilter(e.target.value)} aria-label={isHi ? 'अक्षर से फ़िल्टर करें' : 'Filter by starting letter'}>
                <option value="">{isHi ? 'सभी अक्षर' : 'All letters'}</option>
                {ALPHABET.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div className="b1-chip-grid" style={{ paddingTop: 4 }}>
              {AVAILABLE_QUALITIES.map((q) => {
                const active = qualityFilter.includes(q.value);
                return (
                  <button key={q.value} type="button" className={`b1-chip${active ? ' is-active' : ''}`} onClick={() => toggleQuality(q.value)}>
                    {active ? '✓ ' : ''}{q.label[locale]}
                  </button>
                );
              })}
            </div>
          </div>

          {shortlist.length > 0 && (
            <div className="b1-lux b1-lux--dark b1-no-print" style={{ marginBottom: 18, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div>
                <p className="b1-lux-eye">{isHi ? `आपकी शॉर्टलिस्ट (${shortlist.length})` : `Family Shortlist (${shortlist.length})`}</p>
                <p style={{ margin: '4px 0 0', fontWeight: 700, fontSize: 16, color: '#f8e5ba' }}>{shortlist.join(' · ')}</p>
              </div>
              <button type="button" className="b1-act-btn" onClick={copyShortlist}>
                {copied ? (isHi ? 'कॉपी हो गया ✓' : 'Copied ✓') : (isHi ? 'शॉर्टलिस्ट कॉपी करें' : 'Copy Shortlist')}
              </button>
            </div>
          )}

          {result.nameSuggestions.length === 0 ? (
            <div className="b1-lux" style={{ textAlign: 'center', padding: 28 }}>
              <p className="b1-lux-text">{isHi ? 'इस अक्षर/लिंग के लिए कोई नाम उपलब्ध नहीं — कृपया अक्षर फ़िल्टर हटाएँ।' : 'No curated names match that letter & gender filter — try clearing the starting letter.'}</p>
              <button type="button" className="b1-act-btn" style={{ marginTop: 12 }} onClick={() => { setLetterFilter(''); setGenderFilter('any'); }}>{isHi ? 'सभी फ़िल्टर हटाएँ' : 'Show All Suggestions'}</button>
            </div>
          ) : (
            <div className="b1-3col">
              {result.nameSuggestions.map((entry) => {
                const isFav = shortlist.includes(entry.name);
                return (
                  <article key={`${entry.name}-${entry.gender}`} className={`b1-lux${isFav ? ' b1-lux--dark' : entry.matchesQualities ? ' b1-lux--warm' : ''}`}>
                    <div className="b1-lux-head" style={{ justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
                        <span className="b1-seal" style={isFav ? { background: 'linear-gradient(180deg, #fae8c0, #d8b26e)', color: '#2b0d10' } : undefined}>{entry.nameNumber}</span>
                        <div style={{ minWidth: 0 }}>
                          <p className="b1-lux-eye">{entry.nameHi} · {entry.origin}</p>
                          <h3 className="b1-lux-title">{entry.name}</h3>
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-label={isFav ? 'Remove from shortlist' : 'Add to shortlist'}
                        aria-pressed={isFav}
                        onClick={() => toggleFav(entry.name)}
                        style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: isFav ? '#f8e5ba' : '#8d4332', padding: 4 }}
                      >
                        {isFav ? '♥' : '♡'}
                      </button>
                    </div>
                    <p className="b1-lux-text"><strong>{isHi ? 'अर्थ: ' : 'Meaning: '}</strong>{entry.meaning[locale]}</p>
                    <p className="b1-lux-text" style={{ fontSize: 13.5, opacity: 0.9 }}>{entry.traits[locale]}</p>
                    <div className="b1-pill-row">
                      <span className="b1-pill">{isHi ? `स्कोर: ${entry.rating.points}/5` : `Score: ${entry.rating.points}/5`}</span>
                      <span className="b1-pill">{entry.gender === 'male' ? (isHi ? 'बालक' : 'Boy') : (isHi ? 'बालिका' : 'Girl')}</span>
                      {entry.matchesQualities && <span className="b1-pill">{isHi ? 'गुण मेल ✓' : 'Quality Match ✓'}</span>}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/child-name" className="b1-act-btn dark">{isHi ? 'नई गणना करें →' : 'Start New Search →'}</Link>
      </div>

      <ShareToolOrResult
        mode="result"
        heading={isHi ? 'यह टूल साझा करें' : 'Share With Family'}
        subtitle={isHi ? 'परिवार के सदस्यों के साथ टूल साझा करें — निजी जन्म तिथियाँ कभी साझा नहीं होतीं।' : 'Share the Baby Name calculator with family — parents’ birth dates stay private.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'शिशु नाम अंकशास्त्र' : 'Ideal Baby Name Numbers'}
        cardSub={`${result.idealNumbers.join(', ')} · LP ${result.fatherLifePath} & ${result.motherLifePath}`}
        cardOgeeValue={String(result.combinedNumber)}
        cardImageSrc="/images/dynamic/tools/baby-name-numerology/hero.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'माता-पिता की जन्म तिथि से शुभ शिशु नाम खोजें:' : 'Find harmonious baby names matched to both parents’ birth dates:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <EcosystemPlacements slug="child-name" locale={locale} context="child-name" />
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'}
        subtitle={isHi ? 'नक्षत्र, नाम सुधार, डेस्टिनी नंबर और कुंडली भी देखें।' : 'Explore Nakshatra, Name Correction, Destiny Number & Kundli.'}
        variant="four-up"
        items={[
          { id: 'nakshatra', name: isHi ? 'नक्षत्र कैलकुलेटर' : 'Nakshatra Calculator', description: isHi ? 'जन्म नक्षत्र व पाद जानें।' : 'Find birth nakshatra & pada syllable.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/nakshatra' : '/tools/nakshatra', imageSrc: '/images/dynamic/tools/nakshatra/hero.webp' },
          { id: 'name-correction', name: isHi ? 'नाम सुधार' : 'Name Correction', description: isHi ? 'वर्तनी अनुकूलता जाँचें।' : 'Test alternate name spellings.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: नाम + DOB' : 'Input: Name + DOB', href: isHi ? '/hi/tools/name-correction' : '/tools/name-correction', imageSrc: '/images/dynamic/tools/name-correction/hero.webp' },
          { id: 'destiny-number', name: isHi ? 'डेस्टिनी नंबर' : 'Destiny Number', description: isHi ? 'पूरे नाम से प्रतिभा जानें।' : 'Explore lifelong expression traits.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: पूरा नाम' : 'Input: Full Name', href: isHi ? '/hi/tools/destiny-number' : '/tools/destiny-number', imageSrc: '/images/dynamic/tools/destiny-number/hero.webp' },
          { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक जन्म कुंडली।' : 'Full Vedic birth chart & PDF.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये सुझाव पारंपरिक अंकशास्त्र सिद्धांतों पर आधारित हैं।' : 'For educational and informational purposes only. Based on traditional numerology principles.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
