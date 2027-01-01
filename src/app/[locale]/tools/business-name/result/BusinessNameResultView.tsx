'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import {
  analyzeBusinessName,
  generateBusinessNames,
  type GeneratedName,
} from '@/lib/numerology/business-name';
import { loadToolInputs } from '@/lib/tools/result-session';
import {
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish, EcosystemPlacements } from '@/components/heritage';

interface SavedInputs {
  mode: 'generate' | 'validate';
  ownerDOB: string;
  industry: string;
  customIndustry?: string;
  existingName?: string;
  characterLengths?: number[];
  includeEnglish?: boolean;
  includeDistortions?: boolean;
  includeSanskrit?: boolean;
  includeHindi?: boolean;
  includeFusion?: boolean;
  baseKeywords?: string[];
}

const CAT_LABELS: Record<string, { en: string; hi: string }> = {
  all: { en: 'All Styles', hi: 'सभी शैलियाँ' },
  english: { en: 'English', hi: 'अंग्रेजी' },
  distortion: { en: 'Styled', hi: 'मॉडर्न वर्तनी' },
  sanskrit: { en: 'Sanskrit', hi: 'संस्कृत मूल' },
  fusion: { en: 'Fusion', hi: 'फ्यूज़न' },
  hindi: { en: 'Hindi', hi: 'हिंदी' },
  acronym: { en: 'Acronym', hi: 'लघु नाम' },
};

const OP_LABELS: Record<string, { en: string; hi: string }> = {
  double: { en: 'Double', hi: 'दोगुना' },
  add: { en: 'Add', hi: 'जोड़ें' },
  remove: { en: 'Remove', hi: 'हटाएँ' },
};

interface Props { locale: 'en' | 'hi'; }

