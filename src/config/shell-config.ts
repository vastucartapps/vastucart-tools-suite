import type { SiteConfig } from '@/common/header-footer/site-config.schema';
import { LOCKED_BRAND_LOGO, LOCKED_SUPPORT_EMAIL } from '@/common/header-footer/brand-constants';
import { isEnglishOnlyPath } from '@/config/routes';

/**
 * Canonical Heritage Noir 2027 Header & Footer Configuration for tools-suite (www.vastucart.in).
 * - `site.id = 'portal'` renders plain "VastuCart" (no sub-brand pill) and auto-hides Portal in Ecosystem.
 * - Every nav & footer link points to a VERIFIED LIVE route (zero unreleased T34-T63 links, zero dead URLs).
 * - Organized as an enterprise SEO silo flowing by visitor need:
 *   Header: All Tools · Astrology · Numerology · Vastu · Muhurat · Guides · Blog · About + EN/हिं + Free Kundli CTA.
 *   Footer: 4 pure topical silo columns (8 balanced links each = identical column heights).
 * - Every text field is a message key resolved inside the `vcShell` namespace (en + hi).
 */
export function buildPortalShellConfig(locale: 'en' | 'hi', currentPath: string): SiteConfig {
  const cleanPath = currentPath.startsWith('/') ? currentPath : `/${currentPath}`;
  const enHref = cleanPath === '/' ? '/' : cleanPath;
  const hiHref = isEnglishOnlyPath(cleanPath) ? '/hi' : cleanPath === '/' ? '/hi' : `/hi${cleanPath}`;

  return {
    site: {
      id: 'portal',
      name: 'site.name',
      tagline: 'site.tagline',
      description: 'site.description',
      homeHref: locale === 'hi' ? '/hi' : '/',
      logo: {
        src: LOCKED_BRAND_LOGO.headerSrc,
        alt: 'site.logoAlt',
        width: 54,
        height: 54,
      },
    },
    themeId: 'heritage-noir-2027',
    languages: [
      { code: 'en', label: 'lang.en', href: enHref },
      { code: 'hi', label: 'lang.hi', href: hiHref },
    ],
    nav: [
      { label: 'nav.allTools', href: '/tools' },
      {
        label: 'nav.astrology',
        href: '/tools/category/astrology',
        children: [
          { label: 'nav.astro.kundli', href: '/tools/kundli' },
          { label: 'nav.astro.milan', href: '/tools/marriage-matching' },
          { label: 'nav.astro.moonSign', href: '/tools/moon-sign' },
          { label: 'nav.astro.nakshatra', href: '/tools/nakshatra' },
          { label: 'nav.astro.lagna', href: '/tools/lagna' },
          { label: 'nav.astro.mahadasha', href: '/tools/mahadasha' },
          { label: 'nav.astro.marriageTiming', href: '/tools/marriage-timing-predictor' },
          { label: 'nav.astro.career', href: '/tools/career-predictor' },
          { label: 'nav.astro.rajYoga', href: '/tools/raj-yoga' },
          { label: 'nav.astro.allYogas', href: '/tools/yoga-calculator' },
          { label: 'nav.astro.sadeSati', href: '/tools/sade-sati' },
          { label: 'nav.astro.manglik', href: '/tools/manglik' },
          { label: 'nav.astro.kalsarp', href: '/tools/kalsarp-dosha' },
          { label: 'nav.astro.pitra', href: '/tools/pitra-dosha' },
          { label: 'nav.astro.gemstone', href: '/tools/gemstone-recommender' },
        ],
      },
      {
        label: 'nav.numerology',
        href: '/tools/category/numerology',
        children: [
          { label: 'nav.num.lifePath', href: '/tools/life-path-number' },
          { label: 'nav.num.loShu', href: '/tools/lo-shu-grid' },
          { label: 'nav.num.chaldean', href: '/tools/chaldean-numerology' },
          { label: 'nav.num.destiny', href: '/tools/destiny-number' },
          { label: 'nav.num.nameCorrection', href: '/tools/name-correction' },
          { label: 'nav.num.businessName', href: '/tools/business-name' },
          { label: 'nav.num.childName', href: '/tools/child-name' },
          { label: 'nav.num.luckyNumber', href: '/tools/lucky-number' },
          { label: 'nav.num.luckyColor', href: '/tools/lucky-color' },
          { label: 'nav.num.bhagyodaya', href: '/tools/bhagyodaya-year' },
          { label: 'nav.num.luckyVehicle', href: '/tools/lucky-vehicle-number' },
          { label: 'nav.num.luckyMobile', href: '/tools/lucky-mobile-number' },
          { label: 'nav.num.luckyBank', href: '/tools/lucky-bank-account-number' },
          { label: 'nav.num.loveCompat', href: '/tools/love-compatibility-numerology' },
          { label: 'nav.num.wealth', href: '/tools/wealth-money-predictor' },
        ],
      },
      {
        label: 'nav.vastuMenu',
        href: '/tools/category/vastu',
        children: [
          { label: 'nav.vastu.roomAdvisor', href: '/tools/room-advisor' },
          { label: 'nav.vastu.houseNumber', href: '/tools/house-number' },
        ],
      },
      {
        label: 'nav.muhuratMenu',
        href: '/tools/category/muhurat',
        children: [
          { label: 'nav.muhurat.finder', href: '/tools/muhurat-finder' },
        ],
      },
      {
        label: 'nav.guidesMenu',
        href: '/concepts',
        children: [
          { label: 'nav.guides.concepts', href: '/concepts' },
          { label: 'nav.guides.lifePathHub', href: '/tools/life-path-number' },
          { label: 'nav.guides.mahadashaHub', href: '/tools/mahadasha' },
        ],
      },
      { label: 'nav.blog', href: '/blog' },
      { label: 'nav.about', href: '/about' },
    ],
    utilities: {
      search: false,
      wishlist: false,
      account: false,
      cart: false,
      help: { label: 'header.consultExperts', href: 'https://consultations.vastucart.in' },
      primaryCta: { label: 'header.primaryCta', href: '/tools/kundli', icon: 'sparkles' },
    },
    footer: {
      brandCta: { label: 'footer.brandCta', href: '/tools' },
      ecosystemHeading: 'footer.ecosystemHeading',
      ecosystemSubtitle: 'footer.ecosystemSubtitle',
      columns: [
        {
          heading: 'footer.col.astrology',
          icon: 'sparkles',
          links: [
            { label: 'nav.astro.kundli', href: '/tools/kundli' },
            { label: 'nav.astro.milan', href: '/tools/marriage-matching' },
            { label: 'nav.astro.moonSign', href: '/tools/moon-sign' },
            { label: 'nav.astro.nakshatra', href: '/tools/nakshatra' },
            { label: 'nav.astro.lagna', href: '/tools/lagna' },
            { label: 'nav.astro.mahadasha', href: '/tools/mahadasha' },
            { label: 'nav.astro.career', href: '/tools/career-predictor' },
            { label: 'nav.astro.marriageTiming', href: '/tools/marriage-timing-predictor' },
          ],
        },
        {
          heading: 'footer.col.numerology',
          icon: 'compass',
          links: [
            { label: 'nav.num.lifePath', href: '/tools/life-path-number' },
            { label: 'nav.num.loShu', href: '/tools/lo-shu-grid' },
            { label: 'nav.num.chaldean', href: '/tools/chaldean-numerology' },
            { label: 'nav.num.destiny', href: '/tools/destiny-number' },
            { label: 'nav.num.nameCorrection', href: '/tools/name-correction' },
            { label: 'nav.num.businessName', href: '/tools/business-name' },
            { label: 'nav.num.luckyVehicle', href: '/tools/lucky-vehicle-number' },
            { label: 'nav.num.luckyMobile', href: '/tools/lucky-mobile-number' },
          ],
        },
        {
          heading: 'footer.col.doshaVastu',
          icon: 'lotus',
          links: [
            { label: 'nav.astro.allYogas', href: '/tools/yoga-calculator' },
            { label: 'nav.astro.sadeSati', href: '/tools/sade-sati' },
            { label: 'nav.astro.manglik', href: '/tools/manglik' },
            { label: 'nav.astro.kalsarp', href: '/tools/kalsarp-dosha' },
            { label: 'nav.astro.pitra', href: '/tools/pitra-dosha' },
            { label: 'nav.vastu.roomAdvisor', href: '/tools/room-advisor' },
            { label: 'nav.vastu.houseNumber', href: '/tools/house-number' },
            { label: 'nav.muhurat.finder', href: '/tools/muhurat-finder' },
          ],
        },
        {
          heading: 'footer.col.explore',
          icon: 'book',
          links: [
            { label: 'nav.allTools', href: '/tools' },
            { label: 'nav.num.luckyColor', href: '/tools/lucky-color' },
            { label: 'nav.num.childName', href: '/tools/child-name' },
            { label: 'nav.num.loveCompat', href: '/tools/love-compatibility-numerology' },
            { label: 'nav.astro.gemstone', href: '/tools/gemstone-recommender' },
            { label: 'nav.guides.concepts', href: '/concepts' },
            { label: 'nav.blog', href: '/blog' },
            { label: 'nav.about', href: '/about' },
          ],
        },
      ],
      networkLinks: [], // Populated from LOCKED_ECOSYSTEM_LINKS inside VastuCartFooter
      contact: {
        email: LOCKED_SUPPORT_EMAIL,
      },
      legalLinks: [
        { label: 'legal.privacy', href: '/privacy' },
        { label: 'legal.terms', href: '/terms' },
        { label: 'legal.disclaimer', href: '/disclaimer' },
        { label: 'legal.about', href: '/about' },
        { label: 'legal.contact', href: '/contact' },
      ],
      copyright: 'footer.copyright',
    },
  };
}
