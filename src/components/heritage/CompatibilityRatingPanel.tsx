import React from 'react';
import { LotusFlourish } from './HeritageOrnaments';

export interface RatingReasonRow {
  badge: string;
  text: string;
}

export interface CompatibilityRatingPanelProps {
  heading: string;
  level: string;
  points?: number;
  total?: number;
  pointsLabel?: string;
  reasons: RatingReasonRow[];
  noDobPrompt?: string;
  footerNote: string;
}

function ScallopBadge10() {
  return (
    <svg className="bg" viewBox="0 0 56 56" aria-hidden="true">
      <path d="M28 2 C32 7, 36 8, 41 7 C44 11, 46 15, 49 18 C48 23, 50 26, 54 28 C50 30, 48 33, 49 38 C46 41, 44 45, 41 49 C36 48, 32 49, 28 54 C24 49, 20 48, 15 49 C12 45, 10 41, 7 38 C8 33, 6 30, 2 28 C6 26, 8 23, 7 18 C10 15, 12 11, 15 7 C20 8, 24 7, 28 2 Z" fill="#f5ebd6" stroke="#c8a76d" strokeWidth="1.45" strokeLinejoin="round" />
      <path d="M28 7 C31 11, 35 12, 39 11 C41 14, 43 17, 45 20 C44 24, 46 26, 49 28 C46 30, 44 32, 45 36 C43 39, 41 42, 39 45 C35 44, 31 45, 28 49 C25 45, 21 44, 17 45 C15 42, 13 39, 11 36 C12 32, 10 30, 7 28 C10 26, 12 24, 11 20 C13 17, 15 14, 17 11 C21 12, 25 11, 28 7 Z" fill="none" stroke="rgba(176,141,87,0.42)" strokeWidth="0.9" />
    </svg>
  );
}

export function CompatibilityRatingPanel({
  heading,
  level,
  points,
  total,
  pointsLabel,
  reasons,
  noDobPrompt,
  footerNote,
}: CompatibilityRatingPanelProps) {
  const displayPoints =
    pointsLabel ?? (typeof points === 'number' && typeof total === 'number' ? `${points} of ${total}` : undefined);
  const isLong = level.trim().length >= 9;

  return (
    <section className="vccrt-band" aria-label={heading}>
      <img className="vccrt-leaves-tl" src="/images/dynamic/accents/botanical-leaves.webp" alt="" aria-hidden="true" loading="lazy" />

      <div className="vccrt-inner">
        <div className="vccrt-top-orn" aria-hidden="true">
          <span className="line" />
          <LotusFlourish size={38} />
          <span className="line r" />
        </div>

        <div className="vccrt-frame-wrap">
          <div className="vccrt-title-wrap">
            <span className="vccrt-top-seg l" aria-hidden="true" />
            <h2 className="vccrt-title">{heading}</h2>
            <span className="vccrt-top-seg r" aria-hidden="true" />
          </div>

          <div className="vccrt-card">
            <img className="vccrt-bg-pillar" src="/images/dynamic/accents/sandstone-arch.webp" alt="" aria-hidden="true" loading="lazy" />
            <img className="vccrt-bg-diya" src="/images/dynamic/accents/diya-lotus.webp" alt="" aria-hidden="true" loading="lazy" />

            <div className="vccrt-grid">
              <div className="vccrt-seal-stage">
                <img className="vccrt-mandala-halo" src="/assets/header-footer/floral-mandala-left.webp" alt="" aria-hidden="true" loading="lazy" />
                <div className="vccrt-seal">
                  <svg className="bg" viewBox="0 0 300 248" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="crtOxbloodGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#602328" />
                        <stop offset="55%" stopColor="#432326" />
                        <stop offset="100%" stopColor="#251012" />
                      </linearGradient>
                    </defs>
                    <path d="M150 6 C168 22, 186 26, 214 26 C248 26, 266 48, 270 76 C274 96, 282 112, 294 124 C282 136, 274 152, 270 172 C266 200, 248 222, 214 222 C186 222, 168 226, 150 242 C132 226, 114 222, 86 222 C52 222, 34 200, 30 172 C26 152, 18 136, 6 124 C18 112, 26 96, 30 76 C34 48, 52 26, 86 26 C114 26, 132 22, 150 6 Z" fill="url(#crtOxbloodGrad)" stroke="#dfbe83" strokeWidth="3.2" strokeLinejoin="round" />
                    <path d="M150 18 C166 32, 183 36, 211 36 C240 36, 256 55, 260 80 C263 98, 270 113, 281 124 C270 135, 263 150, 260 168 C256 193, 240 212, 211 212 C183 212, 166 216, 150 230 C134 216, 117 212, 89 212 C60 212, 44 193, 40 168 C37 150, 30 135, 19 124 C30 113, 37 98, 40 80 C44 55, 60 36, 89 36 C117 36, 134 32, 150 18 Z" fill="none" stroke="#b08d57" strokeWidth="1.2" opacity="0.72" strokeLinejoin="round" />
                  </svg>
                  <div className="vccrt-seal-copy">
                    <span className="vccrt-seal-lotus" aria-hidden="true">
                      <LotusFlourish size={38} />
                    </span>
                    <div className={`vccrt-seal-level${isLong ? ' is-long' : ''}`}>{level}</div>
                    {displayPoints ? (
                      <div className="vccrt-score-row">
                        <span className="vccrt-score-arrow" aria-hidden="true">→</span>
                        <span className="vccrt-score-pill">{displayPoints}</span>
                        <span className="vccrt-score-arrow" aria-hidden="true">←</span>
                      </div>
                    ) : noDobPrompt ? (
                      <p style={{ fontSize: 12.5, margin: '6px 0 0', color: 'var(--vc-antique-gold)' }}>{noDobPrompt}</p>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="vccrt-vdiv" aria-hidden="true" />

              <ul className="vccrt-reasons">
                {reasons.map((r) => (
                  <li key={r.text} className="vccrt-reason-row">
                    <span className="vccrt-badge" aria-hidden="true">
                      <ScallopBadge10 />
                      <span className="vccrt-badge-inner">{r.badge}</span>
                    </span>
                    <span className="vccrt-row-sep" aria-hidden="true" />
                    <p className="vccrt-row-text">{r.text}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="vccrt-foot">
              <span className="line" aria-hidden="true" />
              <span className="vccrt-foot-lotus" aria-hidden="true"><LotusFlourish size={34} /></span>
              <span className="vccrt-motto-pill">{footerNote}</span>
              <span className="vccrt-foot-lotus" aria-hidden="true"><LotusFlourish size={34} /></span>
              <span className="line r" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
