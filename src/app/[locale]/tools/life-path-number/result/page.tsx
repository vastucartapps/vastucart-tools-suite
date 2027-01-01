import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import '../life-path-tool.css';
import LifePathResultView from './LifePathResultView';
import { resultMetadata } from '@/lib/seo/result-metadata';

type Props = {
  params: Promise<{ locale: string }>;
};

/**
 * A9 Rule: Result pages are private, NOT indexed, NOT in sitemap, NOT blocked in robots.txt,
 * and emit ZERO JSON-LD structured data.
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return resultMetadata(locale === 'hi' ? 'आपका भाग्यांक परिणाम' : 'Your Life Path Number Reading');
}

export default async function LifePathResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale: 'en' | 'hi' = rawLocale === 'hi' ? 'hi' : 'en';
  setRequestLocale(locale);

  return <LifePathResultView locale={locale} />;
}
