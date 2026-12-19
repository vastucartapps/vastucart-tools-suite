import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  // Enable React strict mode for better development experience
  reactStrictMode: true,

  // Do not advertise the framework in a response header.
  poweredByHeader: false,

  // Disable Next.js 15's streaming-metadata optimisation.
  //
  // Next.js 15 streams <title>, <meta>, and <link rel="canonical"> tags
  // to the client *after* the HTML shell closes </head>, then injects
  // them into the head via React's $RC hydration protocol. This wins a
  // small TTFB improvement for JS-capable clients (Googlebot's final
  // pass is fine with it), but any crawler that reads static HTML
  // without executing scripts — Mangools, Ahrefs, SEMrush audit tools,
  // Screaming Frog in default mode, basic curl scrapers, and crucially
  // Google's *first-pass* indexer — sees the page as literally
  // title-less. That is precisely the "Title NOT PROVIDED!" result the
  // Mangools SERP Presence audit reports, and the reason the site has
  // been failing to index.
  //
  // `htmlLimitedBots` names the user agents that should receive the
  // blocking (non-streamed) metadata in <head>. The default matches
  // only a short list of major search bots. Setting it to /.*/ opts
  // every user agent in, which restores traditional server-rendered
  // head metadata for everyone. Small TTFB hit (<30ms on most pages)
  // in exchange for SEO that actually works.
  htmlLimitedBots: /.*/,

  // Optimize package imports for better tree-shaking
  experimental: {
    optimizePackageImports: ['lucide-react', '@radix-ui/react-icons'],
  },

  // Image optimization configuration
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.vastucart.in',
      },
      {
        // Author avatars and assets served from the blog cluster site.
        protocol: 'https',
        hostname: 'blog.vastucart.in',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },

  // Headers for security and caching (Enterprise-grade)
  async headers() {
    // CSP kept in report-only for now — the site injects inline JSON-LD and
    // inline GA bootstrap scripts, so enforcing strict CSP without a nonce
    // middleware would break them. Report-only lets us collect violations in
    // the browser console / reporting endpoint without blocking anything.
    //
    // The allow-list must include every domain that gtag.js dynamically
    // loads scripts from or sends measurements to — otherwise Googlebot's
    // URL Inspection records the report-only violations as JavaScript
    // console messages and surfaces them in the page report. Specifically:
    //
    //   - googleads.g.doubleclick.net  →  loads the viewthroughconversion
    //                                     <script> after gtag detects an
    //                                     AW- (Google Ads) config id
    //   - www.google.com               →  receives /ccm/collect and
    //                                     /rmkt/collect cross-domain
    //                                     conversion-measurement beacons
    //
    // These are LEGITIMATE Google Ads / cross-domain measurement endpoints
    // that gtag uses when AW- conversion tracking is active. Adding them
    // here zeros out the console-message noise without enabling anything
    // beyond what gtag already does at runtime.
    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://googleads.g.doubleclick.net",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' data: https://fonts.gstatic.com",
      "img-src 'self' data: blob: https:",
      "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com https://www.google.com https://googleads.g.doubleclick.net",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; ');

    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Content-Security-Policy-Report-Only',
            value: csp,
          },
        ],
      },
      {
        /*
         * Let a shared cache keep these pages.
         *
         * Every route in this project builds as static HTML and the build reports zero dynamically
         * rendered routes, yet each response carried `private, no-cache, no-store`: Next applies that to
         * anything produced through a middleware rewrite, and next-intl rewrites every request so that
         * /tools/x reaches /en/tools/x. The effect was a serverless render on every single visit to a
         * page that had already been built, which is what was reaching the plan's limits.
         *
         * Setting it here rather than in the middleware because a header set on the rewrite response is
         * replaced again when the page renders; applied at this layer it survives.
         *
         * The browser revalidates on every visit, the CDN keeps a copy for an hour, and may serve that
         * copy for a day while it fetches a fresh one behind the scenes. API routes are excluded.
         */
        source: '/:path((?!api/).*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
          },
        ],
      },
      {
        // Cache static assets
        source: '/fonts/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },

  // Redirects for SEO
  async redirects() {
    return [
      // Redirect non-www to www (301) for canonical consistency
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'vastucart.in',
          },
        ],
        destination: 'https://www.vastucart.in/:path*',
        permanent: true,
      },
      // Vercel keeps a free <project>.vercel.app alias pointed at the same
      // production deployment, so vastucart-tools-suite.vercel.app served
      // this site in full — same HTML, same AdSense loader — on a domain
      // that is not in the AdSense site list. That is an unapproved-domain
      // publisher-policy exposure, not just an SEO duplicate (the canonical
      // tag already handled that). Send the alias to the real domain so it
      // has no content to monetise. Preview aliases are covered separately
      // by the host gate in components/analytics/google-adsense.tsx.
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'vastucart-tools-suite.vercel.app',
          },
        ],
        destination: 'https://www.vastucart.in/:path*',
        permanent: true,
      },
      // Collapse /en/* → /* (301). English is the default locale with no
      // prefix; next-intl middleware would otherwise 307-redirect, leaving
      // two indexable URL forms. A permanent redirect here runs before
      // middleware and gives Google a single canonical form.
      { source: '/en', destination: '/', permanent: true },
      { source: '/en/:path*', destination: '/:path*', permanent: true },
      // Legacy /tools?category=X → /tools/category/X (301). The query-param
      // form was indistinguishable from /tools for Google (same canonical,
      // same title, same schema) so it never ranked for category queries.
      // Static category routes each have their own canonical, title,
      // description, and filtered ItemList schema. See src/app/[locale]/
      // tools/category/[category]/page.tsx and src/config/tools.ts
      // CATEGORY_SEO. One entry per category; Next.js redirects only when
      // the query value matches exactly.
      {
        source: '/tools',
        has: [{ type: 'query', key: 'category', value: 'numerology' }],
        destination: '/tools/category/numerology',
        permanent: true,
      },
      {
        source: '/tools',
        has: [{ type: 'query', key: 'category', value: 'astrology' }],
        destination: '/tools/category/astrology',
        permanent: true,
      },
      {
        source: '/tools',
        has: [{ type: 'query', key: 'category', value: 'vastu' }],
        destination: '/tools/category/vastu',
        permanent: true,
      },
      {
        source: '/tools',
        has: [{ type: 'query', key: 'category', value: 'muhurat' }],
        destination: '/tools/category/muhurat',
        permanent: true,
      },
      {
        source: '/hi/tools',
        has: [{ type: 'query', key: 'category', value: 'numerology' }],
        destination: '/hi/tools/category/numerology',
        permanent: true,
      },
      {
        source: '/hi/tools',
        has: [{ type: 'query', key: 'category', value: 'astrology' }],
        destination: '/hi/tools/category/astrology',
        permanent: true,
      },
      {
        source: '/hi/tools',
        has: [{ type: 'query', key: 'category', value: 'vastu' }],
        destination: '/hi/tools/category/vastu',
        permanent: true,
      },
      {
        source: '/hi/tools',
        has: [{ type: 'query', key: 'category', value: 'muhurat' }],
        destination: '/hi/tools/category/muhurat',
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
