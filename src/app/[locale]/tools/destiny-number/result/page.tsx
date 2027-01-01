import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import '../destiny-tool.css';
import DestinyResultView from './DestinyResultView';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isHi = locale === 'hi';
  return {
    title: isHi ? 'आपका डेस्टिनी नंबर परिणाम' : 'Your Destiny Number Reading',
    description: isHi
      ? 'आपके पूरे जन्म नाम का निजी पाइथागोरियन डेस्टिनी नंबर विश्लेषण।'
      : 'Your private Pythagorean Destiny Number numerology reading.',
    robots: { index: false, follow: true },
  };
}

export default async function DestinyResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale: 'en' | 'hi' = rawLocale === 'hi' ? 'hi' : 'en';
  setRequestLocale(locale);

  return <DestinyResultView locale={locale} />;
}
