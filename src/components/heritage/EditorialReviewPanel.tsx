import React from 'react';
import { LotusFlourish } from './HeritageOrnaments';

export interface EditorialReviewPanelProps {
  heading: string;
  writtenByLabel: string;
  authorName?: string;
  authorRole?: string;
  reviewedByLabel: string;
  reviewerName?: string;
  reviewerRole?: string;
  updatedLabel: string;
  updatedDate?: string;
  imageSrc?: string;
}

function ScallopSeal50() {
  return (
    <svg className="bg" viewBox="0 0 50 50" aria-hidden="true">
      <path d="M25 2 C28.6 6.5, 32 7.4, 36.8 6.4 C39.4 10, 41.2 13.6, 43.8 16.2 C43 20.6, 44.6 23.2, 48 25 C44.6 26.8, 43 29.4, 43.8 33.8 C41.2 36.4, 39.4 40, 36.8 43.6 C32 42.6, 28.6 43.5, 25 48 C21.4 43.5, 18 42.6, 13.2 43.6 C10.6 40, 8.8 36.4, 6.2 33.8 C7 29.4, 5.4 26.8, 2 25 C5.4 23.2, 7 20.6, 6.2 16.2 C8.8 13.6, 10.6 10, 13.2 6.4 C18 7.4, 21.4 6.5, 25 2 Z" fill="#f3e7cf" stroke="#c8a76d" strokeWidth="1.35" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Locked Component 08 (`08-editorial-review.html`):
 * Auto-hides cleanly (`return null`) when no real named author/reviewer is supplied.
 */
export function EditorialReviewPanel({
  heading,
  writtenByLabel,
  authorName,
  authorRole,
  reviewedByLabel,
  reviewerName,
  reviewerRole,
  updatedLabel,
  updatedDate,
  imageSrc = '/images/dynamic/reusable/art/editorial-book.webp',
}: EditorialReviewPanelProps) {
  if (!authorName && !reviewerName) return null;

  return (
    <section className="vced-band" aria-label={heading}>
      <div className="vced-inner">
        <div className="vced-crest-row" aria-hidden="true">
          <span className="vced-top-seg l" />
          <span className="vced-crest-lotus"><LotusFlourish size={46} /></span>
          <span className="vced-top-seg r" />
        </div>

        <div className="vced-card">
          <div className="vced-art-wrap">
            <img className="vced-mandala-halo" src="/assets/header-footer/floral-mandala-left.webp" alt="" aria-hidden="true" loading="lazy" />
            <img className="vced-book-img" src={imageSrc} alt="" aria-hidden="true" loading="lazy" />
          </div>

          <div className="vced-vdiv" aria-hidden="true" />

          <div className="vced-right">
            <div className="vced-head-rule" aria-hidden="true" />
            <h2 className="vced-title">{heading}</h2>

            <div className="vced-meta-grid">
              {authorName && (
                <div className="vced-item vced-item--written">
                  <span className="vced-badge" aria-hidden="true">
                    <ScallopSeal50 />
                    <svg className="ico" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 19l7-7 3 3-7 7-3-3Z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z" /><path d="M2 2l7.586 7.586" />
                    </svg>
                  </span>
                  <div className="vced-copy">
                    <h3 className="vced-label">{writtenByLabel}</h3>
                    <p className="vced-val">{authorName}{authorRole ? ` · ${authorRole}` : ''}</p>
                  </div>
                </div>
              )}

              {authorName && reviewerName && <div className="vced-col-sep" aria-hidden="true" />}

              {reviewerName && (
                <div className="vced-item vced-item--reviewed">
                  <span className="vced-badge" aria-hidden="true">
                    <ScallopSeal50 />
                    <svg className="ico" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3l7 3v5c0 4.8-3 8.8-7 10-4-1.2-7-5.2-7-10V6l7-3Z" /><path d="M9.2 12.2l2 2 3.8-4" />
                    </svg>
                  </span>
                  <div className="vced-copy">
                    <h3 className="vced-label">{reviewedByLabel}</h3>
                    <p className="vced-val">{reviewerName}{reviewerRole ? ` · ${reviewerRole}` : ''}</p>
                  </div>
                </div>
              )}

              {(authorName || reviewerName) && updatedDate && <div className="vced-col-sep" aria-hidden="true" />}

              {updatedDate && (
                <div className="vced-item vced-item--updated">
                  <span className="vced-plain-ico" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" />
                      <path d="M8 14h2M12 14h2M16 14h1M8 17.5h2M12 17.5h2" />
                    </svg>
                  </span>
                  <div className="vced-copy">
                    <h3 className="vced-label">{updatedLabel}</h3>
                    <p className="vced-val">{updatedDate}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
