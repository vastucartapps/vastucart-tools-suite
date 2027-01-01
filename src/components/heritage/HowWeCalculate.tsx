import React from 'react';
import { LotusFlourish } from './HeritageOrnaments';

export interface CalcStep {
  number: string;
  title: string;
  description: string;
  visual?: React.ReactNode;
}

export interface SourceCitation {
  work: string;
  author: string;
  year: string;
  chapter: string;
  usage: string;
  href?: string;
}

export interface HowWeCalculateProps {
  heading: string;
  subtitle: string;
  steps: [CalcStep, CalcStep, CalcStep] | CalcStep[];
  considersHeading: string;
  considers: string[];
  limitationsLabel: string;
  limitationsText: string;
  methodLinkLabel?: string;
  methodLinkHref?: string;
  sourcesSummary?: string;
  sources?: SourceCitation[];
  /** Optional sample visual helpers matching approved 02-how-we-calculate.html */
  samplePlate?: string;
  sampleTiles?: { ch: string; val: number }[];
  sampleCoreNumber?: string;
}

function reduceSteps(total: number): string[] {
  const steps: string[] = [];
  let cur = total;
  while (cur > 9 && cur !== 11 && cur !== 22 && cur !== 33) {
    const digits = String(cur).split('').map(Number);
    const next = digits.reduce((a, b) => a + b, 0);
    steps.push(`${digits.join(' + ')} = ${next}`);
    cur = next;
  }
  return steps;
}

