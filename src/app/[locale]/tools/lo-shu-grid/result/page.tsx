import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import '../loshu-tool.css';
import LoShuResultView from './LoShuResultView';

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
    title: isHi ? 'लो शू ग्रिड परिणाम' : 'Your Lo Shu Grid Reading',
    description: isHi
      ? 'आपकी जन्म तिथि का निजी लो शू ग्रिड विश्लेषण।'
      : 'Your private Lo Shu Grid numerology reading.',
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default async function LoShuResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale: 'en' | 'hi' = rawLocale === 'hi' ? 'hi' : 'en';
  setRequestLocale(locale);

  return <LoShuResultView locale={locale} />;
}
