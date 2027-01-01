import React from 'react';
import { ClockGlyph, LotusFlourish, VideoGlyph } from './HeritageOrnaments';

export interface ConsultationRowItem {
  id: string;
  name: string;
  description: string;
  duration?: string;
  mode?: string;
  priceFormatted?: string;
  seePriceLabel?: string;
  badge?: string;
  imageSrc?: string;
  imageAlt?: string;
  href: string;
}

export interface ConsultationsBannerProps {
  heading: string;
  subtitle: string;
  items: ConsultationRowItem[];
  ctaLabel: string;
}

export function ConsultationsBanner({ heading, subtitle, items, ctaLabel }: ConsultationsBannerProps) {
  if (!items.length) return null;
  const visible = items.slice(0, 3);

  return (
    <section className="vccon-band" aria-label={heading} data-placement="tool-result-consultations">
      <img className="vccon-leaves-l" src="/images/dynamic/accents/botanical-leaves-alpha.webp" alt="" aria-hidden="true" loading="lazy" />
      <img className="vccon-pavilion-r" src="/images/dynamic/accents/temple-pavilion-alpha.webp" alt="" aria-hidden="true" loading="lazy" />
      <span className="vccon-wm-lotus bl" aria-hidden="true"><LotusFlourish size={150} /></span>
      <span className="vccon-wm-lotus mr" aria-hidden="true"><LotusFlourish size={150} /></span>

      <div className="vccon-inner">
        <div className="vccon-head">
          <div className="vccon-top-orn" aria-hidden="true">
            <span className="line" />
            <LotusFlourish size={36} />
            <span className="line r" />
          </div>
          <h2 className="vccon-title">{heading}</h2>
          <p className="vccon-sub">{subtitle}</p>
        </div>

        <div className="vccon-list">
          {visible.map((item, i) => (
            <React.Fragment key={item.id}>
              {i > 0 && (
                <div className="vccon-row-divider" aria-hidden="true">
                  <span className="line" />
                  <span className="diamond" />
                  <span className="diamond" />
                  <span className="line r" />
                </div>
              )}
              <article className="vccon-row">
                <div className="vccon-photo">
                  {item.imageSrc ? (
                    <img src={item.imageSrc} alt={item.imageAlt ?? item.name} loading="lazy" />
                  ) : (
                    <span style={{ color: 'var(--vc-antique-gold)', display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
                      <LotusFlourish size={40} />
                    </span>
                  )}
                </div>

                <div className="vccon-lotus-div" aria-hidden="true">
                  <span className="vline" />
                  <LotusFlourish size={26} />
                  <span className="vline b" />
                </div>

                <div className="vccon-body">
                  {item.badge && (
                    <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--vc-gold-aa)', margin: 0 }}>
                      {item.badge}
                    </p>
                  )}
                  <h3 className="vccon-name">{item.name}</h3>
                  <p className="vccon-desc">{item.description}</p>
                  {(item.duration || item.mode) && (
                    <div className="vccon-meta">
                      {item.duration && (
                        <span className="vccon-meta-item">
                          <ClockGlyph size={19} />
                          <span>{item.duration}</span>
                        </span>
                      )}
                      {item.duration && item.mode && <span className="vccon-meta-sep" aria-hidden="true" />}
                      {item.mode && (
                        <span className="vccon-meta-item">
                          <VideoGlyph size={19} />
                          <span>{item.mode}</span>
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="vccon-vsep" aria-hidden="true" />

                <div className="vccon-cta-col">
                  <p className="vccon-price">{item.priceFormatted ?? item.seePriceLabel ?? ''}</p>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="vccon-btn">
                    {ctaLabel} <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