export function HowWeCalculate({
  heading,
  subtitle,
  steps,
  considersHeading,
  considers,
  limitationsLabel,
  limitationsText,
  methodLinkLabel,
  methodLinkHref,
  sourcesSummary,
  sources = [],
  samplePlate,
  sampleTiles,
  sampleCoreNumber,
}: HowWeCalculateProps) {
  const sum = sampleTiles ? sampleTiles.reduce((a, b) => a + b.val, 0) : 0;
  const intermediate = sampleTiles ? reduceSteps(sum) : [];

  return (
    <section className="vchwc-band" aria-label={heading}>
      <img className="vchwc-pillar-l" src="/images/dynamic/accents/sandstone-arch.webp" alt="" aria-hidden="true" loading="lazy" />
      <img className="vchwc-leaves-l" src="/images/dynamic/accents/botanical-leaves-alpha.webp" alt="" aria-hidden="true" loading="lazy" />
      <img className="vchwc-pavilion-r" src="/images/dynamic/accents/temple-pavilion-alpha.webp" alt="" aria-hidden="true" loading="lazy" />

      <div className="vchwc-inner">
        <div className="vchwc-head">
          <h2 className="vchwc-title">{heading}</h2>
          <div className="vchwc-orn" aria-hidden="true">
            <span className="line" />
            <LotusFlourish size={36} />
            <span className="line r" />
          </div>
          <p className="vchwc-sub">{subtitle}</p>
        </div>

        <div className="vchwc-grid">
          {steps.slice(0, 3).map((step, i) => (
            <React.Fragment key={step.number + step.title}>
              {i > 0 && <div className="vchwc-vdiv" aria-hidden="true" />}
              <div>
                <div className="vchwc-step-head">
                  <span className="vchwc-step-num">{step.number}</span>
                  <div className="vchwc-step-copy">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>

                {step.visual ? (
                  step.visual
                ) : i === 0 && samplePlate && sampleTiles ? (
                  <>
                    <div className="vchwc-plate-stage">
                      <div className="vchwc-plate">
                        <span className="vchwc-rivet tl" aria-hidden="true" />
                        <span className="vchwc-rivet tr" aria-hidden="true" />
                        <span className="vchwc-rivet bl" aria-hidden="true" />
                        <span className="vchwc-rivet br" aria-hidden="true" />
                        {samplePlate}
                      </div>
                    </div>
                    <div className="vchwc-tiles">
                      {sampleTiles.map((t, idx) => (
                        <div key={`${t.ch}-${idx}`} className="vchwc-tile-col">
                          <span className="vchwc-tbox">{t.ch}</span>
                          <span className="vchwc-arrow-down" aria-hidden="true">↓</span>
                          <span className="vchwc-tbox vchwc-tbox--val">{t.val}</span>
                        </div>
                      ))}
                    </div>
                  </>
                ) : i === 1 && sampleTiles ? (
                  <div className="vchwc-eq-wrap">
                    <span className="vchwc-eq-lotus l" aria-hidden="true"><LotusFlourish size={92} /></span>
                    <span className="vchwc-eq-lotus r" aria-hidden="true"><LotusFlourish size={92} /></span>
                    <span className="vchwc-eq-pill">{sampleTiles.map((t) => t.val).join(' + ')}</span>
                    <span className="vchwc-arrow-down" aria-hidden="true" style={{ fontSize: 18 }}>↓</span>
                    <span className="vchwc-eq-pill">= {sum}</span>
                    {intermediate.slice(0, -1).map((eq) => (
                      <React.Fragment key={eq}>
                        <span className="vchwc-arrow-down" aria-hidden="true" style={{ fontSize: 18 }}>↓</span>
                        <span className="vchwc-eq-pill">{eq}</span>
                      </React.Fragment>
                    ))}
                    <span className="vchwc-arrow-down" aria-hidden="true" style={{ fontSize: 18 }}>↓</span>
                    <span className="vchwc-eq-final">
                      <svg viewBox="0 0 112 58" aria-hidden="true">
                        <defs>
                          <linearGradient id="hwcTicketGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#5d2328" />
                            <stop offset="55%" stopColor="#432326" />
                            <stop offset="100%" stopColor="#241012" />
                          </linearGradient>
                        </defs>
                        <path d="M16 4 H96 C96 11, 102 14, 108 14 V44 C102 44, 96 47, 96 54 H16 C16 47, 10 44, 4 44 V14 C10 14, 16 11, 16 4 Z" fill="url(#hwcTicketGrad)" stroke="#dfbe83" strokeWidth="2.4" />
                        <path d="M20 9 H92 C93 14, 97 17, 103 18 V40 C97 41, 93 44, 92 49 H20 C19 44, 15 41, 9 40 V18 C15 17, 19 14, 20 9 Z" fill="none" stroke="#b08d57" strokeWidth="0.9" opacity="0.65" />
                      </svg>
                      <span>{sampleCoreNumber ?? '1'}</span>
                    </span>
                  </div>
                ) : i === 2 && sampleCoreNumber ? (
                  <div className="vchwc-interp-stage">
                    <span className="vchwc-crest-aura" aria-hidden="true" />
                    <div className="vchwc-ogee-wrap">
                      <svg className="bg" viewBox="0 0 260 204" aria-hidden="true">
                        <defs>
                          <linearGradient id="hwcOgeeGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#5d2328" />
                            <stop offset="55%" stopColor="#432326" />
                            <stop offset="100%" stopColor="#241012" />
                          </linearGradient>
                        </defs>
                        <path d="M130 6 C144 20, 158 24, 180 24 C208 24, 224 44, 228 66 C231 82, 240 94, 254 102 C240 110, 231 122, 228 138 C224 160, 208 180, 180 180 C158 180, 144 184, 130 198 C116 184, 102 180, 80 180 C52 180, 36 160, 32 138 C29 122, 20 110, 6 102 C20 94, 29 82, 32 66 C36 44, 52 24, 80 24 C102 24, 116 20, 130 6 Z" fill="url(#hwcOgeeGrad)" stroke="#dfbe83" strokeWidth="3.2" strokeLinejoin="round" />
                        <path d="M130 17 C142 29, 156 32, 178 32 C201 32, 215 49, 219 69 C222 83, 229 94, 241 102 C229 110, 222 121, 219 135 C215 155, 201 172, 178 172 C156 172, 142 175, 130 187 C118 175, 104 172, 82 172 C59 172, 45 155, 41 135 C38 121, 31 110, 19 102 C31 94, 38 83, 41 69 C45 49, 59 32, 82 32 C104 32, 118 29, 130 17 Z" fill="none" stroke="#b08d57" strokeWidth="1.15" opacity="0.72" strokeLinejoin="round" />
                      </svg>
                      <div className="vchwc-ogee-copy">
                        <span style={{ color: 'var(--vc-antique-gold)', display: 'inline-flex' }}>
                          <LotusFlourish size={30} />
                        </span>
                        <div className="vchwc-ogee-label">— {/[\u0900-\u097F]/.test(heading) ? 'मुख्य अंक' : 'Core Number'} —</div>
                        <div className="vchwc-ogee-num">{sampleCoreNumber}</div>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            </React.Fragment>
          ))}
        </div>

        <div className="vchwc-ribbon">
          <img className="vchwc-ribbon-mandala l" src="/assets/header-footer/floral-mandala-left.webp" alt="" aria-hidden="true" loading="lazy" />
          <img className="vchwc-ribbon-mandala r" src="/assets/header-footer/floral-mandala-right.webp" alt="" aria-hidden="true" loading="lazy" />
          <h3 className="vchwc-ribbon-title">{considersHeading}</h3>
          {considers.slice(0, 3).map((item, idx) => (
            <div key={item} className="vchwc-ribbon-item">
              <span className="vchwc-ribbon-ico">
                {idx === 0 ? (
                  <svg width="34" height="24" viewBox="0 0 36 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <rect x="2" y="3" width="32" height="18" rx="4" />
                    <text x="18" y="16" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700" stroke="none">A1</text>
                  </svg>
                ) : idx === 1 ? (
                  <LotusFlourish size={34} />
                ) : (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M5 20a7 7 0 0 1 14 0" />
                  </svg>
                )}
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="vchwc-limit">
          <div className="vchwc-limit-left">
            <span className="vchwc-limit-head">
              <span className="vchwc-info-dot" aria-hidden="true">i</span>
              <strong style={{ color: 'var(--vc-oxblood)', whiteSpace: 'nowrap' }}>{limitationsLabel}</strong>
            </span>
            <span className="vchwc-limit-sep" aria-hidden="true" />
            <em style={{ color: 'var(--vc-charcoal)', lineHeight: 1.45 }}>{limitationsText}</em>
          </div>
          {methodLinkLabel && methodLinkHref && (
            <>
              <span className="vchwc-limit-sep" aria-hidden="true" />
              <a href={methodLinkHref} className="vchwc-method-link">
                {methodLinkLabel} <span aria-hidden="true">→</span>
              </a>
            </>
          )}
        </div>

        {sources.length > 0 && sourcesSummary && (
          <details className="vchwc-sources">
            <summary>{sourcesSummary}</summary>
            <ol style={{ margin: '8px 0 0', paddingLeft: 18, display: 'grid', gap: 6 }}>
              {sources.map((src) => (
                <li key={`${src.work}-${src.chapter}`}>
                  <strong>{src.work}</strong> — {src.author} ({src.year}), {src.chapter}. {src.usage}
                </li>
              ))}
            </ol>
          </details>
        )}
      </div>
    </section>
  );
}
