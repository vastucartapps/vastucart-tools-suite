import React from 'react';
import { LotusFlourish } from './HeritageOrnaments';

export interface RelatedToolCardItem {
  id: string;
  name: string;
  description: string;
  categoryLabel: string;
  inputLabel: string;
  imageSrc?: string;
  href: string;
  featuredLabel?: string;
}

export interface ContinueExplorationProps {
  heading: string;
  subtitle: string;
  variant?: 'four-up' | 'horizontal-feature' | 'responsive';
  items: RelatedToolCardItem[];
  exploreCta: string;
  allToolsLabel: string;
  allToolsHref: string;
  guideLabel?: string;
  guideHref?: string;
}

/**
 * Locked Component 07 (`07-related-tools.html`):
 * - Always pass real tool hero WebPs (`/images/dynamic/tools/<slug>/hero.webp`) — NEVER blank scrolls.
 * - `variant="four-up"`            -> Variant A (dark featured #1 + 3 cream cards)
 * - `variant="horizontal-feature"` -> Variant B (wide horizontal featured + 2 split cards + dual hub links)
 * - `variant="responsive"`         -> Desktop (>=1024px) Variant B, Mobile/Tablet (<1024px) Variant A
 */
export function ContinueExploration({
  heading,
  subtitle,
  variant = 'four-up',
  items,
  exploreCta,
  allToolsLabel,
  allToolsHref,
  guideLabel,
  guideHref,
}: ContinueExplorationProps) {
  if (!items.length) return null;
  const [first, ...rest] = items;

  const showVariantA = variant === 'four-up' || variant === 'responsive';
  const showVariantB = variant === 'horizontal-feature' || variant === 'responsive';

  return (
    <section className="vcrel-band" aria-label={heading} data-placement="tool-result-related">
      <img className="vcrel-leaves-l" src="/images/dynamic/accents/botanical-leaves-alpha.webp" alt="" aria-hidden="true" loading="lazy" />
      <img className="vcrel-pavilion-r" src="/images/dynamic/accents/temple-pavilion-alpha.webp" alt="" aria-hidden="true" loading="lazy" />
      <span className="vcrel-wm-lotus tl" aria-hidden="true"><LotusFlourish size={140} /></span>
      <span className="vcrel-wm-lotus br" aria-hidden="true"><LotusFlourish size={140} /></span>

      <div className="vcrel-inner">
        <div className="vcrel-head">
          <div className="vcrel-orn" aria-hidden="true">
            <span className="line" />
            <LotusFlourish size={36} />
            <span className="line r" />
          </div>
          <h2 className="vcrel-title">{heading}</h2>
          <p className="vcrel-sub">{subtitle}</p>
          <div className="vcrel-orn sm" aria-hidden="true">
            <span className="line" />
            <LotusFlourish size={26} />
            <span className="line r" />
          </div>
        </div>

        {showVariantB && first && (
          <div className={variant === 'responsive' ? 'hidden lg:block' : undefined}>
            <article className="vcrel-hero-card">
              <div className="vcrel-hero-media">
                {first.imageSrc && <img src={first.imageSrc} alt={first.name} loading="lazy" />}
              </div>
              <div className="vcrel-hero-body">
                <div className="vcrel-feat-kicker">{first.featuredLabel ?? 'Featured Tool'}</div>
                <h3 className="vcrel-hero-title">{first.name}</h3>
                <p className="vcrel-hero-desc">{first.description}</p>
                <div className="vcrel-hero-meta">
                  <span>◈ {first.inputLabel}</span>
                  <span className="vcrel-hero-msep" aria-hidden="true" />
                  <span>☰ {first.categoryLabel}</span>
                </div>
                <a href={first.href} className="vcrel-ox-btn">
                  {exploreCta} <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>

            {rest.length > 0 && (
              <div className="vcrel-split2">
                {rest.slice(0, 2).map((item) => (
                  <article key={item.id} className="vcrel-split-card">
                    <div className="vcrel-split-media">
                      {item.imageSrc && <img src={item.imageSrc} alt={item.name} loading="lazy" />}
                    </div>
                    <div className="vcrel-split-body">
                      <h3 className="vcrel-split-title">{item.name}</h3>
                      <p className="vcrel-split-desc">{item.description}</p>
                      <div className="vcrel-meta-row"><span>◈ {item.inputLabel}</span></div>
                      <div className="vcrel-meta-row"><span>☰ {item.categoryLabel}</span></div>
                      <a href={item.href} className="vcrel-cream-btn">
                        {exploreCta} <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {showVariantA && (
          <div className={variant === 'responsive' ? 'block lg:hidden' : undefined}>
            <div className="vcrel-grid4">
              {items.slice(0, 4).map((item, idx) => {
                const isFeatured = idx === 0;
                return (
                  <article key={item.id} className={`vcrel-card${isFeatured ? ' vcrel-card--featured' : ''}`}>
                    <div className="vcrel-media">
                      {item.imageSrc ? (
                        <img src={item.imageSrc} alt={item.name} loading="lazy" />
                      ) : (
                        <span style={{ color: 'var(--vc-antique-gold)', display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
                          <LotusFlourish size={36} />
                        </span>
                      )}
                    </div>
                    <div className="vcrel-card-copy">
                      <h3 className="vcrel-card-title">{item.name}</h3>
                      <p className="vcrel-card-desc">{item.description}</p>
                      <div className="vcrel-card-foot">
                        {isFeatured ? (
                          <>
                            <div className="vcrel-meta-row"><span>◈ {item.categoryLabel}</span></div>
                            <div className="vcrel-meta-row"><span>☰ {item.inputLabel}</span></div>
                            <a href={item.href} className="vcrel-gold-pill">
                              {exploreCta} <span aria-hidden="true">→</span>
                            </a>
                          </>
                        ) : (
                          <>
                            <div className="vcrel-meta-row"><span>◈ {item.categoryLabel}</span></div>
                            <div className="vcrel-meta-row"><span>☰ {item.inputLabel}</span></div>
                            <a href={item.href} className="vcrel-link-btn">
                              {exploreCta} <span aria-hidden="true">→</span>
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {guideLabel && guideHref ? (
          <div className="vcrel-foot-dual">
            <span className="line" aria-hidden="true" />
            <a href={allToolsHref} className="vcrel-foot-dual-link">
              {allToolsLabel} <span aria-hidden="true">→</span>
            </a>
            <span className="vcrel-foot-dual-sep" aria-hidden="true" />
            <a href={guideHref} className="vcrel-foot-dual-link">
              {guideLabel} <span aria-hidden="true">→</span>
            </a>
            <span className="line r" aria-hidden="true" />
          </div>
        ) : (
          <div className="vcrel-foot-all">
            <span className="line" aria-hidden="true" />
            <a href={allToolsHref} className="vcrel-foot-link">
              <LotusFlourish size={30} />
              <span>{allToolsLabel}</span>
              <span aria-hidden="true">→</span>
            </a>
            <span className="line r" aria-hidden="true" />
          </div>
        )}
      </div>
    </section>
  );
}
