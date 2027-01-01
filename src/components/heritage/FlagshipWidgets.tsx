'use client';

import React from 'react';

/**
 * Flagship Heritage Noir Data-Viz & Editorial Primitives
 * Breaks box-in-box-in-box monotony across all 51 tools with:
 * - RadialGauge: crisp SVG circular score ring (e.g. 10.6/13, 82%, 28/36, 4/5)
 * - StrengthMeter: segmented brass/emerald/oxblood progress rail with dot marker
 * - BrassTimeline: vertical connected rail with glowing brass nodes (zero plain box stacking)
 * - OpenRowList: borderless editorial index list (01/02/03) with hairline gold dividers
 */

export function RadialGauge({
  value,
  max,
  label,
  sublabel,
  size = 148,
  tone = 'emerald',
}: {
  value: number;
  max: number;
  label: string;
  sublabel?: string;
  size?: number;
  tone?: 'emerald' | 'gold' | 'oxblood' | 'slate';
}) {
  const pct = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
  const stroke = 11;
  const r = (size - stroke - 10) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  const colors = {
    emerald: ['#2b6b54', '#7ed4ad'],
    gold: ['#c99e56', '#fff0c6'],
    oxblood: ['#7a2530', '#f0cf92'],
    slate: ['#36506e', '#c9dcf2'],
  }[tone];
  const gradId = `fg-rg-${tone}-${size}-${Math.round(pct)}`;

  return (
    <div className="fg-gauge" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-label={`${label}: ${value} of ${max}`}>
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors[0]} />
            <stop offset="100%" stopColor={colors[1]} />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r + 4}
          fill="none"
          stroke="rgba(223,190,131,0.22)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(255,248,230,0.12)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: 'stroke-dashoffset 600ms cubic-bezier(0.22,1,0.36,1)' }}
        />
      </svg>
      <div className="fg-gauge-in">
        <strong>{label}</strong>
        {sublabel && <span>{sublabel}</span>}
      </div>
    </div>
  );
}

export function StrengthMeter({
  pct,
  leftLabel,
  rightLabel,
  tone = 'gold',
}: {
  pct: number;
  leftLabel: string;
  rightLabel?: string;
  tone?: 'emerald' | 'gold' | 'warn' | 'slate';
}) {
  const clamped = Math.max(4, Math.min(100, pct));
  return (
    <div className="fg-meter">
      <div className="fg-meter-top">
        <span>{leftLabel}</span>
        {rightLabel && <strong>{rightLabel}</strong>}
      </div>
      <div className="fg-meter-track">
        <div className={`fg-meter-fill fg-meter-fill--${tone}`} style={{ width: `${clamped}%` }} />
        <span className={`fg-meter-dot fg-meter-dot--${tone}`} style={{ left: `${clamped}%` }} aria-hidden="true" />
      </div>
    </div>
  );
}

export function StatusDot({
  tone,
  label,
}: {
  tone: 'good' | 'mixed' | 'warn' | 'gold';
  label: string;
}) {
  return (
    <span className={`fg-dot-pill fg-dot-pill--${tone}`}>
      <span className="fg-dot" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export interface TimelineEntry {
  eyebrow: string;
  title: string;
  detail?: string;
  badge?: string;
  tone?: 'emerald' | 'gold' | 'dark' | 'warn';
  imageSrc?: string;
}

export function BrassTimeline({ items }: { items: TimelineEntry[] }) {
  return (
    <div className="fg-timeline">
      {items.map((item, i) => (
        <div key={i} className={`fg-tl-item fg-tl-item--${item.tone ?? 'gold'}`}>
          <div className="fg-tl-rail" aria-hidden="true">
            <span className="fg-tl-node">
              {item.imageSrc ? (
                <img src={item.imageSrc} alt="" />
              ) : (
                <span className="fg-tl-pip" />
              )}
            </span>
          </div>
          <div className="fg-tl-body">
            <div className="fg-tl-head">
              <span className="fg-tl-eye">{item.eyebrow}</span>
              {item.badge && <span className="fg-tl-badge">{item.badge}</span>}
            </div>
            <h3 className="fg-tl-title">{item.title}</h3>
            {item.detail && <p className="fg-tl-detail">{item.detail}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

export function OpenEditorialList({
  items,
  tone = 'gold',
}: {
  items: Array<{ title: string; detail?: string }>;
  tone?: 'good' | 'warn' | 'gold';
}) {
  return (
    <ol className={`fg-open-list fg-open-list--${tone}`}>
      {items.map((it, i) => (
        <li key={i}>
          <span className="fg-open-num">{String(i + 1).padStart(2, '0')}</span>
          <div className="fg-open-copy">
            <strong>{it.title}</strong>
            {it.detail && <span>{it.detail}</span>}
          </div>
        </li>
      ))}
    </ol>
  );
}
