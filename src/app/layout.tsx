import type { Metadata } from 'next';
import './globals.css';

// Root-level fallback metadata. The per-locale layout under [locale] owns the
// real title/description via generateMetadata + next-intl; this block only
// applies to routes outside the locale tree (e.g. the global not-found page).
export const metadata: Metadata = {
  metadataBase: new URL('https://www.vastucart.in'),
  title: 'VastuCart — Vedic Astrology, Numerology & Vastu Tools',
  description:
    'Free, transparent calculators for Numerology, Vedic Astrology, Vastu Shastra, and Muhurat, with the rules and the working shown.',
  icons: {
    icon: '/favicon-heritage.png',
    shortcut: '/favicon-heritage.png',
    apple: '/favicon-heritage.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
