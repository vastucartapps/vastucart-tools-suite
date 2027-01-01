'use client';

import React, { useState } from 'react';
import {
  FacebookGlyph,
  LinkGlyph,
  LotusFlourish,
  PinterestGlyph,
  ShareNodesGlyph,
  WhatsAppGlyph,
} from './HeritageOrnaments';

export interface ShareToolOrResultProps {
  mode: 'tool' | 'result';
  heading: string;
  subtitle: string;
  cardEyebrow?: string;
  cardTitle: string;
  cardSub?: string;
  cardImageSrc?: string;
  /** Optional single headline core digit/symbol displayed inside the Option A Mode 2 ogee seal. */
  cardOgeeValue?: string;
  /** ALWAYS pass the tool page URL (never /result or personal data). */
  shareUrl: string;
  /** Headline-only share text. */
  shareText: string;
  labels: {
    copy: string;
    copied: string;
    whatsapp: string;
    facebook: string;
    pinterest: string;
    email: string;
    nativeShare: string;
  };
}

/**
 * Locked Component 01 (`01-share.html`):
 * - mode="tool"   -> Option C (adapted Stotra 7-button Heritage Noir panel)
 * - mode="result" -> Option A Mode 2 (sculptural ogee result graphic card)
 */
export function ShareToolOrResult({
  mode,
  heading,
  subtitle,
  cardEyebrow = 'VastuCart',
  cardTitle,
  cardSub,
  cardImageSrc,
  cardOgeeValue,
  shareUrl,
  shareText,
  labels,
}: ShareToolOrResultProps) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(`${shareText} ${shareUrl}`);
  const mailHref = `mailto:?subject=${encodeURIComponent(cardTitle)}&body=${encodeURIComponent(`${shareText}\n\n${shareUrl}`)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleNative = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title: cardTitle, text: shareText, url: shareUrl });
      } catch {
        // dismissed
      }
    } else {
      await handleCopy();
    }
  };

  // Extract a clean single digit/master number for the ogee seal if caller didn't pass cardOgeeValue
  const ogeeDigit = cardOgeeValue ?? cardTitle.match(/\b(11|22|33|[1-9])\b/)?.[1];

  if (mode === 'tool') {
    return (
      <section className="vtsx-wrap" aria-label={heading}>
        <div className="vcsh-inner">
          <div className="vtsx-panel">
            <div className="vtsx-grid">
              <div className="vtsx-art">
                <img src={cardImageSrc ?? '/images/dynamic/numbers/num-6.webp'} alt={cardTitle} loading="lazy" />
              </div>

              <div className="vtsx-body">
                <div className="vtsx-head">
                  <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex' }}><LotusFlourish size={24} /></span>
                  <h2>{heading}</h2>
                  <span className="rule r" aria-hidden="true" />
                </div>

                <p className="vtsx-intro">{subtitle}</p>

                <div className="vtsx-btns">
                  <a className="vtsx-sbtn vtsx-sbtn--dark" href={`https://wa.me/?text=${encodedText}`} target="_blank" rel="noopener noreferrer">
                    <WhatsAppGlyph size={20} />
                    <span>{labels.whatsapp}</span>
                  </a>
                  <a className="vtsx-sbtn vtsx-sbtn--cordovan" href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noopener noreferrer">
                    <FacebookGlyph size={20} />
                    <span>{labels.facebook}</span>
                  </a>
                  <button type="button" className="vtsx-sbtn vtsx-sbtn--rose" onClick={handleCopy}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                      <rect x="4" y="4" width="16" height="16" rx="4" />
                      <circle cx="12" cy="12" r="3.5" />
                      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" />
                    </svg>
                    <span>Instagram</span>
                  </button>
                  <a className="vtsx-sbtn vtsx-sbtn--gold" href={`https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer">
                    <PinterestGlyph size={20} />
                    <span>{labels.pinterest}</span>
                  </a>
                  <a className="vtsx-sbtn vtsx-sbtn--parch" href={mailHref}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                    <span>{labels.email}</span>
                  </a>
                  <button type="button" className="vtsx-sbtn vtsx-sbtn--parch" onClick={handleCopy}>
                    <LinkGlyph size={19} />
                    <span>{copied ? labels.copied : labels.copy}</span>
                  </button>
                  <button type="button" className="vtsx-sbtn vtsx-sbtn--parch" onClick={handleNative}>
                    <ShareNodesGlyph size={19} />
                    <span>{labels.nativeShare}</span>
                  </button>
                </div>

                <div className="vtsx-card">
                  <h3>{cardTitle}</h3>
                  <p>{shareText}</p>
                  <div className="vtsx-url-row">
                    <span className="vtsx-url">{shareUrl}</span>
                    <button type="button" className="vtsx-copy-btn" onClick={handleCopy}>
                      {copied ? labels.copied : labels.copy}
                    </button>
                  </div>
                </div>

                <div className="vtsx-note">
                  <span className="vtsx-note-ico" aria-hidden="true">i</span>
                  <span>Sharing opens your chosen destination directly, or copies a clean link to paste anywhere.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Option A Mode 2 — Result Graphic Card w/ Mughal Ogee Seal (/result pages ONLY)
  return (
    <section className="vcsh-band" aria-label={heading}>
      <img className="vcsh-atmos-leaves" src="/images/dynamic/accents/botanical-leaves.webp" alt="" aria-hidden="true" loading="lazy" />
      <img className="vcsh-atmos-pavilion" src="/images/dynamic/accents/temple-pavilion.webp" alt="" aria-hidden="true" loading="lazy" />
      <div className="vcsh-inner">
        <div className="vcsh-frame">
          <div className="vcsh-row">
            <div>
              <h2 className="vcsh-title" style={{ fontSize: 32, margin: '0 0 6px', textAlign: 'left' }}>{heading}</h2>
              <p className="vcsh-right-desc" style={{ margin: 0 }}>{subtitle}</p>
            </div>

            <div className="vcsh-vdiv" aria-hidden="true" />

            <div className="vcsh-card">
              <img className="vcsh-card-mandala" src="/assets/header-footer/floral-mandala-right.webp" alt="" aria-hidden="true" loading="lazy" />
              {cardImageSrc && (
                <img className="vcsh-card-photo vcsh-card-photo--result" src={cardImageSrc} alt="" aria-hidden="true" loading="lazy" />
              )}
              <div className="vcsh-card-content">
                <span className="vcsh-card-brand">
                  <span style={{ color: 'var(--vc-antique-gold)', display: 'inline-flex' }}><LotusFlourish size={18} /></span>
                  <span>{cardEyebrow}</span>
                </span>
                <div>
                  {ogeeDigit ? (
                    <div className="vcsh-card-ogee">
                      <svg viewBox="0 0 120 104" aria-hidden="true">
                        <defs>
                          <linearGradient id="vcshOgeeGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#602328" />
                            <stop offset="100%" stopColor="#261012" />
                          </linearGradient>
                        </defs>
                        <path d="M60 4 C68 13, 76 15, 88 15 C103 15, 111 25, 112 37 C114 44, 116 49, 119 52 C116 55, 114 60, 112 67 C111 79, 103 89, 88 89 C76 89, 68 91, 60 100 C52 91, 44 89, 32 89 C17 89, 9 79, 8 67 C6 60, 4 55, 1 52 C4 49, 6 44, 8 37 C9 25, 17 15, 32 15 C44 15, 52 13, 60 4 Z" fill="url(#vcshOgeeGrad)" stroke="#dfbe83" strokeWidth="2.4" strokeLinejoin="round" />
                      </svg>
                      <strong style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontVariantNumeric: 'lining-nums' }}>{ogeeDigit}</strong>
                    </div>
                  ) : (
                    <p className="vcsh-card-headline">{cardTitle}</p>
                  )}
                  {cardSub && <p className="vcsh-card-sub" style={{ marginTop: 6 }}>{cardSub}</p>}
                </div>
              </div>
            </div>

            <div>
              <h3 className="vcsh-right-title">{cardTitle}</h3>
              <p className="vcsh-right-desc">{shareText}</p>
              <div className="vcsh-actions">
                <a className="vcsh-sq-btn" href={`https://wa.me/?text=${encodedText}`} target="_blank" rel="noopener noreferrer">
                  <WhatsAppGlyph size={21} />
                  <span>{labels.whatsapp}</span>
                </a>
                <a className="vcsh-sq-btn" href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noopener noreferrer">
                  <FacebookGlyph size={21} />
                  <span>{labels.facebook}</span>
                </a>
                <a className="vcsh-sq-btn" href={`https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer">
                  <PinterestGlyph size={21} />
                  <span>{labels.pinterest}</span>
                </a>
                <button type="button" className="vcsh-sq-btn" onClick={handleCopy}>
                  <LinkGlyph size={19} />
                  <span>{copied ? labels.copied : labels.copy}</span>
                </button>
                <button type="button" className="vcsh-share-pill" onClick={handleNative}>
                  <ShareNodesGlyph size={17} />
                  <span>{labels.nativeShare}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
