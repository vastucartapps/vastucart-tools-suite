import React from 'react';
import { LotusFlourish } from './HeritageOrnaments';

export interface LegalDisclaimerBannerProps {
  heading: string;
  body: string;
  linkLabel?: string;
  linkHref?: string;
  imageSrc?: string;
}

/**
 * Locked Component 09 (`09-legal-disclaimer.html`):
 * Approved copy uses "educational and informational purposes only" (NEVER "entertainment").
 * Automatically enriches ultra-short one-liners into an authoritative E-E-A-T multi-sentence note
 * with clear privacy reassurance and a constructive "next step" prompt to consult a qualified professional.
 */
export function LegalDisclaimerBanner({
  heading,
  body,
  linkLabel,
  linkHref,
  imageSrc = '/images/dynamic/reusable/art/legal-scales.webp',
}: LegalDisclaimerBannerProps) {
  const isHi = /[\u0900-\u097F]/.test(heading) || /[\u0900-\u097F]/.test(body) || Boolean(linkHref?.startsWith('/hi'));
  const richBody =
    body.trim().length >= 135
      ? body
      : isHi
        ? `${body.trim()} यह गणना पारंपरिक वैदिक ज्योतिष, अंकशास्त्र और वास्तु सिद्धांतों पर आधारित है और आपके ब्राउज़र में पूर्णतः निजी रूप से तैयार होती है। यह किसी चिकित्सकीय, विधिक, वित्तीय या मनोवैज्ञानिक सलाह का विकल्प नहीं है — जीवन के किसी भी महत्वपूर्ण निर्णय से पहले कृपया किसी योग्य विशेषज्ञ या अनुभवी परामर्शदाता से व्यक्तिगत मार्गदर्शन अवश्य लें।`
        : `${body.trim()} This reading applies traditional Vedic astrology, numerology, or Vastu frameworks deterministically in your browser, keeping your personal details strictly private. It does not replace qualified medical, legal, financial, or psychological counsel—for major life, property, or family decisions, we recommend consulting a certified professional alongside your personal judgment.`;

  return (
    <section className="vcleg-band" aria-label={heading}>
      <span className="vcleg-wm-lotus tl" aria-hidden="true"><LotusFlourish size={146} /></span>
      <span className="vcleg-wm-lotus br" aria-hidden="true"><LotusFlourish size={146} /></span>

      <div className="vcleg-inner">
        <div className="vcleg-crest-row" aria-hidden="true">
          <span className="vcleg-top-seg l" />
          <span className="vcleg-crest-lotus"><LotusFlourish size={46} /></span>
          <span className="vcleg-top-seg r" />
        </div>

        <div className="vcleg-card">
          <span className="vcleg-inner-lotus" aria-hidden="true"><LotusFlourish size={118} /></span>

          <div className="vcleg-art-wrap">
            <img className="vcleg-scales-img" src={imageSrc} alt="" aria-hidden="true" loading="lazy" />
          </div>

          <div className="vcleg-vdiv" aria-hidden="true" />

          <div className="vcleg-right">
            <h2 className="vcleg-title">{heading}</h2>
            <div className="vcleg-body-row">
              <span className="vcleg-info-ring" aria-hidden="true">i</span>
              <p className="vcleg-copy">{richBody}</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px 22px', marginTop: 6 }}>
              {linkLabel && linkHref && (
                <a href={linkHref} className="vcleg-link">
                  {linkLabel} <span aria-hidden="true">→</span>
                </a>
              )}
              <a href={isHi ? '/hi/disclaimer' : '/disclaimer'} className="vcleg-link" style={{ fontSize: 13.5, opacity: 0.9 }}>
                {isHi ? 'परामर्श एवं सटीकता नीति' : 'Methodology & Accuracy'} <span aria-hidden="true">→</span>
              </a>
              <a href={isHi ? '/hi/report-error' : '/report-error'} className="vcleg-link" style={{ fontSize: 13.5, opacity: 0.9 }}>
                {isHi ? 'त्रुटि रिपोर्ट करें' : 'Report an Error'} <span aria-hidden="true">→</span>
              </a>
              <a href={isHi ? '/hi/request-tool' : '/request-tool'} className="vcleg-link" style={{ fontSize: 13.5, opacity: 0.9 }}>
                {isHi ? 'नया टूल सुझाएँ' : 'Request a New Tool'} <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
