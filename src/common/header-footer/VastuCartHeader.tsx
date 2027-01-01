'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { SiteConfig } from './site-config.schema';
import { LOCKED_ASSET_BASE, LOCKED_BRAND_LOGO, LOCKED_SUPPORT_EMAIL } from './brand-constants';
import {
  CalendarIcon,
  CartIcon,
  ChevronDownIcon,
  CloseIcon,
  HeartIcon,
  HomeIcon,
  LotusDividerMark,
  MailIcon,
  MegaphoneIcon,
  MenuIcon,
  PhoneIcon,
  SearchIcon,
  UserIcon,
} from './icons';

export interface VastuCartHeaderProps {
  config: SiteConfig;
  /** Message key resolver (e.g. next-intl `useTranslations()`). */
  t: (key: string) => string;
  currentPath?: string;
  activeLocale?: string;
  isAuthenticated?: boolean;
  searchValue?: string;
  onSearchSubmit?: (query: string) => void;
  onNoticeDismiss?: () => void;
  mainContentId?: string;
  /** Optional link component (e.g. Next.js `Link`). Defaults to `<a>`. */
  LinkComponent?: React.ComponentType<
    React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }
  >;
}

const DefaultLink: React.FC<
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }
> = ({ children, ...props }) => <a {...props}>{children}</a>;

/**
 * Canonical VastuCart 2027 Heritage Noir Header (Pure CSS: tokens.css + header.css).
 * - Logo, support email, asset base path & theme are LOCKED in brand-constants.ts.
 * - Mobile drawer mounts via React Portal on document.body (never trapped by overflow/clip!).
 * - Zero loading="lazy" on above-the-fold header imagery.
 */
