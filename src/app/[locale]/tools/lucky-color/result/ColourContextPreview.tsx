'use client';

import React, { useMemo, useState } from 'react';
import type { ColorInfo } from '@/lib/numerology/lucky-color';

type SceneKey = 'wardrobe' | 'room' | 'brand';

function isLightHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) > 165;
}

interface Props {
  locale: 'en' | 'hi';
  primaryColors: ColorInfo[];
  secondaryColors: ColorInfo[];
  powerColor: ColorInfo;
  fullName: string;
  rulingPlanet: string;
}

export function ColourContextPreview({
  locale,
  primaryColors,
  secondaryColors,
  powerColor,
  fullName,
  rulingPlanet,
}: Props) {
  const isHi = locale === 'hi';
  const palette = useMemo(() => {
    const seen = new Set<string>();
    const out: Array<ColorInfo & { group: string }> = [];
    const push = (c: ColorInfo, group: string) => {
      if (seen.has(c.hex + c.name.en)) return;
      seen.add(c.hex + c.name.en);
      out.push({ ...c, group });
    };
    primaryColors.forEach((c) => push(c, isHi ? 'प्राथमिक' : 'Primary'));
    push(powerColor, isHi ? 'पावर रंग' : 'Power Year');
    secondaryColors.slice(0, 3).forEach((c) => push(c, isHi ? 'द्वितीयक' : 'Secondary'));
    return out;
  }, [primaryColors, secondaryColors, powerColor, isHi]);

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [scene, setScene] = useState<SceneKey>('wardrobe');
  const active = palette[selectedIdx] ?? palette[0];
  if (!active) return null;

  const lightBg = isLightHex(active.hex);
  const inkOnColor = lightBg ? '#2b0d10' : '#fcf6ea';
  const subInkOnColor = lightBg ? '#5c3c31' : '#f0e2c6';
  const accentStroke = lightBg ? 'rgba(67, 35, 38, 0.34)' : 'rgba(240, 215, 160, 0.58)';

  const tabs: Array<{ key: SceneKey; label: string }> = [
    { key: 'wardrobe', label: isHi ? 'पहनावा (Wardrobe)' : 'Wardrobe' },
    { key: 'room', label: isHi ? 'कक्ष सजावट (Room)' : 'Room Accent' },
    { key: 'brand', label: isHi ? 'ब्रांड कार्ड (Brand)' : 'Brand Card' },
  ];

  return (
    <section className="lc-band" aria-labelledby="lc-ctx-h">
      <div className="lc-in">
        <div className="lc-sec-head">
          <span className="ln" aria-hidden="true" />
          <h2 id="lc-ctx-h">{isHi ? 'अपने रंगों को व्यवहार में देखें' : 'See Your Colours in Context'}</h2>
          <span className="ln r" aria-hidden="true" />
        </div>
        <p className="lc-sec-sub">
          {isHi
            ? 'नीचे से कोई भी शुभ रंग चुनें और देखें कि वह पहनावे, कमरे की दीवार और ब्रांड कार्ड पर कैसा दिखेगा।'
            : 'Tap any shade from your calculated palette below to preview how it pairs across attire, home interiors, and stationery.'}
        </p>

        {/* Swatch selector row */}
        <div className="lc-ctx-swatches" role="radiogroup" aria-label={isHi ? 'रंग चुनें' : 'Select a colour to preview'}>
          {palette.map((c, idx) => {
            const isSel = idx === selectedIdx;
            return (
              <button
                key={`${c.group}-${c.name.en}`}
                type="button"
                role="radio"
                aria-checked={isSel}
                className={`lc-ctx-pill${isSel ? ' is-active' : ''}`}
                onClick={() => setSelectedIdx(idx)}
              >
                <span className="lc-ctx-dot" style={{ backgroundColor: c.hex }} aria-hidden="true" />
                <span>{c.name[locale]}</span>
                <span className="lc-ctx-group">{c.group}</span>
              </button>
            );
          })}
        </div>

        {/* Scene tabs */}
        <div className="lc-ctx-tabs" role="tablist" aria-label={isHi ? 'दृश्य चुनें' : 'Preview scene'}>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={scene === tab.key}
              className={`lc-ctx-tab${scene === tab.key ? ' is-active' : ''}`}
              onClick={() => setScene(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Preview Stage */}
        <div className="lc-ctx-stage">
          <div className="lc-ctx-canvas" role="tabpanel">
            {scene === 'wardrobe' && (
              <svg viewBox="0 0 360 220" width="100%" height="220" role="img" aria-label={isHi ? 'कुर्ता व दुपट्टा पूर्वावलोकन' : 'Kurta and stole colour preview'}>
                <rect x="0" y="0" width="360" height="220" rx="16" fill="#f3e9d8" />
                <rect x="14" y="14" width="332" height="192" rx="12" fill="none" stroke="rgba(176,141,87,0.38)" strokeWidth="1.2" />
                {/* Tailored kurta silhouette */}
                <path
                  d="M145 46 L180 56 L215 46 L252 68 L266 138 L242 142 L232 96 L232 194 L128 194 L128 96 L118 142 L94 138 L108 68 Z"
                  fill={active.hex}
                  stroke={accentStroke}
                  strokeWidth="2"
                />
                {/* Mandarin collar & placket */}
                <path d="M164 51 L180 62 L196 51" fill="none" stroke={accentStroke} strokeWidth="2.4" />
                <line x1="180" y1="62" x2="180" y2="118" stroke={accentStroke} strokeWidth="2" />
                <circle cx="180" cy="76" r="2.2" fill="#dfbe83" />
                <circle cx="180" cy="92" r="2.2" fill="#dfbe83" />
                <circle cx="180" cy="108" r="2.2" fill="#dfbe83" />
                {/* Ivory stole */}
                <path d="M148 56 Q138 118 140 192 L156 192 Q156 122 162 60 Z" fill="#fcf8f0" stroke="rgba(176,141,87,0.55)" strokeWidth="1.2" />
                {/* Gold hem border */}
                <line x1="128" y1="186" x2="232" y2="186" stroke="#dfbe83" strokeWidth="3" />
                <text x="180" y="34" textAnchor="middle" fill="#432326" fontSize="11" fontWeight="700" letterSpacing="1.6">
                  {isHi ? 'पारंपरिक वस्त्र संयोजन' : 'KURTA & IVORY STOLE'}
                </text>
              </svg>
            )}

            {scene === 'room' && (
              <svg viewBox="0 0 360 220" width="100%" height="220" role="img" aria-label={isHi ? 'कक्ष दीवार व कुशन पूर्वावलोकन' : 'Room accent wall and cushion preview'}>
                <rect x="0" y="0" width="360" height="156" rx="16" fill={active.hex} />
                <rect x="0" y="156" width="360" height="64" fill="#d9c6a5" />
                <line x1="0" y1="156" x2="360" y2="156" stroke="#b08d57" strokeWidth="2" />
                {/* Framed wall art */}
                <rect x="132" y="24" width="96" height="72" rx="4" fill="#fcf8f0" stroke="#b08d57" strokeWidth="3" />
                <circle cx="180" cy="60" r="20" fill="none" stroke={active.hex} strokeWidth="2.5" opacity="0.85" />
                <circle cx="180" cy="60" r="7" fill="#dfbe83" />
                {/* Sofa silhouette */}
                <rect x="74" y="114" width="212" height="58" rx="10" fill="#f7efe1" stroke="rgba(102,77,39,0.35)" strokeWidth="1.5" />
                <rect x="64" y="130" width="22" height="48" rx="6" fill="#ede0c8" stroke="rgba(102,77,39,0.3)" strokeWidth="1.2" />
                <rect x="274" y="130" width="22" height="48" rx="6" fill="#ede0c8" stroke="rgba(102,77,39,0.3)" strokeWidth="1.2" />
                {/* Accent cushions */}
                <rect x="94" y="124" width="36" height="32" rx="6" fill={active.hex} stroke={accentStroke} strokeWidth="1.5" />
                <rect x="230" y="124" width="36" height="32" rx="6" fill="#dfbe83" stroke="rgba(102,77,39,0.32)" strokeWidth="1.2" />
                {/* Warm brass floor lamp */}
                <line x1="316" y1="68" x2="316" y2="180" stroke="#8a6835" strokeWidth="2.5" />
                <ellipse cx="316" cy="182" rx="14" ry="4" fill="#8a6835" />
                <path d="M298 68 L334 68 L326 42 L306 42 Z" fill="#fcf3df" stroke="#b08d57" strokeWidth="1.5" />
                <text x="180" y="200" textAnchor="middle" fill="#432326" fontSize="11" fontWeight="700" letterSpacing="1.6">
                  {isHi ? 'एक्सेंट दीवार और कुशन संयोजन' : 'ACCENT WALL & CUSHIONS'}
                </text>
              </svg>
            )}

            {scene === 'brand' && (
              <div
                className="lc-ctx-bizcard"
                style={{
                  backgroundColor: active.hex,
                  color: inkOnColor,
                  borderColor: accentStroke,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: subInkOnColor }}>
                    {rulingPlanet}
                  </span>
                  <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: 11, fontWeight: 700, color: subInkOnColor }}>
                    {active.hex.toUpperCase()}
                  </span>
                </div>
                <div style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 28, fontWeight: 700, lineHeight: 1.08 }}>
                  {fullName}
                </div>
                <div style={{ borderTop: `1px solid ${accentStroke}`, paddingTop: 10, fontSize: 12, color: subInkOnColor }}>
                  {active.name[locale]} · {active.chakra[locale]}
                </div>
              </div>
            )}
          </div>

          <div className="lc-ctx-info">
            <span className="lc-tag">{active.group}</span>
            <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 30, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '4px 0 6px' }}>
              {active.name[locale]} <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: 15, color: 'var(--vc-gold-aa)' }}>({active.hex})</span>
            </h3>
            <p style={{ margin: '0 0 12px', fontSize: 14.5, lineHeight: 1.56, color: 'var(--vc-charcoal)' }}>
              {active.meaning[locale]}
            </p>
            <div style={{ fontSize: 13, color: 'var(--vc-espresso)', display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div><strong>{isHi ? 'सुझाया गया संयोजन: ' : 'Heritage pairing: '}</strong>{isHi ? 'आइवरी / क्रीम और हल्का सुनहरा स्पर्श।' : 'Pair with warm ivory, cream linen, and brushed gold accents.'}</div>
              <div><strong>{isHi ? 'चक्र संबंध: ' : 'Chakra link: '}</strong>{active.chakra[locale]}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
