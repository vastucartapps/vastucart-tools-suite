import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import '../life-path-tool.css';
import LifePathResultView from './LifePathResultView';

type Props = {
  params: Promise<{ locale: string }>;
};

/**
 * A9 Rule: Result pages are private, NOT indexed, NOT in sitemap, NOT blocked in robots.txt,
 * and emit ZERO JSON-LD structured data.
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isHi = locale === 'hi';
  return {
    title: isHi ? 'आपका भाग्यांक परिणाम' : 'Your Life Path Number Reading',
    description: isHi
      ? 'आपकी जन्म तिथि का निजी भाग्यांक विश्लेषण।'
      : 'Your private Life Path Number numerology reading.',
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default async function LifePathResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale: 'en' | 'hi' = rawLocale === 'hi' ? 'hi' : 'en';
  setRequestLocale(locale);

  return <LifePathResultView locale={locale} />;
}
