import React from 'react';
import { LotusFlourish } from './HeritageOrnaments';

export interface StoreProductItem {
  id: string;
  name: string;
  reason?: string;
  priceFormatted: string;
  oldPriceFormatted?: string;
  badge?: string;
  imageSrc?: string;
  imageAlt?: string;
  href: string;
}

export interface CuratedStoreProductsProps {
  eyebrow?: string;
  heading: string;
  subtitle: string;
  items: StoreProductItem[];
  ctaLabel: string;
  footerNote?: string;
}

function normalizeAllowedProductCount(count: number): number {
  const allowed = [9, 8, 6, 4, 3, 2, 1];
  return allowed.find((n) => count >= n) ?? 0;
}

export function CuratedStoreProducts({
  eyebrow,
  heading,
  subtitle,
  items,
  ctaLabel,
  footerNote,
}: CuratedStoreProductsProps) {
  const cap = normalizeAllowedProductCount(items.length);
  if (cap === 0) return null;

  const visible = items.slice(0, cap);

  return (
    <section className="vcsto-band" aria-label={heading} data-placement="tool-result-products">
      <img className="vcsto-pillar l" src="/images/dynamic/accents/sandstone-arch.webp" alt="" aria-hidden="true" loading="lazy" />
      <img className="vcsto-pillar r" src="/images/dynamic/accents/sandstone-arch.webp" alt="" aria-hidden="true" loading="lazy" />
      <img className="vcsto-leaves-l" src="/images/dynamic/accents/botanical-leaves-alpha.webp" alt="" aria-hidden="true" loading="lazy" />
      <img className="vcsto-pavilion-r" src="/images/dynamic/accents/temple-pavilion-alpha.webp" alt="" aria-hidden="true" loading="lazy" />

      <div className="vcsto-inner">
        <div className="vcsto-head">
          {eyebrow && (
            <div className="vcsto-eyebrow-row">
              <span className="vcsto-eyebrow-line" aria-hidden="true" />
              <span className="vcsto-eyebrow-pill">
                <LotusFlourish size={20} />
                <span>{eyebrow}</span>
                <LotusFlourish size={20} />
              </span>
              <span className="vcsto-eyebrow-line r" aria-hidden="true" />
            </div>
          )}
          <h2 className="vcsto-title">{heading}</h2>
          <p className="vcsto-sub">{subtitle}</p>
          <div className="vcsto-orn" aria-hidden="true">
            <span className="line" />
            <LotusFlourish size={36} />
            <span className="line r" />
          </div>
        </div>

        <div className="vcsto-grid" data-count={cap}>
          {visible.map((item) => (
            <article key={item.id} className="vcsto-card">
              <div className="vcsto-media">
                {item.imageSrc ? (
                  <img src={item.imageSrc} alt={item.imageAlt ?? item.name} loading="lazy" />
                ) : (
                  <span style={{ color: 'var(--vc-antique-gold)', display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
                    <LotusFlourish size={44} />
                  </span>
                )}
              </div>
              <div className="vcsto-body">
                {item.badge && (
                  <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--vc-gold-aa)', margin: '0 0 4px' }}>
                    {item.badge}
                  </p>
                )}
                <h3 className="vcsto-name">{item.name}</h3>
                {item.reason && <p className="vcsto-desc">{item.reason}</p>}
                <div className="vcsto-card-foot">
                  <div className="vcsto-mini-orn" aria-hidden="true">
                    <span className="line" />
                    <LotusFlourish size={20} />
                    <span className="line r" />
                  </div>
                  <p className="vcsto-price">
                    <span>{item.priceFormatted}</span>
                    {item.oldPriceFormatted && (
                      <span style={{ fontSize: 13.5, fontWeight: 400, color: 'var(--vc-stone-muted)', textDecoration: 'line-through', marginLeft: 6 }}>
                        {item.oldPriceFormatted}
                      </span>
                    )}
                  </p>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="vcsto-btn">
                    {ctaLabel} <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {footerNote && (
          <div className="vcsto-foot">
            <span className="line" aria-hidden="true" />
            <p>{footerNote}</p>
            <span className="line r" aria-hidden="true" />
          </div>
        )}
      </div>
    </section>
  );
}
