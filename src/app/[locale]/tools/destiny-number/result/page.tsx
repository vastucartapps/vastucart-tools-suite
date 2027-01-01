import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import '../destiny-tool.css';
import DestinyResultView from './DestinyResultView';
import { resultMetadata } from '@/lib/seo/result-metadata';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return resultMetadata(locale === 'hi' ? 'आपका डेस्टिनी नंबर परिणाम' : 'Your Destiny Number Reading');
}

export default async function DestinyResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale: 'en' | 'hi' = rawLocale === 'hi' ? 'hi' : 'en';
  setRequestLocale(locale);

  return <DestinyResultView locale={locale} />;
}
