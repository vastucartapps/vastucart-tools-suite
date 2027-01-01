'use client';

import React, { useState } from 'react';
import type { SiteConfig } from './site-config.schema';
import {
  LOCKED_ASSET_BASE,
  LOCKED_BRAND_LOGO,
  LOCKED_COPYRIGHT_YEAR,
  LOCKED_ECOSYSTEM_LINKS,
  LOCKED_SOCIAL_LINKS,
  LOCKED_SUPPORT_EMAIL,
} from './brand-constants';
import {
  CardBottomFlourish,
  EcosystemGlyph,
  FooterColumnGlyph,
  LotusDividerMark,
  MailIcon,
  MapPinIcon,
  OgeeEcoCardFrame,
  PhoneIcon,
  SocialGlyph,
} from './icons';

export interface VastuCartFooterProps {
  config: SiteConfig;
  /** Message key resolver (e.g. next-intl `useTranslations()`). */
  t: (key: string) => string;
  /** Omit the current site's card from "OUR ECOSYSTEM" (default `true`). */
  excludeCurrentSite?: boolean;
  /** Initial expanded mobile accordion column index (default `null` = all collapsed). */
  defaultOpenCol?: number | null;
  /** Optional link component (e.g. Next.js `Link`). Defaults to `<a>`. */
  LinkComponent?: React.ComponentType<
    React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }
  >;
}

const DefaultLink: React.FC<
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }
> = ({ children, ...props }) => <a {...props}>{children}</a>;

/**
 * Canonical VastuCart 2027 Heritage Noir Footer (Pure CSS: tokens.css + footer.css).
 * - Logo crest seal, watermark, support email, social icons/URLs, ecosystem list & theme
 *   are LOCKED in brand-constants.ts so sites never drift.
 * - Unclipped 44×44 circular column icons + balanced top-down brand card spacing.
 */
