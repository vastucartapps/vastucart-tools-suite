import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import '../vehicle-tool.css';
import VehicleResultView from './VehicleResultView';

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
    title: isHi ? 'शुभ वाहन नंबर परिणाम' : 'Lucky Vehicle Number Result',
    description: isHi
      ? 'आपके वाहन नंबर की निजी अंकशास्त्रीय गणना।'
      : 'Your private vehicle number numerology reading.',
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default async function LuckyVehicleResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale: 'en' | 'hi' = rawLocale === 'hi' ? 'hi' : 'en';
  setRequestLocale(locale);

  return <VehicleResultView locale={locale} />;
}