export const VastuCartHeader: React.FC<VastuCartHeaderProps> = ({
  config,
  t,
  currentPath = '/',
  activeLocale,
  isAuthenticated = false,
  searchValue = '',
  onSearchSubmit,
  onNoticeDismiss,
  mainContentId = 'main-content',
  LinkComponent = DefaultLink,
}) => {
  const [noticeDismissed, setNoticeDismissed] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [query, setQuery] = useState(searchValue);
  const [mounted, setMounted] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const mobileCloseBtnRef = useRef<HTMLButtonElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const searchInputId = useId();
  const mobileSearchInputId = useId();

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => { setQuery(searchValue); }, [searchValue]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (navRef.current && !navRef.current.contains(target)) setOpenDropdown(null);
      if (langRef.current && !langRef.current.contains(target)) setLangMenuOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setLangMenuOpen(false);
        if (mobileOpen) {
          setMobileOpen(false);
          mobileTriggerRef.current?.focus();
        }
        if (mobileSearchOpen) setMobileSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen, mobileSearchOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    mobileCloseBtnRef.current?.focus();
    return () => { document.body.style.overflow = prev; };
  }, [mobileOpen]);

  const showNotice = Boolean(config.notice && !noticeDismissed);
  const phone = config.footer.contact?.phone;
  const hasLanguages = Boolean(config.languages && config.languages.length > 1);
  const currentLang = hasLanguages
    ? config.languages?.find((l) => l.code === activeLocale) ?? config.languages?.[0]
    : undefined;
  const accountCfg = config.utilities.account;
  const accountHref = accountCfg ? (isAuthenticated ? accountCfg.accountHref : accountCfg.signInHref) : '';
  const accountLabel = isAuthenticated ? t('header.account') : t('header.signInRegister');
  const hasTopBarContent = Boolean(showNotice || phone || LOCKED_SUPPORT_EMAIL || config.utilities.help || hasLanguages || accountCfg);
  const primaryCta = config.utilities.primaryCta;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchSubmit) onSearchSubmit(query);
  };

  const closeMobile = () => {
    setMobileOpen(false);
    mobileTriggerRef.current?.focus();
  };

  const drawerNode = (
    <div
      id="vc-mob-drawer"
      className={`vc-mob-drawer${mobileOpen ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${t(config.site.name)} navigation`}
    >
      <div className="vc-mob-backdrop" onClick={closeMobile} aria-hidden="true" />
      <div className="vc-mob-panel">
        <div className="vc-mob-dh">
          <div className="vc-mob-dh-brand">
            <img src={LOCKED_BRAND_LOGO.darkSurfaceSrc} alt="" width={34} height={34} decoding="sync" />
            <strong>{t(config.site.name)}</strong>
          </div>
          <button
            ref={mobileCloseBtnRef}
            type="button"
            className="vc-mob-close"
            onClick={closeMobile}
            aria-label="Close menu"
          >
            <CloseIcon size={18} />
          </button>
        </div>
        <nav className="vc-mob-dnav" aria-label="Mobile menu">
          <ul>
            <li>
              <LinkComponent href={config.site.homeHref} onClick={() => setMobileOpen(false)}>
                Home
              </LinkComponent>
            </li>
            {config.nav.map((item) =>
              item.children && item.children.length > 0 ? (
                <li key={item.label}>
                  <details>
                    <summary>
                      <span>{t(item.label)}</span>
                      <ChevronDownIcon size={14} />
                    </summary>
                    <ul>
                      <li>
                        <LinkComponent href={item.href} onClick={() => setMobileOpen(false)}>
                          All {t(item.label)}
                        </LinkComponent>
                      </li>
                      {item.children.map((child) => (
                        <li key={child.label + child.href}>
                          <LinkComponent href={child.href} onClick={() => setMobileOpen(false)}>
                            {t(child.label)}
                          </LinkComponent>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              ) : (
                <li key={item.label + item.href}>
                  <LinkComponent href={item.href} onClick={() => setMobileOpen(false)}>
                    {t(item.label)}
                  </LinkComponent>
                </li>
              ),
            )}
          </ul>
          {primaryCta && (
            <LinkComponent href={primaryCta.href} className="vc-mob-dcta" onClick={() => setMobileOpen(false)}>
              {t(primaryCta.label)} →
            </LinkComponent>
          )}
        </nav>
        <div className="vc-mob-dfoot">
          {accountCfg && (
            <LinkComponent href={accountHref} onClick={() => setMobileOpen(false)}>
              <UserIcon size={14} /> {accountLabel}
            </LinkComponent>
          )}
          <a href={`mailto:${LOCKED_SUPPORT_EMAIL}`}>
            <MailIcon size={14} /> {LOCKED_SUPPORT_EMAIL}
          </a>
          {phone && (
            <a href={`tel:${phone.replace(/\s+/g, '')}`}>
              <PhoneIcon size={14} /> {phone}
            </a>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <a href={`#${mainContentId}`} className="vc-skip-link">
        {t('a11y.skipToContent') || 'Skip to main content'}
      </a>

      <header className="vc-hdr vc-shell-header" data-theme={config.themeId}>
        {/* Row 1 — Top Heritage Utility Strip (collapses cleanly when empty) */}
        {hasTopBarContent && (
          <div className="vc-hdr-top">
            <img className="vc-corner-l" src={`${LOCKED_ASSET_BASE}/header-corner-floral-left.webp`} alt="" aria-hidden="true" width={92} height={72} decoding="sync" />
            <img className="vc-corner-r" src={`${LOCKED_ASSET_BASE}/header-corner-floral-right.webp`} alt="" aria-hidden="true" width={92} height={72} decoding="sync" />
            <div className="vc-hdr-top-inner">
              {showNotice && config.notice && (
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                  {config.notice.href ? (
                    <LinkComponent href={config.notice.href} className="vc-notice">
                      <MegaphoneIcon size={14} />
                      <span>{t(config.notice.text)}</span>
                    </LinkComponent>
                  ) : (
                    <div className="vc-notice">
                      <MegaphoneIcon size={14} />
                      <span>{t(config.notice.text)}</span>
                    </div>
                  )}
                  {config.notice.dismissible && (
                    <button
                      type="button"
                      onClick={() => { setNoticeDismissed(true); onNoticeDismiss?.(); }}
                      aria-label={t('notice.dismiss') || 'Dismiss notice'}
                      style={{ background: 'transparent', border: 0, color: 'var(--vc-antique-gold)', cursor: 'pointer', display: 'inline-flex', padding: 2 }}
                    >
                      <CloseIcon size={12} />
                    </button>
                  )}
                </div>
              )}

              <div className="vc-top-utils">
                {phone && (
                  <>
                    <a href={`tel:${phone.replace(/\s+/g, '')}`}><PhoneIcon size={13} /> {phone}</a>
                    <span className="vc-top-sep" aria-hidden="true" />
                  </>
                )}
                <a href={`mailto:${LOCKED_SUPPORT_EMAIL}`}><MailIcon size={13} /> {LOCKED_SUPPORT_EMAIL}</a>
                {config.utilities.help && (
                  <>
                    <span className="vc-top-sep" aria-hidden="true" />
                    <LinkComponent href={config.utilities.help.href}>{t(config.utilities.help.label)}</LinkComponent>
                  </>
                )}
                {hasLanguages && currentLang && (
                  <>
                    <span className="vc-top-sep" aria-hidden="true" />
                    <div className="vc-lang-wrap" ref={langRef}>
                      <button
                        type="button"
                        aria-expanded={langMenuOpen}
                        onClick={() => setLangMenuOpen((v) => !v)}
                      >
                        {t(currentLang.label)} <ChevronDownIcon size={12} />
                      </button>
                      {langMenuOpen && (
                        <ul className="vc-lang-menu">
                          {config.languages?.map((lang) => (
                            <li key={lang.code}>
                              <LinkComponent href={lang.href} onClick={() => setLangMenuOpen(false)}>
                                {t(lang.label)}
                              </LinkComponent>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </>
                )}
                {accountCfg && (
                  <>
                    <span className="vc-top-sep" aria-hidden="true" />
                    <LinkComponent href={accountHref}><UserIcon size={13} /> {accountLabel}</LinkComponent>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Row 2 — Parchment Brand Bar + Search + Utilities (eager images!) */}
        <div className="vc-hdr-main">
          <img className="vc-mandala-l" src={`${LOCKED_ASSET_BASE}/floral-mandala-left.webp`} alt="" aria-hidden="true" width={98} height={158} decoding="sync" />
          <img className="vc-mandala-r" src={`${LOCKED_ASSET_BASE}/floral-mandala-right.webp`} alt="" aria-hidden="true" width={98} height={158} decoding="sync" />
          <div className="vc-hdr-main-inner">
            <div className="vc-brand-wrap">
              <button
                ref={mobileTriggerRef}
                id="vc-mob-menu-btn"
                type="button"
                className="vc-circle-btn"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                aria-controls="vc-mob-drawer"
                onClick={() => setMobileOpen(true)}
              >
                <MenuIcon size={20} />
              </button>
              {config.site.id === 'portal' ? (
                <LinkComponent href={config.site.homeHref} className="vc-brand">
                  <img
                    src={LOCKED_BRAND_LOGO.headerSrc}
                    alt={t(config.site.logo.alt) || t(config.site.name)}
                    width={54}
                    height={54}
                    decoding="sync"
                    fetchPriority="high"
                    className="vc-brand-logo"
                  />
                  <span className="vc-brand-name">{t(config.site.name)}</span>
                </LinkComponent>
              ) : (
                <div className="vc-brand">
                  <a href="https://www.vastucart.in" className="vc-brand-logo-link" title="VastuCart — Main Portal">
                    <img
                      src={LOCKED_BRAND_LOGO.headerSrc}
                      alt="VastuCart"
                      width={54}
                      height={54}
                      decoding="sync"
                      fetchPriority="high"
                      className="vc-brand-logo"
                    />
                  </a>
                  <div className="vc-brand-stack">
                    <LinkComponent href={config.site.homeHref} className="vc-brand-sub">
                      {t(config.site.name)}
                    </LinkComponent>
                    <a href="https://www.vastucart.in" className="vc-by-badge" aria-label="Part of VastuCart">
                      <span className="vc-by-left">by</span>
                      <span className="vc-by-right">VastuCart <span className="vc-by-arrow" aria-hidden="true">↗</span></span>
                    </a>
                  </div>
                </div>
              )}
              {config.site.tagline && (
                <>
                  <span className="vc-brand-div" aria-hidden="true" />
                  <span className="vc-brand-tag">{t(config.site.tagline)}</span>
                </>
              )}
            </div>

            {config.utilities.search && (
              <form className="vc-search" role="search" onSubmit={handleSearch}>
                <SearchIcon size={17} />
                <input
                  id={searchInputId}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t(config.utilities.searchPlaceholder ?? 'header.searchPlaceholder')}
                  aria-label={t('header.searchLabel') || 'Search'}
                />
              </form>
            )}

            <div className="vc-actions">
              {config.utilities.search && (
                <button
                  type="button"
                  className="vc-circle-btn"
                  aria-label="Search"
                  aria-expanded={mobileSearchOpen}
                  aria-controls="vc-mob-search"
                  onClick={() => setMobileSearchOpen((v) => !v)}
                >
                  <SearchIcon size={18} />
                </button>
              )}
              {config.utilities.wishlist && (
                <LinkComponent href={config.utilities.wishlist.href} className="vc-util-circle" aria-label="Wishlist">
                  <HeartIcon size={19} />
                </LinkComponent>
              )}
              {config.utilities.cart && (
                <LinkComponent href={config.utilities.cart.href} className="vc-util-circle" aria-label="Cart">
                  <CartIcon size={19} />
                  <span className="vc-badge-count">{config.utilities.cart.count ?? 0}</span>
                </LinkComponent>
              )}
              {primaryCta && (
                <LinkComponent href={primaryCta.href} className="vc-cta-btn">
                  {primaryCta.icon === 'calendar' && <CalendarIcon size={16} />}
                  <span>{t(primaryCta.label)}</span>
                </LinkComponent>
              )}
            </div>
          </div>
        </div>

        {/* Mobile expandable search row */}
        {config.utilities.search && (
          <div id="vc-mob-search" className={`vc-mob-search${mobileSearchOpen ? ' is-open' : ''}`}>
            <form className="vc-mob-search-box" role="search" onSubmit={handleSearch}>
              <SearchIcon size={16} />
              <input
                id={mobileSearchInputId}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(config.utilities.searchPlaceholder ?? 'header.searchPlaceholder')}
                aria-label={t('header.searchLabel') || 'Search'}
              />
            </form>
          </div>
        )}

        {/* Row 3 — Primary Navigation Bar (52px fixed) */}
        <nav ref={navRef} className="vc-hdr-nav" aria-label={t('nav.primaryLabel') || 'Primary navigation'}>
          <div className="vc-hdr-nav-inner">
            <LinkComponent href={config.site.homeHref} className="vc-home-notched" aria-label={t('nav.home') || 'Home'}>
              <HomeIcon size={18} />
            </LinkComponent>
            <ul className="vc-nav-list">
              {config.nav.map((item, idx) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const isOpen = openDropdown === item.label;
                const isActive = currentPath === item.href || (item.href !== '/' && currentPath.startsWith(item.href));
                return (
                  <React.Fragment key={item.label + item.href}>
                    {idx > 0 && <li className="vc-nav-sep" aria-hidden="true" />}
                    <li className="vc-nav-item">
                      {hasChildren ? (
                        <>
                          <button
                            type="button"
                            className="vc-nav-link"
                            aria-expanded={isOpen}
                            onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                          >
                            <span>{t(item.label)}</span>
                            <ChevronDownIcon size={13} />
                          </button>
                          {isOpen && (
                            <ul className="vc-nav-dropdown">
                              <li>
                                <LinkComponent href={item.href} onClick={() => setOpenDropdown(null)}>
                                  All {t(item.label)}
                                </LinkComponent>
                              </li>
                              {item.children?.map((child) => (
                                <li key={child.label + child.href}>
                                  <LinkComponent href={child.href} onClick={() => setOpenDropdown(null)}>
                                    {t(child.label)}
                                  </LinkComponent>
                                </li>
                              ))}
                            </ul>
                          )}
                        </>
                      ) : (
                        <LinkComponent
                          href={item.href}
                          className="vc-nav-link"
                          aria-current={isActive ? 'page' : undefined}
                        >
                          {t(item.label)}
                        </LinkComponent>
                      )}
                    </li>
                  </React.Fragment>
                );
              })}
            </ul>
          </div>
          <div className="vc-nav-flourish" aria-hidden="true">
            <span className="vc-rule-l"><span /><span className="vc-diamond" style={{ marginLeft: 4 }} /></span>
            <span style={{ color: 'var(--vc-antique-gold)', display: 'inline-flex' }}>
              <LotusDividerMark size={22} />
            </span>
            <span className="vc-rule-r"><span className="vc-diamond" style={{ marginRight: 4 }} /><span /></span>
          </div>
        </nav>
      </header>

      {/* Portal mobile drawer straight onto document.body so NO overflow/clip ancestor traps it! */}
      {mounted ? createPortal(drawerNode, document.body) : null}
    </>
  );
};