export function BusinessNameResultView({ locale }: Props) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState<SavedInputs | null>(null);
  const [catFilter, setCatFilter] = useState('all');
  const [searchQ, setSearchQ] = useState('');
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [quickTestName, setQuickTestName] = useState('');
  const [copiedShortlist, setCopiedShortlist] = useState(false);

  useEffect(() => {
    const stored = loadToolInputs<SavedInputs>('business-name');
    if (stored?.ownerDOB && /^\d{4}-\d{2}-\d{2}$/.test(stored.ownerDOB)) {
      setSaved(stored);
    }
    setReady(true);
  }, []);

  const generated = useMemo(() => {
    if (!saved || saved.mode !== 'generate') return null;
    return generateBusinessNames({
      ownerDOB: saved.ownerDOB,
      industry: saved.industry || 'technology',
      customIndustry: saved.customIndustry,
      characterLengths: saved.characterLengths ?? [],
      includeEnglish: saved.includeEnglish ?? true,
      includeDistortions: saved.includeDistortions ?? true,
      includeSanskrit: saved.includeSanskrit ?? true,
      includeHindi: false,
      includeFusion: saved.includeFusion ?? true,
      baseKeywords: saved.baseKeywords ?? [],
    });
  }, [saved]);

  const validated = useMemo(() => {
    if (!saved) return null;
    if (saved.mode === 'validate' && saved.existingName) {
      return analyzeBusinessName(saved.existingName, saved.ownerDOB, saved.industry);
    }
    return null;
  }, [saved]);

  const activeDetail = useMemo(() => {
    if (!saved || !selectedName) return null;
    return analyzeBusinessName(selectedName, saved.ownerDOB, saved.industry);
  }, [saved, selectedName]);

  const quickTest = useMemo(() => {
    if (!saved || !quickTestName.trim() || !/[a-zA-Z]/.test(quickTestName)) return null;
    return analyzeBusinessName(quickTestName.trim(), saved.ownerDOB, saved.industry);
  }, [saved, quickTestName]);

  const visibleNames = useMemo<GeneratedName[]>(() => {
    if (!generated) return [];
    const q = searchQ.trim().toLowerCase();
    return generated.generatedNames.filter((n) => {
      if (catFilter !== 'all' && n.category !== catFilter) return false;
      if (q && !n.name.toLowerCase().includes(q) && !n.meaning.en.toLowerCase().includes(q)) return false;
      return true;
    }).slice(0, 36);
  }, [generated, catFilter, searchQ]);

  const toggleFav = (name: string) => {
    setFavorites((prev) => (prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]));
  };

  const copyShortlist = async () => {
    if (!favorites.length) return;
    try {
      await navigator.clipboard.writeText(favorites.join(', '));
      setCopiedShortlist(true);
      setTimeout(() => setCopiedShortlist(false), 2000);
    } catch { /* ignore */ }
  };

  if (!ready) {
    return <div className="b1-stage" style={{ minHeight: '60vh', padding: '72px 20px', textAlign: 'center' }}><p style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, color: 'var(--vc-oxblood)' }}>{isHi ? 'ब्रांड विश्लेषण तैयार हो रहा है…' : 'Preparing your brand dossier…'}</p></div>;
  }

  if (!saved || (saved.mode === 'validate' && !validated) || (saved.mode === 'generate' && !generated)) {
    return (
      <div className="b1-stage" style={{ padding: '40px 16px 72px' }}>
        <div className="b1-empty">
          <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex', marginBottom: 10 }}><LotusFlourish size={32} /></span>
          <h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>{isHi ? 'पहले विवरण दर्ज करें' : 'There is no result here yet'}</h1>
          <p style={{ fontSize: 15, color: 'var(--vc-charcoal)', margin: '0 0 22px' }}>{isHi ? 'गोपनीयता के लिए आपका डेटा केवल इसी टैब में रहता है।' : 'Enter owner birth date and business details to see your private brand analysis.'}</p>
          <Link href="/tools/business-name" className="b1-cta">{isHi ? 'व्यापार नाम टूल खोलें →' : 'Open Business Name Tool →'}</Link>
        </div>
      </div>
    );
  }

  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/business-name' : 'https://www.vastucart.in/tools/business-name';
  const headlineValue = saved.mode === 'validate' && validated ? String(validated.pythagoreanNumber) : String(generated?.targetNumbers[0] ?? 1);

  return (
    <div className="b1-stage">
      <section className="b1-hero b1-hero--emerald">
        <img className="b1-hero-bg" src="/images/dynamic/tools/business-name-numerology/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb b1-no-print" aria-label="Breadcrumb">
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools/business-name">{isHi ? 'व्यापार नाम' : 'Business Name'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'परिणाम' : 'Result'}</span>
            </nav>
            <p className="b1-eye">{saved.mode === 'validate' ? (isHi ? 'व्यापार नाम जाँच' : 'Brand Validation Report') : (isHi ? 'शुभ नाम सुझाव' : 'Curated Brand Suggestions')}</p>
            <h1 className="b1-h1">
              {saved.mode === 'validate' && validated ? `\u201C${validated.name}\u201D` : (generated?.selectedIndustry?.name[locale] ?? (isHi ? 'आपके शुभ ब्रांड नाम' : 'Your Lucky Brand Names'))}
            </h1>
            <p className="b1-sub">
              {saved.mode === 'validate' && validated
                ? (isHi ? `स्कोर ${validated.rating.points} / ${validated.rating.outOf} · पाइथागोरियन ${validated.pythagoreanNumber} · कैल्डियन ${validated.chaldeanNumber}` : `Score ${validated.rating.points} / ${validated.rating.outOf} · Pythagorean ${validated.pythagoreanNumber} · Chaldean ${validated.chaldeanNumber}`)
                : (isHi ? `${generated?.generatedNames.length ?? 0} नामों का विश्लेषण — संस्थापक मूलांक ${generated?.ownerBirthDayNumber} व भाग्यांक ${generated?.ownerLifePathNumber} के अनुसार।` : `${generated?.generatedNames.length ?? 0} candidates ranked for Owner Mulank ${generated?.ownerBirthDayNumber} & Life Path ${generated?.ownerLifePathNumber}.`)}
            </p>
          </div>
        </div>
      </section>

      <div className="vc-reading-bar b1-reading-bar b1-no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{isHi ? 'मालिक DOB:' : 'Owner DOB:'}</span>
          <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 19 }}>{saved.ownerDOB}</strong>
          <span style={{ opacity: 0.65 }}>·</span>
          <span>{saved.mode === 'validate' ? validated?.name : (generated?.selectedIndustry?.name[locale] ?? (isHi ? 'अन्य उद्योग' : 'Custom Industry'))}</span>
        </div>
        <Link href="/tools/business-name">{isHi ? 'विवरण बदलें →' : 'Edit inputs →'}</Link>
      </div>

      {saved.mode === 'validate' && validated && (
        <>
          <section className="b1-band">
            <div className="b1-in b1-res-hero">
              <div style={{ textAlign: 'center' }}>
                <div className="b1-arch"><img src={`/images/dynamic/numbers/num-${validated.pythagoreanNumber}.webp`} alt={String(validated.pythagoreanNumber)} /></div>
              </div>
              <div className="b1-vdiv" aria-hidden="true" />
              <div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                  <span className="b1-tag b1-tag--dark">{isHi ? `स्कोर: ${validated.rating.points} / ${validated.rating.outOf}` : `Score: ${validated.rating.points} / ${validated.rating.outOf}`}</span>
                  <span className="b1-tag b1-tag--gold">{validated.brandEnergy.planet[locale]} · {validated.brandEnergy.element[locale]}</span>
                  <span className="b1-tag">{validated.suitsIndustry ? (isHi ? 'उद्योग के अनुकूल ✓' : 'Suits Industry ✓') : (isHi ? 'सामान्य उद्योग मिलान' : 'Check Industry Fit')}</span>
                </div>
                <h2 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 'clamp(28px, 3vw, 40px)', color: 'var(--vc-oxblood)', margin: '0 0 8px' }}>{validated.brandEnergy.name[locale]}</h2>
                <ul className="b1-chk">
                  {validated.rating.reasons.map((r, i) => <li key={i}><span className="b1-chk-ico">✓</span><span>{r[locale]}</span></li>)}
                </ul>
              </div>
            </div>
          </section>

          <section className="b1-band">
            <div className="b1-in">
              <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'ब्रांड ऊर्जा प्रोफ़ाइल' : 'Brand Energy Profile'}</h2><span className="ln r" /></div>
              <div className="b1-3col">
                <article className="b1-lux b1-lux--emerald">
                  <div className="b1-lux-head"><span className="b1-jewel b1-jewel--gold">★</span><div><p className="b1-lux-eye">{isHi ? 'शक्तियाँ' : 'Brand Strengths'}</p><h3 className="b1-lux-title">{isHi ? 'क्या इसे खास बनाता है' : 'Core Advantages'}</h3></div></div>
                  <ul className="b1-chk">{validated.brandEnergy.strengths.map((s, i) => <li key={i}><span className="b1-chk-ico">✓</span><span>{s[locale]}</span></li>)}</ul>
                </article>
                <article className="b1-lux b1-lux--warm">
                  <div className="b1-lux-head"><span className="b1-jewel b1-jewel--terra">!</span><div><p className="b1-lux-eye">{isHi ? 'सावधानियाँ' : 'Watch Points'}</p><h3 className="b1-lux-title">{isHi ? 'चुनौतियाँ' : 'Challenges'}</h3></div></div>
                  <ul className="b1-chk">{validated.brandEnergy.challenges.map((s, i) => <li key={i}><span className="b1-chk-ico">•</span><span>{s[locale]}</span></li>)}</ul>
                </article>
                <article className="b1-lux b1-lux--dark">
                  <div className="b1-lux-head"><span className="b1-jewel"><LotusFlourish size={18} /></span><div><p className="b1-lux-eye">{isHi ? 'उपयुक्त उपयोग' : 'Best For'}</p><h3 className="b1-lux-title">{isHi ? 'सर्वोत्तम व्यवसाय' : 'Ideal Ventures'}</h3></div></div>
                  <div className="b1-pill-row">{validated.brandEnergy.bestFor.map((b, i) => <span key={i} className="b1-pill">{b[locale]}</span>)}</div>
                  <p className="b1-lux-text" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 16, height: 16, borderRadius: '50%', background: validated.brandEnergy.colorHex, border: '1px solid #f0d7a0', display: 'inline-block' }} />
                    <span>{isHi ? `सुझाया गया ब्रांड रंग: ${validated.brandEnergy.color}` : `Suggested accent: ${validated.brandEnergy.color}`}</span>
                  </p>
                </article>
              </div>
            </div>
          </section>

          {validated.changes.length > 0 && (
            <section className="b1-band">
              <div className="b1-in">
                <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'बेहतर स्कोर वाली वर्तनी' : 'Spelling Refinements'}</h2><span className="ln r" /></div>
                <div className="b1-2col">
                  {validated.changes.map((c, i) => (
                    <article key={`${c.spelling}-${i}`} className={`b1-lux${i === 0 ? ' b1-lux--emerald' : ''}`}>
                      <div className="b1-lux-head"><span className={`b1-jewel${i === 0 ? ' b1-jewel--gold' : ''}`}>{c.toNumber}</span><div><p className="b1-lux-eye">{OP_LABELS[c.operation]?.[locale]} &ldquo;{c.letter}&rdquo;</p><h3 className="b1-lux-title">{validated.name} → {c.spelling}</h3></div></div>
                      <div className="b1-pill-row">
                        <span className="b1-pill">{isHi ? `अंक: ${c.fromNumber} → ${c.toNumber}` : `Number: ${c.fromNumber} → ${c.toNumber}`}</span>
                        <span className="b1-pill">{isHi ? `स्कोर: ${c.from.points}/5 → ${c.to.points}/5` : `Now ${c.to.points}/5 (was ${c.from.points}/5)`}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}

      {saved.mode === 'generate' && generated && (
        <>
          <section className="b1-band">
            <div className="b1-in">
              <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'संस्थापक अंक और लक्ष्य संख्याएँ' : 'Founder Profile & Target Numbers'}</h2><span className="ln r" /></div>
              <div className="b1-3col">
                <div className="b1-lux b1-lux--dark" style={{ textAlign: 'center' }}>
                  <p className="b1-lux-eye">{isHi ? 'मूलांक (Birth Day)' : 'Owner Mulank'}</p>
                  <div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 44, fontWeight: 700, color: '#f8e5ba' }}>{generated.ownerBirthDayNumber}</div>
                </div>
                <div className="b1-lux b1-lux--warm" style={{ textAlign: 'center' }}>
                  <p className="b1-lux-eye">{isHi ? 'भाग्यांक (Life Path)' : 'Owner Life Path'}</p>
                  <div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 44, fontWeight: 700, color: 'var(--vc-oxblood)' }}>{generated.ownerLifePathNumber}</div>
                </div>
                <div className="b1-lux b1-lux--emerald" style={{ textAlign: 'center' }}>
                  <p className="b1-lux-eye">{isHi ? 'श्रेष्ठ ब्रांड लक्ष्य अंक' : 'Ideal Target Numbers'}</p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 8, flexWrap: 'wrap' }}>
                    {generated.targetNumbers.map((n) => (
                      <span key={n} className="b1-seal" style={{ background: 'linear-gradient(180deg, #fae8c0, #d8b26e)', color: '#2b0d10', borderColor: '#fff3d6' }}>{n}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="b1-band">
            <div className="b1-in">
              <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'आपके शुभ व्यापार नाम' : 'Ranked Business Names'}</h2><span className="ln r" /></div>
              <div className="b1-no-print" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 18 }}>
                <div className="b1-chip-grid">
                  {['all', 'english', 'distortion', 'sanskrit', 'fusion'].map((cat) => (
                    <button key={cat} type="button" className={`b1-chip${catFilter === cat ? ' is-active' : ''}`} onClick={() => setCatFilter(cat)}>
                      {CAT_LABELS[cat][locale]}
                    </button>
                  ))}
                </div>
                <input
                  type="search"
                  className="b1-input"
                  style={{ maxWidth: 260, minHeight: 42, fontSize: 14 }}
                  value={searchQ}
                  onChange={(e) => setSearchQ(e.target.value)}
                  placeholder={isHi ? 'नाम या अर्थ खोजें…' : 'Search names or meanings…'}
                />
              </div>

              {favorites.length > 0 && (
                <div className="b1-lux b1-lux--dark b1-no-print" style={{ marginBottom: 18, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                  <div>
                    <p className="b1-lux-eye">{isHi ? `पसंदीदा सूची (${favorites.length})` : `Shortlist (${favorites.length})`}</p>
                    <p style={{ margin: '4px 0 0', fontWeight: 700, color: '#f8e5ba' }}>{favorites.join(' · ')}</p>
                  </div>
                  <button type="button" className="b1-act-btn" onClick={copyShortlist}>
                    {copiedShortlist ? (isHi ? 'कॉपी हो गया ✓' : 'Copied ✓') : (isHi ? 'शॉर्टलिस्ट कॉपी करें' : 'Copy Shortlist')}
                  </button>
                </div>
              )}

              <div className="b1-3col">
                {visibleNames.map((item) => {
                  const isFav = favorites.includes(item.name);
                  const isOpen = selectedName === item.name;
                  return (
                    <article key={item.name} className={`b1-lux${isFav ? ' b1-lux--emerald' : ''}`}>
                      <div className="b1-lux-head" style={{ justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
                          <span className={`b1-seal${isFav ? '' : ' b1-jewel--gold'}`} style={isFav ? { background: 'linear-gradient(180deg, #fae8c0, #d8b26e)', color: '#2b0d10' } : undefined}>{item.pythagoreanNumber}</span>
                          <div style={{ minWidth: 0 }}>
                            <p className="b1-lux-eye">{CAT_LABELS[item.category]?.[locale] ?? item.category}</p>
                            <h3 className="b1-lux-title" style={{ wordBreak: 'break-word' }}>{item.name}</h3>
                          </div>
                        </div>
                        <button
                          type="button"
                          aria-label={isFav ? 'Remove from shortlist' : 'Add to shortlist'}
                          aria-pressed={isFav}
                          onClick={() => toggleFav(item.name)}
                          style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: isFav ? '#f8e5ba' : '#8d4332', padding: 4 }}
                        >
                          {isFav ? '♥' : '♡'}
                        </button>
                      </div>
                      <p className="b1-lux-text">{item.meaning[locale]}</p>
                      <div className="b1-pill-row">
                        <span className="b1-pill">{isHi ? `स्कोर: ${item.rating.points}/5` : `Score: ${item.rating.points}/5`}</span>
                        <span className="b1-pill">{isHi ? `कैल्डियन: ${item.chaldeanNumber}` : `Chaldean: ${item.chaldeanNumber}`}</span>
                      </div>
                      <button
                        type="button"
                        className="b1-act-btn b1-no-print"
                        style={{ width: '100%', minHeight: 38, padding: '6px 14px', fontSize: 12.5, marginTop: 12 }}
                        onClick={() => setSelectedName(isOpen ? null : item.name)}
                      >
                        {isOpen ? (isHi ? 'विवरण बंद करें' : 'Hide Analysis') : (isHi ? 'पूरा विश्लेषण देखें' : 'Full Analysis')}
                      </button>
                      {isOpen && activeDetail && (
                        <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid rgba(176,141,87,0.34)', fontSize: 13 }}>
                          <p style={{ margin: '0 0 6px', fontWeight: 700 }}>{activeDetail.brandEnergy.name[locale]} ({activeDetail.brandEnergy.planet[locale]})</p>
                          <p style={{ margin: 0, opacity: 0.9 }}>{activeDetail.brandEnergy.strengths.map((s) => s[locale]).join(' · ')}</p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        </>
      )}

      {/* Live Quick Validate Box */}
      <section className="b1-band b1-no-print">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'कोई भी नया ब्रांड नाम तुरंत जाँचें' : 'Test Any Other Business Name'}</h2><span className="ln r" /></div>
          <div style={{ maxWidth: 480, margin: '0 auto' }}>
            <input type="text" className="b1-input" style={{ textAlign: 'center' }} value={quickTestName} onChange={(e) => setQuickTestName(e.target.value)} placeholder={isHi ? 'जैसे: Apex Craft' : 'e.g. Apex Craft'} />
          </div>
          {quickTest && (
            <div className="b1-lux b1-lux--emerald" style={{ maxWidth: 720, margin: '18px auto 0', textAlign: 'center' }}>
              <p className="b1-lux-eye">{quickTest.brandEnergy.name[locale]}</p>
              <h3 className="b1-lux-title" style={{ fontSize: 28 }}>{quickTest.name}</h3>
              <div className="b1-pill-row" style={{ justifyContent: 'center' }}>
                <span className="b1-pill">{isHi ? `पाइथागोरियन: ${quickTest.pythagoreanNumber}` : `Pythagorean: ${quickTest.pythagoreanNumber}`}</span>
                <span className="b1-pill">{isHi ? `कैल्डियन: ${quickTest.chaldeanNumber}` : `Chaldean: ${quickTest.chaldeanNumber}`}</span>
                <span className="b1-pill">{isHi ? `स्कोर: ${quickTest.rating.points} / ${quickTest.rating.outOf}` : `Score: ${quickTest.rating.points} / ${quickTest.rating.outOf}`}</span>
                <span className="b1-pill">{quickTest.suitsIndustry ? (isHi ? 'उद्योग उपयुक्त ✓' : 'Industry Match ✓') : (isHi ? 'सामान्य' : 'Neutral Fit')}</span>
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="b1-act-row b1-no-print">
        <button type="button" className="b1-act-btn" onClick={() => window.print()}>{isHi ? 'प्रिंट / PDF सहेजें' : 'Download / Print PDF'}</button>
        <Link href="/tools/business-name" className="b1-act-btn dark">{isHi ? 'नई खोज करें →' : 'Start New Search →'}</Link>
      </div>

      <ShareToolOrResult
        mode="result"
        heading={isHi ? 'अपना परिणाम साझा करें' : 'Share Your Result'}
        subtitle={isHi ? 'केवल मुख्य अंक साझा होता है — आपके निजी ब्रांड नाम और जन्म तिथि गोपनीय रहते हैं।' : 'Shares the tool link & headline number — never your birth date or shortlist.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'बिज़नेस नेम अंकशास्त्र' : 'Business Name Score'}
        cardSub={saved.mode === 'validate' && validated ? `${validated.rating.points} / ${validated.rating.outOf} · ${validated.brandEnergy.planet[locale]}` : (generated?.selectedIndustry?.name[locale] ?? 'Brand Dossier')}
        cardOgeeValue={headlineValue}
        cardImageSrc="/images/dynamic/tools/business-name-numerology/hero.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'जन्म तिथि से शुभ व्यापार नाम बनाएँ या जाँचें:' : 'Generate or validate lucky business names by date of birth:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <EcosystemPlacements slug="business-name" locale={locale} context="business-name" />
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'}
        subtitle={isHi ? 'नाम सुधार, कैल्डियन नाम अंक, शुभ रंग और शुभ मोबाइल नंबर देखें।' : 'Explore Name Correction, Chaldean Name Number, Lucky Colour & Lucky Mobile.'}
        variant="four-up"
        items={[
          { id: 'name-correction', name: isHi ? 'नाम सुधार' : 'Name Correction', description: isHi ? 'व्यक्तिगत नाम सुधारें।' : 'Fine-tune personal name spellings.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: नाम + DOB' : 'Input: Name + DOB', href: isHi ? '/hi/tools/name-correction' : '/tools/name-correction', imageSrc: '/images/dynamic/tools/name-correction/hero.webp' },
          { id: 'chaldean-numerology', name: isHi ? 'कैल्डियन नेम नंबर' : 'Chaldean Name Number', description: isHi ? 'संयुक्त अंक (10–52) पढ़ें।' : 'Check compound numbers 10–52.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: पूरा नाम' : 'Input: Full Name', href: isHi ? '/hi/tools/chaldean-numerology' : '/tools/chaldean-numerology', imageSrc: '/images/dynamic/tools/chaldean-name-number/hero.webp' },
          { id: 'lucky-color', name: isHi ? 'शुभ रंग' : 'Lucky Colour', description: isHi ? 'ब्रांड लोगो के लिए शुभ रंग।' : 'Pick brand palette shades.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: DOB' : 'Input: Birth Date', href: isHi ? '/hi/tools/lucky-color' : '/tools/lucky-color', imageSrc: '/images/dynamic/tools/lucky-color/hero.webp' },
          { id: 'lucky-mobile-number', name: isHi ? 'शुभ मोबाइल नंबर' : 'Lucky Mobile', description: isHi ? 'व्यापार नंबर जाँचें।' : 'Score your business phone line.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: फोन + DOB' : 'Input: Phone + DOB', href: isHi ? '/hi/tools/lucky-mobile-number' : '/tools/lucky-mobile-number', imageSrc: '/images/dynamic/tools/lucky-mobile-number/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। कंपनी पंजीकरण से पूर्व ट्रेडमार्क और कानूनी उपलब्धता स्वयं जाँचें।' : 'For educational and informational purposes only. Verify trademark, domain & legal registration availability independently.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
