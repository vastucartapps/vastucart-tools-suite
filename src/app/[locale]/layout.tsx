import type { Metadata } from 'next';
import { Suspense } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { preload } from 'react-dom';
import '../fonts.css';
import { locales, type Locale } from '@/i18n/request';
// Direct JSON imports — intentionally NOT via getTranslations. See
// generateMetadata below for the root-cause explanation.
import enMessages from '@/i18n/messages/en.json';
import hiMessages from '@/i18n/messages/hi.json';
import '@/common/header-footer/tokens.css';
import '@/common/header-footer/header.css';
import '@/common/header-footer/footer.css';
import '@/components/heritage/heritage-sections.css';
import '@/components/heritage/heritage-approved.css';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { clientText } from '@/i18n/client-text';
import { NavigationProgress } from '@/components/layout/navigation-progress';
import { GoogleAnalytics } from '@/components/analytics/google-analytics';
import { SameAsLinks } from '@/components/seo/json-ld';
import { cn } from '@/lib/utils/cn';

// Font configuration — Heritage Noir 2027 serif + sans + Devanagari
/** Fonts of the first screen, asked for early. The Hindi font loads only where Hindi letters appear. */
const FIRST_FONTS = [
  '/fonts/cormorant-7b89a4fd.woff2',
  '/fonts/cormorant-italic-e18f83c7.woff2',
  '/fonts/inter-586e57b3.woff2',
  '/fonts/noto-sans-1755441e.woff2',
];

// Generate metadata.
//
// CRITICAL: we read the translation JSON synchronously via a direct import
// instead of awaiting next-intl's getTranslations. Prior version awaited
// two async calls (params + getTranslations), which made Next.js flush the
// HTML shell and close <head> before the metadata promise resolved. The
// <title>, <meta description> and <link canonical> then got React-streamed
// into <body> via $RC hydration — invisible to Mangools, Ahrefs, and every
// non-JS crawler, and delayed for Google's first-pass indexer.
//
// By importing the JSON directly the metadata body is synchronous (only
// `await params` remains, which resolves in a microtask), so Next.js can
// populate <head> before the shell flushes. Do NOT reintroduce
// getTranslations here unless you can prove the head-injection order is
// still correct on the deployed HTML.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const messages = locale === 'hi' ? hiMessages : enMessages;
  const meta = messages.metadata;

  return {
    title: {
      default: meta.title,
      template: '%s | VastuCart',
    },
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: 'VastuCart' }],
    creator: 'VastuCart',
    publisher: 'VastuCart',
    metadataBase: new URL('https://www.vastucart.in'),
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: locale === 'en' ? 'https://www.vastucart.in' : `https://www.vastucart.in/${locale}`,
      siteName: 'VastuCart',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
    },
    // Directives placed on the generic robots tag (not nested under
    // googleBot) so Bing and other engines that recognize max-snippet /
    // max-image-preview also pick them up. Pages can still override.
    robots: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  };
}

// Generate static params for all locales
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  for (const href of FIRST_FONTS) preload(href, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });

  // Validate locale
  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  // The server reads the whole text file. The browser is sent only the parts its own components read: sending all of it
  // added 180 to 320 KB to every page and to every result a visitor waited for.
  const messages = clientText(await getMessages());

  return (
    <html
      lang={locale}
      suppressHydrationWarning
    >
      {/* No explicit <head> — Next.js generates one and injects metadata
          from generateMetadata there. With a hardcoded <head>, Next closes
          it before async generateMetadata resolves, so the <title>/<meta>
          get hoisted into <body> via React streaming and non-JS crawlers
          (Mangools, Ahrefs, basic curl scrapers) read them as missing.
          Google's second-pass renderer still finds them, but first-pass
          indexation takes the hit.

          GA4 is loaded via @next/third-parties/google, the Next.js
          team's official, purpose-built GA component. It handles the
          App Router + React 19 + nested-layout gotchas internally — the
          previous custom variants (next/script with beforeInteractive,
          then raw <script dangerouslySetInnerHTML>) both produced
          "tag not detected" errors in GA4 because React 19 was
          serializing the inline gtag('config') into the RSC payload
          instead of rendering it as a real script element. The third-
          parties package emits scripts via Next.js's vetted strategy
          and works in nested layouts. */}
      <body
        className={cn(
          'min-h-screen flex flex-col',
          locale === 'hi' && 'font-hindi'
        )}
        suppressHydrationWarning
      >
        <GoogleAnalytics />
        <NextIntlClientProvider messages={messages}>
          {/* Navigation progress indicator */}
          <Suspense fallback={null}>
            <NavigationProgress />
          </Suspense>

          <SiteHeader />

          <main id="main-content" className="flex-1">
            {children}
          </main>

          <SiteFooter />

          {/* Cross-domain authority links for SEO */}
          <SameAsLinks />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
