'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  Brain,
  Calendar,
  Download,
  Heart,
  Pencil,
  RefreshCw,
  Settings,
  Sprout,
  Target,
  Trophy,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { toolCategoryPath } from '@/config/routes';
import { calculateLoShuGrid } from '@/lib/numerology/lo-shu';
import { clearToolInputs, loadToolInputs } from '@/lib/tools/result-session';
import type { LoShuStoredInputs } from '../LoShuToolForm';
import {
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish,
  ShareToolOrResult, EcosystemPlacements } from '@/components/heritage';

const TOOL_SLUG = 'lo-shu-grid';

const LOSHU_CELL_META = [
  { n: 4, en: 'Prosperity', hi: 'समृद्धि', meaningEn: 'Material growth, organization, and financial steadiness.', meaningHi: 'आर्थिक विकास, व्यवस्था और भौतिक स्थिरता।' },
  { n: 9, en: 'Fame', hi: 'यश', meaningEn: 'Recognition, reputation, idealism, and public presence.', meaningHi: 'पहचान, प्रतिष्ठा, आदर्शवाद और सामाजिक छवि।' },
  { n: 2, en: 'Relationships', hi: 'संबंध', meaningEn: 'Empathy, intuition, partnerships, and emotional bonding.', meaningHi: 'संवेदनशीलता, अंतर्ज्ञान और साझेदारी।' },
  { n: 3, en: 'Family', hi: 'परिवार', meaningEn: 'Wisdom, learning, family harmony, and growth mindset.', meaningHi: 'ज्ञान, अध्ययन, पारिवारिक सौहार्द और विकास।' },
  { n: 5, en: 'Health', hi: 'स्वास्थ्य', meaningEn: 'Central balance point governing adaptability and vitality.', meaningHi: 'संतुलन, लचीलापन और शारीरिक ऊर्जा का केंद्र।' },
  { n: 7, en: 'Creativity', hi: 'रचनात्मकता', meaningEn: 'Reflection, imagination, curiosity, and inner expression.', meaningHi: 'चिंतन, कल्पनाशीलता और रचनात्मक अभिव्यक्ति।' },
  { n: 8, en: 'Knowledge', hi: 'ज्ञान', meaningEn: 'Discipline, patience, practical judgment, and perseverance.', meaningHi: 'अनुशासन, धैर्य, व्यावहारिक समझ और लगन।' },
  { n: 1, en: 'Career', hi: 'करियर', meaningEn: 'Communication, ambition, leadership, and life direction.', meaningHi: 'संचार, महत्वाकांक्षा, नेतृत्व और दिशा।' },
  { n: 6, en: 'Helpful People', hi: 'सहयोगी', meaningEn: 'Comfort, mentors, kindness, and supportive connections.', meaningHi: 'सहयोग, मार्गदर्शन, सौंदर्य और शुभ संबंध।' },
];

const REMEDY_SWATCH: Record<number, string> = {
  1: '#c84b31',
  2: '#f4efe6',
  3: '#e5b832',
  4: '#6e7e91',
  5: '#528258',
  6: '#d6979e',
  7: '#cfcbc4',
  8: '#4d4642',
  9: '#a83c32',
};

const HERO_SQUARE = [4, 9, 2, 3, 5, 7, 8, 1, 6];
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_HI = ['जन', 'फर', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुला', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'];

function formatReadableDate(date: Date, isHi: boolean): string {
  const m = (isHi ? MONTHS_HI : MONTHS_EN)[date.getMonth()];
  return `${date.getDate()} ${m} ${date.getFullYear()}`;
}

