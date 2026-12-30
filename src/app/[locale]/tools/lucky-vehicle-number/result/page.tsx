import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { resultMetadata } from '@/lib/seo/result-metadata';
import { VehicleResult } from './view';

type Props = { params: Promise<{ locale: string }> };

const HEADING = { en: 'Your vehicle number result', hi: 'आपके वाहन नंबर का परिणाम' };
const localeOf = async (params: Props['params']) => ((await params).locale === 'hi' ? 'hi' : 'en');

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return resultMetadata(HEADING[await localeOf(params)]);
}

export default async function VehicleResultPage({ params }: Props) {
  const locale = await localeOf(params);
  setRequestLocale(locale);
  return <VehicleResult locale={locale} heading={HEADING[locale]} />;
}