export const VastuCartFooter: React.FC<VastuCartFooterProps> = ({
  config,
  t,
  excludeCurrentSite = true,
  defaultOpenCol = null,
  LinkComponent = DefaultLink,
}) => {
  const [openCol, setOpenCol] = useState<number | null>(defaultOpenCol);
  const ecosystemItems = excludeCurrentSite
    ? LOCKED_ECOSYSTEM_LINKS.filter((item) => item.id !== config.site.id)
    : LOCKED_ECOSYSTEM_LINKS;
  const contact = config.footer.contact;
  const siteName = t(config.site.name);

  return (
    <footer className="vc-ftr vc-shell-footer" data-theme={config.themeId}>
      {/* Band 1 — Main Heritage Noir Footer */}
      <div className="vc-ftr-main">
        <div
          className="vc-ftr-top-embroidery"
          aria-hidden="true"
          style={{ backgroundImage: `url(${LOCKED_ASSET_BASE}/footer-top-embroidery.webp)` }}
        />
        <img className="vc-ftr-art-left" src={`${LOCKED_ASSET_BASE}/footer-left-pillar.webp`} alt="" aria-hidden="true" width={176} height={514} loading="lazy" />
        <img className="vc-ftr-art-leaves" src={`${LOCKED_ASSET_BASE}/footer-right-leaves.webp`} alt="" aria-hidden="true" width={194} height={185} loading="lazy" />
        <img className="vc-ftr-art-pavilion" src={`${LOCKED_ASSET_BASE}/footer-right-pavilion.webp`} alt="" aria-hidden="true" width={224} height={299} loading="lazy" />
        <img className="vc-ftr-logo-watermark" src={LOCKED_BRAND_LOGO.watermarkGoldSrc} alt="" aria-hidden="true" width={310} height={310} loading="lazy" />

        <div className="vc-ftr-main-inner">
          {/* Framed Brand Card — Embossed New Light Medallion Crest Seal */}
          <div className="vc-brand-card">
            <a href="https://www.vastucart.in" className="vc-card-crest-seal" aria-label="VastuCart Main Portal">
              <img src={LOCKED_BRAND_LOGO.darkSurfaceSrc} alt="" width={48} height={48} loading="lazy" />
            </a>

            <div className="vc-card-head">
              {config.site.id === 'portal' ? (
                <div className="vc-card-title">{siteName}</div>
              ) : (
                <>
                  <LinkComponent href={config.site.homeHref} className="vc-card-title">{siteName}</LinkComponent>
                  <div className="vc-card-badge-wrap">
                    <a href="https://www.vastucart.in" className="vc-by-badge vc-by-badge--dark" aria-label="Part of VastuCart">
                      <span className="vc-by-left">by</span>
                      <span className="vc-by-right">VastuCart <span className="vc-by-arrow" aria-hidden="true">↗</span></span>
                    </a>
                  </div>
                </>
              )}
              {config.site.tagline && <div className="vc-card-tag">{t(config.site.tagline)}</div>}
              <div className="vc-card-lotus-sep" aria-hidden="true">
                <LotusDividerMark size={22} />
              </div>
            </div>

            {config.site.description && (
              <p className="vc-card-desc">{t(config.site.description)}</p>
            )}

            <div className="vc-card-contact">
              {contact?.phone && (
                <a href={`tel:${contact.phone.replace(/\s+/g, '')}`}>
                  <PhoneIcon size={13} />
                  <span>{contact.phone}</span>
                </a>
              )}
              <a href={`mailto:${LOCKED_SUPPORT_EMAIL}`}>
                <MailIcon size={13} />
                <span>{LOCKED_SUPPORT_EMAIL}</span>
              </a>
              {contact?.address && (
                <div>
                  <MapPinIcon size={13} />
                  <span>{t(contact.address)}</span>
                </div>
              )}
            </div>

            <div className="vc-card-bottom">
              <div className="vc-socials" aria-label="Follow VastuCart">
                {LOCKED_SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.network}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                  >
                    <SocialGlyph network={s.network} size={14} />
                  </a>
                ))}
              </div>

              {config.footer.brandCta && (
                <LinkComponent href={config.footer.brandCta.href} className="vc-gold-cta">
                  {t(config.footer.brandCta.label)} →
                </LinkComponent>
              )}
            </div>

            <div className="vc-card-foot-orn" aria-hidden="true">
              <svg width="56" height="10" viewBox="0 0 64 10" fill="none">
                <path d="M2 5H25M39 5H62" stroke="currentColor" strokeWidth="0.9" />
                <path d="M26 5C29 2 31 2 32 5C33 2 35 2 38 5C35 8 33 8 32 5C31 8 29 8 26 5Z" stroke="currentColor" strokeWidth="0.9" />
              </svg>
            </div>
          </div>

          {/* 4 Link Columns (unclipped 44×44 circular icons + mobile accordion) */}
          <div className="vc-ftr-cols">
            {config.footer.columns.map((col, i) => {
              const isOpen = openCol === i;
              return (
                <div key={col.heading} className={`vc-ftr-col${isOpen ? ' is-open' : ''}`}>
                  <button
                    type="button"
                    className="vc-col-head-row"
                    aria-expanded={isOpen}
                    onClick={() => setOpenCol(isOpen ? null : i)}
                  >
                    <div className="vc-col-head-left">
                      <div className="vc-col-icon">
                        <span>{col.icon && <FooterColumnGlyph icon={col.icon} size={28} />}</span>
                      </div>
                      <h2 className="vc-col-head">{t(col.heading)}</h2>
                    </div>
                    <span className="vc-mob-acc-toggle" aria-hidden="true">+</span>
                  </button>
                  <div className="vc-col-dash" aria-hidden="true"><span /></div>
                  <ul>
                    {col.links.map((l) => (
                      <li key={l.label + l.href}>
                        <LinkComponent href={l.href}>{t(l.label)}</LinkComponent>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Golden Bar — Lotus Medallion — Golden Bar Seam Divider */}
      <div className="vc-ftr-seam-divider" aria-hidden="true">
        <div className="vc-ftr-seam-inner">
          <span className="vc-ftr-seam-bar" />
          <span className="vc-ftr-seam-gem" />
          <span className="vc-ftr-seam-lotus">
            <LotusDividerMark size={28} />
          </span>
          <span className="vc-ftr-seam-gem" />
          <span className="vc-ftr-seam-bar is-r" />
        </div>
      </div>

      {/* Band 2 — Our Ecosystem Strip (Scalloped ogee-arched cards + mandalas) */}
      {ecosystemItems.length > 0 && (
        <section className="vc-ftr-eco" aria-labelledby="vc-ecosystem-heading">
          <img className="vc-mandala-l" src={`${LOCKED_ASSET_BASE}/floral-mandala-left.webp`} alt="" aria-hidden="true" width={98} height={158} loading="lazy" style={{ opacity: 0.46 }} />
          <img className="vc-mandala-r" src={`${LOCKED_ASSET_BASE}/floral-mandala-right.webp`} alt="" aria-hidden="true" width={98} height={158} loading="lazy" style={{ opacity: 0.46 }} />
          <div className="vc-ftr-eco-inner">
            <div className="vc-eco-head-row">
              <span className="vc-rule-l" aria-hidden="true"><span /><span className="vc-diamond" style={{ marginLeft: 4 }} /></span>
              <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex' }} aria-hidden="true"><LotusDividerMark size={30} /></span>
              <h2 id="vc-ecosystem-heading">{t(config.footer.ecosystemHeading ?? 'footer.ecosystemHeading') || 'Our Ecosystem'}</h2>
              <span style={{ color: 'var(--vc-champagne)', display: 'inline-flex' }} aria-hidden="true"><LotusDividerMark size={30} /></span>
              <span className="vc-rule-r" aria-hidden="true"><span className="vc-diamond" style={{ marginRight: 4 }} /><span /></span>
            </div>
            {config.footer.ecosystemSubtitle && (
              <p className="vc-eco-sub">{t(config.footer.ecosystemSubtitle)}</p>
            )}
            <div className="vc-eco-grid">
              {ecosystemItems.map((eco) => (
                <LinkComponent
                  key={eco.id}
                  href={eco.href}
                  target={eco.external ? '_blank' : undefined}
                  rel={eco.external ? 'noopener noreferrer' : undefined}
                  className={`vc-eco-card${eco.id === 'portal' ? ' is-portal' : ''}`}
                >
                  <OgeeEcoCardFrame className="vc-eco-card-frame" />
                  <span className="ico"><EcosystemGlyph icon={eco.icon} size={eco.icon === 'lotus' ? 32 : 24} /></span>
                  <span className="nm">{t(eco.label)}</span>
                  {eco.subtitle && <span className="sb">{t(eco.subtitle)}</span>}
                  <CardBottomFlourish className="fl" />
                </LinkComponent>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Band 3 — Legal & Copyright Bar */}
      <div className="vc-ftr-legal">
        <div className="vc-ftr-legal-inner">
          <span>
            © {LOCKED_COPYRIGHT_YEAR}{' '}
            {config.site.id === 'portal' ? (
              siteName
            ) : (
              <>
                {siteName} by <a href="https://www.vastucart.in" className="vc-legal-parent-link">VastuCart</a>
              </>
            )}
            . All Rights Reserved.
          </span>
          <span className="vc-legal-orn" aria-hidden="true">
            <span className="vc-rule-l"><span /><span className="vc-diamond" style={{ marginLeft: 4 }} /></span>
            <LotusDividerMark size={28} />
            <span className="vc-rule-r"><span className="vc-diamond" style={{ marginRight: 4 }} /><span /></span>
          </span>
          <nav aria-label={t('footer.legalLabel') || 'Legal links'} className="vc-legal-links">
            {config.footer.legalLinks.map((l, i) => (
              <React.Fragment key={l.label + l.href}>
                {i > 0 && <span className="vc-legal-sep" aria-hidden="true" />}
                <LinkComponent href={l.href}>{t(l.label)}</LinkComponent>
              </React.Fragment>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};