export default function LoShuResultView({ locale }: { locale: 'en' | 'hi' }) {
  const isHi = locale === 'hi';
  const [ready, setReady] = useState(false);
  const [stored, setStored] = useState<LoShuStoredInputs | null>(null);
  const [activeNum, setActiveNum] = useState<number>(5);

  useEffect(() => {
    setStored(loadToolInputs<LoShuStoredInputs>(TOOL_SLUG));
    setReady(true);
  }, []);

  const parsedDate = useMemo(() => {
    if (!stored?.birthDateIso) return null;
    const [y, m, d] = stored.birthDateIso.split('-').map(Number);
    return y && m && d ? new Date(y, m - 1, d) : null;
  }, [stored]);

  const result = useMemo(() => {
    if (!parsedDate) return null;
    return calculateLoShuGrid(parsedDate);
  }, [parsedDate]);

  const cellCounts = useMemo(() => {
    const map: Record<number, number> = {};
    if (!result) return map;
    for (let i = 1; i <= 9; i++) map[i] = 0;
    for (const d of result.grid.dateDigits) {
      if (d >= 1 && d <= 9) map[d] = (map[d] ?? 0) + 1;
    }
    return map;
  }, [result]);

  useEffect(() => {
    if (result) {
      const firstRepeat = result.grid.repeatingNumbers[0]?.number;
      const firstPresent = result.grid.presentNumbers[0];
      setActiveNum(firstRepeat ?? firstPresent ?? 5);
    }
  }, [result]);

  const toolUrl = isHi
    ? 'https://www.vastucart.in/hi/tools/lo-shu-grid'
    : 'https://www.vastucart.in/tools/lo-shu-grid';

  if (!ready) {
    return (
      <div className="lsh-stage">
        <div className="ts-wrap" style={{ padding: '64px 0', textAlign: 'center', color: 'var(--vc-stone-muted)' }}>
          {isHi ? 'आपका लो शू ग्रिड तैयार हो रहा है…' : 'Preparing your Lo Shu Grid reading…'}
        </div>
      </div>
    );
  }

  if (!result || !parsedDate) {
    return (
      <div className="lsh-stage">
        <div className="ts-wrap">
          <div className="lsh-empty">
            <span style={{ color: 'var(--vc-gold-aa)', display: 'inline-flex', marginBottom: 12 }}>
              <LotusFlourish size={42} />
            </span>
            <h1 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, color: 'var(--vc-oxblood)', margin: '0 0 10px' }}>
              {isHi ? 'जन्म तिथि दर्ज नहीं की गई' : 'Enter your birth date first'}
            </h1>
            <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--vc-charcoal)', margin: '0 0 22px' }}>
              {isHi
                ? 'अपना लो शू ग्रिड, तीर, जीवन तल और उपाय देखने के लिए कैलकुलेटर पर अपनी जन्म तिथि चुनें।'
                : 'Select your date of birth on the calculator page to generate your Lo Shu Grid, arrows, planes, and remedies.'}
            </p>
            <Link href="/tools/lo-shu-grid" className="lsh-act-pill lsh-act-pill--dark">
              {isHi ? 'कैलकुलेटर पर जाएँ' : 'Go to Lo Shu Calculator'} →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const activeMeta = LOSHU_CELL_META.find((c) => c.n === activeNum) ?? LOSHU_CELL_META[4];
  const activeCount = cellCounts[activeNum] ?? 0;
  const activeRemedy = result.remedies.find((r) => r.number === activeNum);

  const planes = [
    { key: 'mental', icon: Brain, data: result.planes.mental },
    { key: 'emotional', icon: Heart, data: result.planes.emotional },
    { key: 'practical', icon: Settings, data: result.planes.practical },
  ];

  const shareHeadline = isHi
    ? `मेरे लो शू ग्रिड में ${result.grid.presentNumbers.length} उपस्थित अंक और ${result.arrows.present.length} शक्ति तीर हैं। अपना देखें:`
    : `My Lo Shu Grid shows ${result.grid.presentNumbers.length} present numbers and ${result.arrows.present.length} strength arrows. Check yours:`;

  return (
    <div className="lsh-stage">
      {/* Full-Bleed Hero w/ Sculpted Golden 4-9-2 / 3-5-7 / 8-1-6 Plaque (1:1 V2!) */}
      <div className="lsh-hero">
        <img className="lsh-hero-bg" src="/images/dynamic/tools/lo-shu-grid/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="lsh-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap">
          <div className="lsh-hero-flex">
            <div className="lsh-hero-inner">
              <nav className="lsh-breadcrumb lsh-no-print" aria-label="Breadcrumb">
                <Link href="/">{isHi ? 'होम' : 'Home'}</Link>
                <span aria-hidden="true">/</span>
                <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link>
                <span aria-hidden="true">/</span>
                <Link href={toolCategoryPath('numerology')}>{isHi ? 'अंकशास्त्र' : 'Numerology'}</Link>
                <span aria-hidden="true">/</span>
                <Link href="/tools/lo-shu-grid">{isHi ? 'लो शू ग्रिड' : 'Lo Shu Grid'}</Link>
                <span aria-hidden="true">/</span>
                <span>{isHi ? 'आपका परिणाम' : 'Your Result'}</span>
              </nav>
              <div className="lsh-kicker">{isHi ? 'अंकशास्त्र · व्यक्तिगत विश्लेषण' : 'Numerology · Personal Pattern Analysis'}</div>
              <h1 className="lsh-title">{isHi ? 'आपका लो शू ग्रिड' : 'Your Lo Shu Grid'}</h1>
              <p className="lsh-subtitle">
                {isHi
                  ? 'आपकी जन्म तिथि में उपस्थित, दोहराए गए और अनुपस्थित अंकों का स्पष्ट दृश्य।'
                  : 'A visual reading of the numbers present, repeating and missing in your birth date.'}
              </p>
            </div>

            <div className="lsh-hero-plaque" aria-hidden="true">
              <div className="lsh-hero-plaque-in">
                {HERO_SQUARE.map((n) => (
                  <span key={n} className="lsh-hero-tile">{n}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Item Trust Strip */}
      <div className="lsh-trust-strip lsh-no-print">
        <div className="ts-wrap">
          <div className="lsh-trust-row">
            <span className="lsh-trust-item"><LotusFlourish size={20} /><span>{isHi ? 'निशुल्क उपयोग' : 'Free to use'}</span></span>
            <span className="lsh-trust-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M5 20a7 7 0 0 1 14 0" /></svg>
              <span>{isHi ? 'कोई साइन-अप नहीं' : 'No sign-up required'}</span>
            </span>
            <span className="lsh-trust-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
              <span>{isHi ? 'आपके डिवाइस पर ही' : 'Your details stay on this device'}</span>
            </span>
            <span className="lsh-trust-item">
              <LotusFlourish size={18} />
              <span>{isHi ? 'पारंपरिक लो शू विधि' : 'Traditional Lo Shu method'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Floating Rounded Analysed-Date Pill Card (Exact 1:1 V2!) */}
      <div className="lsh-date-pill-wrap lsh-no-print">
        <div className="ts-wrap">
          <div className="lsh-date-pill-bar">
            <div className="lsh-dp-group">
              <span className="lsh-dp-label">{isHi ? 'विश्लेषित जन्म तिथि' : 'Date of birth analysed'}</span>
              <span className="lsh-dp-sep" aria-hidden="true" />
              <span className="lsh-dp-val">
                <Calendar size={17} aria-hidden="true" />
                <strong>{formatReadableDate(parsedDate, isHi)}</strong>
              </span>
              <span className="lsh-dp-sep" aria-hidden="true" />
              <span className="lsh-dp-val">
                {isHi ? 'मूलांक:' : 'Mulank:'} <strong>{result.core.mulank}</strong>
              </span>
              <span className="lsh-dp-val">
                {isHi ? 'भाग्यांक:' : 'Bhagyank:'} <strong>{result.core.bhagyank}</strong>
              </span>
            </div>
            <Link href="/tools/lo-shu-grid" className="lsh-edit-pill">
              <Pencil size={14} aria-hidden="true" />
              <span>{isHi ? 'विवरण बदलें' : 'Edit details'}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Interactive Ornate Mughal 3×3 Grid + Clean Legend & Inspector (1:1 V2!) */}
      <section className="lsh-band" aria-labelledby="lsh-glance-h">
        <div className="ts-wrap">
          <div className="lsh-res-top">
            <div className="lsh-board-shell">
              <div className="lsh-board-bracket lsh-board-bracket--result">
                <span className="lsh-board-notch tl" aria-hidden="true" />
                <span className="lsh-board-notch tr" aria-hidden="true" />
                <span className="lsh-board-notch bl" aria-hidden="true" />
                <span className="lsh-board-notch br" aria-hidden="true" />
                <div className="lsh-board-grid">
                  {LOSHU_CELL_META.map((cell) => {
                    const count = cellCounts[cell.n] ?? 0;
                    const stateClass =
                      count === 0 ? 'is-missing' : count > 1 ? 'is-repeating' : 'is-present';
                    const isActive = activeNum === cell.n;
                    return (
                      <button
                        key={cell.n}
                        type="button"
                        onClick={() => setActiveNum(cell.n)}
                        className={`lsh-cell lsh-cell-btn ${stateClass}${isActive ? ' is-active' : ''}`}
                        aria-pressed={isActive}
                      >
                        <span className="lsh-cell-num-row">
                          <span className="lsh-cell-num">{cell.n}</span>
                          {count > 1 && <span className="lsh-cell-mult">×{count}</span>}
                        </span>
                        <span className="lsh-cell-area">{isHi ? cell.hi : cell.en}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lsh-res-side">
              <h2 id="lsh-glance-h">
                {isHi ? 'एक नज़र में आपका लो शू ग्रिड' : 'Your Lo Shu Grid at a Glance'}
              </h2>
              <p>
                {isHi
                  ? 'आपकी जन्म तिथि पर आधारित अंकशास्त्रीय पैटर्न, जो दिखाता है कौन-से अंक उपस्थित, दोहराए गए और अनुपस्थित हैं।'
                  : 'A numerological pattern based on your birth date, showing the numbers present, repeating and missing, and their influence across life areas.'}
              </p>

              <div className="lsh-legend">
                <div className="lsh-legend-item">
                  <span className="lsh-swatch present" aria-hidden="true" />
                  <span><strong>{isHi ? 'उपस्थित' : 'Present'}</strong><br />{isHi ? 'एक बार आता है' : 'Appears once'}</span>
                </div>
                <div className="lsh-legend-item">
                  <span className="lsh-swatch repeat" aria-hidden="true" />
                  <span><strong>{isHi ? 'दोहराया' : 'Repeating'}</strong><br />{isHi ? 'एक से अधिक बार' : 'Appears ×2+'}</span>
                </div>
                <div className="lsh-legend-item">
                  <span className="lsh-swatch missing" aria-hidden="true" />
                  <span><strong>{isHi ? 'अनुपस्थित' : 'Missing'}</strong><br />{isHi ? 'शामिल नहीं' : 'Not present'}</span>
                </div>
              </div>

              <div className="lsh-inspector" aria-live="polite">
                <div className="lsh-inspector-head">
                  <span className="lsh-inspector-num">{activeMeta.n}</span>
                  <h3 className="lsh-inspector-title">
                    {activeMeta.n} – {isHi ? activeMeta.hi : activeMeta.en}
                  </h3>
                  <span className={`lsh-inspector-badge${activeCount === 0 ? ' is-missing' : ''}`}>
                    {activeCount === 0
                      ? (isHi ? 'अनुपस्थित' : 'Missing')
                      : activeCount === 1
                      ? (isHi ? '1× उपस्थित' : 'Present ×1')
                      : (isHi ? `${activeCount}× दोहराया` : `Repeating ×${activeCount}`)}
                  </span>
                </div>
                <p style={{ fontSize: 13.5, lineHeight: 1.5, margin: 0, color: 'var(--vc-charcoal)' }}>
                  {isHi ? activeMeta.meaningHi : activeMeta.meaningEn}{' '}
                  {activeCount === 0 && activeRemedy && (
                    <strong style={{ color: 'var(--vc-oxblood)' }}>
                      {isHi ? 'उपाय: ' : 'Tip: '}
                      {isHi ? activeRemedy.remedies[0]?.hi : activeRemedy.remedies[0]?.en}
                    </strong>
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unified Pattern Overview Card + Present/Missing/Repeating Pills (1:1 V2!) */}
      <section className="lsh-band lsh-band--rule" aria-labelledby="lsh-overview-h">
        <div className="ts-wrap">
          <div className="lsh-sec-head">
            <span className="line" aria-hidden="true" />
            <span className="lsh-sec-lotus" aria-hidden="true"><LotusFlourish size={28} /></span>
            <h2 id="lsh-overview-h">{isHi ? 'आपके पैटर्न का सार' : 'Your Pattern Overview'}</h2>
            <span className="lsh-sec-lotus" aria-hidden="true"><LotusFlourish size={28} /></span>
            <span className="line r" aria-hidden="true" />
          </div>

          <div className="lsh-overview-frame">
            <div className="lsh-ov-col">
              <span className="lsh-gold-ico-circle" aria-hidden="true"><Trophy size={24} strokeWidth={1.7} /></span>
              <div>
                <h3>{isHi ? 'शक्ति' : 'Strength'}</h3>
                <p>
                  {result.arrows.present.length > 0
                    ? (isHi
                        ? `${result.arrows.present.length} पूर्ण शक्ति तीर सक्रिय हैं, जिनमें "${result.arrows.present[0].name.hi}" प्रमुख है।`
                        : `${result.arrows.present.length} strength arrow${result.arrows.present.length === 1 ? '' : 's'} active, led by ${result.arrows.present[0].name.en}.`)
                    : (isHi
                        ? 'संतुलित अंक वितरण आपको स्वाभाविक अनुकूलता प्रदान करता है।'
                        : 'A clear recurring pattern offers strong natural support across key areas.')}
                </p>
              </div>
            </div>
            <div className="lsh-ov-vdiv" aria-hidden="true" />
            <div className="lsh-ov-col">
              <span className="lsh-gold-ico-circle" aria-hidden="true"><Sprout size={24} strokeWidth={1.7} /></span>
              <div>
                <h3>{isHi ? 'विकास क्षेत्र' : 'Growth Area'}</h3>
                <p>
                  {result.grid.missingNumbers.length > 0
                    ? (isHi
                        ? `अनुपस्थित अंक (${result.grid.missingNumbers.join(', ')}) सचेत अभ्यास से संतुलन की दिशा दिखाते हैं।`
                        : `Missing numbers (${result.grid.missingNumbers.join(', ')}) indicate scope for greater balance and development.`)
                    : (isHi
                        ? 'सभी नौ अंक उपस्थित हैं — दुर्लभ संतुलन!'
                        : 'All nine numbers are active — a naturally balanced Lo Shu chart.')}
                </p>
              </div>
            </div>
            <div className="lsh-ov-vdiv" aria-hidden="true" />
            <div className="lsh-ov-col">
              <span className="lsh-gold-ico-circle" aria-hidden="true"><Target size={24} strokeWidth={1.7} /></span>
              <div>
                <h3>{isHi ? 'मुख्य संचालक' : 'Core Drivers'}</h3>
                <p>
                  {isHi
                    ? `मूलांक ${result.core.mulank} और भाग्यांक ${result.core.bhagyank} आपकी ग्रिड ऊर्जा का आधार हैं।`
                    : `Birth Number (Mulank ${result.core.mulank}) and Life Path (Bhagyank ${result.core.bhagyank}) anchor your grid energy.`}
                </p>
              </div>
            </div>
          </div>

          <div className="lsh-summary-3">
            <div className="lsh-sum-card">
              <LotusFlourish size={28} />
              <div>
                <small>{isHi ? 'उपस्थित अंक' : 'Present Numbers'}</small>
                <span className="lsh-sum-chip">{result.grid.presentNumbers.join(', ') || '—'}</span>
              </div>
            </div>
            <div className="lsh-sum-card">
              <div>
                <small>{isHi ? 'अनुपस्थित अंक' : 'Missing Numbers'}</small>
                <span className="lsh-sum-chip is-missing">{result.grid.missingNumbers.join(', ') || (isHi ? 'कोई नहीं' : 'None')}</span>
              </div>
            </div>
            <div className="lsh-sum-card">
              <RefreshCw size={22} color="#b08d57" aria-hidden="true" />
              <div>
                <small>{isHi ? 'दोहराए गए अंक' : 'Repeating Numbers'}</small>
                <span className="lsh-sum-chip">
                  {result.grid.repeatingNumbers.length
                    ? result.grid.repeatingNumbers.map((r) => `${r.number} (×${r.count})`).join(', ')
                    : (isHi ? 'कोई नहीं' : 'None')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Your Arrows (1:1 V2 Split Oxblood vs Warm Sand!) */}
      <section className="lsh-band lsh-band--rule" aria-labelledby="lsh-res-arrows-h">
        <div className="ts-wrap">
          <div className="lsh-sec-head">
            <span className="line" aria-hidden="true" />
            <span className="lsh-sec-lotus" aria-hidden="true"><LotusFlourish size={28} /></span>
            <h2 id="lsh-res-arrows-h">{isHi ? 'आपके तीर' : 'Your Arrows'}</h2>
            <span className="lsh-sec-lotus" aria-hidden="true"><LotusFlourish size={28} /></span>
            <span className="line r" aria-hidden="true" />
          </div>

          <div className="lsh-arrows-2">
            <div className="lsh-arrow-col">
              <div className="lsh-arrow-col-head">
                <LotusFlourish size={22} />
                <span>{isHi ? 'शक्ति के तीर' : 'Arrows of Strength'} ({result.arrows.present.length})</span>
              </div>
              <div className="lsh-arrow-list">
                {result.arrows.present.length === 0 ? (
                  <p style={{ margin: 0, fontSize: 13.5, color: 'var(--vc-stone-muted)' }}>
                    {isHi ? 'कोई पूर्ण शक्ति तीर नहीं बना।' : 'No full triple-digit strength arrow is formed.'}
                  </p>
                ) : (
                  result.arrows.present.map((arrow) => (
                    <div key={arrow.id} className="lsh-arrow-item">
                      <div className="lsh-triple" style={{ marginBottom: 0 }}>
                        {arrow.numbers.map((n, idx) => (
                          <React.Fragment key={n}>
                            {idx > 0 && <span className="lsh-triple-dash" />}
                            <span className="lsh-triple-dot">{n}</span>
                          </React.Fragment>
                        ))}
                      </div>
                      <div>
                        <h4>{isHi ? arrow.name.hi : arrow.name.en}</h4>
                        <p>{isHi ? arrow.description.hi : arrow.description.en}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="lsh-arrow-col">
              <div className="lsh-arrow-col-head is-missing">
                <LotusFlourish size={22} />
                <span>{isHi ? 'अनुपस्थित तीर' : 'Missing Arrows'} ({result.arrows.missing.length})</span>
              </div>
              <div className="lsh-arrow-list">
                {result.arrows.missing.length === 0 ? (
                  <p style={{ margin: 0, fontSize: 13.5, color: 'var(--vc-stone-muted)' }}>
                    {isHi ? 'कोई भी पूरा तीर अनुपस्थित नहीं है।' : 'No full triple-digit missing arrow appears in your grid.'}
                  </p>
                ) : (
                  result.arrows.missing.map((arrow) => (
                    <div key={arrow.id} className="lsh-arrow-item">
                      <div className="lsh-triple" style={{ marginBottom: 0 }}>
                        {arrow.numbers.map((n, idx) => (
                          <React.Fragment key={n}>
                            {idx > 0 && <span className="lsh-triple-dash" />}
                            <span className="lsh-triple-dot is-missing">{n}</span>
                          </React.Fragment>
                        ))}
                      </div>
                      <div>
                        <h4>{isHi ? arrow.name.hi : arrow.name.en}</h4>
                        <p>{isHi ? arrow.description.hi : arrow.description.en}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plane Analysis w/ Exact Brain / Heart / Gear Icons (1:1 V2!) */}
      <section className="lsh-band lsh-band--rule" aria-labelledby="lsh-planes-h">
        <div className="ts-wrap">
          <div className="lsh-sec-head">
            <span className="line" aria-hidden="true" />
            <span className="lsh-sec-lotus" aria-hidden="true"><LotusFlourish size={28} /></span>
            <h2 id="lsh-planes-h">{isHi ? 'तीन तलों का विश्लेषण' : 'Plane Analysis'}</h2>
            <span className="lsh-sec-lotus" aria-hidden="true"><LotusFlourish size={28} /></span>
            <span className="line r" aria-hidden="true" />
          </div>

          <div className="lsh-planes-3">
            {planes.map(({ key, icon: Icon, data }) => {
              const status =
                data.strength >= 80
                  ? { en: 'Strong', hi: 'मज़बूत', strong: true }
                  : data.strength >= 50
                  ? { en: 'Balanced', hi: 'संतुलित', strong: false }
                  : { en: 'Needs Support', hi: 'सहायता अपेक्षित', strong: false };
              return (
                <div key={key} className="lsh-plane-card">
                  <div className="lsh-plane-head">
                    <span className="lsh-plane-title">
                      <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
                      <h3>{isHi ? data.name.hi : data.name.en}</h3>
                    </span>
                    <span className={`lsh-status-pill${status.strong ? ' is-strong' : ''}`}>
                      {isHi ? status.hi : status.en}
                    </span>
                  </div>
                  <div className="lsh-bar-row">
                    <div className="lsh-bar-track">
                      <div className="lsh-bar-fill" style={{ width: `${data.strength}%` }} />
                    </div>
                    <span className="lsh-bar-pct">{data.strength}%</span>
                  </div>
                  <p>{isHi ? data.description.hi : data.description.en}</p>
                  <div className="lsh-plane-meta">
                    <span>{isHi ? 'अंक:' : 'Numbers:'} {data.numbers.join(', ')}</span>
                    <span>{isHi ? 'उपस्थित:' : 'Present:'} {data.present.length} of 3</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sleek Unified Recommended Remedies Table (1:1 V1 Reading PNG!) */}
      {result.remedies.length > 0 && (
        <section className="lsh-band lsh-band--rule" aria-labelledby="lsh-rem-h">
          <div className="ts-wrap">
            <div className="lsh-rem-layout">
              <div className="lsh-rem-lead">
                <h2 id="lsh-rem-h">{isHi ? 'अनुपस्थित अंकों\nके सरल उपाय' : 'Recommended Remedies'}</h2>
                <LotusFlourish size={28} />
                <p>
                  {isHi
                    ? 'आपके ग्रिड में अनुपस्थित अंकों के संतुलन हेतु पारंपरिक सुझाव।'
                    : 'Traditional numerology guidance to bring balance for the missing numbers in your grid.'}
                </p>
              </div>
              <div className="lsh-rem-table">
                {result.remedies.map((rem) => (
                  <div key={rem.number} className="lsh-rem-row">
                    <span className="lsh-rem-num">{rem.number}</span>
                    <span className="lsh-rem-col">
                      <span
                        className="lsh-rem-dot"
                        style={{ background: REMEDY_SWATCH[rem.number] ?? '#d7bd91' }}
                        aria-hidden="true"
                      />
                      <span>{isHi ? rem.colors.hi : rem.colors.en}</span>
                    </span>
                    <p className="lsh-rem-text">
                      <strong>{isHi ? 'उपाय:' : 'Remedy:'}</strong>{' '}
                      {rem.remedies.map((item) => (isHi ? item.hi : item.en)).join(' · ')}
                    </p>
                  </div>
                ))}
                <div className="lsh-rem-note">
                  <span className="lsh-info-ring" aria-hidden="true">i</span>
                  <span>
                    {isHi
                      ? 'ये व्यक्तिगत चिंतन हेतु पारंपरिक सुझाव हैं, किसी निश्चित परिणाम की गारंटी नहीं।'
                      : 'These are traditional numerology suggestions for personal reflection and self-improvement, not guaranteed outcomes.'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Action Strip w/ Crown Header (1:1 V2!) */}
      <section className="lsh-band lsh-band--rule lsh-no-print">
        <div className="ts-wrap">
          <div className="lsh-sec-head" style={{ marginBottom: 18 }}>
            <span className="line" aria-hidden="true" />
            <span className="lsh-sec-lotus" aria-hidden="true"><LotusFlourish size={26} /></span>
            <h2 style={{ fontSize: 'clamp(24px, 2.5vw, 32px)' }}>
              {isHi ? 'आगे और जानें' : 'Explore your pattern further'}
            </h2>
            <span className="lsh-sec-lotus" aria-hidden="true"><LotusFlourish size={26} /></span>
            <span className="line r" aria-hidden="true" />
          </div>
          <div className="lsh-action-strip">
            <Link href="/tools/lo-shu-grid" className="lsh-act-pill">
              <Pencil size={15} aria-hidden="true" />
              <span>{isHi ? 'जन्म तिथि बदलें' : 'Edit date of birth'}</span>
            </Link>
            <Link
              href="/tools/lo-shu-grid"
              className="lsh-act-pill lsh-act-pill--dark"
              onClick={() => clearToolInputs(TOOL_SLUG)}
            >
              <RefreshCw size={15} aria-hidden="true" />
              <span>{isHi ? 'अन्य तिथि जाँचें' : 'Check another date'}</span>
            </Link>
            <button
              type="button"
              className="lsh-act-pill"
              onClick={() => typeof window !== 'undefined' && window.print()}
            >
              <Download size={15} aria-hidden="true" />
              <span>{isHi ? 'PDF डाउनलोड करें' : 'Download PDF'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Locked Component 01: Share Result (Mode 2 — never leaks birth date!) */}
      <div className="lsh-no-print">
        <ShareToolOrResult
          mode="result"
          heading={isHi ? 'यह परिणाम साझा करें' : 'Share your result'}
          subtitle={
            isHi
              ? 'साझा लिंक हमेशा टूल पेज खोलता है — आपकी जन्म तिथि कभी साझा नहीं होती।'
              : 'Shared links always open the tool page — your birth date is never included.'
          }
          cardEyebrow="Lo Shu Grid"
          cardTitle={
            isHi
              ? `${result.grid.presentNumbers.length} उपस्थित अंक · ${result.arrows.present.length} शक्ति तीर`
              : `${result.grid.presentNumbers.length} Present · ${result.arrows.present.length} Arrows`
          }
          cardOgeeValue={String(result.core.mulank)}
          cardSub={isHi ? `मूलांक ${result.core.mulank} · भाग्यांक ${result.core.bhagyank}` : `Mulank ${result.core.mulank} · Bhagyank ${result.core.bhagyank}`}
          cardImageSrc="/images/dynamic/tools/lo-shu-grid/hero-wide.webp"
          shareUrl={toolUrl}
          shareText={shareHeadline}
          labels={{
            copy: isHi ? 'लिंक कॉपी' : 'Copy link',
            copied: isHi ? 'कॉपी हो गया' : 'Copied!',
            whatsapp: 'WhatsApp',
            facebook: 'Facebook',
            pinterest: 'Pinterest',
            email: isHi ? 'ईमेल' : 'Email',
            nativeShare: isHi ? 'साझा करें' : 'Share',
          }}
        />
      </div>

      {/* Locked Component 07: Continue Your Exploration */}
      <div className="lsh-no-print">
        <EcosystemPlacements slug="lo-shu-grid" locale={locale} context="lo-shu-grid" />
        <ContinueExploration
          heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'}
          subtitle={
            isHi
              ? 'ये चुने हुए टूल्स आपके लो शू ग्रिड विश्लेषण को और पूर्ण बनाते हैं।'
              : 'These carefully selected tools complement your Lo Shu Grid reading.'
          }
          variant="four-up"
          items={[
            {
              id: 'life-path-number',
              name: isHi ? 'मूलांक व भाग्यांक' : 'Life Path Number',
              description: isHi ? 'जन्म तिथि से जीवन के मुख्य मार्ग को समझें।' : 'Uncover the core themes woven into your birth date.',
              categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
              inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
              imageSrc: '/images/dynamic/tools/life-path-number/hero.webp',
              href: isHi ? '/hi/tools/life-path-number' : '/tools/life-path-number',
            },
            {
              id: 'lucky-vehicle-number',
              name: isHi ? 'शुभ वाहन नंबर' : 'Lucky Vehicle Number',
              description: isHi ? 'अपनी वाहन प्लेट का अंकशास्त्रीय अर्थ जानें।' : 'Check your vehicle plate number and ruling planet.',
              categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
              inputLabel: isHi ? 'इनपुट: वाहन नंबर' : 'Input: Vehicle Plate',
              imageSrc: '/images/dynamic/tools/vehicle/hero.webp',
              href: isHi ? '/hi/tools/lucky-vehicle-number' : '/tools/lucky-vehicle-number',
            },
            {
              id: 'lucky-mobile-number',
              name: isHi ? 'शुभ मोबाइल नंबर' : 'Lucky Mobile Number',
              description: isHi ? 'अपने मोबाइल नंबर की ऊर्जा और संतुलन जानें।' : 'Check your mobile number alignment and themes.',
              categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
              inputLabel: isHi ? 'इनपुट: मोबाइल नंबर' : 'Input: Mobile Number',
              imageSrc: '/images/dynamic/tools/lucky-mobile-number/hero.webp',
              href: isHi ? '/hi/tools/lucky-mobile-number' : '/tools/lucky-mobile-number',
            },
            {
              id: 'house-number',
              name: isHi ? 'मकान नंबर जांच' : 'House Number Check',
              description: isHi ? 'अपने घर के नंबर का संतुलन समझें।' : 'Explore the numerology harmony of your address.',
              categoryLabel: isHi ? 'श्रेणी: वास्तु' : 'Category: Vastu',
              inputLabel: isHi ? 'इनपुट: मकान नंबर' : 'Input: House Number',
              imageSrc: '/images/dynamic/reusable/related/vastu-compass.webp',
              href: isHi ? '/hi/tools/house-number' : '/tools/house-number',
            },
          ]}
          exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
          allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
          allToolsHref={isHi ? '/hi/tools' : '/tools'}
        />
      </div>

      {/* Locked Component 09: Legal Disclaimer */}
      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस पठन के बारे में एक नोट' : 'A Note on This Reading'}
        body={
          isHi
            ? 'यह जानकारी केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये गणनाएँ प्राचीन परंपराओं पर आधारित हैं और पेशेवर सलाह का स्थान नहीं लेतीं। महत्वपूर्ण निर्णय योग्य विशेषज्ञ की सलाह से लें।'
            : 'For educational and informational purposes only. These calculations are based on ancient traditions and should not replace professional advice. Consult qualified experts for important life decisions.'
        }
        linkLabel={isHi ? 'हमारा पूरा अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
