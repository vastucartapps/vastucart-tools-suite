'use client';

import React, { useState } from 'react';
import { HeadsetGlyph, LotusFlourish } from './HeritageOrnaments';

export interface FaqItem {
  question: string;
  answer: string;
  linkLabel?: string;
  linkHref?: string;
}

export interface ToolFaqGuideProps {
  eyebrow: string;
  heading: string;
  intro: string;
  items: FaqItem[];
  helpCard?: {
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
  defaultOpenIndex?: number | null;
}

function SealSvg({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path
        d="M24 2 L28.2 5.4 L33.6 4.6 L36.1 9.5 L41.2 11.5 L41.1 16.9 L44.9 21 L42.5 25.9 L44 31.2 L39.5 34.4 L38.4 39.7 L33.1 40.5 L29.5 44.6 L24 43 L18.5 44.6 L14.9 40.5 L9.6 39.7 L8.5 34.4 L4 31.2 L5.5 25.9 L3.1 21 L6.9 16.9 L6.8 11.5 L11.9 9.5 L14.4 4.6 L19.8 5.4 Z"
        fill={active ? '#4e1a1e' : '#efe3ca'}
        stroke={active ? '#dfbe83' : '#b08d57'}
        strokeWidth={active ? '1.8' : '1.35'}
        strokeLinejoin="round"
      />
      <circle
        cx="24"
        cy="24"
        r="16"
        fill="none"
        stroke={active ? 'rgba(223,190,131,0.55)' : 'rgba(176,141,87,0.42)'}
        strokeWidth="0.9"
      />
    </svg>
  );
}

export function ToolFaqGuide({
  eyebrow,
  heading,
  intro,
  items,
  helpCard,
  defaultOpenIndex = 0,
}: ToolFaqGuideProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(defaultOpenIndex);

  if (!items.length) return null;

  return (
    <section className="vcfaq-band" aria-label={heading}>
      <img className="vcfaq-bg-leaves" src="/images/dynamic/accents/botanical-leaves-alpha.webp" alt="" aria-hidden="true" loading="lazy" />
      <img className="vcfaq-bg-pavilion" src="/images/dynamic/accents/astrolabe-books.webp" alt="" aria-hidden="true" loading="lazy" />

      <div className="vcfaq-inner">
        <div className="vcfaq-rail">
          <div className="vcfaq-rail-copy">
            <div className="vcfaq-kicker">{eyebrow}</div>
            <h2 className="vcfaq-title">{heading}</h2>
            <div className="vcfaq-orn" aria-hidden="true">
              <span className="line" />
              <LotusFlourish size={34} />
              <span className="line r" />
            </div>
            <p className="vcfaq-intro">{intro}</p>
          </div>

          <div className="vcfaq-art-stage">
            <div className="vcfaq-still-wrap" aria-hidden="true">
              <img className="vcfaq-still-img" src="/images/dynamic/accents/astrolabe-books.webp" alt="" loading="lazy" />
            </div>
            {helpCard && (
              <div className="vcfaq-help-card">
                <svg className="bg" viewBox="0 0 312 222" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="faqOxbloodGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#5d2328" />
                      <stop offset="55%" stopColor="#432326" />
                      <stop offset="100%" stopColor="#241012" />
                    </linearGradient>
                  </defs>
                  <path d="M156 5 C172 16, 190 19, 224 19 C264 19, 282 34, 286 58 C289 80, 297 97, 307 111 C297 125, 289 142, 286 164 C282 188, 264 203, 224 203 C190 203, 172 206, 156 217 C140 206, 122 203, 88 203 C48 203, 30 188, 26 164 C23 142, 15 125, 5 111 C15 97, 23 80, 26 58 C30 34, 48 19, 88 19 C122 19, 140 16, 156 5 Z" fill="url(#faqOxbloodGrad)" stroke="#dfbe83" strokeWidth="2.6" strokeLinejoin="round" />
                  <path d="M156 14 C171 23, 188 27, 222 27 C258 27, 274 40, 278 62 C281 82, 288 98, 297 111 C288 124, 281 140, 278 160 C274 182, 258 195, 222 195 C188 195, 171 199, 156 208 C141 199, 124 195, 90 195 C54 195, 38 182, 34 160 C31 140, 24 124, 15 111 C24 98, 31 82, 34 62 C38 40, 54 27, 90 27 C124 27, 141 23, 156 14 Z" fill="none" stroke="#b08d57" strokeWidth="1" opacity="0.72" strokeLinejoin="round" />
                </svg>
                <div className="vcfaq-help-inner">
                  <span className="vcfaq-help-ico" aria-hidden="true">
                    <HeadsetGlyph size={26} />
                  </span>
                  <h3 className="vcfaq-help-title">{helpCard.title}</h3>
                  <p className="vcfaq-help-desc">{helpCard.description}</p>
                  <a className="vcfaq-help-link" href={helpCard.ctaHref}>
                    {helpCard.ctaLabel} <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="vcfaq-panel">
          <div className="vcfaq-list" role="region" aria-label={heading}>
            {items.map((item, idx) => {
              const isOpen = openIdx === idx;
              const panelId = `vcfaq-ans-${idx}`;
              const btnId = `vcfaq-btn-${idx}`;
              return (
                <div key={item.question} className={`vcfaq-item${isOpen ? ' is-open' : ''}`}>
                  <button
                    type="button"
                    id={btnId}
                    className="vcfaq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                  >
                    <span className="vcfaq-num-badge" aria-hidden="true">
                      <SealSvg active={isOpen} />
                      <span>{String(idx + 1).padStart(2, '0')}</span>
                    </span>
                    <span className="vcfaq-q-div" aria-hidden="true" />
                    <span className="vcfaq-q-text">{item.question}</span>
                    <span className="vcfaq-toggle" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  <div id={panelId} className="vcfaq-body" role="region" aria-labelledby={btnId} hidden={!isOpen}>
                    <p>{item.answer}</p>
                    {item.linkLabel && item.linkHref && (
                      <a href={item.linkHref} className="vcfaq-cta-pill">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v18H4.5A2.5 2.5 0 0 1 2 18.5v-13Z" />
                          <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H12v18h7.5a2.5 2.5 0 0 0 2.5-2.5v-13Z" />
                        </svg>
                        <span>{item.linkLabel}</span>
                        <span aria-hidden="true">→</span>
                      </a>
                    )}
                    <span className="vcfaq-body-lotus" aria-hidden="true"><LotusFlourish size={96} /></span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="vcfaq-panel-foot" aria-hidden="true">
            <span className="line" />
            <LotusFlourish size={40} />
            <span className="line r" />
          </div>
        </div>
      </div>
    </section>
  );
}
