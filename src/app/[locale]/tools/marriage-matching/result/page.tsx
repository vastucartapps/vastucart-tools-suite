import React from 'react';
import { setRequestLocale } from 'next-intl/server';
import { MarriageMatchingResultView } from './MarriageMatchingResultView';
import '@/components/heritage/batch1-tools.css';

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return {
    title: { absolute: locale === 'hi' ? 'आपका कुंडली मिलान परिणाम | VastuCart' : 'Your Kundli Matching Report | VastuCart' },
    robots: { index: false, follow: false },
  };
}

export default async function MarriageMatchingResultPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <MarriageMatchingResultView locale={locale === 'hi' ? 'hi' : 'en'} />;
}
