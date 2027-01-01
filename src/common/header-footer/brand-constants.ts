import type { EcosystemCardItem, SocialNetwork } from './site-config.schema';

/**
 * LOCKED VastuCart 2027 Heritage Noir Brand Constants.
 * Sites MUST NOT override these values in their local site-config files.
 * Changing a value here updates every connected VastuCart site on next sync.
 */

export const LOCKED_ASSET_BASE = '/assets/header-footer';

export const LOCKED_SUPPORT_EMAIL = 'support@vastucart.in';

export const LOCKED_BRAND_LOGO = {
  /** Full-color embossed 3D medallion — optimal on light parchment (header). */
  headerSrc: `${LOCKED_ASSET_BASE}/vastucart-medallion-192.webp`,
  /** Luminous lighter medallion — optimal on dark espresso/oxblood (footer crest, mobile drawer). */
  darkSurfaceSrc: `${LOCKED_ASSET_BASE}/vastucart-medallion-light-192.webp`,
  /** Subtle architectural line-art watermark (footer dark band background). */
  watermarkGoldSrc: `${LOCKED_ASSET_BASE}/vastucart-logo-lineart-gold.svg`,
} as const;

export const LOCKED_SOCIAL_LINKS: readonly { network: SocialNetwork; label: string; href: string }[] = [
  { network: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@vastucart' },
  { network: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/vastucart/' },
  { network: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/vastucartindia' },
  { network: 'pinterest', label: 'Pinterest', href: 'https://in.pinterest.com/vastucart/' },
  { network: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/vastucart' },
  { network: 'x', label: 'X', href: 'https://x.com/vastucart' },
  { network: 'threads', label: 'Threads', href: 'https://www.threads.com/@vastucart' },
] as const;

export const LOCKED_ECOSYSTEM_LINKS: readonly EcosystemCardItem[] = [
  { id: 'portal', label: 'eco.portal.title', subtitle: 'eco.mainPortal', href: 'https://vastucart.in', external: true, icon: 'lotus' },
  { id: 'stotra', label: 'eco.stotra.title', subtitle: 'eco.byVastuCart', href: 'https://stotra.vastucart.in', external: true, icon: 'book' },
  { id: 'muhurta', label: 'eco.muhurta.title', subtitle: 'eco.byVastuCart', href: 'https://muhurta.vastucart.in', external: true, icon: 'calendar' },
  { id: 'horoscope', label: 'eco.horoscope.title', subtitle: 'eco.byVastuCart', href: 'https://horoscope.vastucart.in', external: true, icon: 'moon-star' },
  { id: 'blog', label: 'eco.blog.title', subtitle: 'eco.byVastuCart', href: 'https://blog.vastucart.in', external: true, icon: 'pen-line' },
  { id: 'store', label: 'eco.store.title', subtitle: 'eco.byVastuCart', href: 'https://store.vastucart.in', external: true, icon: 'bag' },
  { id: 'kundali', label: 'eco.kundali.title', subtitle: 'eco.byVastuCart', href: 'https://kundali.vastucart.in', external: true, icon: 'kundali' },
  { id: 'consultations', label: 'eco.consultations.title', subtitle: 'eco.byVastuCart', href: 'https://consultations.vastucart.in', external: true, icon: 'users' },
  { id: 'wedding', label: 'eco.wedding.title', subtitle: 'eco.byVastuCart', href: 'https://wedding.vastucart.in', external: true, icon: 'rings' },
] as const;

export const LOCKED_COPYRIGHT_YEAR = 2027;
