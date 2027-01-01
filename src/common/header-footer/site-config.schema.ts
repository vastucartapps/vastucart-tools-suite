// Contract between the shared Header/Footer (presentation) and each site (binding).
// Every `label`/`heading`/`alt`/`text` is a MESSAGE KEY resolved by the site's i18n — never literal text.

export type MessageKey = string;

export type FooterColumnIcon =
  | 'calendar'
  | 'compass'
  | 'headset'
  | 'lotus'
  | 'book'
  | 'clock'
  | 'layers'
  | 'sparkles'
  | 'gem'
  | 'home'
  | 'shield'
  | 'star';

export type EcosystemIcon =
  | 'lotus'
  | 'book'
  | 'calendar'
  | 'moon-star'
  | 'pen-line'
  | 'bag'
  | 'kundali'
  | 'users'
  | 'rings'
  | 'compass';

export type SocialNetwork = 'youtube' | 'instagram' | 'facebook' | 'pinterest' | 'linkedin' | 'x' | 'threads';

export interface LinkItem {
  label: MessageKey;
  href: string;            // site-relative, or absolute for network links
  external?: boolean;      // opens another site of the network
}

export interface NavItem extends LinkItem {
  children?: LinkItem[];   // one level only
}

export interface EcosystemCardItem extends LinkItem {
  id: string;              // matches site.id so a site can auto-omit itself
  subtitle: MessageKey;    // e.g. "ecosystem.byVastuCart"
  icon: EcosystemIcon;
}

export interface FooterColumn {
  heading: MessageKey;
  icon?: FooterColumnIcon;
  links: LinkItem[];
}

export interface SiteConfig {
  site: {
    id: string;            // e.g. "tools-suite"
    name: MessageKey;
    tagline?: MessageKey;  // e.g. "site.tagline" ("Ancient Wisdom for Modern Living")
    description?: MessageKey; // short brand mission for footer framed card
    homeHref: string;
    logo: { src: string; alt: MessageKey; width: number; height: number }; // svg or webp
  };
  themeId: string;         // selects a design-token set; never edit colours in components
  languages?: { code: string; label: MessageKey; href: string }[]; // omit for single-language sites
  nav: NavItem[];
  utilities: {
    search?: boolean;
    searchPlaceholder?: MessageKey;
    wishlist?: { href: string; count?: number } | false;
    account?: { signInHref: string; accountHref: string } | false;
    cart?: { href: string; count?: number } | false;
    help?: { label: MessageKey; href: string } | false;
    primaryCta?: { label: MessageKey; href: string; icon?: 'calendar' | 'compass' | 'sparkles' } | false;
    custom?: { label: MessageKey; href: string }[];
  };
  notice?: { text: MessageKey; href?: string; dismissible: boolean };
  footer: {
    columns: FooterColumn[];     // designed for 4 equal fixed-height columns on desktop
    brandCta?: { label: MessageKey; href: string } | false;
    ecosystemHeading?: MessageKey;
    ecosystemSubtitle?: MessageKey;
    networkLinks: EcosystemCardItem[]; // other sites of the network; omit own site when bound
    contact?: { email?: string; phone?: string; address?: MessageKey };
    legalLinks: LinkItem[];
    social?: { network: SocialNetwork; href: string }[];
    copyright: MessageKey;       // must render 2027 (never 2026)
    artwork?: {
      leftBgSrc?: string;        // WebP left pillar/diya atmospheric image
      rightBgSrc?: string;       // WebP right pavilion atmospheric image
      rightTopLeavesSrc?: string; // WebP right-top golden botanical leaves image
    };
  };
}

// Example (illustrative values only; real values come from each site's current header/footer):
export const exampleConfig: SiteConfig = {
  site: {
    id: 'example',
    name: 'site.name',
    tagline: 'site.tagline',
    description: 'site.description',
    homeHref: '/',
    logo: {
      src: '/assets/logos/vastucart-logo-heritage.svg',
      alt: 'site.logoAlt',
      width: 56,
      height: 56,
    },
  },
  themeId: 'heritage-noir-2027',
  languages: [
    { code: 'en', label: 'lang.en', href: '/' },
    { code: 'hi', label: 'lang.hi', href: '/hi' },
  ],
  nav: [
    { label: 'nav.home', href: '/' },
    {
      label: 'nav.tools',
      href: '/tools',
      children: [{ label: 'nav.tools.numerology', href: '/tools/category/numerology' }],
    },
  ],
  utilities: { search: false, account: false, cart: false, wishlist: false, help: false, primaryCta: false },
  footer: {
    columns: [],
    networkLinks: [],
    legalLinks: [
      { label: 'legal.privacy', href: '/privacy' },
      { label: 'legal.terms', href: '/terms' },
    ],
    copyright: 'footer.copyright',
  },
};
