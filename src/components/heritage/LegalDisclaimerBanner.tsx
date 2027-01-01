import React from 'react';
import { LotusFlourish } from './HeritageOrnaments';

export interface LegalDisclaimerBannerProps {
  heading: string;
  imageSrc?: string;
}

/**
 * Locked Component 09 (`09-legal-disclaimer.html`):
 * Approved copy uses "educational and informational purposes only" (NEVER "entertainment").
 * Says once, in plain words, what the reading is and is not. The page gives the heading and the link.
 */
export function LegalDisclaimerBanner({
  heading,
  imageSrc = '/images/dynamic/reusable/art/legal-scales.webp',
}: LegalDisclaimerBannerProps) {
  const isHi = /[\u0900-\u097F]/.test(heading);
  const note = isHi
    ? 'यह परंपरा पर आधारित पठन है और केवल शिक्षा तथा जानकारी के लिए है। यह भविष्य की गारंटी नहीं देता। स्वास्थ्य, धन, कानून या परिवार के बड़े निर्णय से पहले किसी योग्य पेशेवर से बात करें और अपनी समझ पर भरोसा रखें।'
    : 'This is a reading from tradition, for educational and informational purposes only. It does not promise any outcome. Before a big decision about health, money, law or family, speak to a qualified professional and trust your own judgement.';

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
              <p className="vcleg-copy">{note}</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px 22px', marginTop: 6 }}>
              <a href={isHi ? '/hi/disclaimer' : '/disclaimer'} className="vcleg-link" style={{ fontSize: 13.5, opacity: 0.9 }}>
                {isHi ? 'हमारा पूरा अस्वीकरण' : 'Our full disclaimer'} <span aria-hidden="true">→</span>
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
